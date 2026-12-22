# Updated Scientific Committee Announcement Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Announce the organizer's updated fourteen-member Scientific Committee and reconnect its public page, navigation and homepage link.

**Architecture:** Keep the existing independent roster module, six-track page and chair design. Replace Magdy with Wafaa in Track 2, remove Ahmed El Wahi, add Sayed Riyad and Azza Shoukry after Ahmed Galal in Track 3, and add Osama Shalabia in Track 4. Restore only the four previously disconnected public entry points. Preserve all ten retained members, existing portraits, original uploads and unrelated site behavior.

**Tech Stack:** React, TypeScript, Wouter, Tailwind, Vitest, Vite, Chromium.

---

## Task 1: Confirm the current saved state and test the new requirements

- Verify clean canonical `main` at the saved hiding checkpoint. Recover missing dependencies with `pnpm install --frozen-lockfile`, and restart only the existing managed `web` process.
- Modify `client/src/data/sci2027ScientificCommittee.test.ts` to require the exact fourteen-member roster, counts 2/2/3/4/2/1, unchanged chair and restored public wiring. Add new-member assertions for confirmed departments, no inherited old specialties/photos, and absence of the two removed members.
- Update the portrait tests for ten retained scientific portraits plus reuse of the organizer-supplied Azza photo already used in the Local Organizing Committee. Wafaa, Sayed and Osama remain photo-free until supplied, with no placeholders.
- Update only the superseded homepage-announcement contract in `client/src/data/sci2027Content.test.ts`.
- Run the three affected test files and observe expected assertion failures before implementation.

## Task 2: Apply the minimal roster and public announcement changes

- In `client/src/data/sci2027ScientificCommittee.ts`, keep ten records unchanged; replace Magdy with Prof. Wafaa Amer (Track 2, Botany), remove Ahmed El Wahi, add Prof. Sayed Riyad and Prof. Azza Shoukry (Track 3, Chemistry), add Prof. Osama Shalabia (Track 4, Astronomy, Space Science and Meteorology). Preserve Gamal as chair and first Track 4 member.
- Make academic expertise optional for new members and render it only if supplied; do not inherit removed members' expertise or invent detailed specialties. The existing ten specialty strings remain unchanged.
- Reuse Azza's supplied original photograph directly at its existing hosted URL with verified 600×800 intrinsic dimensions in the same small circular contain window. Do not transform, delete or overwrite any previous portrait or uploaded original.
- Reconnect the App import/route, shared header item, original homepage committee card and two-column grid, and route manifest entry. All other navigation/order, organizing card and NotFound behavior remain unchanged.
- Reconcile current `requirements.md` and `architecture.md`; keep historical hiding plans intact.

## Task 3: Verify

- Run affected tests, `pnpm test`, `pnpm check`, `pnpm build`, `git diff --check` and an explicit focused-test typecheck where appropriate.
- Byte-compare all unrelated tracked files against the preceding checkpoint. Compare the ten retained roster records exactly and all existing portraits/original uploads unchanged.
- Real Preview at desktop and mobile: homepage and navigation links reach the updated committee; direct URL and member fragments show fourteen members in six sections, Wafaa in Track 2, chemistry trio in Track 3, Osama in Track 4, one chair, correct portraits and no removed-member names/images. No errors or overflow. Verify organizing page/card remain intact and manifest returns HTTP 200 JSON with forty routes.
- Obtain an independent read-only scope review.

## Task 4: Save and mirror

Fetch and integrate canonical `origin/main` preserving any concurrent changes, commit only intended files, push canonical to record a checkpoint with unchanged automatic publication, then mirror through the supplied GitHub environment variables. Report saved/submitted separately from confirmed live completion.

## Source verification

The organizer directly confirmed the new roster, titles and track assignments. Official faculty staff pages were fetched to verify short-name transliterations and departments, not to expand other approved members' names or specialties:

