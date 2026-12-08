# Haitham online lectures and e-posters card implementation plan

**Goal:** Add Haitham Nasr after Prof. Dr. Soliman Mehawed and before Dr. Abdelrahman Sherif in the existing organization grid.

**Architecture:** Add one independent `onlineLecturesPostersMember` record and a matching portrait article. Preserve all prior records, original eight leaders/members and existing JSX. Keep the full uploaded image as a new content-hashed lossless WebP. Apply the approved head-safe crop only in the existing top-aligned 4:5 viewport.

**Tech stack:** React, TypeScript, Tailwind, Vitest, Pillow.

Baseline: `348e3c32`. Final approval received 2026-12-09. The original photo `/home/ubuntu/upload/PHOTO-2026-12-08-23-56-11.jpg` must not be reopened with an image-viewing file tool or overwritten.

Approved public fields are Haitham Nasr; Assistant Lecturer; Online Lectures & E-Posters Committee; Geology; Working with Prof. Dr. Soliman Mehawed. Do not add Dr., Lead, biography, platforms, links or registration details.

## Regression tests

Create `client/src/data/sci2027OnlineLecturesPostersMember.test.ts` for exact fields, original dimensions 1177×1337, single accessible matching card, immediate Soliman → Haitham → Abdelrahman order, lazy loading/top alignment and a versioned local WebP. Update only the next-card assertion in `client/src/data/sci2027OnlineParticipationMember.test.ts`. Run `pnpm test` and confirm failures from the missing record/card/asset before any production changes.

## Implementation

Re-encode the complete source with Pillow lossless WebP at `client/public/sci-2027/portraits/haitham-nasr.<hash>.webp`, without retouching or changing pixels. Verify decoded equality and unchanged source hash. Add the approved record in `client/src/data/sci2027Content.ts`. Insert one article in `client/src/pages/Sci2027OrganizationUnit.tsx` between Soliman and the media card. Reuse navy/white/gold styles and a 4:5 top-aligned image; show academic title as a separate supporting line below the name and collaboration below the department.

## Verification and save

Run `pnpm test`, `pnpm check`, `pnpm build` and `git diff --check`. Compare all central data and the full page against baseline after removing only the new property/article. Ask a read-only reviewer to check copy, order, semantics and scope while parent reviews the browser.

Check twelve grid articles at 1440, 768 and 375 px; exact five text fields; one portrait/card/name; image dimensions; head visibility and natural proportions; no clipped text or horizontal overflow. Existing Dina role, Soliman, Mahmoud, media/students and Nourhan assistants remain unchanged. Remove any temporary QA frames.

Record evidence here and save a managed checkpoint. Delivery is the saved website version, not a claim of separate publication. Only data, organization page, new focused test, the one existing next-card assertion, this plan and the portrait may change. Do not touch historical TODOs, other content, backend, records, forms, fees, dates, configuration or DNS.

## Verification evidence

Completed 2026-12-09. Expected RED occurred before implementation: all three new tests failed for the absent record, card and asset; the changed next-card assertion failed for the absent intervening card. The other 176 tests passed. After implementation, all 180 tests across twelve files passed. TypeScript, production build and whitespace checks passed with combined command exit 0. Existing package-manager and large-bundle warnings remain outside scope.

The new lossless portrait is `client/public/sci-2027/portraits/haitham-nasr.0bf48dab.webp`, 618444 bytes, 1177×1337. Decoded RGBA pixels equal the original exactly. Original SHA256 remains `be874c564e04be7e217d0ae8d9db0449414a1bb30b102630d824ebe06ba9dd12`. No original upload was reopened with a file-image viewing tool, overwritten, retouched or cropped.

Browser checks at 1440, 768 and 375 px confirmed twelve correctly ordered articles, exact five text fields, one Haitham card and portrait, decoded dimensions, lazy loading, object-fit cover/top alignment and no horizontal or text overflow. Card widths were 289, 342.5 and 328 px. Desktop and mobile rendered views were reviewed; the head is fully visible and the approved text is readable. Mobile card height was 627.5 px. The temporary phone-review iframe was removed before saving.

Exact comparisons against 348e3c32 confirmed the complete prior central data is restored after removing only `onlineLecturesPostersMember`; the complete prior organization page is byte-identical after removing only the new article. Original eight members/leaders, Dina role, all existing portraits, Mahmoud and Soliman records, media/student data and Nourhan assistants are unchanged. The media card remains photo-free with its four assistants.

Independent read-only review found no blockers in approved copy, order, accessible semantics or scope. It confirmed the new lossless WebP dimensions and hash prefix. Only the six allowed paths changed. No unrelated pages, historical TODOs, forms, fees, dates, contacts, backend, records, admin, archive, configuration or DNS changed. No submissions or messages; no separate publication performed.
