# Soliman Online Participation Card Implementation Plan

> Execute the following small test-first steps in the current managed project; an independent read-only review will run alongside browser QA.

**Goal:** Add the approved Prof. Dr. Soliman Mehawed portrait card after Dr. Mahmoud Negm Eldin and before Dr. Abdelrahman Sherif.

**Architecture:** Add only an independent `onlineParticipationMember` record to `conferenceOrganizationUnit` and one matching portrait article in its existing grid. Preserve the original eight members/leaders, printing record and media committee data/rendering. Keep the entire landscape source as a content-hashed lossless WebP and apply the approved side crop only through the existing top-aligned 4:5 viewport, leaving the head intact.

**Tech Stack:** React, TypeScript, Tailwind, Vitest, Pillow, Chromium.

---

Baseline: `91085c00`; explicit final user approval received 2026-12-03.

Approved public copy:
- Prof. Dr. Soliman Mehawed
- Online Participation & Technical Setup Lead
- Department of Chemistry

Original source: `/home/ubuntu/upload/pasted_file_eMLTKt_image.png`, 1254×848. Do not reopen the original with a file-image viewing tool. Preserve the upload. No invented platform, forms, pricing, biography, credentials or hybrid launch claim. No changes to existing site content/backend/configuration/database/DNS.

## Task 1 — Write and run regression tests

Create `client/src/data/sci2027OnlineParticipationMember.test.ts`: exact approved record, full source dimensions, independent unchanged roster and other roles, one accessible matching article, immediate Mahmoud → Soliman → Abdelrahman ordering, lazy-loaded local versioned portrait. Update only the immediately-following-card assertion in `sci2027PrintingLogisticsMember.test.ts` to expect the approved intervening Soliman card.

Run `pnpm test -- client/src/data/sci2027OnlineParticipationMember.test.ts client/src/data/sci2027PrintingLogisticsMember.test.ts`; confirm failures from missing record/article/asset, not import or syntax errors.

## Task 2 — Minimal additive implementation

Re-encode the full source with Pillow lossless WebP (`lossless=True, quality=100, method=6, exact=True`) in `client/public/sci-2027/portraits/soliman-mehawed.<sha256-prefix>.webp`. Verify RGBA equality and original hash unchanged. Add six-field record to `client/src/data/sci2027Content.ts` and duplicate existing member-card styling in `client/src/pages/Sci2027OrganizationUnit.tsx`, changing only bindings/IDs. Use `object-cover object-top` in the 4:5 viewport; visually verify the approved lateral crop does not remove the head.

## Task 3 — Verify scope and behavior

Run full `pnpm test`, `pnpm check`, `pnpm build`, `git diff --check`. Check exact preservation of all central content after removing the single new property, and the old page byte-for-byte after removing the new article. Independently review the diff read-only.

Browser QA at 1440, 768 and 375 px: eleven articles; exact approved copy and order; one new card/name/image; decoded source 1254×848; role/name wrap without clipping; lazy loading, top alignment and existing styling; no horizontal overflow; media remains photo-free with four unchanged assistants; original roles/portraits remain unchanged. Review desktop/mobile rendered screenshots for head-safe framing; no need to reopen original files.

## Task 4 — Save and deliver

Append verification evidence here. Save a managed checkpoint and deliver its exact returned website link in Arabic. Distinguish saved preview from publication; do not claim a separate publish action.

Allowed changes: central data, organization page, new focused test, one existing printing test assertion, one new asset and this plan. Do not execute unrelated historical TODOs.

## Verification evidence — completed 2026-12-03

- Expected RED observed before production edits: three new tests failed for absent record/article/asset and the updated printing-order test failed for the missing intervening card. All other 173 tests passed. An overly broad new `<a` negative assertion initially matched `<article`; changed only the harness to `/<a(?:\s|>)/u`, preserving production code. Browser copy verification was similarly corrected to compare individual textContent values rather than CSS-uppercase innerText/concatenated textContent. These were verification-harness defects, not website copy changes.
- Full `pnpm test`: **177 tests across eleven files passed**. `pnpm check`, `pnpm build` and `git diff --check` all passed (combined command exit 0). Pre-existing package-manager settings and large JS chunk warnings remain outside scope.
- Source SHA256 `829c19090cd9658bbd210a1f0e3961bc2a5149aa3fbaf7b5547050b5e93da3c4` unchanged. Complete lossless asset: `client/public/sci-2027/portraits/soliman-mehawed.c47cba36.webp`, 547588 bytes, 1254×848. Decoded RGBA pixel equality confirmed. No original upload opened with a file-image viewer, modified or overwritten.
- Runtime checks at **1440, 768 and 375 px** passed: eleven grid articles; Dina → Mahmoud → Soliman → Abdelrahman ordering; one new card; exact three copy fields; natural image dimensions; lazy loading; object-fit cover with `50% 0%`; no text overflow or horizontal page overflow; preserved media card with no image and four assistants. Card widths 289/342.5/328 px, document client widths 1425/753/360 px.
- Desktop and mobile rendered browser views reviewed: head fully visible with approved lateral crop, natural proportions, readable name/role/department and matching navy/white/gold styling. Mobile review was a temporary same-origin iframe, removed before checkpoint.
- Exact comparison against `91085c00`: removing only `onlineParticipationMember` restores the entire previous central object; removing only the new article restores the entire previous page byte-for-byte. Existing eight members/leaders, Mahmoud and media/student data/rendering, Nourhan assistants, roles/portraits/order all preserved.
- Independent read-only review found **no blockers** in approved copy, placement, accessibility, preservation or scope. It independently confirmed lossless dimensions/hash/pixel equality and head-safe crop on only the derivative.
- Only the six allowed paths changed: central data, organization page, new focused test, one printing-test order assertion, new portrait and this plan. No unrelated TODOs, other pages, forms, fees, contacts, workshops, dates, backend, records, schema, admin, archive, configuration or DNS touched. No platform/form/pricing details invented. No form submissions or messages. Save checkpoint for delivery; no separate publication performed.
