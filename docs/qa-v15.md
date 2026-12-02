# BYRO v15 — rapid scrolling and scenic focus

5 November 2026. Refines v14 on the same main Site. Oranienbaum/Onest, exposure0.14, authentic mark and every original photo/video byte remain unchanged. No section, intro shot, transition or animation family removed.

## Five executed critique and improvement passes

1. **Input baseline.** On the actual published v14, trusted wheel at the left and right both advances the opening. Reversal during a move cancels at the current point without a queued return. The previously reported asymmetry was not reproduced; do not claim to have fixed it again. Separate raw baseline trace is retained. This baseline ran without CPU throttling and cannot be compared as equal conditions to the CPU4 stress sample below.
2. **Cursor semantics and authorship.** The two-axis v14 pointer lost section identity over controls. Replace it with small asymmetrical calligraphic optical contours and an independent precise centre. Scene world and action mode are separate: hero / event / place / light / gather / work / material / space / people / practice / invite / navigation, plus read fallback. Hover opens the contours, press contracts the optics, and small directional tilt settles after120ms. No trailing pointer, full-screen effects, perpetual cursor loop or new dependency. Cues use the existing RU/EN interface voice.
3. **Modal and control ownership.** The custom pointer previously moved into the native menu top layer only after another mouse move. It now moves with menu opening. Actual menu test confirms parent DIALOG, world navigation, mode close. Coarse pointer, text fields, keyboard, reduced motion, forced colours and selection retain native pointer. Video state changes schedule a context refresh after actual play/pause, including asynchronous events, so a stationary pointer does not retain a stale action. Checked all6 featured projects and shared service/CTA/video families. Initial synthetic coordinate sweeps missed3 controls outside the viewport; corrected targeting from fresh visible rectangles verified their real hits. Those targeting misses are not recorded as site defects.
4. **Bounded stress and composition.** Local foreground connected Chromium, CPU4, 1440×900 desktop and390×843 touch-layout emulation. All5 opening stops settled in order, showing the complete event and three distinct notes before ZARINA. Reverse tail drift0 for opening and montage on both layouts. The browser does not support CDP touch dispatch/synthesised scroll, so mobile handler tests use explicitly untrusted DOM TouchEvents; they do not establish native touch momentum or physical Safari behaviour. Trusted wheel cancellation is tested separately.88 RU/EN states at360/390/768/1440 (opening, ZARINA, selected, material, three montage states) report0 horizontal overflow, outside text or clipped text. Actual crop screenshots show the full mobile menu and readable ZARINA frame. A tiled full screenshot capture was discarded as a browser backing-store artefact; clipped capture and DOM agreed.
5. **Behaviour and access.** Actual menu open / close / reopen / section selection reaches expertise with focus and top approximately0. Form rejects empty fields, focuses project and shows a useful inline message; populated fields clear invalid markers. No valid submission/email sent. Native pointer returns over email and after Escape. Reduced-motion test exposes all3 notes with opacity1 and no aria-hidden, native pointer and paused video.43 documents,1002 internal references,312 image references and15 navigation tests pass.

## Local frame samples

Only moving-scroll intervals, not idle time, are summarised. These are rAF intervals in the connected browser, not a physical-device FPS or field INP measurement.

| CPU4 run | moving intervals | p95 ms | maximum ms | >34ms | long tasks |
|---|---:|---:|---:|---:|---:|
| Desktop full opening |374|20.8|34.8|2|0|
| Desktop reverse opening |27|14.0|20.8|0|0|
| Desktop reverse montage |41|14.0|20.8|0|0|
| Mobile-layout opening, DOM touch |511|13.9|27.8|0|0|
| Mobile-layout reverse opening |30|20.8|21.0|0|0|
| Mobile-layout reverse montage |39|7.1|13.9|0|0|

The two desktop stress intervals above34ms remain reported. No universal no-frame-drop guarantee. Real Firefox/iPhone/Android, thermal throttling, actual touch momentum and field INP remain unmeasured. The hosting first-response latency from v14 is not solved by cursor code.

## Publication gate

Post-publication proof correction (v16 source): the small project cue could overlap the exact title being read. Suppress its label over headings, paragraphs and title/metadata lanes while preserving the project optics; the cue remains on media and whitespace. This is a hit-target-aware reading clearance correction, not a removed animation. A new exact build/commit is required for this one-line follow-up; final receipt names the deployed version16.

The source receipt is written before packaging. Final checks on the exact published v15, source ZIP, screenshot and deployment IDs are recorded externally in BYRO_V15_QA_REPORT.md and BYRO_V15_PUBLICATION.json. Local evidence is not described as a public measurement.

