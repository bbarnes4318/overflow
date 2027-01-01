# NetEnroll Handshake / Obsidian & Emerald marketing rebuild

## Purpose

The primary sales story is the commercial value of protecting the opening of
Final Expense CTV inbound calls and connecting acquisition, sales execution,
follow-up and production. The site does not promise an improvement in closing
rate, cost per application, carrier approval or insurance issuance.

The public Handshake description follows the owner's stated workflow: AI asks
the 15-minute quotation/application question; only an affirmative answer can
lead to a transfer; the prospect is then connected and introduced to a licensed
agent. A yes is willingness to proceed, not evidence of insurance eligibility,
consent to additional contact, or an application or sale.

**Release gate:** The general voice engine supports inbound calls, dynamic
routing, pre-transfer messages and human handoff. Its general call-transfer
documentation describes a blind transfer, not a three-way introduction. The
specific configured production Handshake workflow was not accessible in this
review. Confirm in an authorized isolated end-to-end test that it gates on an
affirmative response, resolves an eligible licensed agent and executes the
stated introduction. Do not market a three-way attended transfer or automatic
context sharing without confirming those capabilities. Do not use live callers
or production data in visual or automated QA.

## Changes

- Rebuilt home and inbound-call narratives with readable, original CSS/HTML
  workflow visuals; removed photo concepts and simulated customer metrics
  from the new home and role illustrations.
- New colors: Obsidian #101916, deep green #173C32, emerald #16856B, mint
  #B9D8CB, porcelain #F5F7F3. Accessible primary action #126C53; dark variant
  bright emerald #50C9A4. Recolored the existing vector wordmark artwork and
  favicon instead of replacing the brand geometry.
- Redesigned six dedicated product pages' headlines, hero workflow art and
  primary CTA, retaining all 15 platform module descriptions. Added the
  owner-specified Handshake narrative and documented enabled AI voice workflow
  options (lead qualification and callback recovery).
- Kept 16 generated marketing routes, legacy resource paths and product-specific
  demo inquiry routing. Marketed CTV availability as campaign-dependent;
  did not change pricing, legal copy, forms, provider configs or applications.
- Existing utility pages inherit the new brand skin; the planner theme changes
  only visual brand tokens, not calculation logic or chart series semantics.
- New typography-led social cards; no generated human photos.
- Clarified the Handshake with an illustrative introduction that establishes the
  licensed producer’s role and communicates the caller’s confirmed readiness.
- Demonstrated applicant-informed re-quoting: carrier order, premium and review
  status can change when health and medication details are added. The comparison
  uses fictional carriers and rates; it is not an insurance quote.
- Morgan's illustrative sales coaching focuses on handling a premium objection
  and understanding the prospect’s goals rather than answering a medical question.
- These are website communication changes, not modifications to the video,
  audio, voice-engine configuration, live coaching engine or quote runtime.

## Verification in development

- PASS: node marketing/build-enterprise.mjs <stage> (16 HTML pages).
- PASS: node --test marketing/test-handshake-marketing.mjs marketing/test-product-inquiry.mjs
  (six tests including a mocked demo notification; no actual email sent).
- PASS: parsed generated pages and checked local links, fragments, asset paths
  and duplicate IDs; the retained live service paths were treated as known,
  separately generated routes.
- PASS: syntax checks on changed JavaScript modules.
- UNVERIFIED: full build-release.mjs and check-release.mjs, planner build,
  and repository-integrated verification. Direct checkout access failed; the
  targeted sources were obtained through the GitHub connector.
- BLOCKED: existing browser acceptance suite could not launch because
  Chromium's executable was missing in the execution environment. Desktop,
  tablet, mobile layout and actual browser form submission remain unverified.
- UNVERIFIED: live production deployment, notification recipient configuration,
  Handshake telephony behavior, and real conversion impact.

Do not merge or deploy merely because static checks pass. Run the existing
full-release command sequence in marketing/README.md and the browser suite,
review screenshots at 1440, 820, and 390px, verify the live commercial offering
and notification configuration, and obtain the owner's approval before
publishing. No production system was changed by this marketing work.

## Enterprise AI software presentation refinement

- Replaced the prototype home narrative with a compact business-first acquisition,
  conversion and optimization story. No staged office photography or generated people.
- Introduced an original conceptual AI handoff render (television response, AI
  processing, licensed producer) with accessible live text identifying each stage.
- Designed readable, product-specific handoff, quotation, coaching and production
  components. The quote comparison includes a keyboard-operable selection of two
  clearly fictional profiles. Morgan's example focuses on actual sales skills.
- Reworked hero and supporting copy across the six product pages, inbound calls,
  performance, platform and solutions. Product interface representations remain
  clearly illustrative, not screenshots or claims of actual customer performance.
- Retained all routes, app logic, demo inquiry API and commercial/legal content.
- Focused generator and static tests pass; full release validation and real
  browser acceptance must be completed before publication. No telephony, quote
  logic, coaching, or production data has been changed in this website revision.
