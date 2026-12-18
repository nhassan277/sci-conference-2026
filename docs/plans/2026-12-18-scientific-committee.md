# Scientific Committee Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add the organizer-approved English-only Scientific Committee page and navigation, including Prof. Gamal Abdel Nasser Madbouly as Scientific Committee Chair and a Track 4 member.

**Architecture:** Use a new independent typed data module and a standalone React page sharing existing SCI 2027 Header/Footer and the six existing track names. Preserve the original central content, organization page, backend, assets and all other approved content. Replace only the homepage Scientific Committee placeholder with a page link.

**Tech Stack:** React 19, TypeScript, Wouter, Tailwind, Vite, Vitest.

---

## Approved scope

- Twelve English member names as proposed on 18 December; six track groups in source order (2/2/2/3/2/1).
- Departments and expertise from supplied table; Sahar's Intellectual Property Office Member affiliation is a separate line, not part of the professorship.
- Chair: Prof. Gamal Abdel Nasser Madbouly, Physics, Professor of Solid-State Physics, Track 4. Featured chair callout plus chair badge in his existing-order Track 4 card. No invented duties.
- New route `/scientific-committee`; shared navigation immediately after Local Organizing Committee. Preserve existing relative navigation order.
- Text-only cards, no portrait placeholders. English-only public copy, responsive layouts and keyboard-accessible links.
- Twelve members only; omit the empty thirteenth source row. Do not label members keynote/invited speakers.

## Tasks

### 1. Expected RED

Create `client/src/data/sci2027ScientificCommittee.test.ts` with exact roster, track grouping, unique chair, actual server-rendered page semantics and route/navigation/home link checks. Replace only the superseded homepage TBA expectation in `sci2027Content.test.ts`.

Run `pnpm test client/src/data/sci2027ScientificCommittee.test.ts client/src/data/sci2027Content.test.ts`; confirm failure because roster/page/link are absent, not a broken import.

### 2. Minimal implementation

Create `client/src/data/sci2027ScientificCommittee.ts` and `client/src/pages/Sci2027ScientificCommittee.tsx`. Modify `client/src/App.tsx`, `client/src/components/Sci2027Header.tsx` and one homepage Scientific Committee article in `client/src/pages/Sci2027Home.tsx`. Update `client/public/manus-routes.json` with the actual new route.

Seed `requirements.md` and `architecture.md` from current sources and historical `todo.md`, recording current requirements only; do not execute historic pending tasks. Add `app.config.ts` using the existing committed SCI icon, solely for platform branding required by migrated Webdev.

### 3. Verification

Run targeted tests, `pnpm test`, `pnpm check`, `pnpm build`, `git diff --check`. Check real Preview at desktop/tablet/mobile, all twelve articles, chair badge/link, six headings, exact names and specialties, no Arabic/portraits/overflow, working desktop/mobile navigation and homepage CTA. Independently review scope and preserve all unrelated tracked files.

### 4. Save

Fetch/integrate canonical origin/main without rewriting history, commit only intended files and push for checkpoint. Mirror only when both current project mirror URL and branch are present. Auto-publish is already true; do not alter it or launch duplicate publication. Confirm actual saved/publication state before delivery.

## Name-spelling evidence

- Maymouna Abdel Aziz Mohamed Kurd: https://scicu.net/faculty-staff/botany
- El Wahi: https://scicu.net/faculty-staff/chemistry (official longer name includes Ibrahim; proposed display retains only supplied name components).
- Abdo Elfiky: https://www.researchgate.net/profile/Abdo-Elfiky/2 (verified affiliation, Professor, Molecular Biophysics).
- Remaining names use organizer-approved proposed transliterations; not represented as independently verified official spellings.

## Evidence

Pending implementation and verification.

### Completed verification — 18 December 2026

- Expected RED: seven assertions failed because new roster/page/route/link were absent; 49 pre-existing assertions passed. No import-error substitution for RED.
- GREEN: all 186 tests across 13 files passed, including six new Scientific Committee tests and real React server rendering.
- `pnpm check`, `pnpm build` and `git diff --check` passed. The new test was also independently typechecked with an ephemeral in-project config; it passed and the config was removed. A preliminary /tmp-based config could not resolve project type packages; no application failure, dependency change or persistent config resulted.
- Real Chromium Preview at 1920, 1536, 1440, 768 and 375 px: exact twelve member names, six groups/counts 2/2/2/3/2/1, single chair membership in Track 4, badge and chair callout, no main images/Arabic/page overflow/clipped text. Shared desktop nav visible at 1920/1536, mobile navigation below the existing breakpoint.
- Mobile navigation, homepage CTA and chair anchor all reached correct destinations; no uncaught page errors.
- Screenshots reviewed at 1536 and 375 px; readable desktop/mobile layout and no empty portrait spaces.
- Manifest has exactly forty current source routes and is served as HTTP 200 JSON; existing root Preview is HTTP 200.
- Independent read-only review found no blocking issues. Exact tracked scope is four modified files and eight intended new files. Central sci2027Content.ts, existing organization page and icon bytes are identical to baseline; all unrelated tracked assets, backend/admin, programme, forms, fees, contacts and archive are unchanged.
- Existing non-blocking package-manager and large-bundle warnings retained; no packages/framework/Dockerfile replaced.
- Canonical main and origin/main matched before save. Existing automatic publication remains enabled; final save/publication state must follow the receipt and Dashboard rather than historical deployment observations.
