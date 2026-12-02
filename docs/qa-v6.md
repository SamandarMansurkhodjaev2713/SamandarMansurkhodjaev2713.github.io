# BYRO v6 — mobile refinement and delivery QA

4 November 2026. The approved Oranienbaum/Onest files, real logo and resting HERO exposure 0.14 are unchanged. No authentic image/video file was recompressed or replaced in this revision. Publication proof is recorded separately after deployment; the tests below describe this source build.

## Implemented

- Former three-shot photographic prologue restored from the earlier source rhythm (formerly 2.8s, later shortened to 2.2s). New cadence: 1.15s + 1.15s + 1.3s, then .7s exit. Each shot waits for decoding with a bounded fallback; the overall guard is 6.5s. Skip/Escape remain available. On vertical screens the complete foreground photo remains visible and the same authentic room continues behind it; this is not a video.
- Two action families: solid typographic primary, underlined secondary. Door/Π/rectangular-arrow pictograms removed throughout. The menu has two authored rails. Cross marks use authored CSS strokes, not font glyphs. Menu colours switch discretely to avoid grey-on-grey during inversion. Primary fills preserve foreground contrast.
- Project-specific dark photographic washes in featured rows; service rows have a similar wash with readable negative type. Contextual negative cursor retains the native pointer and is excluded from touch/reduced-motion use. Mobile menu retains authentic full-screen photography and staged monumental type.
- Mobile height-only resize no longer cancels the immersive passage. Width/orientation changes and reverse input still cancel safely. Scrolled navigation is opaque so project captions do not bleed through it. Text-only next-case teasers are compact rather than empty full-height screens.
- Video poster/metadata warm up 650px before visibility. Autoplay requires at least 45% visibility; offscreen playback pauses. Manual pause is respected and network errors offer Retry. The authentic 1,945,686-byte ZARINA video remains muted and has no invented audio option.
- UI CSS and the small module runtime are built into each static document, eliminating separate render/startup requests and partial old/new styling. Hashed standalone build files remain available. Public asset caching rules are provided in `_headers`; their actual hosting response must be checked after deployment. Cloudflare documents this mechanism at [Static asset headers](https://developers.cloudflare.com/workers/static-assets/headers/).

## Five executed critique/improvement rounds

| Round | Intro | Controls/menu/type | Motion/media/delivery |
| --- | --- | --- | --- |
| 1 — identity | Compared earlier Git source: recovered three authentic museum shots and former rhythm. | Rejected literal door/Π; removed shared glyph globally, kept approved fonts. | Audited real asset inventory and active runtime rather than changing media quality. |
| 2 — composition | First phone capture showed a narrow image surrounded by empty black bands; continued the same room behind the complete photo. | Sized two action families and separate menu trigger; checked all 32 case routes at 390px and 360px. | Found height-only resize cancelling passage; corrected cancellation ownership. |
| 3 — choreography | Cuts now wait for decoded photos, .7s exit retained, slightly longer cadence. | Full-menu rise/type choreography preserved; authored cross marks and contextual negative cursor. | Warmed nearby poster/metadata, enforced 45% visible autoplay, retry instead of permanent disabled error. |
| 4 — legibility/access | Exercised Skip and Escape: intro hidden, scroll lock removed and focus restored. | Review caught grey-on-grey inversion; switched menu/header palettes discretely and kept primary type contrast; opaque scrolled header removes caption bleed. Keyboard focus and active service/primary captures confirmed. | Verified reverse cancellation, height-change completion, menu close keeps position, locale retains opening episode, reduced-motion readable mode. |
| 5 — evidence/performance | Inspected vertical first-shot capture and authentic foreground framing; no synthetic imagery or false video. | Discarded invalid mixed-emulation captures; regenerated 64 case frames in one stable 390×843 setup. Reviewer receives exact final sheets and active-state proofs. | Measured cold load and CPU4 opening; replaced startup request waterfall. Hosted latency and cache changes require post-publication confirmation, not an assumed win. |

## Executed checks

- 16 projects × RU/EN at CSS widths390 and360: zero reported horizontal overflow, clipped text ranges, image/title collisions, out-of-page text or undersized key targets in the recorded DOM audits. This does not prove every animation frame or physical browser.
- 64 current case cover/context screenshots at390×843, fonts ready and visible image decoded, stable scale; four sheets in evidence-v6. Context frames include fixed-header clearance. Earlier stale/duplicate-navbar captures were discarded.
- Archive index/grid and all filters:16 total,10 events,2 scenography,4 special projects. Zero layout findings in recorded states. Real-image projects remain above text-only entries.
- Menu opens/closes; native Escape closes and preserves y1113.75. Menu→selected animated handoff ends with menu closed, selected top−4.2px. RU→EN preserves y1113.75 within the opening episode.
- Synthetic DOM touch + mobile height resize: passage ends y1113.75, expected1114.08 (rounding). Reverse gesture stops and stays stopped. These are controlled browser event tests, not native touch hardware.
- Local video actual playback: readyState4, currentTime1.1168, no media error. Poster and the local authentic MP4 load. Reduced-motion mode skips intro, keeps readable content and reports zero geometry findings.
- Build/link validation and nine pure gesture regression tests must pass on the final unchanged inputs before packaging.

## Measurements and limits

Local uncompressed preview,390×843, cache disabled, configured1.6Mbps/.8Mbps and150ms latency, CPU4, intro skipped, scroll starts at0: LCP2024ms, CLS0.003846, one76ms long task. Document transfer172,944 bytes; recorded resource transfer137,030 bytes (309,974 combined). This is a single lab run and predates the final small contrast-only rules; it is not field CWV or a guarantee.

Opening rAF proxy under CPU4:176 intervals, p9520.9ms, one interval>34ms, completed y1113.75. Real device FPS/INP are not measured.

The existing hosted v4 baseline showed response start3177.7ms, DOM7482.3ms, load8844.5ms and asset requests1850–4226ms, including revalidation. Headers used max-age0/must-revalidate. This is one observed session, not a network median. Source changes remove avoidable startup requests; external first-response latency remains outside the site's animation code.

Physical iPhone/Safari, battery/thermal throttling and real field performance remain unverified. The available browser's native touch dispatch was unsupported, so no physical-touch pass is claimed. Current evidence uses desktop-browser responsive layouts, keyboard interaction and controlled DOM gesture events. Invalid capture packets are explicitly excluded from approval.

## Post-deployment delivery correction

The first v6 source deployment succeeded on the sole main Site, but actual HEAD responses still used public,max-age=0,must-revalidate for fonts, photos and video. The host did not apply the packaged `_headers` rules. Do not claim those rules improved production caching. Observed main-page DOM readiness improved from7482ms to4721ms in another non-cold session after inline delivery; TTFB remained3213ms. This is not a controlled network median.

A scoped service worker now caches only public same-origin /assets/ WebP/SVG/WOFF2 GET responses. HTML, navigation, video and Range requests bypass it. The cache revision is derived deterministically from actual asset bytes; activation removes only older BYRO media cache namespaces. It registers after page load and warms already downloaded public images/fonts through force-cache, with no full-library prefetch. Failure/quota denial falls back to normal network.

Actual local browser integration: controller active, repeat font/photo/mark requests served through worker in2–5ms with0 transferred network bytes. Stored entries contain only public assets, not HTML or video. See evidence-v6/v6-browser-cache-local.json. This improves repeat media access, not the host's initial HTML response. Production confirmation is recorded separately after the follow-up deployment.
