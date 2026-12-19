# Temporary Scientific Committee Hiding Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Temporarily remove public access/discovery of the Scientific Committee page without deleting its approved content, twelve portraits or original uploads.

**Architecture:** Disconnect the preserved page from the public app import/route, shared navigation, homepage committee card and public route manifest. Existing direct URLs then use the unchanged NotFound fallback, while the complete page/data/assets stay in the repository for restoration. This is temporary page visibility, not a claim of private image storage or retroactive cache removal.

**Tech Stack:** React, Wouter, TypeScript, Tailwind, Vitest, Vite; Chromium for public-facing runtime verification.

---

## Task 1: Test the superseding visibility requirement

Modify only the last two tests in `client/src/data/sci2027ScientificCommittee.test.ts`. Retain every exact roster, track, chair, portrait and preserved-page rendering assertion. Assert no public App route/import, navigation link, homepage Scientific Committee card or route-manifest listing; preserve the neighboring Local Organizing Committee link/card and other navigation.

Run `pnpm exec vitest run client/src/data/sci2027ScientificCommittee.test.ts`; expect two failures before implementation because current public wiring is present.

Update the superseded homepage announcement contract in `client/src/data/sci2027Content.test.ts`: change only its title and three Scientific Committee visibility expectations to absence. Preserve section placement, organizing-card/link and no-roster-duplication assertions.

## Task 2: Disconnect only public wiring

- `client/src/App.tsx`: remove only the Scientific Committee import and its route. Keep the generic NotFound fallback unchanged.
- `client/src/components/Sci2027Header.tsx`: remove only its navigation item; both desktop/mobile reuse the list.
- `client/src/pages/Sci2027Home.tsx`: remove only its Scientific Committee article and the now-unused two-column grid declaration; keep the neighboring organizing article and all other content unchanged.
- `client/public/manus-routes.json`: remove only the Scientific Committee entry.
- Update `requirements.md` and `architecture.md` to document current temporary hiding and preserved content, rather than requiring its public links.
- Do not modify `Sci2027ScientificCommittee.tsx`, `sci2027ScientificCommittee.ts`, any portrait asset or original upload, central conference content, backend/admin, other routes/forms, dates, fees or contacts.

## Task 3: Verify preservation and hidden access

Run `pnpm test`, `pnpm check`, explicit test typechecking if needed, `pnpm build`, `git diff --check`. Compare all protected committee files/assets byte-for-byte against the preceding checkpoint and verify all unrelated files remain unchanged.

In real Preview at desktop/mobile, verify the homepage and both navigation variants have no Scientific Committee card/link; the organizing card/link remains usable; `/scientific-committee` including a profile fragment and query string displays only the existing NotFound UI with no scientific names/portraits; its Go Home action returns to the homepage. Verify no runtime errors or overflow. Inspect production JS to confirm retained committee details are not imported into the public bundle. Perform an independent read-only scope review.

## Task 4: Save and mirror

Fetch/integrate canonical `origin/main`, save only intended files, push to record the checkpoint and leave existing auto-publication unchanged. Mirror using the supplied GitHub environment variables without exposing their values. Report checkpoint and publication submission accurately, not as confirmed live completion.

## Evidence

- Test-first RED: the two public-visibility tests failed as expected before implementation; the four retained roster/chair/page tests passed. Focused suite then passed all six tests after disconnecting public wiring.
- Full-suite reconciliation found one obsolete homepage test still requiring the removed Scientific Committee announcement. Updated only that test's title and three visibility expectations, preserving the neighboring organizing section and all other contracts.
- GREEN: all 190 tests across 14 files passed. `pnpm check`, an in-project temporary TypeScript configuration for the focused scientific test, `pnpm build` and `git diff --check` all completed successfully. Temporary typecheck configuration was deleted. Existing pnpm/bundle-size warnings are non-blocking.
- Byte comparison against preceding checkpoint `e4ac5ee74bc9a82809652441f1183e95db958c5d` confirmed 801 other tracked files unchanged, including the complete Scientific Committee page, exact twelve-member roster, central conference data, organizing page and all twelve portrait assets. Original uploads were not edited.
- Built public JavaScript contains none of the twelve roster names, twelve scientific portrait URLs or removed Meet the Scientific Committee CTA. Retained public portrait files are intentionally not privatized or deleted; this change does not remove browser/search caches.
- Real Preview Chromium verification passed at 1920 px and 375 px: no Scientific Committee homepage copy or links; only the unchanged organizing card remains in that section; desktop and mobile navigation omit the committee; both direct URL and query/profile-fragment URL show the unchanged Page Not Found UI without roster or portraits. Go Home and organizing CTA work, and the organizing page retains twelve articles. No scientific portrait requests, page errors or horizontal overflow occurred.
- `/manus-routes.json` returned HTTP 200 JSON with 39 routes and no Scientific Committee entry. NotFound UI does not imply a verified HTTP 404 response for SPA routes.
- Independent read-only scope review passed with no production defect or unauthorized change. Approved scope is four public-wiring files, two existing tests, requirements, architecture and this plan; retained committee files and unrelated content remain unchanged.
- Canonical checkpoint and GitHub mirror are performed after these checks using the existing automatic-publication setting; publication completion is not asserted without a receipt.
