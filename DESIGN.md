---
name: BYRO
description: Authentic event worlds, monumental serif lettering, and a restrained neutral interface.
colors:
  paper: "#f0ede4"
  ink: "#1c1b18"
  night: "#10110f"
  charcoal: "#242420"
  line: "#b8b3a6"
  light-line: "#f0ede43a"
  paper-muted: "#dedbd2"
  interaction-wash: "#dedbd4"
  world-stage: "#42392e"
  world-architecture: "#27363e"
  world-memory: "#3c4030"
  media-charcoal: "#181916"
typography:
  display:
    fontFamily: "Oranienbaum, Georgia, serif"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-.035em"
  display-en:
    fontFamily: "Oranienbaum, Georgia, serif"
    fontWeight: 400
    lineHeight: 1.04
    letterSpacing: "-.025em"
  body:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "22px"
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: "-.015em"
  body-mobile:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "19px"
    fontWeight: 400
    lineHeight: 1.6
  action:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "20px"
    fontWeight: 400
    lineHeight: 1.4
  label:
    fontFamily: "Onest, Arial, sans-serif"
    fontSize: "16px"
    fontWeight: 400
    lineHeight: 1.55
spacing:
  gutter: "clamp(24px,4vw,88px)"
  mobile-gutter: "24px"
  narrow-gutter: "20px"
components:
  action:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.action}"
    padding: "21px 26px"
  action-hover:
    backgroundColor: "color-mix(in srgb, #1c1b18 92%, #f0ede4)"
    textColor: "{colors.paper}"
  action-light:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  action-light-hover:
    backgroundColor: "color-mix(in srgb, #f0ede4 92%, #1c1b18)"
    textColor: "{colors.ink}"
  action-secondary:
    textColor: "{colors.ink}"
    height: "48px"
  menu-toggle:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    padding: "0 20px"
  video-toggle:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    padding: "8px 0 8px 20px"
  archive-control:
    textColor: "{colors.ink}"
    padding: "10px 16px"
  archive-control-selected:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  brief-field:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "12px 0"
---

# Design System: BYRO

Current refinement v15 (5 November 2026): the desktop replacement pointer is a small scenic focus with asymmetric calligraphic contours and a precise independent centre. `data-world` preserves section identity while `data-mode` responds to links, projects, menu, playback, selection and press. Three Approach notes and three montage shots have distinct worlds. Context changes animate for420ms, press for200ms; a bounded12-degree movement tilt settles after120ms without a permanent loop. Native input remains for fields, keyboard, touch, selection, reduced motion and forced colours. Menu top-layer ownership is explicit. This supersedes the older iris/beam descriptions below. Fonts, exposure, media and scene choreography are unchanged; see docs/qa-v15.md for executed stress/layout/access checks and their limitations.

Current refinement v11 (5 November 2026): retain Oranienbaum/Onest, the authentic mark and exposure0.14. Four broken optical curves replace the native desktop pointer, with a precise centre, contextual opening and restrained project cue. The below v7 supplementary/native-pointer note is historical and superseded. Touch uses stable action labels with a bounded reflected-light response; hover never shifts label metrics or inverts touch text. Approach and montage type/photos use one continuous scroll parameter, including reversal. Mobile montage shows complete source frames. See docs/motion-v11.md and docs/qa-v11.md for current measured evidence.


Current refinement (4 November 2026): **continuous light**. Read [motion-v7.md](docs/motion-v7.md), [qa-v7.md](docs/qa-v7.md) and [review-v7.md](docs/review-v7.md). `choreography.css` is the final styling owner after experience.css. Fonts, actual mark, neutral grounds and resting exposure.14 remain unchanged. The room is aligned across mark/background, programme and Approach use semantic line choreography, and scene-specific whole-line/frame arrivals continue into work, material, services, studio and contact. Cursor is a supplementary negative O-related ellipse with truthful labels; native pointer remains. Menu repeated-input/focus ownership is explicit. Per-frame opening properties update their owning elements directly, and early first-viewport reservation has readable module-failure recovery. Reduced mode includes the programme and all notes in ordinary flow, with nearby-only optional media hydration. The real portrait video starts below the fixed header. No original image/video/font bytes were changed. Older implementation details below are superseded where the v7 specification differs; test conditions and publication are recorded separately.

## Overview

