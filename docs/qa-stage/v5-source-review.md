disposition: fix

Scope: source safety and behavior only, reviewed 4 November 2026. Visual acceptance requires **recapture**. Missing inputs: all fresh v5 rendered desktop/phone, RU/EN, intermediate-motion and fallback captures; current browser interaction and performance evidence. The supported browser tool reports “Local browser use is disabled in Work settings”; no workaround was used. The v4 captures and their prior ship verdict do not approve v5. There is no approved comp.

## persistence

**Fail for source completion; visual finish unverified.** Read the root AGENTS.md and walkthrough-v5.md, incumbent PRODUCT.md/DESIGN.md, craft floor, and the current director, navigation module, experience stylesheet, page builder, stage markup and media helper. No application code was edited by this review.

Executed checks: `node --test scripts/navigation.test.mjs` passed 6/6; `npm test` validated the existing generated output (43 HTML documents, 1,340 internal references, 284 bundled image references); syntax checks of director.js and build.mjs passed. The validator checks references and selected markup, not rendered layout or event integration. A small Node harness executed the current touch/keyboard/persistence branches and confirmed the reverse-touch, Shift+Space and footer-key defects below. Those checks are not browser tests.

Snapshot SHA-256: director.js `617502ECBD1CB7137D0A86B46F7FEF2EB9CDA4EA4906D0CB1E523FFE8D907549`; experience.css `E257E0DA8CC5C066CFCCEE6A3ADAA58058FCA4715946C45517481F11E9F16866`; build.mjs `D38F8F5CF00EAAD86163ADBCCD6896C67D9599D9AD571A70ED23B2B55060CE77`. Line references below describe this snapshot.

## fidelity

| Contract element | Source disposition | Evidence and limit |
| --- | --- | --- |
| TYPE | match at source | Oranienbaum/Onest remain active; the actual SVG mark is used. Lettering, wrapping and clearance have not been seen in current renders. |
| MATERIAL | match at source | Stage markup uses mapped BYRO photographs and the genuine silent ZARINA video; no curtain markup or invented event image was introduced in the inspected files. This review did not re-audit every original source association. |
| GROUND | match at source | Neutral tokens remain; the hero veil still computes .86 at progress zero, preserving .14 resting exposure. No current pixel sample exists. |
| Single scroll owner / bounded stops | adaptation present; contradicted at touch reversal and Shift+Space | One animation owner and pure forward stops exist, and their six tests pass. The browser event handlers have the defects below. Ordinary case/archive paths do not invoke scene stops because `nextStop()` requires a homepage hero. |
| Locale route/filter/scene continuity | contradicted at footer | Archive query propagation and a proportional opening-scene record exist. Footer restoration stores an unresolvable key. |
| Menu / fixed modal | native modal source present; runtime unverified | `showModal`, cancel, focus return and generation cleanup exist. Native modal positioning and containment need current scrolled/landscape captures. The decoded preview race below remains. |
| Archive index/grid/touch | contradicted at focused narrow index | Media-first ordering and independent grid columns are implemented; missing-media covers explicitly say archive. A desktop focus selector overrides narrow in-flow figures. Desktop pointer bounds are heuristics rather than the actual reserved track. |
| Intrinsic case galleries | match at source | Final experience rules remove gallery aspect-ratio crops, use intrinsic height, and stack mobile openings. All 16 case routes exist in each locale. No current evidence establishes that every title, gallery and next-case scene fits. |
| Reduced / no-JavaScript | incomplete | Normal-flow stage/montage and noscript image/navigation fallbacks exist. The no-JavaScript brief remains a misleading default GET submission. |
| Mobile media clarity | unverified | Intrinsic dimensions and responsive candidates are emitted; phone hero sources still use `sizes=160vw` and the same authentic landscape source. Correct frame/crop and sharpness require current phone captures, not a source-only approval. |

## ceiling

The source-review ceiling is reached. Current visual quality, text overlap, crop quality, contrast over photographs, fixed-dialog placement, gesture feel, physical touch, 200% zoom, forced colors, font settling, LCP/CLS/INP and frame behavior are **unverified**. No rendered/performance score is assigned. Required recapture: all walkthrough scenes in both locales at 360, 390, 768, 1024, 1440 and 1920 widths; phone landscape and reflow; menu open/close/selection; each settled opening/Approach/montage episode; archive filters/views and focused narrow rows; all 16 cases; reduced/no-JavaScript material and brief. The five executed critique rounds required by AGENTS.md cannot be replaced by this single source review.

