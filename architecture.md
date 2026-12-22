# SCI 2027 Website Architecture

## Existing application

The existing project remains sci-conference-2026 internally; public branding is SCI 2027. React 19 and TypeScript render pages through Wouter routes in client/src/App.tsx. Tailwind provides styling, Vite builds client output to dist/public, and the existing Express/tRPC server is started via pnpm dev and listens on PORT (default 3000). Drizzle/MySQL, existing admin tools, scheduled services and integrations remain unchanged.

Development is platform-managed through runtime/dev-commands with web: pnpm dev, port 3000. client/public/manus-routes.json enumerates actual page routes for Preview, not API endpoints or 404 handlers.

## Design continuity

Reuse the established conference editorial identity: deep navy #063760, gold #d3a725/#f0ca57 and ivory #fffdf8/#f7f2e7; serif display headings and compact sans-serif metadata. Existing Header/Footer, container widths, network motif and restrained border/shadow treatments remain the shared design foundation. Scientific Committee portraits are organizer-supplied images, not generated or decorative imagery; display available photos in compact circular contain-fitted windows using rounded-full, with unchanged display dimensions, subtle gold borders and neutral backgrounds.

## Scientific Committee

client/src/data/sci2027ScientificCommittee.ts is an independent typed source of the updated fourteen-member roster, chair member ID and chair role. The original sci2027Content.ts is unchanged. The standalone Sci2027ScientificCommittee page reads membership from this module and exact six track headings from sci2027Content.tracks, avoiding duplicated track names and data. Track counts are 2/2/3/4/2/1. Wafaa replaces Magdy in Track 2; Sayed and Azza follow Ahmed Galal in Track 3 after removing Ahmed El Wahi; Osama follows the retained Track 4 members. All ten retained records stay unchanged.

The chair callout links to the original-order Track 4 member card. Six semantic sections contain fourteen accessible article cards; optional additional affiliation is separate from optional academic expertise. New members' detailed specialties are omitted rather than inherited or guessed. Ten retained portrait records continue to reference their content-hashed lossless local WebP derivatives. Azza reuses her existing organizer-supplied original hosted PNG, with verified intrinsic 600×800 dimensions; no transformation or new upload is required. Wafaa and Sayed now use separate 447×447 lossless local WebPs, and Osama a 200×200 lossless local WebP, each decoded-pixel-identical to the full supplied PNG with no crop or resize. All fourteen members have portraits; optional rendering remains available for future unsupplied members without placeholders or empty space. Member images load lazily and the chair callout image eagerly; both chair occurrences reuse one asset. No backend, database or new external API request is needed to render this page.

Public announcement restores the App import/route, shared navigation entry, original homepage committee card/two-column responsive layout and public route-manifest entry. The organizer's request supersedes temporary hiding. The unchanged NotFound fallback remains for unknown routes. Other routes, navigation order and the neighboring organizing card remain intact. All prior committee portraits, removed-member assets and original uploads remain preserved; removed members are not rendered. app.config.ts references an already committed SCI 2027 icon for platform project branding without modifying the website favicon package.

## Verification

Vitest verifies exact updated membership, grouping, unique chair and real server-rendered page semantics, restored public route/navigation/homepage/manifest, correct retained/reused photos and no removed-member data. Full existing tests, pnpm check, pnpm build and git diff --check remain release gates. Real Preview review covers desktop/mobile navigation, direct URLs/profile fragments, fourteen cards, correct track assignment, small circular photos, unaffected organizing navigation and no page overflow. A read-only independent review checks scope preservation before checkpointing.
