# CBE Exchange-Rate Link Implementation Plan

**Goal:** Add a direct official Central Bank of Egypt exchange-rate reference below the international registration fee table, without changing fees or introducing a non-official converter.

**Architecture:** Add a two-field `exchangeRateReference` object to `registrationFees` in the central content module and render a safe external link immediately after the existing international payment note in the homepage. Preserve the established navy-and-gold design.

**Tech Stack:** React, TypeScript, Tailwind, Vitest.

## Verified source

Official page: https://www.cbe.org.eg/en/economic-research/statistics/cbe-exchange-rates

Search and page extraction on 3 December 2026 confirm the title `CBE Exchange Rates`, description `CBE Official Exchange rates and prices are expressed in pounds`, USD buy/sell entries and a dated rate table. Use this official CBE page, not the distinct average-client exchange-rate page. Do not copy or hard-code rates, pick a buy/sell rate, or calculate a registration amount.

## Test-first steps

1. Add a regression in `client/src/data/sci2027Content.test.ts` expecting the verified URL and label `View official CBE exchange rates`, safe new-tab attributes, and placement after the international note and before add-on cards.
2. Run `pnpm exec vitest run client/src/data/sci2027Content.test.ts`; confirm expected RED from the missing reference.
3. Add the reference in `client/src/data/sci2027Content.ts`; render it in `client/src/pages/Sci2027Home.tsx` using `target="_blank"`, `rel="noopener noreferrer"`, visible keyboard focus and an accessible new-tab description.
4. Run full tests, TypeScript, build and whitespace checks. Verify desktop/mobile placement, URL, focus and absence of page overflow. Open the link and verify the official destination. Independently verify all pre-existing content and files are preserved.
5. Save a checkpoint before delivery. Publication is handled separately through the website panel.

Only these three files plus this plan may change. No converter, data polling, rates, payment values, form/PDF edits, database, email, mailbox or DNS changes are in scope. Historical TODOs remain out of scope.

## Verification

Pending execution.

### Completed verification — 3 December 2026

The regression first failed because the reference object was missing; 49 other content tests passed. After the additive implementation, all 167 tests across eight files passed, as did TypeScript, the production build and `git diff --check`. Existing package-manager and bundle-size warnings remain outside scope.

Browser checks at 1280 and 375 pixels verified the exact label and official URL, placement directly after the unchanged international-payment note, `target="_blank"`, `rel="noopener noreferrer"`, keyboard focus and no link or page overflow. Desktop visual inspection confirmed the expected placement and unchanged fee/add-on/payment content.

Clicking the actual new link opened a new tab, but the CBE site returned HTTP 403 in the test browser. Its official URL and published page content were independently verified through search and successful page extraction, including the `CBE Official Exchange rates` heading and USD entries. Do not claim successful rendered access to the CBE page in this browser or speculate about the restriction's cause. The official direct link is retained, with the access limitation disclosed to the user; no unofficial rate feed or converter is introduced.

Exact object comparison against baseline `dec6a938` showed every pre-existing central-content value unchanged; the only addition is `registrationFees.exchangeRateReference`. Independent read-only review found no concrete code issue. Only the additive reference, one homepage anchor, one regression and this plan changed. No fees/rates recalculated, forms submitted, messages sent, external forms/PDFs edited, database records changed, or DNS/mailbox actions performed.
