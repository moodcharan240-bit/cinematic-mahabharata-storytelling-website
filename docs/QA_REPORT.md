# QA report

> **Translation/art caveat:** Hindi/Telugu summaries are unreviewed drafts; they are not source-verified or native-speaker approved. Three new symbolic character illustrations are a practical first batch, not hundreds of distinct artworks.

## Local verification for this revision
- `npm run typecheck`: passed.
- `npm test`: passed, 131 tests.
- `npm run validate`: passed; 60 characters, 20 chapters, 16 places, 23 weapons, 12 life rooms and 18 war days.
- `npm run build`: passed; one self-contained app HTML at 3.51 MB (2.27 MB gzip), plus the manifest, icon and service worker.
- `git diff --check`: passed.
- Local `npm run test:e2e` could not launch because this workspace does not have Playwright's Chromium executable installed. The PR CI and merged-main workflow both installed Chromium and passed both browser tests, including the offline reload test (workflow run [49479777704](https://github.com/moodcharan240-bit/cinematic-mahabharata-storytelling-website/actions/runs/49479777704)). The same main workflow successfully deployed Pages and completed Lighthouse.

## New scope in this revision
- English narration now includes two additional original passages for each of 20 chapters. It remains a condensed retelling and is still below the brief's 700–1,100-word target per chapter.
- Hindi and Telugu short-summary drafts for all 20 chapters; full narration remains English. Drafts are explicitly marked as unreviewed and requiring native-speaker review.
- One additional carefully scoped dossier (Kripi), bringing the catalogue to 60.
- Three distinct symbolic character illustrations (Karna, Draupadi and Arjuna) in addition to the original ten shared key-art plates.
- Static PWA manifest, icon, service worker and offline reload coverage were added. The app remains a static Vite/GitHub Pages project with no backend or SSR.
- Ask Sanjaya remains retrieval-only; no generative model/API has been added.

## Verification limits and required human review
- Browser smoke and offline reload tests passed in CI; they do not replace manual visual review or cross-browser/mobile testing.
- Playwright and Lighthouse in Chromium do not replace manual visual review or cross-browser/mobile testing.
- Translation drafts need native Hindi and Telugu speakers to review accuracy, register, terminology and typography. Until then, drafts are explicitly unreviewed.
- Recheck all retellings against the selected Mahabharata edition; review sensitive scenes, archaeology statements, interpretive scores, visual polish, speech synthesis and assistive-technology behavior.
- Lighthouse scores are collected for review, but there is no hard performance/accessibility budget.

## Definition of Done: honest status
| Item | Status |
|---|---|
| Zero 3D | ✅ |
| Prologue + 18 Parvas + Epilogue | ◐ English narration expanded by two passages each; still a condensed retelling below the 700–1,100-word target |
| Hindi / Telugu | ◐ Short-summary drafts for all 20 chapters; unreviewed, not full narration |
| Voice narration with synced highlight | ✅ Web Speech; device voices vary |
| 60+ characters | ✅ 60 dossiers; most non-hero dossiers remain shorter than the full hero dossiers |
| Map, journeys, places, tree, 18-day war, weapons, rooms | ✅ 16 places / 23 weapons / 12 rooms |
| Ask Sanjaya | ✅ Retrieval-only with citations; no LLM/API |
| Artwork | ◐ Ten shared key-art plates plus three distinct symbolic character illustrations; hundreds of per-item illustrations remain unmet |
| Credits ledger, Source/Confidence badges | ✅ `/credits`, badges on facts; new generated assets have credits |
| Performance/accessibility/SEO budgets | ◐ Lighthouse audit has no score thresholds; Vite SPA remains static, no SSR |
| PWA/offline | ✅ Static service-worker shell and offline reload passed in Chromium CI; verify on more devices/browsers |
| Playwright E2E, Lighthouse | ✅ Two Chromium E2E tests, Pages deploy and Lighthouse audit passed on merged main (workflow run 49479777704); no hard Lighthouse thresholds |

## Remaining gaps
Full-length narration, reviewed full Hindi/Telugu translations, distinct artwork at the scale of hundreds, deeper dossier coverage, real recorded TTS, hard Lighthouse budgets, browser-level verification and human review remain outstanding. No backend migration is planned; retrieval-only Sanjaya and static GitHub Pages are deliberate constraints.
