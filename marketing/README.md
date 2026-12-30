# NetEnroll marketing site

The new public site: 2 pages so far, no dependencies, no framework. It lives beside
the current site and does not replace it. Nothing in `deploy.sh` publishes this
folder yet, so merging it changes nothing on netenroll.com.

```
node marketing/build.mjs     # writes marketing/dist
node marketing/check.mjs     # links, titles, ids, structured data, banned words
node marketing/serve.mjs     # http://localhost:4180
```

To try the demo form end to end, run the messaging app on port 3100 as well.
`node marketing/build.mjs --relative` writes a copy that opens from any folder.

| Where                 | What                                                                 |
| --------------------- | -------------------------------------------------------------------- |
| `src/site.mjs`        | product names, one-line descriptions, addresses. Rename things here  |
| `src/styles/1-base.css` | colors, type, header, footer. Every color is a token at the top    |
| `src/visuals/`        | the product pictures. Totals are computed and checked when it builds |
| `src/pages/`          | one file for each page, with its copy                                |
| `../messaging/demo.js` | the demo form's choices and `POST /api/demo-request`                |

Decisions, evidence and open items: [docs/STRATEGY.md](docs/STRATEGY.md) and
[docs/RECORD.md](docs/RECORD.md).
