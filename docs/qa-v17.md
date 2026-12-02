# BYRO v17 — scene runtime optimisation

5 November2026. Same main Site, source v16 as baseline. No animation values, timings, easing, text, font or original media bytes changed.

Five executed passes:
1. Collected foreground Chromium wheel traces and Performance metrics on public v16 at1439×900 and391×844, CPU4. Opening desktop p9527.8ms/max41.6ms/7 intervals>34ms; phone p9520.9ms/max34.7ms/1>34. Montage desktop20.7/21.0ms, phone14.1/27.7ms.
2. Identified repeated scene-node lookup, deferred-image traversal and redundant aria-hidden/inert writes. Memoised static hydration, cached nodes, guarded attribute/inert updates. Paint uses one scroll snapshot rather than repeatedly reading scroll state after mutations. Decode is requested before needed photographic reveals.
3. Added layout/paint containment to already clipped stage/shot planes. Montage promotes only nearby layers within900px, releasing outside that window. Hero scene photo/veil/depth get explicit compositor hints while its scene is nearby. Same visual opacity/transform equations and full-quality source images remain.
4. Comparable local CPU4 tests: montage style recalculations307→64 desktop,331→82 phone. This is fewer recalculations, not a claim of identical frame count or lower total script time: moving intervals differ. Initial after test desktop opening7→0>34ms; normal first opening exposed two late frames during the optical passage, prompting the explicit hero background-layer correction.
5. Final hero test after compositor correction: desktop normal p957.2ms/max7.5ms/0>34; desktop CPU4 p9514.0ms/max34.6ms/1>34; phone CPU4 p9514.0ms/max28.3ms/0>34. Montage normal desktop7.2/7.8ms and phone7.1/7.2ms, both0>34. CPU4 montage after13.9/21.0ms desktop and20.8/20.9ms phone; phone p95 did not improve in that sample, despite lower maximum/style count. Reverse cancellation tail drift0 for both scenes. Reduced motion exposes all3 notes, switching back restores the correct active note.0 phone horizontal overflow.43 pages/1002 internal refs/312 image refs and15 navigation tests pass. Exact embedded WebP byte identity remains verified.

Before/after runtime tests use public warm v16 versus warm local v17; network loading is excluded by preparation. Browser, CPU rate and actual dimensions recorded; phone differs by1px. These are lab rAF intervals, not physical mobile FPS, field INP or a no-jank guarantee. One CPU4 desktop interval remains34.6ms. Physical iPhone/Android/Safari not verified. One oversized tool batch timed out and lost its unsaved partial after result; only completed saved runs are used.

Evidence: docs/evidence-v17 raw before/after/final/normal/reversal JSON. Publication and actual-main-site confirmation are recorded externally after deployment. No valid form submission or external message.