**Creative North Star: "The event behind the mark"**

The built world opens an authentic BYRO room through the exact brand silhouette, a bounded light window and a short letter passage. Tall, narrow, high-contrast serif lettering gives the work monumental scale. Larger sans-serif support explains direction, scenography and production. The ending is a left-aligned typographic invitation followed by a veiled museum photograph in the footer.

This v6 source record preserves the approved Oranienbaum/Onest pairing, authentic SVG mark and resting exposure. General surfaces stay ink and ivory; restrained project-specific colour belongs to selected-work and service interaction planes. Two typographic action families replace the rejected door-shaped icon system. The first-visit introduction returns to three authentic photographic shots with a longer rhythm and a separate portrait composition.

The generator combines fonts.css, pages.css, world.css and experience.css in that order, with the latter's matching declaration governing. CSS and the small module runtime are included in each HTML document to remove additional startup round trips; versioned standalone copies are also emitted. Runtime and pure navigation decisions remain separate source files. Product facts live in PRODUCT.md and the latest user choices in AGENTS.md. Review findings belong to [review-v6.md](docs/review-v6.md); publication is established by deployment receipts, not by this design record. Earlier v5 measurements remain historical.

A narrow public-media Service Worker supplements hosts that ignore the requested static cache headers. It is registered after page load; its cache namespace is derived from the actual asset bytes. Only same-origin GET images, SVG marks and WOFF2 files under /assets/ are cache-first. HTML, navigation, MP4 and range requests keep their normal network path. It warms at most 12 already used image/font URLs with the browser cache, does not pre-cache the library, removes only older BYRO media namespaces and falls back to network when cache access or quota fails. This improves repeat media access after activation; it does not remove first-document latency or establish physical-device performance.

**Key Characteristics:**
- The authentic mark stays dominant and geometrically unchanged.
- One serif display voice spans Russian and English; supporting copy and UI remain sans.
- Real photographic planes, complete episodes and reserved text/media lanes make the practice intelligible.
- A solid typographic action and an underlined secondary link provide a consistent action vocabulary.
- Deep project-responsive washes remain local to work/services; menu, contact and general reading stay restrained.

## Colors

The interface uses ink, ivory and neutral charcoal. Real project photographs retain natural colour; selected-work and service rows may use restrained deep colours connected to the real project scenes. Sidecar tonal ramps are derived panel metadata, not additional site palette tokens.

### Secondary

- **Stage warmth** (`world-stage`) supports the Hamlet work row and event-service interaction.
- **Architectural blue** (`world-architecture`) supports the Cathedral work row and spatial-design service interaction.
- **Domestic olive** (`world-memory`) supports ZARINA × ROGOV and integration-service interaction. These are local scene colours, not general brand surfaces.

### Neutral

- **Exhibition paper** (`paper`) grounds reading, the exact mark fill, desktop material and case contexts.
- **Printed ink** (`ink`) carries reading text, rules and dark action/selection fills.
- **Architectural night** (`night`) holds opening, menu, selected work, video, studio, contact and footer worlds.
- **Active charcoal** (`charcoal`) remains the shared neutral dark token under the legacy CSS name `--wine`. Current project rows add deep project-specific washes only within their interaction plane.
- **Muted paper** (`paper-muted`) supports quieter metadata and selection surfaces.
- **Interaction wash** (`interaction-wash`) appears in archive identity covers and expertise disclosure feedback; archive rows have related neutral variants.
- **Media charcoal** (`media-charcoal`) grounds the genuine portrait video and retained media planes.
- **Stone rule** (`line`) and **translucent paper rule** (`light-line`) divide reading and dark scenes.

**The Neutral Ground Rule.** General UI colour comes from ink, ivory and neutral charcoal. Deep project-responsive washes are confined to work/service interaction planes; do not spread them into contact, navigation or reading grounds, and do not restore stripes or literal stage props.

**The Frozen Exposure Rule.** Resting HERO exposure is approved at **0.14**, implemented by a black veil at **0.86**. Passage opens the veil through opacity; bright local detail remains available. Do not adjust resting darkness during unrelated work.

## Typography

**Display Font:** Oranienbaum 400, with Georgia/serif fallback, in both Russian and English. **Body and UI Font:** Onest 400, with Arial/sans-serif fallback. No active mono face is declared. The true BYRO SVG is an identity asset and mask, never a typed approximation.

