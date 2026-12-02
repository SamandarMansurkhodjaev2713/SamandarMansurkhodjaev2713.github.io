> **Current v7 contract — 4 November 2026:** read [motion-v7.md](motion-v7.md), [qa-v7.md](qa-v7.md) and [DESIGN.md](../DESIGN.md). Final CSS order is fonts → pages → world → experience → choreography. Existing director.js/scene-navigation.mjs retain one input/scroll owner. Opening motion now uses direct owning-layer properties, optically aligned real media, semantic text and readable capability fallback. This document's older tables are historical; source QA and native publication are separate evidence.

# Motion specification

Global: real photographs until genuine video is verified. Native scrolling. No sound control on stills. Animate transforms/opacity and purposeful mask geometry; no decorative GPU scene. Reduce complexity for reduced motion, Save-Data and low device-memory hints. Never conceal content when JavaScript fails.

| Scene | Trigger / choreography | Desktop | Mobile | Reduced / light |
|---|---|---|---|---|
| Intro | First session, ≤3.2s, three staged photographic shots → wordmark; Skip always available | Full-frame cuts and expanding aperture | Fewer layers, portrait crop | Skip automatically; no delay |
| Hero | Key pinned climax, about 140vh travel; paper mark aperture expands through O region into museum, brief image hold then phrase | Preserved SVG geometry, camera scale, light→dark | Shorter travel; phrase separate from mark | Static mark and authentic full-width frame, natural flow |
| Manifesto | Viewport entry: line masks and image-plane displacement | Large typographic plane and offset detail | Stacked lines, shorter movement | All content visible |
| Featured chapter | Image crop opens with scroll; title remains anchored at image base | Wide museum scene, separate detail/context | Tall crop; no tiny metadata | Static frame and text |
| Project index | Hover/focus: row contrast, preview moves within safe bounds; exit settles | Pointer-driven preview | Viewport-center activates inline still; one tap navigates | Still previews, no following cursor |
| Case transition | Selected image fills first case frame with title continuity, native cross-document View Transition if supported | Named media/title transition, ~650ms | Same progressive enhancement | Normal links; browser Back intact |
| Montage | Second pinned climax; three photos edit by scroll through light/space/people | Full frame with spatial inset | Single tall frame, shorter travel | Three images in natural flow |
| Services | Active row expands real example and description | Large title + scene | Accordion-like readable rows | No displacement |
| Studio | Documentary image crop + biography reveal | Portrait/biography spreads | Stacked portraits, name then biography | Static complete story |
| Contact | Event frame recedes while phrase/action comes forward | Spatial shrink, clear final CTA | Shorter recede, CTA remains 44px+ | Static photograph and CTA |
| Menu | Clip curtain, staggered type, preview; section choice sets destination label and distinct staged departure | Full-screen with preview | Large targets, touch focus, scroll at low heights | Immediate dialog state; focus trap, Escape, return |
| Language | Matched route change with textual wipe; preserve section hash when valid | ~500ms | ~350ms | Normal navigation |
| Controls | Pointer-only magnetic displacement ≤8px, animated arrow/label | Coarse motion never changes hit area | Press feedback only | No displacement |

Interruption requirements: rapid menu toggles cancel pending focus timers; pending navigation ignores duplicate activation; pageshow restores visible content; hidden tab stops optional animation work; resize recalculates stage geometry and preview clamps. Overlay background becomes inert. Current implementation status and missing mechanisms must be recorded in QA, not inferred from this specification.


## Current v8 revision — 5 November2026

See docs/critique-v8.md for five executed critical passes, docs/motion-v8.md for the current input/scene contract and docs/qa-v8.md for current measurements and limits. The client reaffirmed Villa Eugénie, Bureau Betak and Sturdy as the primary references. Fonts and resting HERO exposure remain frozen. The source is published only to the existing cinematic-review Site.
