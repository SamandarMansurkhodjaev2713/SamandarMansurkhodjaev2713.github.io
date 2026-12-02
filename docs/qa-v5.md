# Current QA — 4 November 2026

**Status: both scored findings resolved; focused disposition ship; not published.** Browser access was restored after the user's latest request. The only main Site is the public [cinematic-review Site](https://byro-cinematic-review-20261103.majorquail512.chatgpt.site/), existing ID `appgprj_6ae9aa2392a4819198e54c98b4fa5fdf`; it remains v3 until a publication receipt establishes a new version. Current review is [localhost:4173/ru/](http://localhost:4173/ru/). No additional Site is a target.

## Current independent verdict

[The rendered finish review](qa-stage/v5-rendered-finish-review.md) records **disposition: ship**, explicitly **for the two scored fixes, not the whole surface**. It independently opened all38valid originals and found a coherent reference-led world, then checked three focused case captures, the generator and refreshed records. Both findings are resolved:

1. Remove the generic case-context “О проекте / Портфолио BYRO” and EN equivalent. The generator now begins context with the substantive heading/facts/source link. Valid focused desktop/phone captures confirm readable factual content and coherent context spacing.
2. Reconcile stale browser-blocked/recapture claims in durable records. DESIGN.md, its sidecar, this QA record, the walkthrough and entry-point status pointers are now refreshed from the actual packet.

The focused reviewer reports no visible regression attributable to these two fixes. This confirmation is not a new global review or browser session and does not expand whole-device or temporal acceptance. The earlier [source review](qa-stage/v5-source-review.md) resolved all seven numbered source defects; its source-only `recapture` conclusion is dated history.

## Valid visual evidence

Use only [verified-capture-manifest.json](../.impeccable/review/v5/verified-capture-manifest.json) and its named originals. The independent review covers 38 `verified-*.png` frames; three subsequently added focused case captures are `postfix-mobile-case`, `postfix-mobile-case-context` and `postfix-desktop-case-context`. Those passed the focused confirmation; they do not retroactively expand the original38-frame review. Desktop is **1600×900 CSS**, phone **390×843 CSS**, DPR approximately **.8**; PNGs are respectively 1280×720 and 312×675. These are viewport frames at recorded positions, not full-page images or high-DPR device captures.

The set includes 13 homepage scenes plus menu on desktop and phone, archive grid, Pushkin case opening/gallery and founder on both, plus EN event/contact on phone. The reviewer accepted continuous photographic detail and stable text/rules in all 38 originals. Earlier `round5-grid*`, `clean-desktop-archive-top`, `round3-desktop-archive-hover`, earlier `final-desktop-grid` and other rejected captures are not fidelity evidence: a browser renderer produced blurred/tiled surfaces during repeated resize/forced-colors work. Clean separate tabs produced the accepted originals. Browser API bindings to an old tab were isolated as a QA-tool issue; no app blur/sharpen CSS was introduced.

The independent visual scope has limits: only the first montage shot is represented in this original set, the service frame begins the first row, no current archive-index original is supplied, and only Pushkin is visually sampled as a case. Geometry/function evidence supports broader coverage; it does not turn those samples into all-state visual approval.

## Rendered geometry and behavior

- **84 route/view checks** cover RU/EN at 360/390/768/1024/1440/1920 widths. **32 case routes** and **96 active opening/montage episodes** were also audited. Recorded clipping, outside-text and image/title-collision arrays are empty after correction. Evidence: [small matrix](../.impeccable/review/v5/round2-matrix-small.json), [large matrix](../.impeccable/review/v5/round2-matrix-large.json), [all cases](../.impeccable/review/v5/round2-all-cases.json), [small episodes](../.impeccable/review/v5/round3-episodes-small.json), [large episodes](../.impeccable/review/v5/round3-episodes-large.json). These audits inspect actual browser geometry; the finish reviewer did not rerun the matrices.
- Actual down-wheel episodes reached their intended stops; menu selection reached its section with focus. Archive pointer preview stayed clear of title/year lanes. Filter/grid state survived locale and Back. Opening locale restoration retained progress approximately **.71016**. An explicit `atEnd` flag corrects document-end footer restoration, and history changes cancel pending 570ms page navigation. [round3-functional.json](../.impeccable/review/v5/round3-functional.json) includes intermediate results; later footer/timer corrections are recorded in [the current packet](qa-stage/v5-render-input.md), not retroactively invented in that JSON.
- Reduced-motion rendering exposed every Approach note and a paused genuine-video poster. No-JavaScript rendering exposed a white-on-paper header mark; the fallback theme now uses ink on paper. Forced-colors rendering exposed a missing large mark; semantic CanvasText masks now preserve the real silhouette and decorative grounds are removed. These are actual corrections, not assumptions from source selectors.

