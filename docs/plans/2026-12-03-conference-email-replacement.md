# SCI 2027 Conference Email Replacement Implementation Plan

> Execute this focused change test-first in the current project.

**Goal:** Replace `sci2027@sci.cu.edu.eg` with `sciconf2027@sci.cu.edu.eg` in all current SCI 2027 website contact displays and email actions, retaining `cou@sci.cu.edu.eg`.

**Architecture:** The official address array in `client/src/data/sci2027Content.ts` supplies the shared footer, sponsorship prospectus links and payment-proof link. Change only the second address in that array; do not edit rendering, archived records, external forms, PDFs, mailbox settings or DNS.

**Tech Stack:** React, TypeScript, Vite, Vitest.

## Task 1: Update regression expectations before implementation

Modify the expected email arrays/recipient string in:
- `client/src/data/sci2027ApprovedUpdates.test.ts`
- `client/src/data/sci2027Content.test.ts`
- `client/src/data/sci2027VisualMerge.test.ts`

Add a retired-address absence assertion to the existing central destination test. Run `pnpm exec vitest run client/src/data/sci2027ApprovedUpdates.test.ts client/src/data/sci2027Content.test.ts client/src/data/sci2027VisualMerge.test.ts` and confirm failures specifically report the old address instead of the requested new one.

## Task 2: Apply the minimal replacement

Modify `SCI2027_OFFICIAL_EMAILS` in `client/src/data/sci2027Content.ts` to:

```typescript
const SCI2027_OFFICIAL_EMAILS = ["cou@sci.cu.edu.eg", "sciconf2027@sci.cu.edu.eg"] as const;
```

## Task 3: Verify and save

Run the full `pnpm test`, `pnpm check`, `pnpm build` and `git diff --check`. Confirm the content-source diff consists of exactly the requested single address replacement. Verify rendered footer, payment link and sponsorship links on desktop/mobile without sending messages or submitting forms. Save a website checkpoint after verification. Publication follows the project's supported WebDev UI/auto-publication configuration; do not claim the public site changed without checking it.

## Scope exclusions

Do not execute historical TODOs or rewrite historical plans. Do not change the other official email, workshop information, registration forms, prices, dates, archive, assets, backend, database or DNS. No mailbox creation or deliverability test is requested.

## Verification evidence — 3 December 2026

- Expected RED: five failures across three test files, all specifically showing the retired address instead of the requested replacement; 56 other tests passed.
- GREEN: all 165 tests across eight files passed.
- `pnpm check`: TypeScript passed.
- `pnpm build`: production build passed. Existing package-manager configuration and bundle-size warnings remain outside scope.
- `git diff --check`: passed.
- Exact source comparison against baseline `ca9fdc6`: central production content is byte-identical except the single requested address replacement.
- Browser homepage check: footer displays both intended addresses; payment-proof mailto contains the combined recipients and unchanged subject; no retired address or horizontal overflow.
- Browser iframe rendering at widths 1280 and 375, homepage and sponsorship: correct two footer addresses, three homepage mailto links and five sponsorship mailto links, all containing the intended combined recipients; no address clipping or horizontal overflow.
- Independent read-only review: no concrete issue; no other production files changed, all email consumers use the shared values.
- No emails sent, forms submitted, database records modified, external PDFs/forms edited, mailbox settings changed or DNS operations performed.

Checkpoint and publication state are reported separately by the website tools; this plan does not assert public deployment.