The pairing follows the user's thin, narrow, high-contrast uppercase references without claiming to identify their commercial font. English heading tracking is separately tuned; scene-specific declarations can override it. Menu spans retain their own spacing (`-.04em` desktop, `-.035em` phone). Display sizes and leading belong to the scene, rather than one scale imposed on every section.

### Hierarchy

- **Opening statement:** serif (`clamp(2.8rem,4.6vw,5.5rem)`, line-height `1.02`); phone has separate width/height tuning.
- **Museum heading:** serif (`clamp(4rem,7.1vw,9.5rem)`, line-height `1.03`); phone (`clamp(3.4rem,14.6vw,5.8rem)`). Material uses a smaller display alongside the full portrait frame.
- **Contact heading:** serif (`clamp(4.5rem,12.2vw,17rem)`, line-height `.99`); phone (`clamp(3rem,12.8vw,5.2rem)`, line-height `1.04`). Padded line masks reserve stroke clearance; the supplied RU desktop and RU/EN phone contact frames were visually reviewed.
- **Menu links:** serif (`clamp(3.6rem,min(8.6vw,13vh),10rem)`, line-height `1.05`); phone (`clamp(3.2rem,14vw,5rem)`, line-height `1.1`). Width and viewport height constrain the lettering together.
- **Body:** the frontmatter gives the base. Current Approach support reaches 24–31px desktop and 20px phone; service support reaches 25–33px desktop and 22px phone. Narrative measures stay around 28–35ch.
- **Actions and evidence:** base action label 20px desktop / 18px phone, with deliberate scene overrides; labels/source links generally 14–17px. Archive indices and years use Onest tabular figures.

Only two normal 400 WOFF2 faces are declared and preloaded in each locale: **69,888 bytes combined**. `font-display:swap` and `font-synthesis:none` are active. `<em>` inherits the surrounding face; this system supplies no italic face. Some inherited secondary-route declarations request weight 550, but no 550 font file is delivered. Retained historical font assets do not establish active roles. See [typography](docs/typography.md), [delivery](docs/font-delivery.md) and [font provenance](docs/font-manifest.json).

**The Lettering Rule.** Preserve the narrow serif character, locale-specific spacing and bottom/diacritic clearance. Do not condense text with transforms, synthesize italics, or hide readable overflow to make a title fit.

## Layout

The shared fluid gutter is in frontmatter. Header space is 108px desktop and 90px phone; the event state compacts separately. Main adaptation points are 1100px (in-flow previews), 700px (phone composition) and 380px (narrow phone), with short-height and landscape rules. The geometry matrices cover the six specified widths in RU/EN; that coverage does not certify every device, zoom or temporal state.

Opening, event reveal and Approach share one sticky stage inside a 460svh chapter, 500svh on phone. A deliberate down gesture advances a complete episode: event at progress `.33`, place `.51`, light `.71`, gathering `.91`, then the museum chapter. The first two Approach notes retain the same museum room while text rises; only the third detail adds another image. Event programme facts occupy a near-black reading plane. The counter is absent.

The museum chapter is a compact 48/52 split: ivory text left and a photograph extending to the top, right and bottom edges of its lane. Desktop uses cover framing; phone stacks the full-width image with contain framing. Selected work reserves separate title and media lanes. At 1100px and below, previews enter row flow, viewport entry activates the row and one tap follows its case. Stripes and visible grey preview captions are removed.

Material is approximately 60% media left / 40% copy right on desktop, shifting to 53/47 at tablet width. The complete authentic portrait video fits inside its dark media region; a lower rail holds the caption and Play/Pause control. Phone order is heading → complete portrait frame → story → actions. Montage has three full-scene photographic shots in a 280svh chapter, with protected title/context and no floating framed details. The first two phone images use full-field cover framing; the cast panorama retains its complete ensemble. Phone type is separately tuned: Light 38vw, Space 17vw (34vw EN), People 24vw, inside a minmax(0,1fr) track.

Archive filters and view controls have separate labelled groups. Desktop index columns reserve number, title, an explicit 32% media track, year and action. The pointer preview is bounded inside that media track; keyboard focus exposes the row's image in the same track. Narrow layouts place images in flow. Grid uses its own two-column placement, becoming one column on phone; it does not inherit index absolute placement. Projects with media appear first. Missing-media projects use a labelled typographic archive cover, not an invented event picture.

