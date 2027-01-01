#!/usr/bin/env bash
# Put the marketing site live. Run on the web server:
#   bash go-live.sh [branch]        default: main
# Builds and checks the branch in its own folder, then publishes only the static
# files. Does not touch the messaging app. The publisher backs up every file it
# replaces and prints the folder to roll back to.
set -eE
trap 'echo "STOP: the step above failed. If no Rollback directory was printed, the live site was not changed."' ERR
BRANCH="${1:-main}"
[ "$(hostname -s)" = ubuntu-2gb-ash-3 ] || { echo "STOP: this is not the netenroll.com server"; exit 1; }
cd /opt/netenroll
git fetch origin "$BRANCH" </dev/null
COMMIT=$(git rev-parse FETCH_HEAD)
WORK=$(mktemp -d /opt/netenroll-site-XXXXXX)
git worktree add --detach "$WORK" "$COMMIT" </dev/null
cd "$WORK"
npm --prefix apps/agency-planner ci </dev/null
npm --prefix apps/agency-planner run build </dev/null
node marketing/build-release.mjs </dev/null
node marketing/check-release.mjs </dev/null
node --test marketing/test-publish.mjs </dev/null
nginx -t </dev/null
node deploy/publish-marketing.mjs --web-root /var/www/netenroll.com </dev/null
LIVE=$(mktemp)
curl -fsS https://netenroll.com/ -o "$LIVE" </dev/null
cmp -s "$LIVE" marketing/dist-release/index.html || { echo "STOP: published, but netenroll.com is not serving the new homepage"; exit 1; }
echo ">>> LIVE: netenroll.com is on ${COMMIT:0:7}. Release folder: $WORK"
