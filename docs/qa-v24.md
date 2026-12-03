# BYRO v24: QA report

The revision under test is branch `v24-redesign` (local working tree, before commit), built with `npm run build` (43 documents). It is not published. Measurements were taken on 3 December 2026.

## Environment

- macOS, Node 24, Playwright-core driving Chromium 1255 (Chrome for Testing), headless.
- Local `scripts/preview.mjs` on port 4176. It serves uncompressed HTML.
- v23 baseline: commit `41df020`, built in a separate worktree and served on port 4175 under the same conditions.
- Touch: CDP `Input.dispatchTouchEvent` in a 390×844 mobile context. Wheel: Playwright `mouse.wheel`.

Not covered:
- physical devices, Safari, Firefox, real GPU frame rate;
- field Core Web Vitals and Lighthouse.

## Build and project checks

| Check | Result |
|---|---|
| `npm run build` | 43 HTML documents |
| `npm test` | 43 documents, 1180 internal references and 274 image references valid. 15/15 navigation tests pass (gesture gate, reverse cancel, momentum, toolbar height). |

## Rendered geometry audit

Script: walks each page so lazy media and arrivals happen, then checks:
- text ranges outside the viewport;
- text clipped by an overflow ancestor;
- text-on-text overlaps between unrelated elements;
- broken images, console errors and HTTP ≥400;
- interactive targets under 40px (outside running text).

Routes: all 42 (5 pages and 16 cases × RU/EN). Sizes: 360×780, 390×844, 768×1024, 1024×768, 1440×900, 1920×1080, 844×390. Result: see "Final full audit" below.

Defects the audit found and that were fixed during v24 (details in critique-v24.md):
- next-case title glyph boxes overlapped the label and venue at ≥768px;
- the archive mobile year collided with the title;
- favicon 404;
- "КОММЕРЧЕСКИЕ" overflowed.

Audit-method corrections, not product changes:
- Content of a closed `<details>` brief is skipped; Chrome reports rects for it although it isn't rendered.
- Overlapping line boxes within one heading are ignored.

Port note: during this session another local project's server bound `127.0.0.1:4174`. All final checks were re-run on port 4176 against this checkout. Earlier 4174 results were discarded.

## Real-input interaction (Chromium, port 4176)

| Scenario | Result |
|---|---|
| First visit | Intro visible at 0.6s. Escape skips it; focus moves to the HERO action. |
| First wheel after Skip | Completes the opening (y 1069). |
| First wheel after the complete intro (5.5s) | Completes the opening (y 1069). |
| Second wheel | Approach note 1, light cue 0 (y 1652). |
| Reverse wheel | Cancels at the current position (1652 → 1532), no jump to top. |
| 12-notch burst at 25ms spacing | One episode only (1532 → 1652). |
| Montage, wheel ×4 | Shots 1, 2, 3 settle one by one; the fourth gesture leaves the pinned scene (y 10914). Reverse cancels (10914 → 10794). |
| Montage shot buttons | Direct selection of shot 3 works through the existing scroll owner. |
| Lazy photo fills | Montage and craft fills are assigned only when the scene is within 1200px. |
| Worlds index | Hover activates the matching flood frame; click opens the case. Back restores the homepage position (y 4540). |
| Menu | Opens over the current scene (worlds → same flood frame `pushkin-03`). Escape closes; focus returns to the trigger. "Направления" closes the menu and lands on `#expertise`. |
| Desktop cursor label | Fixed: it showed a stale "Открыть" over the close button after opening. It now reads "Закрыть" once the menu settles. |
| Locale switch on a pinned episode | /ru/ → /en/ at the same position (1652 → 1652). |
| Archive | Filter → `?filter=set`, 2 results. View → grid with the filter kept. Back restores the index. |
| Touch 390×844 | Swipe up completes the opening (1114). Second swipe → Approach (1722). Reverse swipe cancels (1241). |
| Page errors | None. |

## Reduced motion (`prefers-reduced-motion: reduce`)

- `motion-light` is applied. The homepage is in normal flow (17,167px vs 18,732px enhanced).
- Every leaf text element was probed for opacity < 0.1 or `visibility:hidden` after a full walk. Only the inactive rows' "Смотреть проект" labels were hidden; they are now visible at 72%.
- The montage becomes in-flow photographs with captions. Aperture words, the flood, craft letter fills, the footer beam and the light cue are not displayed, so their photographs are never fetched.