All 16 case routes share intro/context/next-case structure in each locale, with additional sourced evidence and galleries where material is available. Gallery images use intrinsic aspect ratios in two columns, then a single full-width phone sequence with caption gutters. A next project without published photography gets a compact typographic handoff instead of an empty photographic-height plane. Phone case covers precede the text in natural flow. Context begins directly with its substantive heading and facts; the redundant “О проекте / Портфолио BYRO” label strip and EN equivalent have been removed. Studio retains authentic portraits, biographies and the complete theatre facade. Contact uses two left-aligned serif lines, practical actions and a separated email/phone row; the footer returns to the museum through a strong night veil.

Responsive image candidates and intrinsic metadata come from [the media manifest](src/media-manifest.json). Its **84 quality-90 WebP variants total 13,958,088 bytes across 26 entries**: this is source inventory, not initial page transfer. Most authentic sources reach 1680px wide; auction reaches 2645px. Previews decode before replacement and deferred detail images hydrate near use. The 38 valid originals support the sampled phone framing and sharpness at DPR approximately .8. Cold-load measurements belong to the revision-specific QA record; inventory never describes every page payload.

## Elevation & Depth

Depth comes from real architecture, readable veils, the exact aperture and complete photographic planes. The active montage has no detail inset, so its former local box shadow is not an active component. Ordinary reading surfaces, rows and controls use no shadow elevation. Quiet arch contours are an **authored SVG decoration**, explicitly recorded as such in [the asset manifest](docs/asset-manifest.json); they are neither BYRO event evidence nor a replacement logo.

Spatial reveals use `cubic-bezier(.16,1,.3,1)`; plane cuts use `cubic-bezier(.65,0,.2,1)`. The single scroll owner uses cubic ease-in/out: first opening passage 1650ms, later opening/chapter episodes 1050ms, montage steps 1150ms and menu/anchor handoffs 950ms. The mark scales at most 7× around the O and becomes hidden after progress `.28`. The room rises over `.13–.27`; event content enters over `.25–.32`; Approach enters over `.41–.50`. Reverse input cancels at the current position, with no forced return or queued target.

Cached geometry, changed-property writes, decoded preview caching and visible-scene observers limit optional work. The bounded light window is 480px desktop / 330px phone; it follows a fine pointer or an autonomous phone path while the opening is visible. Quiet contours drift for 16s only in observed visible sections. The supplementary negative cursor stops when settled and is disabled in coarse/light/reduced modes. The mark transform/opacity, camera transform and veil opacity are written directly to their owning elements rather than inherited custom properties. `.portal-ready` primes the aperture layer before input and is removed outside the opening/light mode. The current lab rAF measurements are scoped above; they do not establish physical frame rate.

## Shapes

Use the exact SVG brand silhouette for the aperture. Its interior arch texture does not alter that silhouette. Other shapes are photographic rectangles, straight rules, square fields, two horizontal menu rails and small authored two-stroke project marks. Actions use rising neutral fills and typographic labels without an icon lane. Archive identity covers are explicit text artifacts. Scene masks and padded contact line masks may direct an arrival; they must not conceal readable text collisions.

## Components

### Actions and fields

Two action families are used. The primary is a square solid typographic plane: ink/paper assignment reverses on dark grounds, with a rising near-ground tint and a short rule expanding on hover/focus. Foreground type retains its resting colour throughout, avoiding grey-on-grey inversion. Frontmatter carries its desktop padding; phone uses 20px 22px, generally 72px minimum and an 18px label. The label rises 3px. Secondary actions are underlined text with 48px minimum height; underline offset changes from 8px to 12px. Scene-specific overrides remain where space requires them. Utility controls retain semantic Play/Pause, filter state and two-line menu rails rather than becoming additional CTA styles. Fine-pointer magnetic movement is capped at 5px horizontally / 4px vertically and removed in light/coarse modes. Focus-visible remains explicit. No door, Π or rectangular-arrow glyph belongs to the action vocabulary.

Brief fields are transparent, square and underlined. The form stays hidden until its submit handler is installed; no-JavaScript receives an explicit email link. Native validity precedes a truthful `mailto:` draft handoff, with fallback status text. No backend sending is claimed.

### Opening and Approach

