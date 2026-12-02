# BYRO v9 — screenshot and motion correction, 5 November2026

The supplied screenshots contradict v8's settled viewport-only acceptance. In particular, a number at the edge of a coloured row is an internal layout defect even without horizontal page overflow. The new check measures actual text ranges against each row's internal safe area.

## Five executed critical passes

1. **Diagnose:** identified flush number/meta/line lanes, an over-wide integrations heading, competing scroll/paint rAF callbacks, sevenfold masked-photo scale, and Approach text starting near the END of travel. Preserved approved fonts, exposure, real mark and primary client references.
2. **Containment:** rebuilt project grids with22–26px internal padding and an independent number lane; removed surplus dash markers. Services get22–28px padding, an unconstrained safe heading column and a language-tested responsive size. Normal image ratios and source files remain intact.
3. **Choreography:** scroll movement and scene paint now execute in ONE callback. Approach changes at.60/.80 between its.51/.71/.91 rests; its420ms text arrival completes during travel rather than adding an850ms delay afterwards. Montage begins its title/image change earlier and uses owning-element transforms rather than inherited per-frame CSS variables. Portal scale is capped4.2x, its photographic fill fades during passage, and the O silhouette hands into the actual room. Next-room image warms120ms after HERO entry, not only after scrolling starts.
4. **Material and composition:** rejected the coloured ellipse as generic. Active rows now reveal a protected crop of their actual project scene with bounded opacity/translation, reused from decoded responsive media. No additional fake scene, stock image, filter or lower-quality derivative. Desktop previews supply the same decoded source to the background. Phone HERO gains a larger, higher wordmark while its heading/action keep separate safe regions.
5. **Rendered/interaction confirmation:** inspected phone project/service captures and native desktop hover; checked real internal text containment at360/390/767/1440 for RU and EN;0 failures. Measured movement separately from settled screenshots; checked mid-travel active text. All32 desktop case routes and40 mobile case/secondary routes have0 recorded overflow/clipping findings and working runtime.

## Current measurements

Focused IAB Chromium. Actual CSS viewports are recorded in JSON, browser zoom0.8. CPU4 samples use real rAF intervals; touch is controlled DOM TouchEvents with coarse-pointer emulation, not a physical phone. Static captures finish finite CSS animations; those captures do NOT prove animation performance.

| Test | Observed |
|---|---|
|Phone390×842 opening,CPU4|252 intervals,p9513.9ms,max20.8ms,0 intervals>34ms; settles1112.5; next room decoded|
|Desktop1440×900 opening,CPU4, trusted wheel|195 intervals,p9520.9ms,max27.8ms,0>34ms; settles1068.75. v8's comparable sample had2>34ms,max41.6ms|
|Phone360×667 montage,CPU4|p957.1ms,max27.6ms,0>34ms; next titleSpace at its intended rest|
|Mid-travel Approach|At650ms of900ms travel, Find the light already active and within1.08px of its final text position; no additional full-length text wait after scrolling|
|Cold360×667,CPU4,1.6Mbps down/.8Mbps up/150ms configured,cache disabled/SW bypass|LCP2044ms,CLS0,1 long task,load2024.8ms,document220098B; next-room image already decoded|
|Geometry|8 RU/EN homepage configurations; both viewport and row-internal containment pass.32 desktop cases and40 mobile routes pass.43 documents,1130 internal references,304 image references,13 gesture tests pass|

The record is scoped: no universal zero-lag claim, real-device iOS/Android/thermal/high-DPR tests or field INP. Hosting response latency remains separate from frontend frame work. v8 data is historical, not silently reused as v9 proof. See evidence-v9/*.json and PNGs. Publication is recorded separately with the exact source commit and build IDs.

## Motion/accessibility

Native reading remains outside the two pinned chapters; no new scroll-event snapping. Reverse/keyboard/touch cancellation and momentum gate remain the tested scene-navigation module. Reduced-motion/capability-light paths retain all content and remove spatial fill motion. Project focus has the same protected preview; essential content is never hover-only. No sound control was invented for the silent authentic film.
