# NetEnroll enterprise product release — V4

## Review the pages

Full-page Chromium screenshots at 1440 × 900 (desktop) and 390 × 844 (mobile), captured from the complete static release, not design comps:

| Page | Desktop | Mobile |
|---|---|---|
| Homepage | [Desktop](home-desktop.jpg) | [Mobile](home-mobile.jpg) |
| Platform | [Desktop](platform-desktop.jpg) | [Mobile](platform-mobile.jpg) |
| Live Calls | [Desktop](live-calls-desktop.jpg) | [Mobile](live-calls-mobile.jpg) |
| Producer Desk | [Desktop](producer-desk-desktop.jpg) | [Mobile](producer-desk-mobile.jpg) |
| Insurance CRM | [Desktop](crm-desktop.jpg) | [Mobile](crm-mobile.jpg) |
| Connect | [Desktop](connect-desktop.jpg) | [Mobile](connect-mobile.jpg) |
| Quote | [Desktop](quote-desktop.jpg) | [Mobile](quote-mobile.jpg) |
| Policy Center | [Desktop](policy-center-desktop.jpg) | [Mobile](policy-center-mobile.jpg) |
| Commercial preview | [Desktop](ctv-preview-desktop.jpg) | [Mobile](ctv-preview-mobile.jpg) |

## Design decisions

The established wordmark is kept. Graphite, warm porcelain, restrained gold and muted product accents replace the purple-dominant presentation. Product pages use readable, purpose-built HTML illustrations; no live controls or customer data. The platform visual connects the acquisition-to-policy workflow and CRM; other nine product offerings retain their existing platform anchors. Global product navigation is a native disclosure menu, with keyboard and mobile navigation. Direct product links replace homepage anchor-only destinations. Existing pages retain their content and routes.

Design references (principles only; no copied assets or layouts): Stripe Payments' benefit-led content and product demonstrations; Workday's unified platform/individual product structure; The Trade Desk's plain-language CTV explanation; SAP's process framing; Bloomberg's readable context-rich product visuals. Existing NetEnroll design assets and typography are retained. Design decisions are not represented as measured conversion lift.

## Product evidence and claim limitations

Verified against the white-label platform source (public site does not expose internal repository names):

- Live Calls: agent Opportunities page / live-call ledger; campaign management view; calls ledger and destination configuration. The marketing site's existing commercial CTV offer is the source for the CTV acquisition description. Actual approved TV ad video is not in the current website repository. The `/ctv-preview` route therefore explicitly states that footage is not published and offers a commercial-example request. Add approved footage only, with rights and actual source provenance.
- Producer Desk: sales-workspace page and components (customer pane, work queue, day pane, phone integration); sales-script and follow-up routes.
- CRM: insurance-leads/customer directory, lead-stage options, follow-up workspace, activity and communication history.
- Connect: phone page incl. caller ID, status/readiness, dial pad, recent calls; voicemail page; messaging and calls/recordings routes. SMS, calling features and recording depend on configured services and permissions.
- Quote: quote workspace, plan comparison, applicant summary, condition and drug lookups, catalog and eligibility information. Carrier/product examples are based on application-carrier mappings in the FEX engine. Displayed premiums are fictional, explicitly marked as illustrative and not carrier rates or eligibility results. Live appointment, product availability and underwriting decisions are not verified.
- Policy Center: application workspace, agent applications, submitted ledger, carrier import, policy case detail, needs-attention/requirements/decision/issued/in-force queues. Application logging is not a claim of universal electronic carrier submission.

Do not represent implementation code as evidence that every feature is enabled for every customer. No invented prices, revenue, conversion, performance or carrier approval guarantees. All visuals contain fictional examples, not real customer data or actual carrier quotes.

## Verification

- Release build and static checker: 16 enterprise pages, 24 public HTML pages including retained routes, 1,089 local route/asset references. Unique product metadata/social cards. Exact legal main content, recruiting/A2P forms and scripts, legacy licensing data, gated CPA model, external portal and demo contract retained.
- Browser acceptance: 48 route/viewport passes at 1440, 820 and 390 widths. All six product inquiry links, form invalid/rejected/success flows, tab and escape menu behavior, home visual tabs, CTV preview navigation; zero page errors, no horizontal overflow.
- Visual inspection: all new pages reviewed at desktop and mobile; CRM grid collision corrected. Additional QA checked illustrative panel clipping.
- Local resource transfer: approximately 114–132 KB per reviewed page (browser navigation and loaded resources, uncompressed local preview); no external dependencies. Local load measurements were 16–39 ms. These are local measurements, not production Core Web Vitals.
- Product inquiry test runs the real demo handler with isolated in-memory DB and mock mail adapter. Product attribution is prepended to the existing notes field, shown to the visitor, length-limited, and persisted through the existing endpoint. No production email was sent and no production recipient was verified.
- Static-only publish/rollback test preserves unrelated files and refuses to roll back over newer edits.
- Full WCAG certification and live delivery verification are not claimed; manual keyboard, focus, headings/ARIA references, responsive layout and browser interaction checks were performed.

## Deployment

Build/verify from a detached worktree of the reviewed commit, following the existing static publisher. The new public asset prefix `/assets/enterprise-v4/` avoids stale V3 CSS/JS cached by nginx; the source files remain in `enterprise-v3/` to preserve the existing project structure. The publisher writes only public static files with an exact rollback backup; no service restart, database or infrastructure change. Run `node --test marketing/test-product-inquiry.mjs marketing/test-publish.mjs` as an additional gate.

Before publication, confirm production notification configuration using a presence-only check (never print credentials or addresses), and confirm that a separately maintained commercial-preview page is not being replaced unintentionally. If approved CTV content exists outside this repo, integrate those assets first. Once authorized, perform a controlled real demo test and confirm receipt of the notification. A successful API response alone only proves storage, not mail delivery.

To regenerate screenshots, run the release preview then `node marketing/capture-product-pages.cjs`. To regenerate product-specific meta images, run `node marketing/generate-product-social.cjs` and rebuild the release. Playwright/Chromium are optional development-only tools.