The session-scoped photographic introduction holds three authentic frames for a nominal 3.6s before its 700ms exit, with Skip/Escape, timer cleanup and a 6.5s safety ceiling. A decoded frame is required before a cut; failed next images do not replace the current frame. Desktop uses full-field photographs. Portrait composition preserves the complete foreground photograph with a dim continuation of the same room behind it, rather than stretching or presenting photographs as video. It is bypassed in light mode. The exact mark receives its own small 1.3s settling motion; the outer portal owns the camera transform. The approved rest remains fixed. Each active Approach note exposes its text/accessibility state; inactive notes are aria-hidden and the region stays inert until entered. Ordinary-flow fallbacks expose all three notes.

The episode gate consumes same-direction momentum during a move and requires a quiet gap before another advance. Reverse wheel, accumulated touch reversal, backward keys, pointer activation, menu opening, width changes and visibility loss cancel the move. On coarse-pointer phones a height-only resize updates geometry without cancelling the passage; fine-pointer resize still cancels. No scroll-event snapping exists. Stepping is disabled below 480px viewport height; height alone does not select light mode. Normal archive/case/form reading does not receive the opening/montage pin.

### Header and menu

The genuine header mark box is 132×66px desktop / 108×54px phone, with separate compact event/narrow states. The menu trigger is a contrasting 54px block, 50px on phone, with two horizontal light rails; its phone minimum width is 112px. Scrolled navigation has an opaque paper/night ground so case captions cannot bleed through the mark or labels. Foreground/ground palettes switch discretely; rail transforms and full-menu choreography carry motion without a low-contrast colour crossfade. A native dialog contains authentic project previews, monumental serif links, explicit close and verified contacts. The plane rises in 850ms; link faces rise with a stagger while hitboxes stay static. Navigation stays inert for 900ms until opening settles. Close/selection rises away in 700ms; same-page selection shares the 950ms scroll owner and focuses its destination on arrival. Normal close restores the opener. Generations invalidate delayed image/focus work. Current browser-functional checks reached a same-page destination with focus after menu selection; the valid desktop/phone menu frames corroborate composition. On phone the four links receive 80px minimum rows, larger serif lettering, a short staggered rise and a 1.4s photographic depth move. Physical-device modal behavior remains outside evidence.

### Project rows, archive and cases

Selected rows receive deep project-specific active fills and matching decoded previews rising over the retained outgoing image. Text and metadata remain available without hover. Archive filter/view state lives in the URL, updates pressed/result/empty states and responds to history. Filter/view/history changes invalidate pending previews; resize invalidates cached media-track bounds. Locale changes preserve route, hash, archive query and stable section/proportional position, including the pinned opening and footer; restoration waits for fonts. An explicit atEnd flag restores the footer at the document end. History changes cancel a pending 570ms page departure so Back cannot trigger an obsolete destination. Browser checks retained archive filter/grid through locale and Back, and opening progress approximately .71016. The locale transit is plain neutral, with no ribbed texture. Case media/title names enhance ordinary links with shared view transitions where available.

### Services, studio, contact and footer

Services pair larger descriptions with authentic scenes and deep scene-responsive hover/focus fills, with negative text over an explicit paper row ground, maintaining separation on both sides of the rising dark wash; forced-colors uses normal CanvasText. Studio keeps documentary images, founder context and 76px desktop / 72px phone disclosure summaries with constant padding and background feedback. Quiet arch movement remains subordinate to this real evidence.

The near-black contact ending is left-aligned: “Обсудим / ваш проект.” or “Let’s discuss / your project.” Its practical row leads to the brief and Telegram; direct contacts are separately ruled. Two padded line masks reveal type from below (115% Y / 2deg rotation → settled, 1.15s, second line delayed .12s). Footer uses the authentic `pushkin-02` museum photograph under a near-black veil, a short image arrival and the genuine mark. No curtain, beam or floor prop is emitted by current scene markup. The supplied settled contact/footer frames were accepted compositionally on RU desktop and RU/EN phone. Stills do not judge the full temporal quality of the passage, arrivals, cursor or magnetic movement.

### Genuine video and capability modes