## material_fixes

1. **[P1] Give the brief a truthful no-JavaScript path.** `scripts/build.mjs:34` emits `<form data-brief>` without `action` or `method`; only `public/director.js:294` prevents native submission. When JavaScript is unavailable, completing it submits name/email/project as GET query parameters to the site and does not open the promised draft. Hide the enhanced form until its handler is installed and provide a visible noscript `mailto:info@byro.team` fallback, or implement a genuine native submission endpoint; verify no personal brief fields enter the site URL.
2. **[P1] Keep narrow focused archive previews in flow.** `public/experience.css:158` adds `:focus-visible` to the desktop absolute figure selector, making it more specific than the narrow overrides at `:225` and `:263`. At ≤1100px a focused index row therefore regains `position:absolute`, `right:110px`, `width:30%` and `translateY(-50%)`. Restrict the desktop focus rule to `min-width:1101px`, or override the same focused selector in the narrow layouts; keyboard focus must retain the same complete in-flow figure as touch.
3. **[P1] Detect reverse touch before consuming an active animation.** `public/director.js:205` executes the `openingRunning` preventDefault/return before inspecting the touch direction. In the source harness, starting at y500, moving to y400, then reversing to y550 leaves the forward animation running and consumes the reverse move. Check direction/dominant axis first, cancel at the current scroll position on reverse, clear the step intent and allow native upward movement; retain one forward owner per touch.
4. **[P2] Preserve Shift+Space as backward navigation.** `public/director.js:208` treats every space key as a forward command, including `shiftKey=true`; the source harness confirms it starts a down episode. Route Shift+Space through the same cancel/native-up path as PageUp, preserving keyboard conventions and reverse-without-reset behavior.
5. **[P2] Give the footer a stable locale-restoration identity.** `public/director.js:57–61` includes `.footer` as a candidate but derives a fallback index only from `main section`; footer stores `section--1`. `:308–310` cannot resolve that key. Store an explicit footer key/id and restore its offset, in both header and footer locale actions; check RU→EN→RU from the footer and all pinned stops. Also apply the computed destination hash to the actual link before the light-mode native return at `:82`, because only the animated path currently navigates using the mutated `dest`.
6. **[P2] Invalidate pending menu preview decodes even when returning to the current image.** `public/director.js:40` returns on the existing source before incrementing `menuPreviewGeneration` at `:41`. Hover/focus B while A is shown, return to A before B decodes, and B remains authorized to replace A. Increment the generation before the equality return and retain the token check after decode; verify rapid A→B→A by pointer and keyboard.
7. **[P2] Derive desktop archive preview bounds from the actual media track.** `public/director.js:329` clamps to `.54 * row.width` and `row.right−100px`; `public/experience.css:147` defines separate title/media/year/control tracks. The preview may enter the year track by 22px, and the keyboard figure at `:158` by 12px. This is a measured source-geometry mismatch, **not an observed glyph overlap** (years align to the right). Bind both previews to the media lane's real bounds so the never-cover-title/year promise is structural, then inspect the longest RU/EN titles. Cancel pending archive preview work when state changes via Back/Forward as well as clicks; the current popstate path at `director.js:291` only calls `archiveState()` and bypasses the token invalidation at `:348`.

## keep

Preserve the authentic mark, .14 resting exposure, Oranienbaum/Onest, real mapped media, neutral grounds, upward photographic entrances, media-first archive, intrinsic case galleries, native modal/history/navigation and no-curtain direction while fixing these narrow behavior defects; require fresh v5 recaptures before visual acceptance or a tested-release claim.

## verdict

Post-fix source scoring, 4 November 2026. The initial review above is preserved as the reviewed snapshot, not a statement that all its defects remain current. This scoring covers the seven requested corrections only. No current rendered captures were supplied or substituted. Re-ran the eight pure navigation tests (8/8 pass) and static validator (43 documents, 1,340 internal references, 284 bundled image references). Read `docs/v5-dom-fixtures.json` (42 route boots and ten named checks) and `docs/v5-structure-check.json` (43 documents, 408 image elements, 108 fragments, four stylesheets, zero reported errors); both correctly describe non-rendering evidence and do not establish browser behavior or visual acceptance.

