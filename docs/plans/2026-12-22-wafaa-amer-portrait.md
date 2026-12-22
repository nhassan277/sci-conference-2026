# Complete New Scientific Committee Portraits Implementation Plan

> **For Claude:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task.

**Goal:** Add the organizer-supplied portraits of Prof. Wafaa Amer, Prof. Sayed Riyad and Prof. Osama Shalabia to their existing Scientific Committee cards without changing any names, departments, specialties, tracks, order or other site content.

**Architecture:** Re-encode each full square PNG as a separate content-hashed lossless local WebP, preserving decoded RGBA pixels and intrinsic dimensions. Add only portrait metadata to the three existing records. Reuse unchanged circular 96-pixel contain rendering and preserve the three originals and all previous portraits.

**Tech Stack:** Pillow, React, TypeScript, Vitest, Vite, Chromium.

---

## Task 1: Test first

Update the two existing scientific tests for all fourteen supplied member portraits and fifteen main image occurrences including the repeated chair photo. Require Wafaa/Sayed 447×447 and Osama 200×200 with member-specific alt text. Verify expected RED before implementation.

## Task 2: Implement

Re-encode `/home/ubuntu/upload/pasted_file_PlfFM5_image.png` (Wafaa), `/home/ubuntu/upload/pasted_file_63BbQM_image.png` (Sayed) and `/home/ubuntu/upload/pasted_file_WS0DrP_image.png` (Osama) as full lossless square WebPs without crop, resize, enhancements or generated content. Add only their portrait fields. Update current portrait statements in requirements/architecture; preserve historical plans, original uploads and unrelated files.

## Task 3: Verify and save

Run affected tests, TypeScript, build and whitespace checks. Compare decoded RGBA pixels and all original SHA256 hashes; prove that removing the three portrait properties restores the complete previous roster module. Compare every other tracked file and all existing assets byte-for-byte. Verify loaded small circular portraits, fourteen unchanged cards, original track assignments, no errors or overflow in desktop/mobile Preview. Fetch/integrate canonical main, checkpoint intended files, and mirror via the supplied environment variables with existing automatic publication unchanged. Distinguish saved/submitted from confirmed live completion.

## Evidence

Base: 7b53458666767be8bde883f7183cea08555841c6. Wafaa original SHA256 a9defcc3aa1d49e75963ed4eb9e97a7265b3ce2e58c175d8e16bd71b63ac9b16. Sayed original SHA256 b0f4056ba1b27037aa9867db663a234762f3a3b430f5346051f9b1ba7dc100cf. Osama original SHA256 a47ca25f39874407af089ca70f1d5203b5ba26a21ff62967c3bc4665331da4c8. All three original hashes remain unchanged.

Expected test-first RED observed after all three uploads: six failed and five passed in the two focused files. GREEN then passed all 191 tests across 14 files, project TypeScript, explicit focused-test typechecking, production build and whitespace checks. Temporary typecheck configuration was deleted; existing build-size warnings remain non-blocking.

The complete decoded RGBA buffers of all three lossless WebPs equal their source PNGs exactly, with no crop, resize, rotation, enhancement or generated content. Wafaa uses scientific-wafaa-amer.059b2364.webp, 447×447, 160466 bytes; Sayed uses scientific-sayed-riyad.8b521ad5.webp, 447×447, 102888 bytes; Osama uses scientific-osama-shalabia.da857ffb.webp, 200×200, 32630 bytes. Names and the existing Sayed Riyad spelling were preserved.

Removing only the three added portrait properties restores the entire preceding data-module source byte-for-byte. All 806 other tracked files are unchanged, including the existing page/component, route/navigation/homepage wiring, central conference data, organizing page, prior assets, backend, contacts and historical plans. The only nine intended paths are the data module, three new assets, two existing tests, requirements, architecture and this plan.

Real Preview passed at 1920 and 375 pixels: each correct new image is loaded exactly once in its member card, natural dimensions match the original, circular contain window is 96×96, lazy loading and member-specific alternative text are correct, Wafaa remains Track 2, Sayed Track 3 and Osama Track 4. Fourteen unchanged member cards now have fourteen unique supplied portraits and fifteen main image occurrences including the chair callout. No page errors or horizontal overflow; all three mobile card screenshots reviewed. Test browser retains the previously diagnosed Preview-only certificate workaround, without changing website security or configuration.

Independent read-only scope review passed with no issue or unauthorized change. Final canonical fetch showed zero divergence; checkpoint and mirror follow these checks using unchanged automatic publication. Publication completion is not asserted without confirmation.