The verified ZARINA × ROGOV video is a muted 9:16 local file **without an audio track**. It offers Play/Pause, a complete portrait frame, poster/metadata warm-up within 650px of the viewport, playback only at 45% intersection or greater, offscreen/hidden pause, retained manual-pause state and a retryable error action. Its poster is set before returning for light mode or manual pause. The case uses native controls. No sound switch is offered; the montage is explicitly labelled photography.

Reduced motion, Save-Data and reported memory below 4GB select ordinary-flow light mode. Opening and montage stop pinning/scrubbing; all notes and photographic shots remain available and deferred montage images hydrate. No-JavaScript has flow/navigation rules, a genuine video still, case link and email fallback; empty deferred image nodes are hidden. Reduced motion suppresses large moves and wipes; forced-colors overrides exist. Current browser checks exposed and corrected a white-on-paper no-JavaScript header and a missing forced-colors mark. The fallback header now uses ink on paper; semantic CanvasText masks retain the genuine logo while decorative backgrounds are removed. Reduced-motion checks showed all notes and a paused genuine video poster. These results do not certify all assistive technology, physical Safari/touch, actual 200% zoom or weak devices.

## Do's and Don'ts

### Do:

- Do preserve the exact mark, authentic project mapping and frozen resting exposure 0.14.
- Do use Oranienbaum 400 for RU/EN display and Onest 400 for readable support, with actual locale and scene tuning.
- Do reserve readable text/media lanes, preserve complete portrait/theatre framing and enter photographs from below.
- Do keep one cancellable scroll owner, native navigation, visible focus, complete fallback content and bounded visible-scene work.
- Do keep general grounds/actions neutral, project-responsive washes confined to work/services, contact left-aligned and archive index/grid independently laid out.
- Do distinguish the current verified originals and measured lab conditions from historical evidence, and keep acceptance scoped to what was inspected.

### Don't:

- Don't restore the rejected grotesk-led v3 world, slogan/side-image HERO, newspaper composition, widespread coloured UI grounds, stripes or literal stage props.
- Don't replace the real mark with type, present the authored arch vector as event evidence, or invent a bespoke-font claim.
- Don't overlap readable notes, cover title/year lanes with previews, force gallery ratios or hide text overflow to conceal a defect.
- Don't invent clients, outcomes, video, audio, biography, awards or image resolution.
- Don't describe source inventory as page payload, non-rendering fixtures as browser QA, or historical metrics as current performance.
- Don't claim five separate rendered rounds per section, physical FPS, field INP, a clean detector pass or publication from this local evidence.

## Scene-flow refinement v8 — 5 November2026

The approved visual world, exact SVG, Oranienbaum/Onest and HERO exposure0.14 are retained. Primary references remain Villa Eugénie, Bureau Betak and Sturdy; existing research is reused honestly. A bounded O exposure opens from the visitor's intent on work/service/archive rows. Actual project colours appear only in those scenes; the general interface remains paper/ink/night.

V9 screenshot override: featured/services now reveal their actual decoded project photograph through a protected scenic exposure instead of a coloured ellipse. Internal row safe areas22–28px and an independent number lane replace edge-flush layout; surplus dash markers are removed. Scroll and scene paint share one callback; masked-photo enlargement is bounded and text replacement begins mid-travel. Current verification and five critical passes: docs/qa-v9.md; v8 acceptance is superseded where the user screenshots contradict it.

Scroll ownership is now strictly limited to the opening, photographic montage and explicit navigation. Native reading elsewhere, quiet-gesture rearming, reverse cancellation, stable optical geometry and a stable scrollbar gutter take precedence over universal snapping. The phone HERO separates its poster planes. The redundant second museum chapter becomes a verified ZARINA public-talk spread. Case titles have locale-specific line compositions and supporting text has real internal padding.

LATEST VIDEO OVERRIDE: fill the whole allocated plane without side frames, with deliberate desktop cover framing and a9:16 full-width phone plane. This supersedes earlier complete-portrait containment for this section. The original film remains540×960 and silent; no source quality claim is invented. A control remains in the bottom safe area.

Menu starts from the current real scene; one dominant cursor cue appears per context; project previews use95ms intention dwell and keyboard focus remains immediate. The contact action unfolds an email-draft brief in place, including a truthful handoff explanation and a clear expanded state. Locale handoff preserves the open brief/draft locally and consumes its temporary state. See docs/motion-v8.md, docs/critique-v8.md and docs/qa-v8.md for actual timings and limits.
