# Font delivery and attribution

## Current active delivery · v4, 4 November 2026

Only **Onest400 normal** and **Oranienbaum400 normal** are declared by [fonts.css](../public/fonts.css) and preloaded by [the build](../scripts/build.mjs), in both Russian and English. Onest supplies body/UI/captions/indices; Oranienbaum supplies display/menu lettering. Files are self-hosted WOFF2, 30,076 and39,812bytes respectively, **69,888bytes combined**. font-display:swap and font-synthesis:none are active; no italic face is supplied. This total describes the two font files, not page payload or measured transfer.

Bodoni Moda500, Commissioner550, IBM Plex Mono400 and Onest500/600 remain in historical assets/provenance but are not active faces. [font-manifest.json](font-manifest.json) marks the final selected faces. Do not infer runtime use from a retained file or older role description.

## Preserved licensing and conversion history

All original copyright statements and OFL files are distributed with the fonts. Oranienbaum and the retained IBM Plex Mono declare Reserved Font Names. Their webfont files retain the complete original glyph repertoire and source font table contents: the only transformation is WOFF2 compression. Existing provenance records table equivalence after decompression, excluding the format checksum adjustment and WOFF2 compression flag in head (bit11). Glyphs, hinting, layout tables, names and other metadata remain unchanged. No subset or rehinting was applied to these two fonts.

Onest and the retained Bodoni Moda have no Reserved Font Name declaration in their distributed license headers; their Latin/Cyrillic webfont subsets retain copyright and licensing information. Required alphabets were verified before delivery. The historical Commissioner derivative is a static instance (wght550, FLAR25, VOLM0, slnt0), Latin/Cyrillic/punctuation subset, WOFF2; its distributed SIL OFL1.1 license declares no reserved font name. This is provenance, not a current display role.

See the official [webfont/RFN guidance](https://openfontlicense.org/webfonts-and-reserved-font-names/) and [OFL FAQ](https://openfontlicense.org/ofl-faq/). This document records the existing implementation provenance; this documentation pass did not repeat font conversion or license-table validation. It claims neither endorsement by the original designers nor that BYRO designed these typefaces.
