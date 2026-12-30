#!/usr/bin/env bash
# Publish the marketing site (seven pages and /assets/enterprise/) to netenroll.com.
# Run ON the server:  bash release-site.sh <commit on main>
# Static files only: no service restart, no nginx, database or checkout change.
# It refuses to overwrite a live file it does not recognize, backs up what it
# replaces, checks every page afterwards and restores the backup if one fails.
set -Eeuo pipefail
umask 022
repo=/opt/netenroll
web=/var/www/netenroll.com
backups=/var/backups/netenroll-marketing
release=${1:?Pass the release commit}
# What may be live now: the two V2 releases (they own /demo) and the restored
# enterprise design. Add the commit you released here when you release the next.
v2=(b25f36e1355ffc29caecd03674fbd2b31a9cc73f 7f59e304058bb20d279899f856e86ac3e9a60824)
enterprise=(67ae333526f2dfa0b823a438fdea811d07b5aae6)
[[ $(id -u) == 0 && $(hostname -s) == ubuntu-2gb-ash-3 ]] || { echo 'STOP: wrong server or user'; exit 1; }
[[ $(git -C "$repo" remote get-url origin) =~ ^(git@github\.com:|ssh://git@github\.com/|https://github\.com/)bbarnes4318/overflow(\.git)?$ ]] || { echo 'STOP: unexpected repository'; exit 1; }
[[ $release =~ ^[0-9a-f]{40}$ ]] && git -C "$repo" merge-base --is-ancestor "${enterprise[0]}" "$release" || { echo 'STOP: not a release of this site'; exit 1; }
systemctl is-active --quiet nginx && systemctl is-active --quiet netenroll-messaging || { echo 'STOP: nginx or messaging is not running'; exit 1; }
mkdir -p -m 700 "$backups"
exec 9>"$backups/.overflow-rollout.lock"
flock -n 9 || { echo 'STOP: another release is running'; exit 1; }
stage=$(mktemp -d /tmp/netenroll-site.XXXXXXXX)
trap 'rm -rf -- "$stage"' EXIT
known=()
for c in "${v2[@]}"; do
  mkdir "$stage/$c"
  git -C "$repo" archive "$c" marketing messaging/demo.js messaging/package.json | tar -x -C "$stage/$c"
  node "$stage/$c/marketing/build.mjs" >/dev/null
  known+=("$stage/$c/marketing/dist")
done
for c in "${enterprise[@]}"; do
  mkdir "$stage/$c"
  git -C "$repo" archive "$c" marketing messaging/demo.js messaging/package.json | tar -x -C "$stage/$c"
  node "$stage/$c/marketing/build-enterprise.mjs" "$stage/$c/public" >/dev/null
  known+=("$stage/$c/public")
done
mkdir "$stage/release"
git -C "$repo" archive "$release" marketing/enterprise marketing/build-enterprise.mjs messaging/demo.js messaging/package.json deploy/publish-enterprise.mjs | tar -x -C "$stage/release"
node "$stage/release/marketing/build-enterprise.mjs" "$stage/public"
node "$stage/release/deploy/publish-enterprise.mjs" "$stage/public" "$web" "$backups" "${known[@]}"
