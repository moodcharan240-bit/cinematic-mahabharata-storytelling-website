# QA report

## What was verified
- `npm run typecheck` (`tsc --noEmit`, strict): clean.
- `npm test` (Vitest + jsdom): checks expected content on each public data route, including the character index, and tests search (Devanagari, epithets), Sanjaya (citations, honest "not found", injection stripped) and vyuha geometry.
- `npm run validate`: 59 characters, 20 chapters, 16 places, 23 weapons, 12 rooms, 18 war days; every checked cross-reference, image alt text and credit resolves.
- `npm run build`: succeeds as one `dist/index.html`; current measured size is about 3.1 MB (2.0 MB gzip), down from 4.24 MB after switching optimized image derivatives to AVIF.
- On pull requests, GitHub Actions runs type-checking, unit tests, data validation, build and Chromium smoke tests against the generated preview. After a push to `main`, it additionally deploys Pages and runs Lighthouse against the deployed URL; the JSON report is kept as a workflow artifact.

## Verification limits
- Playwright and Lighthouse run in Chromium in CI; they do not replace manual visual review or testing across browsers/devices and real mobile networks.
- Speech-synthesis voices, actual Web Audio output, and assistive-technology behavior still vary by device and need human review.
- Lighthouse scores are collected for review, but there is not yet a hard performance/accessibility budget that fails deployment.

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
| Performance/accessibility/SEO budgets | ◐ Lighthouse audit is automated; no score thresholds yet. Single-file output is ~3.1 MB (2.0 MB gzip) after AVIF optimization |
| PWA/offline, Next.js SSR/SEO, serverless AI, i18n lib | ❌ see DECISIONS.md |
| Playwright E2E, Lighthouse | ✅ Chromium smoke tests plus a post-deploy Lighthouse report in Actions artifacts |

## Needs human review
Hindi/Telugu names and titles; all narration for fidelity to the BORI text (condensed retelling, some details marked Tradition); sensitive scenes (dice hall, night raid); archaeology statements; interpretive scores; visual polish and audio across real devices.

## Remaining product/content gaps
Expand narration to full length; per-character art; full Hindi/Telugu narration; real TTS audio; stronger Lighthouse budgets; PWA/offline support; serverless Sanjaya route behind the existing interface.
