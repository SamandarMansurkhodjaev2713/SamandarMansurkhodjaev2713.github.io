# BYRO v24: five executed critique/improvement passes

Scope: the v24 redesign on branch `v24-redesign`, following [redesign-v24-plan.md](redesign-v24-plan.md). Each pass names a defect that was actually rendered or measured, the change made, and how it was checked. Planned or untested items are listed separately at the end. They are not counted as passes.

Evidence came from Playwright Chromium screenshots (1440×900, 390×844, 360×780), from the geometry audit script described in [qa-v24.md](qa-v24.md), and from the real-input interaction script.

## Pass 1: baseline critique of v23 (before code)

Problem: everything after HERO → occasion → Approach dropped to a lower standard. Sections had similar paper/ink compositions and small type, a weak featured index and a centred contact ending. Cases had no common film structure.

Decision, recorded in the plan: one concept, "Экспозиция" (light reveals a real space and letters work as apertures). Each section gets its own climax:
- worlds index flood;
- ZARINA film chapter with the genuine portrait video;
- Light/Space/People aperture words;
- crafts seen through letters;
- theatre origin;
- blackout contact;
- film-structured cases.

The UI stays in ink, ivory and charcoal. Opening choreography, scroll owner, fonts, exposure 0.14 and the mark are untouched.

## Pass 2: first implementation, homepage scenes

| Defect (rendered) | Change | Check |
|---|---|---|
| "КОММЕРЧЕСКИЕ" ran past the viewport. Sizes were guessed, not measured. | Measured Oranienbaum uppercase advance (~0.42–0.58 em). Display sizes now use `(100vw − 2g) / (chars × 0.6–0.62)` with `--chars` from the actual words. | Audit: no OVERFLOW on the home route at 360–1920. |
| ZARINA video never appeared. Its `clip-path: inset(100%)` was on the observed figure, so IntersectionObserver saw zero area. | Clip moved to the child `<video>`. The figure stays observable. | Video arrives on reaching the chapter. Lazy play still owned by director.js. |
| Footer mark rendered dark navy. A legacy `filter: invert(1)` applied. | `filter: none`, ghost opacity 0.17, light beam masked by the real mark (`contain`). | Screenshot 1440 and 390. |
| Footer columns collapsed into one stack. Legacy `.footer>div{display:flex;flex-direction:column}` matched the new top row. | `.v-footer>.footer-top{display:grid}`. | Screenshot 1440. |
| `/favicon.ico` returned 404 on every route. | Icon link to the real BYRO SVG mark. | Audit: no HTTP ≥400. |

## Pass 3: case template ×16

| Defect | Change | Check |
|---|---|---|
| "Все проекты" overlapped the case title. The content block was absolutely positioned as a whole. | Static container; the back link and title are positioned individually. | 1440/390 screenshots, cathedral and blazar. |
| Header stayed light-on-light over dark cases. | Dark-tone cases mark context, evidence and edit sections `data-dark`. | Visual check: cathedral (dark), sminex (light). |
| Next-case title fell back to the sans face, twice. The first fix raised specificity on `h2`. The real cause was a legacy `.title-line{font-family}` rule. | `:is(.film-title,.film-next-title,.world-name) .title-line{font:inherit}`. | Probe: computed `font-family` Oranienbaum on the line span. |
| Title size and line breaks came from different data. Size used the longest word; uncurated titles rendered on one line ("Зима в Москве" sized for 6 characters). | One `titleSet()`: a curated break or words packed to a 10-character measure. Size and lines both read it. | Printed sets for all 16 × RU/EN. Screenshots of "ЗИМА В / МОСКВЕ". |
| Text-only cases left ~500px of empty ground on phones. | Shorter opening (66 svh on mobile). The typographic BYRO cover is scaled to fill, still labelled "Архив проекта: фотографии не опубликованы". | 390×844 screenshot, estate. |

## Pass 4: studio, contact, archive

