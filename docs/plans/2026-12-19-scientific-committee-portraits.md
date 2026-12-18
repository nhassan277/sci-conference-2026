# Scientific Committee Portraits Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add ten organizer-supplied portraits to the Scientific Committee while retaining all approved English names, departments, track membership and chair role.

**Architecture:** Add optional portrait metadata to the independent Scientific Committee member model, use small contain-fitted rounded-square windows in member cards and the existing featured chair callout, and keep the two remaining members text-only. Portraits are deterministic lossless derivatives of the user-provided uploads, stored in versioned local assets. Existing circular poster frames are retained within the new windows. No generative face edits or changes to other website content.

**Tech Stack:** React, TypeScript, Tailwind, Vitest; Pillow and NumPy for existing-pixel extraction.

---

## Approved mapping and scope

The organizer confirmed portrait extraction without poster text/logos, small consistent photo display, unmodified original uploads, and chair photo both in hero callout and Track 4 card. The last 200×200 photo is Prof. Sahar Ahmed Ali Fadl Allah. A later explicit upload adds Prof. Abdo Elfiky using the same treatment.

| Source | Member(s) |
|---|---|
| IMG_0572.JPG | Ahmed Helmy Mahmoud El Wahi |
| IMG_0571.JPG | Ahmed Galal Helmy |
| IMG_0573.PNG | Gamal Abdel Nasser Madbouly; Salwa Farouk Thabet; Maymouna Abdel Aziz Mohamed Kurd; Abdelhamid Wagdy El-Manawy; Mohamed Abdel Hady Saleh; Areeg Saeed Mohamed Abdallah |
| IMG_0575.JPG | Sahar Ahmed Ali Fadl Allah |
| IMG_0576.JPG | Abdo Elfiky |

Mohamed Magdy Abdel Wahab and Fawzy Ahmed Abdel Salam remain text-only without placeholders. Do not copy poster spelling changes or track labels: all approved existing English data remains intact. Extract original visible portrait windows from posters, not a redrawn/reconstructed face. Keep source photo resolution and natural proportions; no artificial enhancement or excessive size. Focus Abdo's approved photo crop on his head and upper body. Preserve the entire Sahar photo.

## Steps

1. Update the existing rendering test's superseded no-image assertion and add exact ten-portrait/two-text-only mapping, dimensions, local WebP existence and actual SSR image/alt/contain/lazy semantics. Observe expected RED before production changes.
2. Produce new content-hashed lossless WebP crops in `client/public/sci-2027/portraits/`; never overwrite or visually reopen original uploads. Inspect only new extracted derivatives once for correct person mapping and safe head framing.
3. Modify only `sci2027ScientificCommittee.ts` portrait metadata/type and `Sci2027ScientificCommittee.tsx` conditional small image windows. Update current requirements/architecture to retire the text-only-for-all rule. Keep all no-photo cards free of empty image space.
4. Run targeted/full tests, TypeScript, build, diff checks and real Chromium desktop/tablet/mobile QA for ten article portraits plus the chair's shared hero image, two no-image cards, loaded image dimensions, exact unchanged names/order/track groups, no head-clipping from CSS, no overflow and working links. Independent read-only scope review.
5. Save only intended files to canonical main, mirror using current supplied environment variables, and report checkpoint versus automatic publication accurately.

## Evidence

- **Test-first RED:** Before portrait implementation, the two Scientific Committee suites produced five expected failures and five existing passes because the optional metadata/assets/rendering were absent. After implementation, all ten focused assertions pass.
- **Source fidelity:** Ten new lossless WebP derivatives preserve the original RGB crop pixels and decode to the exact intended RGBA. All five original upload SHA-256 hashes remain unchanged. No original was overwritten. Sahar retains the entire 200×200 photo; Abdo uses the approved 240×240 head/upper-body crop. Poster crops exclude accompanying text/logos and retain their existing narrow circular gold edges. Only new derivatives were visually reviewed.
- **Crop correction:** Numeric gold-edge bounds exposed an incomplete left edge in Mohamed Abdel Hady Saleh's initial crop. An expected failing bounds assertion preceded the single center correction. Final crop is `[528, 1814, 958, 2244]`, 430×430, asset `scientific-mohamed-abdel-hady-saleh.cc998176.webp`. Full edge, head framing, decoded RGBA, source RGB and original hashes verified; obsolete uncommitted derivative removed. The other nine derivatives were unchanged.
- **Implementation:** Optional metadata added only to the ten approved members. Compact 96px contain-fitted member images load lazily; the featured chair image loads eagerly at 96/112px and shares the same asset as his Track 4 card. The two no-photo cards have no image wrapper or placeholder. Existing names, departments, expertise, roles, ordering and tracks remain byte-identical after removing portrait-only additions.
- **GREEN release checks:** `pnpm test` passes all 190 tests across 14 files; focused Scientific Committee suites pass all ten tests. `pnpm check`, explicit typechecking of both test files, `pnpm build` and `git diff --check` pass. Existing package-manager settings and bundle-size warnings are non-blocking and not changed by this request. Temporary test configuration removed.
- **Real Chromium Preview:** At widths 1920, 1536, 1440, 768 and 375, the page returns HTTP 200 with 12 articles, six track counts `2/2/2/3/2/1`, ten loaded article portraits plus the shared chair hero image, exact image alt/loading contracts and matching intrinsic/natural dimensions. No main-page Arabic, clipped text, horizontal overflow or uncaught runtime errors. Mobile navigation, homepage CTA and chair anchor reach the correct destinations. Desktop/mobile layout screenshots reviewed; corrected derivative reviewed separately.
- **Independent scope review:** Read-only reviewer found no concrete blocker. Exactly five existing tracked files modified, plus the new focused test, this plan and ten new assets. All 790 other tracked files are byte-identical to the preceding checkpoint, including central conference content, organization page, route/header/homepage, existing portraits, forms, backend, admin, schema and configuration. No contacts, fees, dates, workshop facts or track labels changed.
- **Delivery protocol:** Save the verified intended files by fetching/integrating canonical `origin/main`, committing and pushing to `main`; the platform records the checkpoint. Existing `publishing.auto_publish` remains true, so that checkpoint submits publication without a duplicate Publish request. Mirror the saved commit to the connected `nhassan277/sci-conference-2026` GitHub repository using supplied environment variables. Distinguish a recorded checkpoint/publication submission from live completion in the handoff. No forms submitted, emails sent, database records modified or DNS/mailbox operations performed.