1. **Resolved at source — no-JavaScript brief.** `scripts/build.mjs:34` now emits the enhanced form hidden and an explicit noscript email link; `public/director.js:302–304` installs the submit handler before exposing the form. The previous user-facing default GET path is removed.
2. **Resolved at source — focused narrow archive.** `public/experience.css:159` scopes the desktop focused figure to `min-width:1101px` and places it in grid column 3; narrow figures at `:227` retain their in-flow layout without that competing selector.
3. **Partial — reverse touch.** `public/director.js:209` now checks reverse input before consuming a running animation, fixing large single-packet reversals. However `reversedTouch` in `public/scene-navigation.mjs:4` requires more than 6px in one packet while `director.js:210` replaces `lastY` on every packet. A source harness confirmed that 400→404→408→412→416→420 never cancels despite a 20px cumulative reverse. Accumulate reverse distance from the turn point or a retained low-water mark; add that realistic small-packet sequence to the deterministic test.
4. **Resolved at source — Shift+Space.** `backwardKey` recognizes Shift+Space and `public/director.js:216` cancels/returns before forward interception, leaving native backward behavior available. The added pure test passes.
5. **Resolved at source — locale persistence.** `public/director.js:61` stores `footer`, `:318` resolves it, and `:74` writes the computed destination to the actual link before the native light-mode return. The provided non-rendering fixture records footer restoration and light-mode hash checks; current visual position still requires recapture.
6. **Resolved at source — stale menu decode.** `public/director.js:41` increments the preview generation before returning for the current source, so re-entering A invalidates pending B before its post-decode token check.
7. **Partial — archive lane freshness.** `public/director.js:338–340` now bounds the pointer preview to a real `data-preview-lane`, and the focused figure occupies that same grid column. `:360` invalidates pending preview work on history navigation. But the new `archiveLanes` cache persists across resize/layout invalidation and an active preview remains visible. A source harness changed the lane rect from [700,1080] to [600,850]; continued pointermove retained the old cached bounds/width and could extend past the new lane. Recompute/clear lane rectangles and hide pending/active previews on layout changes, or key cached bounds to a layout generation.

## remaining

Findings **3 and 7** remain partial. The two weaknesses are directly tied to the correction batch; no unrelated new audit was performed. The other five numbered source corrections are resolved within this scoring scope. Fresh current v5 desktop/mobile/RU/EN screenshots, actual touch/keyboard/menu/history tests and performance measurements remain required before visual acceptance or a tested-release claim; the old v4 captures and the DOM fixtures cannot satisfy those gates.

disposition: fix

## verdict

Final narrow source scoring, 4 November 2026; findings **3 and 7 only**. Earlier review and scoring are preserved above as history. Re-ran the pure navigation suite: **9/9 pass**. Read the updated non-rendering DOM fixture record, which now lists 42 successful route boots and 13 checks, including small reverse packets and lane recomputation after synthetic resize. No current browser captures were supplied and no visual acceptance is inferred.

3. **Resolved at source.** `public/director.js:206–210` now retains `touchStart.turnY` as the minimum finger Y and compares subsequent packets against it before consuming input. Thus 400→404 is below the threshold and 400→408 exceeds it; `lastY` no longer resets away the accumulated reversal. The ninth pure test covers that small-packet sequence. Actual touch feel remains a browser/device check.
7. **Resolved at source.** `public/director.js:171` increments `layoutRevision` and hides the active archive preview on invalidation; `:338` remeasures any cached lane whose revision differs, and `:347–351` prevents a decode started before layout invalidation from activating afterward. Resize calls invalidation at `:172`. This addresses both stale active bounds and stale pending decodes without requiring row re-entry. Real rendered lane/text separation remains a recapture check.

## remaining

**Clear for the seven numbered source corrections.** No whole-source, visual-finish, browser-behavior, performance or release approval is issued. Fresh v5 rendered/interaction evidence remains unavailable; current acceptance therefore requires recapture, using the viewport/state coverage specified above. The historical `fix` lines describe earlier snapshots; the current acceptance disposition is the final line below.

disposition: recapture
