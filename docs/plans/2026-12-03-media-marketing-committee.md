# Media & Marketing Committee Implementation Plan

**Goal:** Add the approved text-only Media & Marketing Committee section after the current members on the Local Organizing Committee page.

**Architecture:** Add one separate `mediaMarketingCommittee` record under `conferenceOrganizationUnit` and render an independent semantic section on the existing page. Do not append to or alter the current eight `leaders`/`members` arrays. Preserve Rania Ali's Media & Marketing Lead role and Nourhan's existing sponsorship assistants.

**Tech Stack:** React, TypeScript, Tailwind, Vitest.

## Confirmed user content

Section title: Media & Marketing Committee. Staff: Dr. Abdelrahman Sherif. Corrected department: Department of Astronomy, Space Science and Meteorology. Do not label him Lead or invent a role. Student heading: Student Media & Marketing Assistants. No portraits/placeholders needed.

| Student | Approved academic description |
|---|---|
| Malak Khaled | BSc in Petroleum Geology; Pre-Master’s studies in Geophysics |
| Ramez Hany | BSc in Physics (Single Major); Pre-Master’s studies in Physics |
| Shahd Mohamed | BSc in Physics and Astronomy; Pre-Master’s studies in Physics |
| Yasmin Mohamed | BSc in Physics and Astronomy; MSc studies in Astronomy |

User explicitly confirmed Yasmin is currently studying for her master's, not already awarded it. Keep names in this order. All public copy remains English.

## Test-first steps

Create `client/src/data/sci2027MediaMarketingCommittee.test.ts` with exact approved record assertions, section placement/content rendering checks, and preservation assertions for Rania/current roster/Nourhan's assistants. Run this file and confirm expected RED before implementation. Then add the data object in `client/src/data/sci2027Content.ts` and append the text-only section in `client/src/pages/Sci2027OrganizationUnit.tsx` after the existing member section, before `</main>`.

Use existing ivory/navy/gold styling, compact navy staff panel and readable student text cards in one column on mobile and two columns on larger screens. No new external imagery or profile information is needed.

Run full tests, TypeScript, production build and whitespace checks. Inspect exact names/qualifications/order, English-only copy, section placement and responsive layout on desktop/mobile. Compare content objects and existing page prefix to baseline `09764b81` to verify additive-only changes. Request a read-only independent scope/content review, then save a checkpoint. Do not claim live publication without evidence.

Only the central data module, organization page, new focused test and this plan may change. No historical TODOs, existing members, photos, sponsors, fees, dates, workshop details, official forms, contacts, backend/database/archive or DNS changes.

## Verification evidence

Completed 2026-12-03:

- The pre-implementation focused test run produced expected RED: three assertion failures for absent committee data/section; preservation test passed. No syntax/import failure.
- `pnpm test`: all **171 tests across nine files passed**, including four new committee tests and all 167 existing tests.
- `pnpm check`: passed, no TypeScript errors.
- `pnpm build`: passed. Existing package-manager configuration and large-bundle warnings remain outside scope.
- `git diff --check`: passed.
- Browser runtime checks at **1440, 768 and 375 pixels** verified exact doctor name/full department, four ordered names/qualifications, ongoing MSc wording, English-only content, no added photos/placeholders or Lead assignment, placement after eight unchanged member cards, preserved Rania role and sponsorship assistants, and responsive one/two-column behavior. Content widths were 1425/753/360 respectively, with no horizontal page overflow.
- Desktop and mobile screenshots reviewed: coherent ivory/navy/gold design, readable text and no clipping, including all four student cards on mobile. Temporary browser-review iframes removed.
- Independent read-only reviewer found no blocking issue in copy, order, semantic heading hierarchy, responsive classes, preservation or scope.
- Exact data comparison against baseline `09764b81`: removing only `conferenceOrganizationUnit.mediaMarketingCommittee` makes the complete central object identical to baseline.
- Exact page comparison: removing only the new section restores the existing organization page byte-for-byte.
- Diff/status show only the two intended existing production files, this plan and the new regression test. No unrelated tracked content, existing member arrays/photos/roles, sponsors, fees, contacts, workshops, forms, dates, archive, backend/database/schema/configuration or DNS changed.

No forms submitted, messages sent, records modified, original uploads touched or separate publication performed. Save a checkpoint for handover; user can publish it using the website UI. Historical pending TODOs are unrelated and were not executed.
