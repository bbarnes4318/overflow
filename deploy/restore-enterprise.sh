#!/usr/bin/env bash
# The only deployment entry point for the recovered original design.
# Receives the exact commit to read without modifying the live checkout.
set -Eeuo pipefail
umask 022
repo=/opt/netenroll
web=/var/www/netenroll.com
backups=/var/backups/netenroll-marketing
release=${1:?Pass the verified release commit}
old=b25f36e1355ffc29caecd03674fbd2b31a9cc73f
prior=7f59e304058bb20d279899f856e86ac3e9a60824
[[ $(id -u) == 0 && $(hostname -s) == ubuntu-2gb-ash-3 ]] || { echo 'Wrong server or user; stopping'; exit 1; }
[[ $(git -C "$repo" remote get-url origin) =~ ^(git@github\.com:|ssh://git@github\.com/|https://github\.com/)bbarnes4318/overflow(\.git)?$ ]] || { echo 'Unexpected repository origin'; exit 1; }
[[ $release =~ ^[0-9a-f]{40}$ ]] && git -C "$repo" merge-base --is-ancestor "$prior" "$release"
systemctl is-active --quiet nginx && systemctl is-active --quiet netenroll-messaging
mkdir -p -m 700 "$backups"
exec 9>"$backups/.overflow-rollout.lock"
flock -n 9
stage=$(mktemp -d /tmp/netenroll-original.XXXXXXXX)
trap 'rm -rf -- "$stage"' EXIT
for side in old prior; do
  mkdir "$stage/$side"
  git -C "$repo" archive "${!side}" marketing messaging/demo.js messaging/package.json | tar -x -C "$stage/$side"
  node "$stage/$side/marketing/build.mjs"
  node "$stage/$side/marketing/check.mjs"
done
mkdir "$stage/release"
git -C "$repo" archive "$release" marketing/enterprise marketing/build-enterprise.mjs deploy/publish-enterprise.mjs | tar -x -C "$stage/release"
node "$stage/release/marketing/build-enterprise.mjs" "$stage/public"
node "$stage/release/deploy/publish-enterprise.mjs" "$stage/public" "$stage/old/marketing/dist" "$stage/prior/marketing/dist" "$web" "$backups"
systemctl is-active --quiet nginx && systemctl is-active --quiet netenroll-messaging