| Defect | Change | Check |
|---|---|---|
| The breve of "Й" in "С ЛЮДЕЙ." touched the line above. Line-height 0.86 was too tight for Cyrillic diacritics. | Page-hero line-height 0.96. | 1440 screenshot. |
| The brief toggle text was rotated 45° when open. A legacy `.brief[open]>summary>span{rotate:45deg}` meant for a "+" glyph caught the label. | `rotate: none; font: inherit` on the label; the plus/minus is drawn by its own `<i>`. | 1440 and 390 screenshots with `<details open>`. |
| Archive was still the paper-coloured list with filled black toggle boxes. | Dark exposure ground, as in the worlds index. Inactive titles at 46% ivory; the active row is fully lit with the project's own photograph as wash. Toggles became serif text with an underline state; 52px targets kept. | 1440 index (focused row with lane preview), 1440 grid EN, 390 index/grid. |
| Mobile archive: the year collided with two-line titles. | Number/year meta line above the title, then the title, then the in-flow photo. | 390 screenshot. |
| Grid mode: "Open" was drawn on top of the year. | Label removed in grid; the whole card is the link. | 1440 EN grid screenshot. |
| A stray legacy border appeared under the filter group on phones. | Group borders and padding reset. | 390 screenshot. |
| The arrow glyph in archive rows broke the brief: no Π/rectangular arrows. | Replaced by a text label "Открыть / Open" that appears on hover/focus. | Markup check. |

## Pass 5: mobile, reduced motion, accessibility, input

| Defect | Change | Check |
|---|---|---|
| Inactive worlds meta (venue/year) was ivory at 34% alpha, below readable contrast for 17px text. | Meta and number at 72%. Only the display titles dim. | 390 screenshot. |
| Mobile contact: the Telegram link's underline stretched the full column. A flex column stretched the bordered link. | `align-self: flex-start`. | 390 screenshot. |
| Origin photo caption sat on the bright blue facade, hard to read. | Caption below the photo on phones. | 390 screenshot. |
| Mobile montage: the shot selector overlapped the honest "фотографическая последовательность" note. | Selector lifted above the note; caption lifted above the selector. | 390×844 RU and 360×780 EN settled shots. |
| Reduced motion: the inactive rows' "Смотреть проект" labels stayed at opacity 0. | Visible at 72% in `motion-light`. | Probe of all leaf text with opacity < 0.1 after a full walk under `prefers-reduced-motion: reduce`. Now empty apart from decorative layers. |
| Input model regression risk from new observers. | v24.js only observes and never scrolls. Verified with real input. | Results below. |

| Final full audit (294 states): mobile theatre caption clipped by its figure; studio "Продюсирование." overflowed at 360/390 and overlapped its text column on desktop; the video play button overlapped its caption at 768 and in landscape; contact email link at 39.6px. | Caption back on the photo over a stronger gradient. Triad sized from its 15-character measure. Caption at the top edge of the frame. Email padded to ≥48px. | Recheck of the affected routes at 6 sizes: 0 findings. |
| Desktop cursor kept the stale "Открыть" label over the menu's close button. The refresh ran during the 600ms opening while the dialog ignored the pointer. | Refresh again when the opening settles. | Real pointer test: "Открыть" over the toggle, "Закрыть" after the menu opens. |
| First v24 lab load moved 1,870 KB on phones (load event 9.3s vs 3.6s). CSS-fill photographs are never lazy, including the full 709 KB zarina original. | Fills became data attributes, assigned near their scene; phones get the 960 variant; the match-cut frame is no longer eager. | Re-measured: 797 KB, load event 4.29s (v23: 733 KB, 3.64s). |

Real-input results (Playwright Chromium, local preview):
- Intro: shown at 0.6s. Escape skips it and focus lands on the HERO action.
- First wheel gesture after Skip or after the complete intro: completes the opening (y = 1069).
- Second gesture: Approach note 1.
- Reverse: cancels at the current position (1652 → 1532) with no jump to the top.
- 12-notch burst: one episode only.
- Menu: opens; Escape closes it and returns focus to the trigger.
- Locale switch: keeps the exact position (1652 → 1652).
- Touch swipe on 390×844: same behaviour.
- No page errors.

## Not counted as executed

- Physical iOS/Android devices, Safari and Firefox: not tested.
- Cross-document View Transitions run only in Chromium-based browsers and recent Safari. Others get normal navigation, which was checked.
- No Lighthouse or field Core Web Vitals. Lab measurements are in qa-v24.md with their conditions.
- Whether the redesign feels Awwwards-level is for the user to judge; this log does not claim it.
