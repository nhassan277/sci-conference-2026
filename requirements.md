# SCI 2027 Website Requirements

## Website identity and preservation

The current public website is SCI 2027, Science at the Core of Innovation, the first international conference of the Faculty of Science, Cairo University. Its main conference dates remain 7–8 April 2027. Existing workshop days, Friday museum visit, programme, workshop registrations and fees, four-category registration matrix, payment instructions, GJSR conditions, venue, gala dinner, official registration forms, English brochure, video pages and SCI 2026 archive must remain unchanged by committee updates.

Public SCI 2027 pages and navigation are English-only. Reuse the existing navy/gold/ivory design and supplied assets. Original uploaded portraits and logos remain untouched. Current official contacts remain cou@sci.cu.edu.eg and sciconf2027@sci.cu.edu.eg. Backend, admin, existing database records, migrations, authentication, email workflows and domain/DNS settings are outside the committee update.

## Local Organizing Committee

Retain the independent /conference-organization-unit page and current twelve articles, original eight leaders, later Mahmoud/Soliman/Haitham members and Abdelrahman/four-student photo-free card. Preserve all current names, roles, order, portraits, assistants and institutional links. Scientific Committee membership is separate and does not modify this roster.

## Scientific Committee

The organizer has temporarily hidden the Scientific Committee from public view. Keep the complete standalone page, twelve-member data and portraits in the project unchanged for later restoration, but disconnect /scientific-committee from the public app route/import, shared desktop/mobile navigation, homepage card/link and public route manifest. Direct visits must display the existing NotFound fallback instead of the committee. Do not replace it with a public announcement or reveal member details. Preserve the neighboring organizing committee article and all other navigation order; avoid an empty homepage card column. This supersedes the earlier public page/navigation/homepage-link approval only while hidden.

Use the twelve English display names and exact departments/expertise in client/src/data/sci2027ScientificCommittee.ts. Membership follows the supplied table and existing six track names, with counts 2, 2, 2, 3, 2, 1. Do not relocate members based on perceived thematic fit. Omit the empty thirteenth row. Do not label these members keynote or invited speakers, and retain existing speaker announcement status.

Prof. Gamal Abdel Nasser Madbouly is Scientific Committee Chair and remains the first Track 4 member, Physics, Professor of Solid-State Physics. Feature him in a chair callout linked to his Track 4 card and mark that card with the chair role. No unapproved chair duties or hierarchy for other members.

Use responsive member cards with name, department and expertise. The organizer supplied portraits for all twelve members, including the later photos of Prof. Fawzy Ahmed Abdel Salam and Prof. Mohamed Magdy Abdel Wahab. Extract only portrait regions from supplied posters without changing faces or original files. Display all twelve photos in compact circular contain-fitted windows, retaining the existing display dimensions and the same chair portrait in his hero callout and Track 4 card. Preserve all approved name spellings and track assignments even where poster labels differ; do not add placeholder photos or empty photo space.

Prof. Sahar Ahmed Ali Fadl Allah additionally displays Intellectual Property Office Member as a separate line. All twelve cards must be readable on mobile, tablet and desktop with accessible section/member headings and keyboard-accessible links.

## Delivery

Use the migrated managed development service on configured port 3000. Preserve existing repository and all unrelated files. Verify tests, TypeScript, production build, real Preview and whitespace before checkpointing intended files. Existing auto-publish configuration is true and must not be changed without the user's request; saving and publication are distinct states and completion must be confirmed separately. Keep active legacy GitHub mirror current only through supplied environment variables.
