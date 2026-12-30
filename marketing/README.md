# NetEnroll marketing site

The live site is `marketing/enterprise`: home, platform, coaching, three
audience pages and `/demo`. Words and layout are in `source/site.mjs`, product
pictures in `source/panels.mjs`, plus one stylesheet and one script.

```sh
node marketing/build-enterprise.mjs /tmp/site   # build
node --test marketing/test-enterprise.mjs       # pages, links, release and rollback
```

Release: run `deploy/release-site.sh <commit>` on the server. It changes only
those pages and `/assets/enterprise/`.

**`deploy.sh` still publishes the older V2 homepage below.** Running it would
replace this site's home and demo pages.

---

# NetEnroll V2 marketing site and retained public services

This integration uses the approved V2 homepage and demonstration request page
from `claude/netenroll-site-v2` without substituting another redesign. It adds
a Services menu and links to the existing public utilities, account and legal
destinations. Direct Final Expense CTV inbound calls are separate from the
original pay-per-application offer. No CTV price or availability is invented.

## Build and review

From the repo root, on Node 22.12+ (or the compatible installed Node version):

```sh
npm --prefix apps/agency-planner ci
npm --prefix apps/agency-planner run build
npm --prefix apps/agency-planner test
npm --prefix messaging ci
npm --prefix messaging run check
node tools/check-site.mjs
node marketing/build-release.mjs
node marketing/check-release.mjs
node --test marketing/test-publish.mjs
node marketing/serve.mjs --release
```

Visit `http://localhost:4180` on the same host. The full ready-to-publish
directory is `marketing/dist-release`; `marketing/dist` remains the V2-only
preview. The original root index HTML is a preserved source, now emitted as
`insurance-calls.html`. The public homepage uses V2; the legacy homepage's
program terms and rates are preserved in the retained route. The homepage
`/#pricing` remains a real section. Historic cost/FAQ/how-it-works bookmarks
redirect to the detailed insurance calls page. The retained page style skin
is deliberately separate from V2's CSS and the legacy scripts.

## Launch and rollback

**Do not publish blindly.** The new demo form depends on the V2 branch's
additive `POST /api/demo-request` endpoint in the messaging service. It
inserts a separate platform-owned table, with no changes to messaging routes,
tenant data or sending policy. Confirm inquiry notifications are configured
(`DEMO_REQUEST_EMAIL` or the existing `RECRUITING_INQUIRY_EMAIL`); test on a
disposable database before touching production. The existing full
`deploy.sh` intentionally restarts the messaging service, so schedule that
operation for a suitable maintenance window if the endpoint is not installed
yet. It now builds the entire public release before touching the web root;
it checks the backend endpoint and nginx and publishes static files last.
The production vhost must retain its certbot TLS config; the script splices in
only missing location blocks and backs up the vhost outside the web root.

After the backend and nginx have been independently verified, a static-only
rollout on the authorized production host can be run without restarting any
service:

```sh
node marketing/check-release.mjs
node deploy/publish-marketing.mjs --web-root /var/www/netenroll.com
```

The publisher installs only release files. It leaves unrelated files and
databases untouched, publishes assets first and the new homepage last, and
backs up every replaced file under `/var/backups/netenroll-marketing`, outside
the public web root. It prints the exact rollback directory. Roll back using
that exact path:

```sh
node deploy/publish-marketing.mjs --web-root /var/www/netenroll.com --rollback /var/backups/netenroll-marketing/RELEASE_BACKUP_DIRECTORY
```

It will refuse to roll back over a newer or independently changed file.
This restores public files only; it does not revert the messaging app or
nginx configuration. Keep the additive demo table when rolling back the
backend to avoid destroying submitted requests.

Verify all requested URLs after launch, the protected route, the external
agent portal navigation, media, planner controls and form validation.
Do not send test inquiries to real clients or purchase anything. Check visual
desktop/mobile layouts in the actual deployment and confirm a controlled
demo submission reaches the operator. The original legal bodies, inquiry
form logic and fee data are checked byte-for-byte.

## Known launch review

The existing homepage and legal terms have historically disagreed about the
Medicare program rate. This integration does not alter existing offer rates
or legal terms. Confirm the current rate with the commercial owner before
going live; do not infer a new rate. Production access and browser visual QA
are separate from the local build/test checks.
