# Build record

## Design

| Decision | Reason |
| --- | --- |
| Midnight aubergine, restrained purple, muted gold | The brief's direction. Kept near-black and matte because Rippling already owns bright aubergine with orange-gold, and AgentTech uses lilac gradients |
| Gold means money that came back, or the one main action on a dark ground | Keeps it from becoming decoration |
| New mark: an N whose right stem climbs past the left | Spend comes down, return goes up. Drawn from the site's typeface |
| Mona Sans, slightly widened for headlines | One family, one 98 KB file, open license |
| Product pictures are HTML | Sharp at any size, readable on a phone, text a screen reader can reach |
| One interaction pattern: choose one, see it | Lead sources, the hundred calls, call steps, brands |
| The coach is an illustration | The real one is a licensed video service, and no real likeness should be implied |

References looked at in a browser: Rippling, Gong, AgentTech. Others came from
search and general knowledge: Ramp's site can't be opened by the tool used.
The rejected ChatGPT site is behind a sign-in and was not opened, so this
palette was compared with the brief and the earlier brand work, not with it.

## Checked

| Check | Result |
| --- | --- |
| 12 pages at 1920, 1440, 1280, 1024, 768 and 390 | No sideways scroll at any width |
| Read closely | All 12 at 1440 and 390; home at every width |
| axe (WCAG 2.2 A and AA, best practice), 12 pages at 1440 and 390 | 0 violations. Automated only: no one has used it with a screen reader |
| Keyboard: skip link, menus, Escape, arrow keys in pictures | Pass |
| Demo form: empty, corrected, server unreachable, stored | Pass, against the real messaging server and a throwaway database |
| `messaging` demo tests | 3 of 3. The existing inquiry and A2P tests also pass |
| `marketing/check.mjs`, `tools/check-site.mjs` | Pass |
| Home page | 7 requests, no layout shift. Speed measured on a local server only |

## Score

A judgement, not a measurement.

| Area | Score | What holds it back |
| --- | --- | --- |
| Commercial positioning | 14/15 | Untested on real owners |
| Copywriting | 17/20 | No customer voice or result anywhere |
| Hero | 14/15 | The headline is a promise the visitor has to scroll to see argued |
| Brand identity | 9/10 | The NetEnroll name has an unresolved conflict |
| Product visualization | 14/15 | The coach drawing is the weakest picture |
| Interface design | 9/10 | Some pages close the same way |
| Experience | 8/10 | Requests are followed up by a person; no self-scheduling |
| Technical | 5/5 | |
| **Total** | **90/100** | |

## Open before launch

1. **Approval of the site.** Nothing is published until then.
2. **Publishing step.** `deploy.sh` still publishes the current site. Switching
   it over, with redirects for the current pages, is a separate change.
3. **Where demo requests go.** The server emails `DEMO_REQUEST_EMAIL`, or the
   existing inquiry address if that isn't set. Requests are stored either way.
4. **AI video coach.** Off by default, and its test with a person on camera is
   still listed as not done. Finish that, or take it off three pages.
5. **The NetEnroll name.** See STRATEGY.md.
6. **Current offers.** Pay-per-application, CTV calls and agent recruiting are
   not on this site. Their pages are untouched.
7. **Proof.** One named customer with one real number would do more for this
   site than any further design work.
