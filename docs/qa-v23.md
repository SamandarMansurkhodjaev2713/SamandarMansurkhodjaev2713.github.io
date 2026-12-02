# BYRO v23 — first gesture after the complete intro

1. Measured three cold full-intro passes per viewport on public v22. In sampled slow frames the room photo was already available. Chrome's trace attributes the largest measured costs to main frame callbacks, style updates and the paint lifecycle.
2. Assign and decode the room while its matching photograph is shown in the intro. Skip, return visits and the later image-ready guard still share the same hydration path.
3. In the first sticky shot, feed the camera the scroll target in device pixels. The browser still scrolls on every changed position. Finish and invalidation read actual positions. The remaining chapters keep the original path.
4. Reuse the camera position for the hero light, avoid inherited opacity changes and skip the downstream effects while the first shot is inside the sticky stage. Original curves, lengths, layers and responsive photo sources stay in place.
5. Compared traces, checked the final frame in Chromium, built 43 routes, and ran all 15 navigation tests. Public cold runs are recorded separately with their viewport, CPU and trace conditions. The source asset and stylesheet comparisons confirm byte identity with v22.

The mobile check uses trusted Chromium touch input and a 4× CPU slowdown in a 390×843 viewport. This does not measure physical device/GPU performance. The published report distinguishes frame intervals from trace measurements of work within frames.
