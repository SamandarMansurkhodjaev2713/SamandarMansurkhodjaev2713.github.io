# BYRO — the event behind the mark

Bilingual events, scenography and cultural-production portfolio for [BYRO](https://byro.team/). Read AGENTS.md first. The sole main hosted Site is https://byro-cinematic-review-20261103.majorquail512.chatgpt.site/ ; its identity is preserved in .openai/hosting.json. Do not publish this checkout to the historical fourth-wall Site or create another destination.

## Current review status

**v24 redesign** is on branch `v24-redesign`. It is local only and not published. Read AGENTS.md (v24 entry), [docs/redesign-v24-plan.md](docs/redesign-v24-plan.md), [docs/critique-v24.md](docs/critique-v24.md) and [docs/qa-v24.md](docs/qa-v24.md). The status notes below describe older versions.

The current v5 walkthrough revision is local and **not published**; the sole main Site is public and remains v3. Browser access is restored. After the original 38-frame review, the independent reviewer confirmed three focused case captures and the refreshed records: both scored findings are resolved, with **disposition ship for those two fixes, not the whole surface**. This scoped confirmation is not a new global review or a publication receipt.

Current evidence includes 84 route/view geometry checks, 32 case routes, 96 active episodes, nine pure tests and browser-functional checks. Twelve additional clean `js-ready` reflow/landscape checks at843×390 and720×900 recorded zero geometry issues. Final checks confirmed burst/reverse input, menu wrap/Escape/focus return, manual video pause retention/resume, native invalid-brief validation and end-of-footer locale restoration. Local cold-load runs measured LCP 1876/1828/1800ms and CLS .00316 at CPU 4×, configured 1.6Mbps/.8Mbps and 150ms latency; CPU 4× opening rAF probes measured p95 20.7ms phone / 21ms desktop. These are scoped lab measurements, not physical FPS or field INP. Read [docs/qa-v5.md](docs/qa-v5.md), [the rendered review](docs/qa-stage/v5-rendered-finish-review.md) and [the verified capture manifest](.impeccable/review/v5/verified-capture-manifest.json). Five genuine review lenses are documented, not five separate rendered rounds per individual section. Physical iOS/Safari, physical touch and actual browser 200% zoom remain outside evidence. Earlier source-only recapture reports are historical.

## Run

Node.js20+; no application dependencies or package installation required.

```text
npm run build
npm test
npm run preview
```

Open http://localhost:4173/ru/ or http://localhost:4173/en/ . The preview server supports JavaScript modules and partial video ranges. The build emits43HTML documents: five page types and16cases per language, plus a root redirect.

## Active implementation

| File | Responsibility |
| --- | --- |
| src/content.mjs | Published project/service/founder facts and RU/EN editorial content |
| src/stage.mjs | Homepage, navigation/menu, contact and case evidence |
| src/media.mjs / media-manifest.json | Intrinsic dimensions, adaptive sources and image markup |
| public/fonts.css | Onest400 and Oranienbaum400 in both locales;69,888bytes total |
| public/pages.css | Shared secondary-page foundation |
| public/world.css | Base scene/type/responsive system |
| public/experience.css | Latest walkthrough compositions, loaded LAST |
| public/director.js | Scene painting, menu, locale, previews, media and input integration |
| public/scene-navigation.mjs | Pure forward-stop and gesture decisions |
| scripts/build.mjs | Static bilingual generator |
| scripts/validate.mjs | Route, image and link checks |
| scripts/navigation.test.mjs | Nine deterministic input/state tests |
| scripts/layout-audit.js | Browser-only read-only text-range audit, when access is available |
| scripts/preview.mjs | Local static server |

Older styles.css/typography.css/stage.css/site.js are retained historical files, not active owners. The original actual SVG logo geometry is unchanged. Hero/Approach share one event world; an input gesture settles an episode. Ordinary case/archive scrolling stays native. Archive index and grid have independent layouts; missing-media cases have explicit typographic archive covers, not fabricated event pictures.

## Authentic material

docs/asset-manifest.json maps original URLs, project context, dimensions, hashes and derivatives. The available real photographs are served as local quality90WebP variants without upscaling. The authentic landscape source remains the ceiling for sharpness; responsive selection does not create new detail. An authored architectural-lines.svg is abstract interface material, explicitly separate from event imagery.

ZARINA × ROGOV includes one verified authentic14.23-second,540×960video without an audio track, plus its actual poster. It has playback controls and visibility cleanup. Other sequences use real still photographs and are identified as photography. No sound switch implies an absent audio track.

Oranienbaum400 supplies the selected narrow high-contrast serif in RU/EN; Onest400 supplies support and interface text. The actual mark is not a typed font approximation. Retained historical font files are not active faces. Font/source evidence and licenses remain in docs and public/assets/fonts.

## Continuity

Current decisions: AGENTS.md, PRODUCT.md, DESIGN.md, docs/walkthrough-v5.md and docs/motion-v5.md. Actual source status, measured results and pending checks: docs/qa-v5.md. Five executed review lenses and their scope: docs/critique-v5.md. Reference evidence: docs/reference-v5-check.md and prior dated research; sources are inspiration, never BYRO facts by inference.

The brief form is a progressive enhancement that prepares a mailto draft; it does not send through a backend. Without JavaScript, a direct email fallback is provided and the enhancement form remains hidden. Translation and unpublished credits remain client-review matters; no outcomes, awards, clients or extra audio are invented. Material rights/attribution status is recorded in the asset manifest.
