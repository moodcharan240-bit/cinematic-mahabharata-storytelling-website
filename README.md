# Mahabharata Universe

*Hear the epic. Meet the people. Walk the world.*

A cinematic, image-led interactive telling of the Mahabharata: 18 Parvas plus Prologue and Epilogue, 60 character dossiers, an illustrated map with journeys, a day-by-day Kurukshetra explorer, an armory, places, an Ancient Life museum, and reflective play. **No 3D models or WebGL scenes anywhere.**

## Run

```bash
npm ci
npm run dev                          # develop
npm run typecheck                    # strict TypeScript check
npm test                             # route and logic tests
npm run validate                     # check data references, image alt text and credits
npm run build                        # one self-contained app HTML plus the PWA manifest, icon and service worker
npx playwright install chromium      # one-time install for local browser checks
npm run test:e2e                     # Chromium smoke tests against the production preview
npm run lighthouse -- https://moodcharan240-bit.github.io/cinematic-mahabharata-storytelling-website/  # audit; saves JSON under the OS temp directory
npm run optimize-images              # re-encode art-source/ as AVIF in src/assets/img/ (updates tracked artwork)
```

Deploy: upload `dist/` to Vercel/Netlify/any static host (hash routing, so no rewrites are needed).

## What is here

See `docs/DECISIONS.md` for the stack adaptation and `docs/QA_REPORT.md` for an honest status against every Definition-of-Done item, including what is partial.

| Area | Route |
|---|---|
| Landing, Hall of Worlds | `/` |
| Story (20 chapters, narration, karaoke highlight, Moments, share cards, lean-back) | `/story`, `/story/:id` |
| People (reveal sequence + 14-tab dossier) and Compare | `/characters`, `/characters/:id`, `/compare` |
| Map (layers, journey mode, Then vs Now) | `/map` |
| Places (day/night, hotspots, time layers, before/after) | `/places`, `/places/:id` |
| Dynasty tree, constellation, path finder | `/dynasties` |
| War explorer, vyuha diagrams, Cinematic War Mode | `/war` |
| Armory (spotlight, duel) | `/armory` |
| Ancient Life (12 rooms) | `/life`, `/life/:room` |
| Dilemmas, Vantage, Scenes, Persona, Quiz, Gita Chamber | `/play` |
| Codex, classroom print sheet, credits, about | `/codex`, `/credits`, `/about` |

Shortcuts: `Ctrl/⌘ K` search · Ask Sanjaya orb · type `chakra` for the Sudarshana cursor trail · pluck the bowstring in the footer · there is a Konami code.

## Add content

Add an entry to `src/data/*.ts` and run the validator. Art lives in `art-source/` (originals) and `src/assets/img/` (optimised, inlined into the build). Prompts: `scripts/image-prompts.json`.
