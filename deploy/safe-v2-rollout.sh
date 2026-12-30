#!/usr/bin/env bash
# Narrow one-time production rollout for the merged NetEnroll V2 release.
# Never touches Hoppwhistle, Docker, firewall, SSH, TLS certificates, other vhosts,
# systemd units, package versions, or the SMS database except the additive demo migration.
set -Eeuo pipefail
umask 077
REPO=/opt/netenroll
WEB=/var/www/netenroll.com
VHOST=/etc/nginx/sites-available/netenroll.com
UNIT=netenroll-messaging
DB=/var/lib/netenroll-messaging/database.sqlite
OLD=c3ee65c13284ab38128bc5669871e6f43276f624
RELEASE=b25f36e1355ffc29caecd03674fbd2b31a9cc73f
ROOT=/var/backups/netenroll-marketing
say(){ printf '\n==> %s\n' "$*"; }
fail(){ printf '\nSTOP: %s\n' "$*" >&2; exit 1; }
[[ $(id -u) == 0 && $(hostname -s) == ubuntu-2gb-ash-3 ]] || fail 'Unexpected host or user.'
[[ -d $REPO/.git && -d $WEB && -f $VHOST && -f $DB ]] || fail 'Expected Overflow paths are missing.'
[[ $(realpath "$WEB") == "$WEB" && $(realpath "$VHOST") == "$VHOST" ]] || fail 'Unexpected symlink paths.'
[[ $(git -C "$REPO" remote get-url origin) =~ ^(git@github\.com:|ssh://git@github\.com/|https://github\.com/)bbarnes4318/overflow(\.git)?$ ]] || fail 'Unexpected repository origin.'
[[ $(git -C "$REPO" rev-parse HEAD) == "$OLD" && -z $(git -C "$REPO" status --porcelain) ]] || fail 'Expected original clean production revision not present.'
[[ $(systemctl show -p WorkingDirectory --value "$UNIT") == "$REPO/messaging" ]] || fail 'Unexpected messaging working directory.'
systemctl is-active --quiet nginx && systemctl is-active --quiet "$UNIT" || fail 'Existing services not healthy.'
nginx -t
mkdir -p -m 700 "$ROOT"
exec 9>"$ROOT/.overflow-rollout.lock"
flock -n 9 || fail 'A deployment is already running.'
STAGE=$(mktemp -d /opt/netenroll-marketing-stage.XXXXXXXX)
CUTOVER=0; CONFIG=0; RESTARTED=0; PUBLISHED=0; ROLLBACK=''; BACKUP=''
cleanup(){
  rc=$?; trap - EXIT; set +e
  if ((rc != 0)); then
    say 'Rollout did not complete. Restoring changes if any were made.'
    if ((PUBLISHED)); then (umask 022; node "$STAGE/checkout/deploy/publish-marketing.mjs" --web-root "$WEB" --rollback "$ROLLBACK") || echo 'WARNING: static rollback needs manual attention!'; fi
    if ((CONFIG)); then cp -a "$BACKUP/nginx.conf" "$VHOST" && nginx -t && systemctl reload nginx || echo 'WARNING: nginx rollback needs manual attention!'; fi
    if ((CUTOVER)); then
      if [[ $(git -C "$REPO" rev-parse HEAD) == "$RELEASE" ]] && [[ -z $(git -C "$REPO" status --porcelain) ]]; then
        git -C "$REPO" reset --keep "$OLD" || echo 'WARNING: checkout rollback needs manual attention!'
        if ((RESTARTED)); then systemctl restart "$UNIT" && systemctl is-active --quiet "$UNIT" || echo 'WARNING: messaging rollback needs manual attention!'; fi
      else echo 'WARNING: checkout changed independently; refusing to overwrite it.'; fi
    fi
    [[ -z $BACKUP ]] || echo "Recovery backup: $BACKUP (database backup retained, not automatically restored)"
  fi
  if [[ -d $STAGE/checkout ]]; then git -C "$REPO" worktree remove --force "$STAGE/checkout" || true; fi
  rm -rf -- "$STAGE"
  exit "$rc"
}
trap cleanup EXIT
queue_empty(){
  python3 - "$DB" <<'PY'
import sqlite3,sys
con=sqlite3.connect('file:'+sys.argv[1]+'?mode=ro',uri=True,timeout=10)
counts=dict(con.execute("SELECT status,count(*) FROM messages WHERE status IN ('queued','sending') GROUP BY status"))
print('Overflow SMS queue: queued=%s sending=%s'%(counts.get('queued',0),counts.get('sending',0)))
if sum(counts.values()): sys.exit('Active or queued SMS present; no service restart performed.')
PY
}
verify_env(){
  python3 - "$1" "$DB" <<'PY'
import sys
with open('/proc/'+sys.argv[1]+'/environ','rb') as f:
    env=dict(v.split(b'=',1) for v in f.read().split(b'\0') if b'=' in v)
if env.get(b'SMS_DB_PATH',b'').decode()!=sys.argv[2]: sys.exit('Unexpected live database path.')
if not (env.get(b'DEMO_REQUEST_EMAIL') or env.get(b'RECRUITING_INQUIRY_EMAIL')):
    # Dotenv can load values from a local file after exec; verify key presence without printing values.
    from pathlib import Path
    p=Path('/opt/netenroll/messaging/.env')
    if not p.is_file() or not any(line.strip().startswith(('DEMO_REQUEST_EMAIL=','RECRUITING_INQUIRY_EMAIL=')) and line.partition('=')[2].strip().strip('"\'') for line in p.read_text().splitlines()):
        sys.exit('No demo/recruiting notification recipient configured. Not publishing a silent demo form.')
print('Live database path and notification configuration verified.')
PY
}
verify_env "$(systemctl show -p MainPID --value "$UNIT")"
queue_empty
say 'Fetching exact approved release (no live file changes)'
git -C "$REPO" fetch origin main
[[ $(git -C "$REPO" rev-parse FETCH_HEAD) == "$RELEASE" ]] || fail 'Main has changed since release approval.'
mapfile -t changed < <(git -C "$REPO" diff --name-only "$OLD" "$RELEASE" -- messaging/ | grep -v '^messaging/tests/' | sort)
[[ ${changed[*]} == 'messaging/database.js messaging/demo.js messaging/server.js' ]] || fail 'Unexpected messaging runtime changes.'
git -C "$REPO" worktree add --detach "$STAGE/checkout" "$RELEASE"
cd "$STAGE/checkout"
say 'Building and validating website away from production'
(
  umask 022
  npm --prefix apps/agency-planner ci --no-audit --no-fund
  npm --prefix apps/agency-planner run build
  npm --prefix apps/agency-planner test
  node tools/check-site.mjs
  node marketing/build-release.mjs
  node marketing/check-release.mjs
  node --test marketing/test-publish.mjs
)
for f in messaging/server.js messaging/database.js messaging/demo.js; do node --check "$f"; done
# Stage a precise vhost patch. Only these four locations may be added;
# certbot's HTTPS listener, existing routes, and all other config remain intact.
python3 - "$VHOST" deploy/nginx-site.conf "$STAGE/vhost.new" <<'PY'
from pathlib import Path
import sys,re
live,template,out=map(Path,sys.argv[1:])
a=live.read_text(); t=template.read_text()
markers=['location = /demo {','location = /insurance-calls {','location ^~ /assets/ {','location = /api/demo-request {']
blocks=[]
for mark in markers:
    if mark in a: continue
    match=re.search(r'^    '+re.escape(mark)+r'$.*?^    }$',t,re.M|re.S)
    if not match: sys.exit('Missing source route: '+mark)
    blocks.append(match.group())
anchor='    access_log /var/log/nginx/netenroll.access.log;'
if a.count(anchor)!=1: sys.exit('Expected exactly one website access-log anchor; refusing to change config.')
if 'ssl_certificate ' not in a or 'root /var/www/netenroll.com;' not in a: sys.exit('Unexpected live HTTPS vhost.')
if blocks: a=a.replace(anchor,'\n\n'.join(blocks)+'\n\n'+anchor,1)
out.write_text(a)
PY
say 'Backing up existing Overflow files and database'
BACKUP=$(mktemp -d "$ROOT/rollout-XXXXXXXX")
cp -a "$VHOST" "$BACKUP/nginx.conf"
python3 - "$DB" "$BACKUP/messaging.sqlite" <<'PY'
import sqlite3,sys
source=sqlite3.connect('file:'+sys.argv[1]+'?mode=ro',uri=True,timeout=10)
dest=sqlite3.connect(sys.argv[2]); source.backup(dest); dest.close(); source.close()
print('SQLite online backup complete (no live data changed).')
PY
# Make sure the original service has not begun a send while the release built.
queue_empty
[[ $(git -C "$REPO" rev-parse HEAD) == "$OLD" && -z $(git -C "$REPO" status --porcelain) ]] || fail 'Production checkout changed during build.'
say 'Activating only the additive Overflow demo handler'
git -C "$REPO" merge --ff-only "$RELEASE"
CUTOVER=1
queue_empty
RESTARTED=1
systemctl restart "$UNIT"
for attempt in $(seq 1 15); do
  if curl --max-time 3 -sS -o "$STAGE/demo-response.json" -w '%{http_code}' -X POST -H 'Content-Type: application/json' -d '{}' http://127.0.0.1:3100/api/demo-request > "$STAGE/demo-code" 2>/dev/null && [[ $(cat "$STAGE/demo-code") == 400 ]] && grep -qF 'agents is required' "$STAGE/demo-response.json"; then break; fi
  sleep 1
done
systemctl is-active --quiet "$UNIT"
[[ $(cat "$STAGE/demo-code") == 400 ]] && grep -qF 'agents is required' "$STAGE/demo-response.json" || fail 'New demo handler failed its harmless validation probe.'
curl --max-time 10 -fsS -o /dev/null http://127.0.0.1:3100/login
say 'Adding four website routes, preserving existing HTTPS configuration'
if ! cmp -s "$STAGE/vhost.new" "$VHOST"; then
  CONFIG=1
  cat "$STAGE/vhost.new" > "$VHOST"
  nginx -t
  systemctl reload nginx
fi
CURL=(curl --max-time 15 --resolve netenroll.com:443:127.0.0.1 -sS)
[[ $("${CURL[@]}" -o "$STAGE/proxy-response.json" -w '%{http_code}' -X POST -H 'Content-Type: application/json' -d '{}' https://netenroll.com/api/demo-request) == 400 ]] && grep -qF 'agents is required' "$STAGE/proxy-response.json" || fail 'HTTPS demo proxy failed its harmless validation probe.'
say 'Publishing the verified website (existing homepage backed up)'
(umask 022; node deploy/publish-marketing.mjs --web-root "$WEB") | tee "$STAGE/publish.log"
ROLLBACK=$(sed -n 's/^.*Rollback directory: //p' "$STAGE/publish.log" | tail -1)
[[ -d $ROLLBACK ]] || fail 'Publisher did not report a rollback directory.'
PUBLISHED=1
say 'Verifying public site and every retained route'
for path in / /demo /insurance-calls /aca-agent-recruiting /licensing-value /agency-planner/ /a2p-registration /terms /privacy /tcpa-compliance /assets/site.css /assets/site.js; do
  code=$("${CURL[@]}" -o /dev/null -w '%{http_code}' "https://netenroll.com$path")
  printf '%s %s\n' "$code" "$path"
  [[ $code == 200 ]] || fail "Unexpected response on $path: $code"
done
"${CURL[@]}" https://netenroll.com/ -o "$STAGE/served-home.html"
cmp "$STAGE/served-home.html" marketing/dist-release/index.html || fail 'Live homepage content differs from the verified release.'
systemctl is-active --quiet nginx && systemctl is-active --quiet "$UNIT"
say 'SUCCESS: NETENROLL V2 LIVE — no Hoppwhistle changes'
printf 'Release: %s\nWebsite rollback: %s\nDatabase/config backup: %s\n' "$RELEASE" "$ROLLBACK" "$BACKUP"
