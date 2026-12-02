# BYRO v8 QA

Local implementation verified4–5 November2026. Publication receipt and published captures are delivered separately after the exact source commit is saved. Historical v7 results are not substituted for this revision.

## Scope and method

Windows ChatGPT in-app Chromium, CUA only. Native browser wheel/pointer/keyboard were used; phone gestures were controlled DOM TouchEvents with coarse-pointer/touch emulation, not a physical phone. CSS end-state screenshots deliberately finish finite animations after two rendering frames; actual timed gesture/performance tests are separate. Metrics were focused/frontmost. Background-throttled/failed probes were excluded. Captures use CDP, mobile:false (touch emulated separately), deviceScaleFactor1, browser zoom0.8; actual CSS dimensions are recorded in JSON.1920px was DOM-only because the native capture framebuffer is1280×720.

## Executed checks

- Build:43 static documents. Validation:1130 internal links/references,304 bundled image references.13 pure gesture/navigation tests pass.
- Final case confirmation: all16 cases in RU and EN,360×667 and1440×900;64 actual captures and DOM Range/overflow/clipping/collision/target checks;0 findings. `final-mobile-cases.json`, `final-desktop-cases.json`, matching PNGs.
- Finish contact sheet exposed overly empty no-photo opening compositions. Rebuilt those8 cases as typographic brand stages and rechecked all16 language routes on both devices:32 recaptures,0 findings (`text-case-recheck.json`). Matching case PNGs are overwritten with the final corrected composition; before-contact sheets are retained. No invented image was added.
- Eight secondary routes (archive/services/studio/contact×RU/EN) audited at360×667 and1440×900;0 findings in the first full batch. Final archive control coverage below includes current CSS. Fonts remained Oranienbaum/Onest.
- Final homepage: RU/EN at360×667,390×842,767×900,1023×900,1440×900,1920×900,843×390;14 states,0 findings (`home-final.json`). The767/1023 captures are the actual viewport caused by browser zoom, not falsely labelled768/1024. Landscape uses readable natural flow.
-72 scene states across360/390/1440 and both locales had0 overflow, clipping, title/media collision or undersized-key-target findings (`scene-geometry-first.json`). Final video and root-gutter corrections were spot-confirmed separately.
- Archive:32 real UI states (2languages×2devices×2views×4filters) pass; counts16/10/2/4. Missing-image projects remain honest archive covers, after cases with actual media. Preview title overlap0; year overlap0; actual Pushkin wash rgb(75,40,44). No fake photograph added.
- Opening: native wheel small packets leave scrollY0; a burst completes only event1068.75(expected1069.2, subpixel/zoom rounding), remains1068.75 after quiet. Reverse cancellation1566.25→1566.25; ordinary flow10080→10080 after waiting. No return-to-top snap.
- Coarse phone: controlled touch plus842→820 height change completes at1112.5 with event opacity1. Reverse1261.25→1261.25. Two-finger and horizontal events were not prevented. These are browser tests, not proof of Safari or physical touch inertia.
- Montage: single gestures settle Light→Space→People with decoded correct cathedral/Sminex/Hamlet images (`montage-steps.json` and three phone PNGs).
- Locale: opening2392.5→2392.5; menu selection closes and focuses selected section; Back restores2392.5. Stable gutter keeps body384px through menu open/close, final anchor offset−.51px. Native Escape returns focus to Menu.
- Brief: local dummy fields restored into settled English page, label and expansion correct, validity true, locale transfer state removed. No email was sent. In-page collapse works. The earlier probe that raced navigation is excluded and its JSON replaced with settled evidence.
- Intro: all three frames decode; natural ending releases body overflow; Skip focuses Explore the work. Two invisible programme/Approach nodes intentionally remain inert at opening; this is not a locked page. Reduced motion shows all3 notes and programme with inert=false.
- Video: readyState4, actual play/pause, manual pause retained after leaving/returning, offscreen pause. Full plane cover on both devices. Desktop plane top107.4,bottom899.4 in900px viewport; control bottom883.4. Source540×960 has no audio and was not upscaled into a fake source file. Cover deliberately crops on desktop;9:16 mobile preserves the portrait.

## Measured performance

| Test | Result | Limits |
|---|---|---|
| Focused desktop1440×900,CPU4, trusted wheel,~2.05s rAF sample |179 intervals; p9520.9ms;2 intervals>34ms; max41.6ms | Lab scheduling/compositor sample, not guaranteed60fps or field INP |
| Focused phone390×842,CPU4, controlled touch,~2.05s |264 intervals; p9513.9ms;0>34ms; max14ms | Same host, not an actual iPhone/GPU/thermal test |
| Cold repeat entry,390×842,CPU4,1.6Mbps down/.8Mbps up/150ms configured; cache disabled and SW bypassed | LCP2276ms,CLS0,1 long task; DOM2184ms,load2295.9ms; document215136B; resources137030B | Local host; inline HTML not gzip-compressed in preview; browser-reported timings. No field INP measurement |
| Cold first entry with restored intro, same profile | LCP2424ms,CLS0,6 long tasks; media/resources204160B; all3 shots decoded and intro ends | Intro duration is authored, not a loader; no claim that all long tasks vanished |

Network/CPU/touch/media/viewport overrides are temporary QA settings and are reset before handoff. No quality-degrading recompression or new third-party runtime was introduced. Public source rights/resolution limitations remain in asset-manifest.json. Hosting latency is measured separately after publication; old remote outliers are not claimed fixed.

Performance samples above precede the final small CSS-only archive-title composition fix; the scroll runtime, font files, images/video and home choreography are unchanged afterwards. They are scoped lab samples, not deterministic guarantees for every source-byte revision.

## Remaining verification limits

Physical iOS/Safari/Android devices, high-DPR GPU rasterisation, thermal throttling, native touchpad/touch kinetic trajectories, field INP and real200% browser zoom have not been independently measured. The IAB tests cover narrow reflow and controlled touch semantics, not all hardware. Client aesthetic review is still meaningful; neither these tests nor an inline finish review certifies an Awwwards award or universal perfection.
