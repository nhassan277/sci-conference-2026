# Media & Marketing Member Card Implementation Plan

**Goal:** Replace the independent committee section with one photo-free white member card containing Dr. Abdelrahman Sherif and all four student assistants, after Dr. Dina Amr in the existing members grid.

**Architecture:** Reuse the existing `conferenceOrganizationUnit.mediaMarketingCommittee` record unchanged. Move its rendering into the existing grid after the eight original cards. Match their white background, navy name, blue role/department, gold top border and internal assistant divider; do not render a photo/placeholder/empty portrait block. Keep all current data and original member rendering byte-identical.

**Tech Stack:** React, TypeScript, Tailwind, Vitest.

Baseline: `5329637a`. User explicitly approved the single-card design and grid position on 2026-12-03. The earlier independent-section requirement is superseded by this latest approval. Dr. Mahmoud's separate proposed addition is still unconfirmed and must not be implemented.

## Steps

1. Update only the rendering contract in `client/src/data/sci2027MediaMarketingCommittee.test.ts`: one labelled article inside the existing responsive grid, after the original eight members; title/department/assistant heading and ordered names/qualifications all inside it; no standalone section, images, placeholders or portrait-sized spacer. Keep all exact-copy and preservation assertions.
2. Run `pnpm exec vitest run client/src/data/sci2027MediaMarketingCommittee.test.ts` and observe an expected assertion RED for the old independent section.
3. Modify only `client/src/pages/Sci2027OrganizationUnit.tsx`: remove the separate section and append one article after `leaders.map` inside the grid. Use existing member-card typography/classes; native list for the four students. Retain full department and all approved qualifications, including Yasmin's ongoing MSc studies. No Lead assignment.
4. Run `pnpm test`, `pnpm check`, `pnpm build`, and `git diff --check`.
5. Independently compare original member-map source and central data to baseline, and have a read-only reviewer check scope/copy/layout while parent verifies runtime and visual results.
6. Browser-check desktop/tablet/mobile: nine grid articles in correct order; one doctor/card; four assistants nested, exact data, no photos/placeholder/empty region, no Arabic or overflow, original eight cards/assistants intact. Review desktop/mobile appearance and real Vite handshake. Remove temporary QA frames.
7. Save a checkpoint and deliver the saved website link. Do not claim publication without evidence.

Only this plan, the existing committee test and organization page may change. No new assets are required; supplied screenshot is a reference only and must not be reopened with a file-image viewer. Original uploads, central data, existing member details/photos, all other pages, fees/forms/contacts/workshops/dates, backend/database/admin/archive/configuration and historical TODOs remain untouched.

## Verification evidence

Completed 2026-12-03:

- Expected test-first RED observed: one rendering assertion failed because the old independent section still existed; the other three exact-copy/preservation tests passed. No syntax/import error.
- `pnpm test`: all **171 tests across nine files passed** after implementation.
- `pnpm check`: passed without TypeScript errors.
- `pnpm build`: passed; pre-existing package-manager and large-bundle warnings remain outside scope.
- `git diff --check`: passed.
- Browser runtime checks at **1440, 768 and 375 px** confirm one existing responsive grid of nine article cards; Dr. Abdelrahman is last, immediately after Dr. Dina Amr; all four exact student names/qualifications are nested in his card. No independent committee section, duplicate name/card, photos, placeholders, portrait aspect-ratio wrapper or height spacer. White background and matching 4px gold divider verified from computed styles. Member-card widths match neighboring cards. No horizontal page overflow (content widths 1425/753/360 px); card heights are 522/507/507 px respectively.
- Full department, committee title without Lead assignment, assistant heading, ongoing MSc wording, Rania's existing role and Nourhan's original sponsorship assistants verified unchanged.
- Desktop and mobile visual review confirms the single white card uses existing member-card typography/colors and readable nested student details, without clipping or empty photo area. Temporary QA frames removed before handover.
- Real Vite client test: three fresh page loads at 1280/375/1280 px each returned HTTP 200 and a successful HTTP 101 WebSocket upgrade plus Vite connected message, with zero Vite/WebSocket errors.
- Exact source comparison to `5329637a` proves the complete central data file is byte-identical, and the original eight-member rendering and surrounding page are byte-identical after excluding only the moved media rendering blocks.
- Independent read-only review found no blocking issues in scope, copy, hierarchy or styling. Only the organization page, its existing committee test and this new plan changed. No Dr. Mahmoud addition or unrelated TODO work.

No forms submitted, messages sent, records modified, original uploads viewed/changed or separate publication performed. Save a checkpoint for review; publication remains a separate website-UI action.
