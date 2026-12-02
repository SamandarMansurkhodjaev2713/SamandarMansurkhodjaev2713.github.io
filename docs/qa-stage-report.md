# BYRO immersive-stage QA — 3 November2026

Final destination is the existing **https://byro-cinematic-review-20261103.majorquail512.chatgpt.site/**. Latest audience read from Sites is public; no access setting was changed. Original fourth-wall Site remains untouched. This is a tested iteration for user review, not a claim of an award or uncriticisable perfection.

## Executed checks

- Build/validator:43 bilingual static documents,1,254 internal references,190 bundled image references. All required local references resolve. Portrait HERO derivative is a further real image source in `srcset`, independently generated/checked at540×960,55,862bytes.
-72 representative rendered DOM text-range checks: RU/EN,360/390/768/1024/1440/1920, homepage/archive/services/studio/contact/Pushkin case. Zero reported text outside viewport, clipping-ancestor intersections, tested preview/title collisions or undersized primary controls in that run. Evidence: `.impeccable/review/home-layout-checks.json` and `page-layout-checks.json`.
- All32 bilingual case routes checked at390px; zero reported layout defects. Evidence `case-layout-checks.json`.
- After the archive-preview and menu-height changes,16 targeted checks covered index and open menu at360/390/1024/1280 in both languages. Zero range/clipping/target findings. Every measured menu had clientHeight=scrollHeight=620. Evidence `targeted-checks.json`.
- Visual captures actually opened and inspected: desktop/phone HERO, shared Approach, work index, material scene and menu. Invalid/stale compositor captures and transitional frames were not used for final acceptance. Required fresh review inputs are `desktop.png`, `mobile.png`, `desktop-approach-light.png`, `desktop-menu.png`; other retained captures may show earlier transitions. Screenshot pixels are90% of the recorded CSS viewport because of the browser's current zoom.
- Independent fresh finish reviewer returned **ship** for those four required captures. It explicitly limits that disposition to the supplied visual evidence; it does not certify whole-site motion or physical-device performance. Its documentation correction from exposure0.28 to0.14 was applied. User-approved exposure0.14 remains frozen.

## Functional verification

- Menu opened in both locales and multiple widths; Escape closes it, aria-expanded resets false and focus returns to Menu. Shift+Tab from the close control wrapped to Telegram while staying inside the modal. Native dialog protects background focus. Same-page menu selection was observed reaching Expertise.
- Archive grid and scenography filter produced2 results. Switching to English preserved `?view=grid&filter=set`, and Back restored Russian with the same state. An unknown URL filter produced0 results and the visible truthful empty state.
- Real ZARINA video decoded at540×960, readyState4, and actual Play/Pause operated. Source is official post127. The delivered MP4 is1,945,686bytes with audio removed. Poster is deferred with the video; no fake sound control. Offscreen playback cleanup is implemented; physical iOS autoplay policy remains unverified.
- Blank brief submission stayed on the contact page and native validity reported name/email/project invalid. No message was sent and no mail application was launched. Actual external mail-composer handoff remains a visitor/device-level check.
- Reduced motion at1280×720 showed all three Approach notes, visibility visible/opacity1, HERO action inert=false, ordinary-flow Approach after the first viewport, and zero range issues.
- JavaScript disabled: server navigation appears, all three notes remain visible, HERO height1781px and following feature top2002px kept the narrative in flow (the no-script navigation adds preceding height). Fixed an outer-height fallback defect identified by the fresh documenter. Scripts were restored afterwards.
- Intro has an explicit Skip/Escape path and timer cleanup. Actual first-visit intro and Skip were inspected during development. Latest performance sample deliberately used `#top` to skip the intro; it is not evidence of first-visit intro timing on a physical phone.

## Performance measurements and actual limits

Environment: Chromium in-app browser, local Node preview, CSS390×620, cache disabled,1.6Mbps download/0.8Mbps upload,150ms latency, CPU4× slowdown. Local text responses are uncompressed; this is not a public CDN or field Core Web Vitals result.

Initial sample before media correction: LCP3864ms, CLS0,3 long tasks, DOMContentLoaded2001ms, load4460.8ms. It exposed an eager110,228-byte video poster and unnecessary wide-image delivery on the phone. Added an authentic portrait derivative and deferred the video poster.

Repeat sample: **LCP3376ms, CLS0,2 long tasks**, DOMContentLoaded2433.8ms, load3146.2ms. It used the55,862-byte portrait source. Some later opening photographs still load early because they occupy the shared stage; this remains a real loading opportunity. **The2.5s lab LCP target is not met under these conditions.** Evidence `cold-load-final.json`; do not relabel this pass as all performance targets passed.

A warm local `#top` sample returned LCP284ms, CLS0,2 long tasks. This is disclosed as warm local behavior, not substituted for the cold sample.

During a250px HERO wheel/pointer interaction under CPU4×, a2.5s rAF sample collected131 intervals: mean19.08ms,16 intervals over34ms, maximum250.1ms. This is roughly52 intervals/s on average, **not a promise of60fps**. It includes browser scheduling and initial work; it does not establish real-phone fluidity. Main engine schedules one paint per scroll frame and stops idle pointer work; low-memory/data-saving/reduced modes remove expensive choreography. No WebGL engine is present.

INP, field CWV, physical iOS/Safari, low-power hardware and actual touch/swipe latency remain **unmeasured**.200% physical browser zoom and all landscape variants have not been recaptured in this iteration. Desktop/device-width text-range testing and mouse-emulated narrow viewports do not replace those tests.

## Corrections from inspection

Removed duplicate image seam by sharing one opening stage; removed opaque Approach ground; prevented readable note crossfades; fixed missing spaces after hidden line breaks; fitted menu using viewport-height type limits; removed padding animations flagged by the mechanical detector; protected archive preview lanes; restored normal-flow no-JS height; deferred the video poster; retained frozen HERO exposure.

No critical visual issue remained in the independent four-capture review. The loading/frame limits above are retained as measured follow-up work rather than hidden behind a quality claim.
