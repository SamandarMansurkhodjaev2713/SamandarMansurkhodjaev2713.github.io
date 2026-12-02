# v14 delivery follow-up — full-quality first frame in the document

5 November2026. Continues v13 form/cursor/preview work; read qa-v13.md for the five executed refinement passes and tested behaviour.

The public v13 control measurement did not confirm the early provisional LCP3968ms: final LCP was7220ms. HTML TTFB2767ms, HERO starts2847ms and its separate request takes4329ms. Next room starts7552ms, proving startup competition was removed but the image endpoint itself remained slow. Do not quote3968ms as the final result. Detailed public values are in the external BYRO_V13_PUBLIC_COLD.json receipt.

v14 removes that separate image round trip. The exact original public/assets/media/pushkin-01.webp (243678bytes,1680×1117) is encoded once, only on the two homepage documents. One parser-time loader shares the same URI with the background, light window, letter fill and depth plane; the matching intro photograph reuses it. No image recompression, resolution reduction, hidden duplicate payload per plane, removed animation or new library. Normal noscript fallback and all other routes' responsive images remain. First-visit3-shot intro and Skip remain. Fonts are discovered before the image payload.

Local browser confirmed all4 planes decode at1680×1117 from the embedded source and0 external pushkin-01 requests; the full forward gesture reaches the event with title opacity1. Static byte/occurrence integrity is checked independently. v13 form/cursor changes are unchanged. Public cold confirmation and any hosting latency limitation belong in the external final receipt after deploying the exact commit.

Physical Firefox/iPhone and universal no-frame-drop performance remain unverified. HTML TTFB is not fixed by embedding a photograph; do not claim otherwise. This is a targeted critical-path correction, preserving the visual work.
