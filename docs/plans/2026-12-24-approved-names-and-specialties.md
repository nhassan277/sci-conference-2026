# Approved Names and Academic Specialties Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Apply the organizer-confirmed Amel Soliman and Osama Shalabiea spelling corrections and four Scientific Committee academic specialties, preserving all images, roles, ordering and other website content.

**Architecture:** Change only two name/alternative-text pairs in the existing data modules and add four expertise strings to existing Scientific Committee records. Reuse the unchanged rendering, internal IDs, image URLs/dimensions, track assignments and organizing responsibilities.

**Tech Stack:** React, TypeScript, Vitest, Vite, Chromium.

---

## Task 1: Tests first

Modify existing `client/src/data/sci2027Content.test.ts` and `client/src/data/sci2027VisualMerge.test.ts` for Prof. Amel Soliman and unchanged Vice Dean role/photo. Modify existing `client/src/data/sci2027ScientificCommittee.test.ts` and `client/src/data/sci2027ScientificCommitteePortraits.test.ts` for Prof. Osama Shalabiea, his matching portrait alt and four approved expertise strings. Replace superseded no-specialty assertions; retain retired-member absence, fourteen-member ordering/counts, exact tracks, chair and image assertions. Run `pnpm exec vitest run` with these four explicit file paths and observe expected assertion failures before implementation.

## Task 2: Minimal implementation

Modify only `client/src/data/sci2027Content.ts` patronage name and photo alt from Prof. Amal Soliman to Prof. Amel Soliman. Preserve the full existing Vice Dean role, Arabic name, photograph and fit. In `client/src/data/sci2027ScientificCommittee.ts`, change Osama's display name and portrait alt to Prof. Osama Shalabiea and add expertise: Professor of Astrophysics and Space Science. Add Professor of Inorganic Chemistry to Azza, Professor of Organic Chemistry to Sayed and Professor of Flora and Taxonomy to Wafaa. Keep the old Osama internal ID and asset path to preserve existing links. Do not modify organizing responsibilities, components, assets, historical plans or any other data.

Reconcile current `requirements.md` and `architecture.md` to reflect these expressly approved specialties and corrected display names, replacing the previous no-unconfirmed-specialties statement without changing preservation rules.

## Task 3: Verify and deliver

Run focused tests, complete existing tests, `pnpm check`, explicit typecheck of affected tests if needed, `pnpm build` and `git diff --check`. Compare both source modules against the previous version after reversing exactly two name/alt corrections and removing only four added expertise lines. Compare all other tracked files and assets byte-for-byte. Review exact names, one specialty per correct scientific card, unchanged circular images and track assignments, Amel's unchanged role/photo, and no errors or overflow in real desktop/mobile Preview.

Obtain one independent read-only scope review; update evidence. Fetch canonical main immediately before saving and preserve concurrent changes if any. Save only the nine intended data/test/documentation paths, require checkpoint receipt, and mirror using the current configured environment variables. Existing auto-publication remains unchanged and authorized; report submission separately from confirmed live completion.

## Evidence

Base: 449fa3198391d33b840697e543556bf0dca9fdc4. Organizer explicitly confirmed all three scoped choices on 24 December 2026.

Expected test-first RED observed: six assertion failures and 64 passes across the four affected files. After the minimal data changes, all 191 existing tests across 14 files passed, with production TypeScript, production build and whitespace checks successful. Existing bundle-size and pnpm warnings remain non-blocking.

Explicit TypeScript compiler comparison of all four affected tests against virtual HEAD sources found zero new diagnostics. Both Scientific Committee test files are clean. Seven pre-existing diagnostics are identical in the older content/visual tests (removed Hoda comparisons and an older image licenseUrl type); test files are excluded by the existing production tsconfig. No unrelated type/test cleanup or configuration change was made.

Exact reversal of only the Amel and Osama name/alt pairs, plus removal of the four added expertise lines, restores both complete production modules byte-for-byte to HEAD. All 807 other tracked files are byte-identical, including every component, portrait/asset, organizing data, public wiring, backend, contacts and configuration. Nine intended data/test/documentation paths only. Original Wafaa, Sayed and Osama upload hashes are unchanged; no photo was rewritten or altered.

Real Preview passed at 1920 and 375 pixels: fourteen unchanged Scientific Committee articles and fifteen main images, four exact specialties rendered once in the correct cards, corrected Osama name/alt, unchanged tracks and image URLs/natural dimensions, circular 96×96 contain windows, lazy loading, no runtime errors or horizontal overflow. Amel's corrected name/alt, full Vice Dean role, same hosted original image and contain fit also passed on both widths. All five mobile card screenshots reviewed. A first QA run exposed only an internal script's incorrect h3 selector for the existing paragraph-based patronage name; that selector alone was corrected, with no application edit, then the complete QA rerun passed. The existing test-browser certificate workaround remains confined to browser launch settings.

Independent read-only scope review passed with no concrete issue and confirmed the reconciled tests preserve retired-member, count/order/track, chair and image contracts. Canonical fetch/integration, intended checkpoint and configured mirror follow these checks; existing automatic publication is unchanged. Submission is not a claim of completed live publication.
