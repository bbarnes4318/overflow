# NetEnroll V5 — visual review

This revision replaces the marketing presentation, not the operational insurance application. It preserves the public service routes, forms, legal text, gated content and deployment rollback contract.

## Review actual browser renders

| Page | Desktop | Mobile |
|---|---|---|
| Home | [View](home-desktop.jpg) | [View](home-mobile.jpg) |
| Platform | [View](platform-desktop.jpg) | [View](platform-mobile.jpg) |
| Live Calls | [View](live-calls-desktop.jpg) | [View](live-calls-mobile.jpg) |
| Producer Desk | [View](producer-desk-desktop.jpg) | [View](producer-desk-mobile.jpg) |
| Insurance CRM | [View](crm-desktop.jpg) | [View](crm-mobile.jpg) |
| Connect | [View](connect-desktop.jpg) | [View](connect-mobile.jpg) |
| Quote | [View](quote-desktop.jpg) | [View](quote-mobile.jpg) |
| Policy Center | [View](policy-center-desktop.jpg) | [View](policy-center-mobile.jpg) |
| Performance | [View](performance-desktop.jpg) | [View](performance-mobile.jpg) |
| Demo | [View](demo-desktop.jpg) | [View](demo-mobile.jpg) |
| CTV preview | [View](ctv-preview-desktop.jpg) | [View](ctv-preview-mobile.jpg) |

The editorial photographs are generated illustrations, not clients. All workflow visuals use illustrative data. No commercial footage is represented as a verified live publisher advertisement.

## Checks performed

- Agency planner: production build, 58 tests passing.
- Legacy site check and release build: 24 HTML pages, 1,045 local routes/assets checked. Retained legal bodies, A2P and recruiting form contracts, licensing data, service routes and gated page verified.
- Product inquiry adapter and safe publishing/rollback tests passed.
- Browser acceptance: 16 marketing URLs at 1440, 820 and 390px (48 route/view combinations). Responsive width, keyboard navigation, product deep links, tab selection, mock inquiry validation, success and failure behavior.
- Visual captures: 11 URLs at three widths; checked for loaded images and page-level horizontal overflow. Desktop and mobile full-page renders above.
- No production email sent or production server modified. Verify SMTP and live server behavior during deployment.

## Preview locally

```sh
npm --prefix apps/agency-planner ci
npm --prefix apps/agency-planner run build
node marketing/build-release.mjs
node marketing/serve.mjs --release
```

Open http://127.0.0.1:4180. To recapture the review, run `node marketing/capture-v5.cjs` with Playwright installed (or `PLAYWRIGHT_MODULE` and `CHROMIUM_PATH` set). Rebuild the release after regenerating social images.
