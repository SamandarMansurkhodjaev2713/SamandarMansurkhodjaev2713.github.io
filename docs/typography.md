# BYRO typography · final v4 system

The latest user correction retains the original large BYRO portal HERO and pins thin, narrow, high-contrast serif display throughout Russian and English, especially menu/index lettering. The rejected three-line slogan / side-photo composition and “События / Сценография / Культура” strapline remain removed. The genuine BYRO mark stays its original SVG geometry, never a typeset imitation. Raster references establish character; their exact commercial font was not identified.

## Active roles

| Role | Russian | English | Treatment |
|---|---|---|---|
| Monumental display, section/case headings and menu | Oranienbaum 400 | Oranienbaum 400 | Narrow uppercase editorial scale; individual scene sizes/leading and locale heading tracking |
| Body, navigation, CTA labels, evidence and factual captions | Onest 400 | Onest 400 | Base22px desktop /19px phone; larger narrative support and separate readable interface sizes |
| Project indices and sequence numbers | Onest 400 | Onest 400 | Tabular figures where used; no active mono face |
| Brand | Authentic BYRO SVG | Same authentic SVG | Exact silhouette, no font substitution or geometry changes |

The final English h1/h2/h3 tracking is -.025em; Russian base heading tracking is -.035em. Menu link spans are independent of that heading rule (-.04em desktop, -.035em phone). Display sizes and line breaks are tuned by scene and viewport, including viewport height in the desktop menu. Supporting UI remains sans; this does not turn the site into a book/newspaper composition.

[fonts.css](../public/fonts.css) declares only Onest400 and Oranienbaum400, both normal style with font-display:swap. [The build](../scripts/build.mjs) preloads those same two files for each locale. Their combined size is **69,888 bytes** (30,076 Onest +39,812 Oranienbaum). This is font-file size, not total page transfer. There are no runtime Google Fonts calls. font-synthesis:none is active; em inherits the same face rather than inventing an italic. Some preserved secondary style requests use numeric weights above400, but there is no additional declared face and no synthesized weight: do not document those requests as a supplied550 typeface.

Bodoni Moda500, Commissioner550, IBM Plex Mono400 and Onest500/600 are **retired active roles**. Existing files, source URLs and license records remain provenance. Earlier Oranienbaum/Prata/Literata comparisons and the v3 grotesk decision are history, not the final selection. No bespoke-typeface claim is made.

Full Latin and Russian alphabets including Ё/Й were checked in the recorded font cmaps. The existing [font manifest](font-manifest.json) records source URLs, hashes, coverage and selected status; [font delivery](font-delivery.md) preserves licensing and conversion history.

## Layout safeguards and evidence

- Keep body and control sizes/leading separate from monumental display.
- Preserve bottom/diacritic clearance and real letter metrics; do not condense text with transforms or hide readable overflow.
- Keep desktop previews in their reserved image lane. At tablet/phone widths they enter ordinary row flow, preserving one-tap case navigation.
- Animate menu span faces rather than moving link hitboxes. Section links remain inert during the900ms opening; source timings are not proof of tested focus or rapid-input behaviour.
- Preserve normal-flow reduced/no-JS content, with all Approach notes available.

Current visual evidence is [the v4 finish review](qa-stage/v4-finish-review.md): all24 required homepage/menu captures, targeted image/fallback/active-state supplements and the additional English Selected Work index after the final serif correction. It supports the sampled narrow serif character, readable hierarchy and separate text/media regions. It does not establish full English parity, all secondary pages, all required widths/landscape/zoom, every transition, physical Safari or performance. Earlier qa/typography-layout-final.json and related pre-v4 captures are historical; do not present them as v4 acceptance. Source owners are [world.css](../public/world.css), [pages.css](../public/pages.css), [stage.mjs](../src/stage.mjs) and [director.js](../public/director.js).
