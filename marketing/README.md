# netenroll.com

The public site. Every page is built from `marketing/site` into plain HTML, CSS
and JavaScript, with no framework.

| file | what is in it |
| --- | --- |
| `site/facts.mjs` | phone, address, menu, footer links, and where old addresses forward |
| `site/p/*.mjs` | the pages, one file per family: words, pictures and the styles only they use |
| `site/p/home.js`, `site/p/demo.js` | the opening artwork and call playback; the demo form |
| `site/lib.mjs`, `site/engrave.mjs` | small shared pieces; the engraved seal and edge |
| `site/ui.mjs` | the designed product pictures |
| `site/data.mjs` | the example call, coaching clip and quote prices |
| `site/site.css.mjs`, `site/site.js` | shared styles and behaviour |
| `site/chrome.css`, `site/chrome.js` | header, menu and footer, shared with every page |
| `site/media` | call recording, coaching clip, film, carrier logos |

Brand: Cobalt Ember. Cobalt `#2B3BFF` is the brand and the button on light, ember
`#FFB48F` is the button on dark and marks what needs attention, `#070A26` is the
dark field. Ember is never text on a light ground. Type: Inter Tight for headlines,
Inter for the rest (SIL Open Font License, included). A recorded call's sound wave
winds into the opening artwork. The living room, the desk and the sales floor are
original renders.

The product pictures in `site/ui.mjs` are designed, with example data. They show
what NetEnroll does. They are not captures of the app.

`build-release.mjs` also brings in the pages that keep their own content: agent
recruiting, A2P registration, the state license tool, the agency planner and the
legal documents. They get the shared header, footer and colours. Their forms,
scripts and legal text are not changed, and `check-release.mjs` fails if they are.

## Build, check, look

```bash
npm --prefix apps/agency-planner ci && npm --prefix apps/agency-planner run build
node marketing/build-release.mjs
node marketing/check-release.mjs
node --test marketing/test-publish.mjs
node marketing/serve.mjs            # http://localhost:4180
```

## Publish

On the web server:

```bash
cd /opt/netenroll && git fetch origin main && git show FETCH_HEAD:deploy/go-live.sh > /root/go-live.sh && bash /root/go-live.sh main
```

That builds and checks the branch, then runs `deploy/publish-marketing.mjs`. It backs
up every file it replaces, leaves unrelated files alone, does not touch
the messaging app and prints the folder to use for a rollback, run from the release
folder it names at the end:

```bash
node deploy/publish-marketing.mjs --web-root /var/www/netenroll.com --rollback <that folder>
```

`/demo` posts to `/api/demo-request` in the messaging app. The choices on the
form have to match `messaging/demo.js`; the check compares them.

## Example content

Dorothy, Marcus, Harbor Life, the publishers and the amounts are made up. The
quote prices are real results from the NetEnroll quote engine for the profile
described in `site/data.mjs`. Film music: "Pursuit" by Scott Buckley, CC BY 4.0,
credited in the footer.