## Performance (lab, not field)

Conditions:
- cold context, cache disabled;
- 150ms latency, 1.6 Mbps down / 750 kbps up;
- CPU 4× slowdown;
- intro marked as seen;
- 3 runs per row. LCP and CLS from PerformanceObserver; bytes from CDP `loadingFinished` (encoded) during load plus 3s.

| Route / viewport | v23 LCP | v24 LCP | v23 load event | v24 load event | v23 bytes | v24 bytes | v24 CLS |
|---|---|---|---|---|---|---|---|
| /ru/ 390×844 | 3532–3540ms | 3848–3860ms | 3625–3644ms | 4282–4294ms | 733 KB | 795–799 KB | 0 |
| /ru/ 1440×900 | 3532–3536ms | 3836–3848ms | 3641–3648ms | 4868–4884ms | 858 KB | 924 KB | 0–0.0064 |
| /ru/projects/cathedral/ 390×844 | 2208–2308ms | 2064–2096ms | 2542–2553ms | 2457–2465ms | 456 KB | 448 KB | 0 |

Regression found and fixed:
- **Before the fix:** the first v24 measurement transferred 1,870 KB on mobile, with the load event at 9.3s. The cause was photographs used as CSS fills (aperture words and craft letters), which browsers never load lazily. They included the full 709 KB `zarina-01.webp` on phones.
- **Fix:** fills became data attributes, assigned by v24.js only near their scene. Phones get the 960px variant. The worlds match-cut frame is no longer `eager`.

Remaining facts:
- Homepage LCP is still about 0.3s slower than v23 under these conditions. Each page carries about 64 KB more raw HTML (inline v24.css 43.7 KB and v24.js 6.7 KB, inlined by design to avoid request waterfalls). That is about 14–16 KB gzipped. The local preview server does not compress, so the measured cost is the worst case.
- Homepage LCP stays above the 2.5s target in both versions under this deliberately slow profile. The LCP element is the embedded HERO photograph (the v14 decision). Faster profiles were not measured for v24.
- INP and frame timing for the new scenes were not measured. No physical-device frame rate is claimed.

## Payload per page (raw → gzip -9, from dist)

| Page | v23 | v24 |
|---|---|---|
| /ru/ | 629,193 → 316,403 | 692,940 → 332,888 |
| /ru/projects/ | 285,293 → 67,019 | 346,344 → 81,175 |
| /ru/projects/cathedral/ | 272,686 → 65,430 | 333,812 → 79,671 |
| /ru/studio/ | 274,325 → 66,183 | 335,929 → 80,606 |

## Final full audit

The full run covered 42 routes × 7 sizes (294 rendered states) on port 4176 and left 15 entries. Their cause:

- **Mobile theatre caption** (360/390, RU/EN home and studio): clipped by its figure after it had been moved below the photo. It now sits back on the photo above a stronger dark gradient.
- **Studio "Продюсирование."**: off-screen at 360/390 and over the text column at 1440/1920. It is now sized from its 15-character measure.
- **ZARINA video play button over its caption** (768×1024, 844×390): the caption moved to the top edge of the frame.
- **Contact email link** at 39.6px on 360px screens: now padded to ≥48px.
- **Transient 404s on /en/studio/**: the site was being rebuilt mid-run. The route was rechecked afterwards.

A recheck after these fixes covered /ru/, /en/, studio and contact × 360, 390, 768, 844×390, 1440, 1920. **0 findings.** Case routes were rechecked separately after the next-case fix (5 routes × 4 sizes): 0 findings.

## Known limits and open items

- Physical iOS/Android, Safari and Firefox were not tested. Cross-document View Transitions (case-media and case-title morphs) work only in Chromium and recent Safari; other browsers fall back to normal navigation.
- The archive empty state is unchanged from v23 and cannot be reached from the UI, because every filter has results.
- The menu capture on the ZARINA chapter on phones falls back to the HERO photograph when the chapter stills have not loaded yet.
- Whether the redesign reaches an Awwwards level is a judgement for the user and the client. No award or score is implied.
