# Mahmoud Printing & Logistics Card Implementation Plan

**Goal:** Add the approved portrait card for Dr. Mahmoud Negm Eldin after Dr. Dina Amr and before Dr. Abdelrahman Sherif in the Local Organizing Committee grid.

**Architecture:** Add a separate `printingLogisticsMember` record under `conferenceOrganizationUnit` for this additional conference committee role; preserve the eight existing Unit members/leaders and independent media committee data unchanged. Render one member-style portrait article between the original map and the existing photo-free media card. Use the full user-supplied image in a new lossless WebP asset; preserve the original upload and all decoded pixels. Existing 4:5 portrait viewport uses top-aligned object-fit cover so the head is not cropped; the encoded source retains the entire 2:3 photo.

**Tech Stack:** React, TypeScript, Tailwind, Pillow, Vitest.

Baseline: `325a1d71`. User explicitly approved name, role, photo and position on 2026-12-03.

Approved public copy:

- Dr. Mahmoud Negm Eldin
- Printing Committee Lead & Logistics Support
- Department of Astronomy, Space Science and Meteorology

Image: `/home/ubuntu/upload/pasted_file_N9LfZj_image.png` (1024×1536). Do not reopen the original with an image-viewing tool. No new biography, credentials, assistants or expanded responsibilities. Dina remains Logistics Lead. Abdelrahman's combined no-photo card and four assistants remain unchanged.

## Test-first steps

1. Create `client/src/data/sci2027PrintingLogisticsMember.test.ts` with exact record assertions, original roster preservation, single portrait article, approved order and natural head-safe image alignment checks. Update only the media rendering-order assertion to allow this approved intervening card. Run focused tests and observe expected RED for missing data/article before any production edit.
2. Convert original image to new full-size lossless WebP in `client/public/sci-2027/portraits/`, using a content hash in its filename. Check decoded pixel equality and original hash unchanged. No image generation, retouching or destructive crop.
3. Add the independent central data record and one portrait article in `client/src/pages/Sci2027OrganizationUnit.tsx`, matching existing member-card classes and lazy loading. Keep all existing arrays/data and previous JSX unchanged.
4. Run full `pnpm test`, `pnpm check`, `pnpm build`, `git diff --check`. Independently compare all previous data and page blocks to baseline; have a read-only reviewer inspect exact facts and scope.
5. Browser-check desktop/tablet/mobile: ten article cards in order, one Mahmoud portrait/name, exact role/full department, preserved Dina role, unchanged photo-free Abdelrahman/student card, image loaded with correct natural dimensions/top alignment, no Arabic, no horizontal overflow. Review portrait rendering on desktop/mobile; remove QA frames.
6. Record evidence and save checkpoint. Do not claim separate publication.

Only central data, organization page, new focused test, one necessary media-test order adjustment, this plan and the one new portrait asset may change. No unrelated historical TODOs, other pages, original uploads, existing photos, fees/forms/contacts/workshops/programme, backend/database/admin/archive/configuration or DNS changes.

## Verification evidence

Completed 2026-12-03:

- Expected RED observed before production changes: all three new tests failed for absent record/article/asset path, and the updated media-order assertion failed for the missing intervening card. Three existing committee copy/preservation tests passed. No syntax/import errors.
- `pnpm test`: all **174 tests across ten files passed** after implementation.
- `pnpm check`: passed without TypeScript errors.
- `pnpm build`: passed. Pre-existing package-manager configuration and large-bundle warnings remain outside scope.
- `git diff --check`: passed.
- Lossless portrait: `client/public/sci-2027/portraits/mahmoud-negm-eldin.0db20d0f.webp`, 868044 bytes, full 1024×1536. Decoded RGBA pixels exactly equal the original; no source crop, retouching or dimension change. Original PNG SHA256 remains `5c84349f961ce1dac5d30b8c189cd8e59a1a3414e006204a626dc2da8f0692c1`. The original was not reopened with an image-viewing tool. Local asset returns HTTP 200 with byte-identical content; preview browser successfully decodes it at all tested viewports.
- Browser checks at **1440, 768 and 375 px** confirm ten grid articles, exact ordered Dina → Mahmoud → Abdelrahman, one Mahmoud name/portrait/card, exact role/full department, natural image dimensions 1024×1536, lazy loading, object-fit cover and top alignment `50% 0%`, matching member-card widths (289/343/328 px) and no horizontal overflow (page widths 1425/753/360 px).
- Desktop/mobile screenshots reviewed: the full head and face remain visible, image/card styling matches existing members, text is readable and unclipped. Mobile card height is 579 px. Abdelrahman's photo-free combined student card remains after it; all four approved qualifications and Yasmin's ongoing MSc wording are unchanged.
- Exact data comparison to `325a1d71`: removing only `printingLogisticsMember` restores the complete previous central object. Exact page comparison: removing only the new article restores the entire previous page byte-for-byte. Original eight members/leaders, roles/photos/order, Rania/Dina roles, Nourhan's sponsorship assistants and media/student data are all unchanged.
- Independent read-only reviewer found no blocking issues in scope, copy, semantics, styling or preservation. No extra biography, credentials or responsibilities invented. Media-test changes only permit the approved intervening card.
- Only the central data file, organization page, existing media test, new focused test, this plan and the new portrait asset changed. Temporary browser QA/visual frames removed before saving. No other content, backend/database/admin/archive/configuration/DNS or historical TODO work.

No forms submitted, messages sent, database records modified or separate publication performed. Save a checkpoint for handover; publication is a separate website-UI action.
