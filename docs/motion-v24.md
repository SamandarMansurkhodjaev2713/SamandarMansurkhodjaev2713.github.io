# BYRO v24: motion specification for the new scenes

**Unchanged from v23:**
- the opening (intro, HERO, letter passage, occasion, Approach);
- `director.js` as the single scroll owner;
- `scene-navigation.mjs` gesture decisions;
- fonts, resting exposure 0.14 and the real mark.

The scenes below are new or rebuilt. `public/v24.js` only observes the page and never scrolls it. Hidden start states exist only under `html.v24-ready:not(.motion-light)`, so if the module fails, the page stays readable.

Shared rules for every scene below:
- Only `transform`, `opacity` and `clip-path` are animated.
- An element arrives once, when it is reached; nothing replays on scroll-back.
- `motion-light` (reduced motion, save-data or a weak device) removes every hidden start state and transition. The content is in normal flow.

| Scene | Narrative purpose | Assets | Trigger and range | Start → end, easing | Connection to neighbours | Interruption | Mobile | Reduced |
|---|---|---|---|---|---|---|---|---|
| Approach light cue | The light points at the note being read | none (radial vignette) | MutationObserver on the note the director selects, setting `data-cue` 0/1/2 | Vignette translates to the note's position; at cue 2 it scales ×3.4 and dissolves. 1.2s, `--ease` | Cue 2 opens the room into the worlds flood | Follows the director's state; never queues | Positions retuned for stacked notes | Static, no cue |
| Worlds index | Selected work as a flooded stage; the active title is the brightest thing on it | First photograph of each featured project; Pushkin uses `pushkin-03`, the same frame as the end of Approach (match cut) | Pointer enter, keyboard focus, or the row crossing the middle band (touch, no hover needed) | Flood image crossfades only after `decode()`. Title colour from 46% ivory to ivory; "Смотреть проект" rises 8px. 0.9s | Shared frame with Approach. A click hands the flood image to the case opening as `view-transition-name: case-media` | A token cancels stale decodes. Pointer inside the list suppresses centre-watch | Centre-watch activation; the label is visible on the active row | All labels visible; no crossfade |
| ZARINA film chapter | One case told as a short film | Genuine 540×960 portrait video (no audio track), zarina-01/02 | Arrival observer | Video clip opens from the bottom. Stills rise 70px. 1.1–1.4s | The previous flood goes dark, then this chapter on ink | Video lazy-plays and pauses offscreen (director) | Portrait-shaped block filled edge to edge; caption above | Poster frame; play button stays |
| Light / Space / People | Three photographic shots, each named by one word | cathedral, sminex, hamlet stills | Existing montage engine (pinned); `--settle` per shot | The word is first a photographic aperture (`background-clip:text`, opacity 1−settle). Dark veil 0.74×(1−settle) lifts as the shot settles | Shot 3 (people) → crafts | One gesture per shot (director); rapid reverse cancels | Full photographic frame at the top; word below; selector above the honest "photographic sequence" note | In-flow photos with captions |
| Crafts | Each discipline is first seen through its own word, then the wall dissolves | cathedral (events), sminex (set design), zarina-rogov (integrations) | Hover (mouse), focus, or centre-watch | Slit `inset(50% 0)` opens to `inset(0)`; ink word crossfades into the photo word. The photo inside the letters is aligned to the cover-fit photo behind it. 1.1s | Closes again when the section leaves | Last activation wins; leaving resets | Centre-watch only | Open state; static |
| Theatre origin | The theatre is BYRO's point of departure | hamlet-02 facade | Arrival | Photo reveals upward 1.2s; people blocks arrive with lines | Leads into the contact blackout | — | Caption under the photo | Static |
| Blackout contact | The room goes dark and leaves one clear action | none (soft light field) | Scene observer (`is-visible`) | Title lines arrive; the top light field recedes once (opacity 1→0, scaleY 0.25, 2.6s) | The footer continues the same ground | — | Stacked actions, ≥48px | Light field hidden |
| Footer mark | A quiet brand ending | The real SVG mark | Visible only | A beam passes through the mark every 9s (masked by the mark) | — | Stops offscreen | Same | Off |
| Case opening | A shared frame expands into the case | The case's first photograph | Cross-document View Transition (`case-media`, `case-title`) | Native morph; title lines rise 1.25s | Archive/worlds frame → case cover | Back is native | Same | Normal navigation |
| Case edit and next | Short-film pacing: context → edit → final frame → next | Remaining case photographs at their own ratios | Arrival | Frames rise 70px; the next frame un-zooms 1.06 → 1 on hover/focus | Final frame = next-case teaser; archive link always present | — | Single column; tall frames at 82% width | Static |
| Archive | Every project in one lit index | First photograph per case; typographic covers labelled as archive text | Existing FLIP mode/filter switch and lane preview (director) | Active title lit; the row wash uses the project photograph | Rows → case opening | Existing token handling | In-flow photos; meta line above the title | Static |

Rapid input: no new scene owns scroll or timers that could queue. Decode tokens drop stale activations. Leaving the crafts section resets it.
