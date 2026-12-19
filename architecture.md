# SCI 2027 Website Architecture

## Existing application

The existing project remains sci-conference-2026 internally; public branding is SCI 2027. React 19 and TypeScript render pages through Wouter routes in client/src/App.tsx. Tailwind provides styling, Vite builds client output to dist/public, and the existing Express/tRPC server is started via pnpm dev and listens on PORT (default 3000). Drizzle/MySQL, existing admin tools, scheduled services and integrations remain unchanged.

Development is platform-managed through runtime/dev-commands with web: pnpm dev, port 3000. client/public/manus-routes.json enumerates actual page routes for Preview, not API endpoints or 404 handlers.

## Design continuity

Reuse the established conference editorial identity: deep navy #063760, gold #d3a725/#f0ca57 and ivory #fffdf8/#f7f2e7; serif display headings and compact sans-serif metadata. Existing Header/Footer, container widths, network motif and restrained border/shadow treatments remain the shared design foundation. Scientific Committee portraits are organizer-supplied images, not generated or decorative imagery; display all twelve in compact circular contain-fitted windows using rounded-full, with unchanged dimensions, subtle gold borders and neutral backgrounds.

## Scientific Committee addition

client/src/data/sci2027ScientificCommittee.ts is an independent typed source of the approved twelve-member roster, chair member ID and chair role. The original sci2027Content.ts is unchanged. The standalone Sci2027ScientificCommittee page reads membership from this module and exact six track headings from sci2027Content.tracks, avoiding duplicated track names and data.

The chair callout links to the original-order Track 4 member card. Six semantic sections contain twelve accessible article cards; optional additional affiliation is separate from academic expertise. Optional portrait metadata now points to twelve content-hashed lossless local WebP derivatives of the supplied uploads, with intrinsic dimensions and member-specific alt text. Every current member has a supplied portrait; conditional rendering remains available for future unsupplied members without placeholders or empty space. Member images load lazily and the chair callout image eagerly; both chair occurrences reuse one asset. No backend, database or external request is needed to render this page.

Add only the new route, one shared navigation item and one homepage action, leaving existing routes and approved content intact. app.config.ts references an already committed SCI 2027 icon for platform project branding without modifying the website favicon package.

## Verification

Vitest checks exact membership, grouping, unique chair and real server-rendered page semantics plus route/navigation wiring. Full existing tests, pnpm check, pnpm build and git diff --check remain release gates. Real Preview review covers readable cards, responsive navigation, internal links and no page overflow. A read-only independent review checks scope preservation before checkpointing.
