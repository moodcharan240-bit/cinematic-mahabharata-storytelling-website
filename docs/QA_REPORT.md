# QA report

## What was verified
- `npm run typecheck` (`tsc --noEmit`, strict): clean.
- `npm test` (Vitest + jsdom): checks expected content on each public data route, including the character index, and tests search (Devanagari, epithets), Sanjaya (citations, honest "not found", injection stripped) and vyuha geometry.
- `npm run validate`: 59 characters, 20 chapters, 16 places, 23 weapons, 12 rooms, 18 war days; every checked cross-reference, image alt text and credit resolves.
- `npm run build`: succeeds; single self-contained `dist/index.html`.
- The GitHub Pages workflow runs type-checking, tests, data validation and the production build before deployment. There is one Pages deployment workflow (Vite); the sample Jekyll deployment was removed to prevent competing deployments.

## Not verified (environment limits)
- No real-browser run: Chromium could not start in the sandbox (missing `libnspr4`). Visual polish, motion feel, Lighthouse scores, cross-browser/device behaviour, speech-synthesis voices and Web Audio output are **untested**. Please run `npm run dev` and review.

## Definition of Done: honest status
| Item | Status |
|---|---|
| Zero 3D | ✅ |
| Prologue + 18 Parvas + Epilogue (English) | ✅ ~170-300 words each (brief asked 700-1100): a **condensed** telling |
| Hindi / Telugu narration | ❌ names, titles, nav only |
| Voice narration with synced highlight | ✅ Web Speech, word-level karaoke; device voices vary |
| 60+ characters, full reveal | ◐ 59 dossiers, reveal sequence for all; 14 heroes have full fields, others shorter; hero extra story scenes ❌ |
| Map with layers + journeys; 15+ places; tree; 18-day war; 20+ weapons; 12 rooms | ✅ (16 / 23 / 12) |
| 15 signature features | ◐ all present in some form; Ask Sanjaya is retrieval not LLM; Audio Documentary uses speech + auto-scroll |
| Image volume (hundreds) and per-item images | ❌ 10 key plates reused; weapons/places use shared art + emblem icons |
| Credits ledger, Source/Confidence badges | ✅ `/credits`, badges on facts |
| Performance/accessibility/SEO budgets | ❓ not measured. Single-file build is ~4.2 MB (2.8 MB gzip) which will miss the LCP target on slow 4G; a multi-file build with AVIF would fix it |
| PWA/offline, Next.js SSR/SEO, serverless AI, i18n lib | ❌ see DECISIONS.md |
| Playwright E2E, Lighthouse CI | ❌ |

## Needs human review
Hindi/Telugu names and titles; all narration for fidelity to the BORI text (condensed retelling, some details marked Tradition); sensitive scenes (dice hall, night raid); archaeology statements; interpretive scores.

## Next
Expand narration to full length; per-character art; real TTS audio; split bundle + AVIF; add serverless Sanjaya route with the Anthropic API behind the same interface; Playwright and Lighthouse CI.
