# BYRO v7 — continuous light, source QA

4 November 2026. This records source verification; the native publication receipt is delivered separately. Main destination remains https://byro-cinematic-review-20261103.majorquail512.chatgpt.site/ . No other Site is a release target.

## Implemented and preserved

The approved HERO → occasion → Approach sequence now uses one optically aligned photograph across the real mark/background, a directed O light handoff, restrained room dissolve, semantic line/word reveals and the same room for the first two Approach notes. Programme text has a protected photographic field rather than a rectangular card. The third real detail enters from below. Current fonts, actual mark geometry, resting exposure0.14, intro cadence and all original photo/video/font bytes are retained.

Contextual desktop cursor uses a negative O-related ellipse, truthful state labels and65ms time-based following; native pointer remains, custom cursor hides on scroll/keyboard/selection/fields and is absent on touch/reduced mode. Menu selection, rapid reopen/close ownership and focus return are hardened. Work, material, montage, services, studio, documentary headings, contact and footer share the approved spatial/typographic language. Two action families remain; Telegram is secondary. Video receives fixed-header clearance while preserving its entire portrait frame and real controls.

Per-frame inherited HERO properties were replaced with direct transforms/opacity on their owning layers. Entry fill/settle stop when passage begins. There is no new dependency, WebGL, full-screen animated blur, image recompression or competing scroll engine. Reduced mode exposes programme and all notes in ordinary flow; its hidden Approach photographs are not fetched and montage hydrates near use. Early layout reservation removes the initial fallback-to-enhanced shift, with a tested recovery for module failure.

## Actual functional and geometry checks

- Final source:43 generated HTML documents,1130 internal references,302 bundled image references; JavaScript syntax and nine pure gesture regressions pass.
- Final32 case routes (16×RU/EN) at360×667: runtime ready, menu handler enabled, zero reported horizontal overflow, clipped text ranges, image/title collisions, text outside the page or undersized key controls. Evidence:cases-final-360.json.
- Final8 secondary routes (archive,services,studio,contact×RU/EN) at360×667: same zero geometry findings after heading arrivals finish. Evidence:secondary-final-360.json and page-*.png.
- Homepage RU/EN geometry at actual widths360,390,767,1023,1440,1920: zero recorded findings. Requested768/1024 round to767/1023 under browser zoom; report the actual values. The1920 check is DOM geometry, not a trustworthy full-width raster capture. Narrow chapter lettering found on a843×390 landscape pass was corrected at701–1100px.
- End states of HERO/event/all three notes at360×667 and390×842, desktop1440×900; chapter, work, video, services, studio, contact, menu and three montage shots captured and inspected. Contact sheets:review-desktop-a.png,review-desktop-b.png,review-mobile.png. End-state screenshots explicitly finish finite CSS animations; gesture timing is measured independently, not inferred from stills.
- Archive index/grid ×all/event/set/special:16/10/2/4 visible entries, zero geometry findings. Evidence:archive-mobile.json. Existing native URL/filter and separate grid composition retained.
- Rapid open →close →reopen →duplicate open settles open with nav enabled/aria-expanded true. Escape closes, removes body lock and returns focus to original menu button. Evidence:controls.json.
- RU→EN at opening y2300 restores y2300 and the matching Find the light note. Menu→selected closes and lands at top−.51px; Back restores y2300. Evidence:controls.json and the valid menu/Back fields in handoff-with-invalid-window-wheel.json.
- Trusted native wheel starts a passage; reverse cancels at y785 and remains y785 after500ms. Evidence:native-wheel-reverse.json. This is a real browser input event, not physical touch hardware.
- Controlled DOM touch plus height-only resize390×842→390×820 completes at y1112.5 with full event opacity1, programme settled and no scroll lock. Evidence:touch-height-resize.json. Width changes/reverse remain cancellable.
- First-visit intro/Skip at top: intro hidden, body unlocked, no inert page roots, focus returns to HERO action. Evidence:intro-skip.json; mobile-intro.png preserves an authentic frame. The failed earlier artificial mid-page first-visit setup is not a focus pass.
- Reduced mode: event display grid, CTA not inert, all three notes visible and zero recorded geometry findings. Evidence:reduced-motion.json,reduced-event.png.
- Fault injection: the exact generated document in a same-origin test frame, module disabled. Recovery yields light flow, enhanced marker removed, intro hidden, zero inert elements, no body lock and a readable programme grid. Disabled menu is hidden by fallback rules; native page links remain. Evidence:boot-failure.json. This is a controlled recovery test, not an external outage.
- Native project hover: pointer coarse=false, actual CSS:hover true, cursor active/is-case with Открыть проект label; correct decoded Pushkin preview. Evidence:cursor-hover.json.
- Actual video after fixed-header correction: readyState4, playing at currentTime.4986; top123.71 below header107.99; control bottom819.73 within900px viewport. Evidence:video-frame-clearance.json. Authentic540×960 MP4 still has no audio track; no higher-resolution footage is invented.
- Final normal browsing of32 cases and8 secondary routes recorded no console errors. Two earlier test-only errors came from incorrectly dispatching a synthetic WheelEvent to Window rather than an Element; they are not accepted interaction evidence.

## Measured performance

All figures are single controlled browser samples, not field CWV, physical FPS or a promise for every device. Measurements use the focused IAB tab with focus emulation enabled; unfocused tab samples were throttled to approximately1Hz and are explicitly invalid.

| Test | Conditions | Result |
|---|---|---|
| Opening before direct-property optimisation |1440×800,CPU×4,focused,2.2s rAF proxy |150 intervals;p9534.8ms;17>34ms;max62.8ms |
| Opening after optimisation | Same viewport,CPU×4,focused,2.2s |183 intervals;p9521ms;2>34ms;max34.8ms;end950 vs expected950.4 |
| Phone opening |390×842,CPU×4,focused,controlled touch,2.2s |276 intervals;p9513.9ms;0>34ms;max14ms;end1112.5 vs expected1112.43 |
| Cold local initial load |390×842,CPU×4,configured1.6Mbps down/.8Mbps up,150ms latency,HTTP cache disabled,service worker bypassed,intro skipped |LCP1944ms;CLS0;one long task;DOM1713.5ms;load1902.8ms |

Cold document transfer197634 bytes; recorded resources137030 bytes; combined334664 bytes. Native local response start9.6ms is not production hosting latency. Background-invalid rAF files are retained with explicit invalid names. Removing the startup composition switch reduced the earlier local CLS.08326 to0. Performance measurements precede only the final reduced-mode specificity/lazy-hydration and video-clearance corrections; the measured post-load normal opening code is unchanged.

## Limits and release scope

The existing host ignored packaged static cache headers and once returned an EN case HTML response after32 seconds in v6. The retained public image/font service worker improves repeat media, not HTML response latency. A new publication is not proof that the external hosting delay is fixed. Record new hosted observations separately.

Physical iPhone/Safari, real-device thermal throttling, field INP, actual200% browser zoom, full high-DPR screenshot coverage and a general60fps guarantee remain unverified. Native touch dispatch was not available; touch evidence is controlled DOM input with coarse-pointer responsive emulation. Actual source media resolution is preserved, not increased artificially. No award or nomination is claimed.

Review was executed inline using Impeccable's degraded finish-review role; no independent human/sub-agent review is claimed. The release disposition is scoped to these refinements and evidence. Five actual critique passes are recorded in critique-v7.md; they are not five separately rendered redesigns of every section.
