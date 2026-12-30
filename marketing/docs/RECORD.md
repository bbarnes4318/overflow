# Build record

The owner rejected the first design (branch `claude/netenroll-enterprise-site`,
commit b7719c1). This is a new homepage and demo page. The ten inner pages of
the first design were removed; their copy is in that commit. They get rebuilt
in this design only after the owner approves the homepage.

## What was wrong with the first one

Flat dark slabs, small tables, a cartoon coach, and a headline that never said
what NetEnroll does.

## What this one does

| Decision | Reason |
| --- | --- |
| "Write more policies from the calls you already buy." | Says the benefit, and the line under it says what the product is |
| Three rendered scenes: monitor, laptop with headset, phone | Depth and scale that flat pictures can't give. Made in Blender from `tools/render`, so no stock photos and no licenses |
| Screens laid over the render in its own perspective | Text on the screens stays sharp. Change `tools/render/screens`, then run `comp.py` |
| Schibsted Grotesk | One family, open license |
| Purple and gold stay | The brief asks for them. Gold is the main action on dark grounds, and money |
| Live Floor shows campaign, call time and today's results | That is what the platform's floor shows. It does not show a live transcript, so neither does the site |
| Product links go to homepage sections | Until each product has its page |

## Checked

| Check | Result |
| --- | --- |
| Home at 1920, 1440, 1280, 1024, 768, 390; demo at 1440 and 390 | No sideways scroll |
| axe on both pages at 1440 and 390 | 0 violations. Automated only |
| Menu, call moments (click and arrow keys), brand switch, phone menu, form errors, server unreachable | Pass |
| `messaging` demo tests | 3 of 3 |
| `marketing/check.mjs` | Pass |

## Open

- No real customer, result or photograph of a person on the site.
- NetEnroll name: Netchex sells a benefits service called NetEnroll. Needs a trademark attorney.
- Nothing publishes this site. `deploy.sh` is unchanged.
