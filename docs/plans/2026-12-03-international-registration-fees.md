# International Registration Fees Implementation Plan

**Goal:** Apply the organizer-supplied four-category fee table and international payment note to the SCI 2027 website.

**Architecture:** Update only the shared registration fee data and its homepage rendering. Retain the established navy-and-gold table style, use full available width for five columns, and keep horizontal scrolling contained within the table on smaller screens. The publication-fee summary must agree with the revised matrix.

**Tech Stack:** React, TypeScript, Tailwind, Vitest.

## Task 1: Test the requested contract before implementation

Modify `client/src/data/sci2027Content.test.ts` to expect:
- Four audience categories, including `Prof. & Faculty / Researchers / Non-academic participants` and `International participants*`.
- A fourth amount of `USD 300` in each of the three existing rows, with all nine existing domestic cells unchanged.
- Exact note: `International participants pay the equivalent of USD 300 in Egyptian pounds, at the Central Bank of Egypt exchange rate on the day of payment.`
- A publication summary using the expanded category and international amount.
- A mixed-currency table caption, a linked descriptive footnote, and a focusable horizontally scrollable table region.

Run `pnpm exec vitest run client/src/data/sci2027Content.test.ts` and confirm meaningful expected RED failures.

## Task 2: Implement the supplied values

Modify `client/src/data/sci2027Content.ts`: description, audience categories, three amount arrays, new international-payment note and publication summary. Do not calculate or hard-code any exchange rate.

Modify only the registration table region in `client/src/pages/Sci2027Home.tsx`: fit the enlarged table to the available section width, update the caption, preserve column/row header semantics, and render the footnote directly below the table with an asterisk matching the international header. Keep the existing EGP fees, add-ons, GJSR acceptance condition, bank/account details, receipt instructions, official contacts and form URLs unchanged.

## Task 3: Verify and checkpoint

Run `pnpm test`, `pnpm check`, `pnpm build`, and `git diff --check`. Verify all header and row values, footnote and table-only horizontal scrolling at desktop/tablet/mobile widths. Visually review desktop and mobile registration sections. Independently compare source changes against baseline `e2506ecd` and verify preservation. Save a checkpoint before handover; public deployment status is checked separately.

No external forms/PDFs, archived records, database, mailbox or DNS modifications are in scope. Historical TODOs must not be executed.

## Verification evidence

Pending.

### Completed verification — 3 December 2026

- Expected RED: three failures specifically for the missing international column, missing note and outdated publication summary; 46 other content tests passed.
- GREEN: all 166 tests across eight files passed, including 49 central-content tests.
- TypeScript, production build and `git diff --check` passed. Existing package-manager and bundle-size warnings remain outside scope.
- Runtime browser checks at 1440, 1024, 768 and 375 pixels verified all five headers, all three rows and twelve price/availability cells, exact international note, associated table description and focusable scroll region.
- No page overflow at any tested width. The table fits without horizontal scrolling at 1440 and 1024; table-only scrolling exposes all USD 300 cells at 768 and 375 (rightward scroll positions 197 and 574 pixels).
- Desktop visual review confirmed the entire five-column table, exact note and unchanged add-on/payment cards. A 375-pixel iframe visual review confirmed the international column and full note are readable after table scrolling. Temporary browser QA iframe is removed after review.
- Exact object comparison against baseline e2506ecd confirmed all central content outside registrationFees.description, audienceGroups, options, internationalPaymentNote and publicationOption.feeSummary remains unchanged.
- Independent read-only review found no concrete issue; existing domestic amounts, journal-acceptance condition, bank/account, receipt requirements, official contacts, dates, workshop details and form URLs preserved. Only two production files and their existing test file changed, plus this plan.
- No exchange rate was fetched, calculated or hard-coded. No emails sent, forms submitted, external PDFs/forms edited, records changed, or DNS/mailbox actions performed.

Checkpoint/publication state is reported by the website tools separately; this record does not assert deployment of the new fees.