- https://scicu.net/faculty-staff/astronomy — Osama Mahmoud Shalabia, Professor, Astrophysics. Use the organizer's shorter Prof. Osama Shalabia.
- https://scicu.net/departments/botany — Wafaa Mahrous Mohamed Amer in Botany. Use the organizer's shorter Prof. Wafaa Amer.
- https://scicu.net/faculty-staff/chemistry — Sayed Mohamed Riyad Abdel Samad. Use the organizer's shorter Prof. Sayed Riyad; retain existing confirmed Prof. Azza Shoukry spelling.

## Evidence

- Recovery: saved canonical main was clean at hiding checkpoint `71606476e8a94d61d0c7b4e91546446e0d0bc110`; no repository files or portraits had been lost. Missing node_modules caused the managed dev process's `tsx: not found` error. `pnpm install --frozen-lockfile` restored the unchanged dependencies; managed restart and HTTP readiness succeeded without altering the dependency files or runtime declaration.
- RED before implementation: 10 expected assertions failed and 51 passed across the three affected test files. Failures cover the old roster, portraits and disconnected public wiring.
- GREEN: all 191 tests across 14 files passed. `pnpm check`, explicit temporary in-project typechecking for both scientific tests, `pnpm build` and whitespace verification completed successfully. Temporary typecheck file was removed. Existing pnpm and bundle-size warnings are non-blocking.
- Exact record comparison confirms all ten retained records, IDs, names, departments, specialties, portrait metadata and relative order are unchanged. The chair remains unique and first in Track 4; Sahar's Intellectual Property Office Member line remains unchanged.
- Four new members follow the organizer-confirmed grouping: Wafaa replaces Magdy in Track 2; Track 3 is Ahmed Galal/Sayed/Azza; Osama follows the three retained Track 4 members. Fourteen cards in six sections have counts 2/2/3/4/2/1. No retired names, portraits or inherited specialties appear on the updated page.
- Existing supplied Azza PNG was fetched successfully and decoded at 600×800; the same URL is reused without transformation. Ten retained scientific portraits and the Azza photo render in the existing circular contain windows; chair callout adds a second occurrence of his one asset, giving twelve main images. Wafaa/Sayed/Osama have no placeholder, image spacer or empty academic-expertise paragraph.
- Byte comparison confirms 799 unrelated tracked files unchanged, including central SCI content, organizing page, backend/config/dependency files, all twelve prior local scientific portrait assets and historical plans. Original uploads were not modified. All four restored public-wiring files are byte-identical to the approved pre-hiding version `e4ac5ee74bc9a82809652441f1183e95db958c5d`.
- Real Preview Chromium verification passed at 1920/1440/375 pixels: original two homepage committee cards, scientific desktop/mobile navigation links, working homepage CTA, direct route and query/member-fragment routes, exact fourteen-member order and track grouping, unchanged twelve organizing-page articles, loaded compact circular photos and no page errors, retired portrait requests, placeholders, Arabic website copy or horizontal overflow. Desktop full-page and mobile chemistry screenshots reviewed.
- The first browser run was blocked by Chromium `ERR_CERT_VERIFIER_CHANGED` while importing Preview modules. A test-only browser certificate option resolved it; no website certificate or security setting was changed. The next internal assertion incorrectly measured clientWidth excluding borders; using the visible bounding rectangle confirmed the existing 96/112-pixel windows. No application fix was needed for either test-infrastructure issue.
- Route manifest returns HTTP 200 JSON with forty routes including Scientific Committee. Built JavaScript contains all four new display names and neither retired member name or portrait reference.
- Independent read-only review passed with no concrete issue and confirmed the twelve-file intended scope: six production files, three existing tests, requirements, architecture and this plan. No asset files were changed or added.
- Latest canonical fetch before saving showed zero local/remote divergence. Checkpoint and mirror follow these checks using the unchanged authorized automatic-publication setting; live publication completion is not asserted without confirmation.