## Final functional and supplemental confirmation

[round5-functional.json](../.impeccable/review/v5/round5-functional.json) records actual browser results:

- Ten rapid wheel packets settled only the event episode at progress **.32986**. Reverse input canceled at **1125px**, still1125px after1300ms; Shift+Space moved1125→521.25px without a reset to the top.
- Menu Tab wrap was true; Escape closed the dialog and returned focus. The genuine video played at readyState4, manually paused with `aria-pressed=false`, remained paused after offscreen return, then resumed on explicit action.
- Invalid brief activation stayed on the contact route, exposed native invalid fields and focused `name`; no external inquiry action occurred. EN footer locale restoration ended within **.5px** of the document end.

[round5-reflow.json](../.impeccable/review/v5/round5-reflow.json) and [supplement-capture-manifest.json](../.impeccable/review/v5/supplement-capture-manifest.json) contain **12 actual `js-ready` checks** at **843×390** landscape and **720×900** reflow, with zero recorded overflow, clipped/outside text, title/image collision or small key-target issues. The first same-tab attempt after disabling JavaScript was invalid and discarded; those files were replaced from a clean tab, rather than counted as an application failure or a pass. These CSS viewport checks are not actual200%browser zoom.

[postfix-forced-colors.png](../.impeccable/review/v5/postfix-forced-colors.png) shows the semantic giant BYRO mask/header, and [postfix-nojs.png](../.impeccable/review/v5/postfix-nojs.png) shows the ink-on-paper static header. These supplementary builder checks are distinct from the independent review's38originals plus three case confirmations.

## Measured local performance

Conditions: **local uncompressed preview**, configured **1.6Mbps/.8Mbps**, **150ms latency**, **CPU 4×**, cache disabled, intro skipped with `#top`; cold-load viewport **390×843**. [Three recorded cold runs](../.impeccable/review/v5/round4-cold-performance.json) measured:

| Measurement | Result |
| --- | --- |
| LCP | 1876 / 1828 / 1800ms |
| CLS | 0.0031618 in each run |
| Long tasks | 1 recorded in each run |
| Initial recorded resource transfer | 262,965 bytes |

The byte figure sums the recorded initial resource entries; it is not the whole media library or a guarantee of every navigation's payload. The 69,888-byte delivered font files and responsive image inventory are different quantities. These local lab results are not field CWV; **field INP is unavailable**.

Direct element transform/opacity writes replaced inherited camera/mark properties and `.portal-ready` primes the aperture layer before input. Under CPU 4×, desktop opening p95 rAF interval improved from **27.8ms to 21ms**, with intervals over 34ms falling **3 to 1**. [Refined opening probes](../.impeccable/review/v5/round4-refined-frames.json) record phone width390: p95 **20.7ms**, **0/242** intervals over34ms; desktop width1440: p95 **21ms**, **1/213** over34ms. These are rAF lab proxies, not physical FPS or a visual verdict on the whole choreography.

## Source and delivery support

- Static generator emits **43 HTML documents**: five page types and 16 cases per locale, plus root redirect. Build/reference checks and nine pure navigation tests are recorded passing. The main task owns final source checks after the narrow case-label removal.
- Earlier non-rendering fixtures booted 42 generated routes and passed 13 input/state checks using synthetic geometry; [v5-dom-fixtures.json](v5-dom-fixtures.json) is supporting source evidence, not physical touch/native-focus proof.
- [v5-structure-check.json](v5-structure-check.json) records 43 documents, 408 image elements, 108 fragments and four stylesheets with zero parser errors at that source pass. [v5-delivery-check.json](v5-delivery-check.json) records local asset responses and video range206. These dated checks do not replace the rendered packet or the final source check.
- The mechanical detector has **one** recorded run: 87 initial findings = two corrected layout-transition warnings +84 font-size advisories +one colour advisory against former DESIGN tokens. It was not rerun; documentation reconciliation is not a clean detector pass.

## Remaining scope and publication

Five genuine criticism/improvement lenses are documented in [critique-v5.md](critique-v5.md), including independent review and its actual correction. They do **not** establish five separate rendered rounds for every individual section. Still frames do not assess every intermediate mask, passage cadence, magnetic interaction or cursor transition.

Physical iOS/Safari, physical touch dispatch and field CWV/INP are unavailable. Native touch dispatch was unsupported; synthetic touch logic is not physical touch. Actual browser zoom200% is not claimed. The final narrow-reflow/landscape and functional results are recorded above; the focused case confirmation passed with both findings resolved. No real inquiry should be sent during mailto-form verification.

V5 is **not yet published**. Any later publication must use the same public main Site identity and be evidenced by its separate receipt; this local record and a source ZIP are not proof of deployment. Earlier v3/v4 captures, lab metrics and browser-unavailable reports remain history, not current blockers or current acceptance.
