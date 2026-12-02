# Motion contract — current walkthrough revision

4 November 2026. This describes implemented source, not a rendered approval. Actual sources remain mapped in asset-manifest.json. Oranienbaum/Onest and resting exposure .14 remain fixed.

## Opening and Approach

- Source: authentic museum facade pushkin-01, interior pushkin-02, guest detail pushkin-03. Exact BYRO SVG is the mask. A small authored vector of architectural arch contours sits inside the silhouette; it is not presented as an event image.
- The scroll owner is animateScroll in director.js. Pure stop selection and input gate live in scene-navigation.mjs. No scroll-event listener performs snapping. Natural scroll remains available outside bounded scenes and near selected chapter entrances.
- Forward stops: hero scroll range .33 = event; .51 = place; .71 = light; .91 = gathering; then the museum chapter top. Intro must be finished, full motion enabled, menu closed, viewport height >=480. The first passage takes1650ms; later episodes1050ms. Cubic ease in/out. The actual physical gesture feel remains unverified.
- The word scales at most7× around the O, fades from .19 to .28 and becomes hidden after .28. The dark veil opens with progress; it is .86 at rest. The shared room rises into the event view. Programme facts sit on a readable near-black plane.
- Place and light retain the same museum frame. Only the note changes upward. The third authentic detail rises from below. Each note is aria-hidden unless active; the Approach remains inert until entered. No counter is displayed.
- Same-direction wheel momentum is consumed while one move runs; a new gesture requires a quiet gap. Reverse wheel cancels at current position. Touch reversal accumulates from the gesture turn point, so slow packets cancel too. Escape, Up/PageUp/Home/End/Shift+Space cancel and retain native backward behavior. Pointer activation, visibility loss and resize cancel. No target queue or forced return to top exists.
- Below480px height, gesture stepping is disabled and scrolling is native; that height alone does not select ordinary-flow light mode. Reduced motion, Save-Data and reported memory<4GB select ordinary reading flow with all Approach notes visible. Mobile light moves autonomously only while the opening is visible; desktop follows pointer inertia through a bounded feathered window.

## Chapter handoffs and montage

- Museum is a compact split spread: ivory reading lane, full right photo lane. Its image rises as the chapter enters. Selected title has its own vertical entry; selected photos decode before rising over the retained frame. Removed striped row fills and visible preview captions. Shared media/title names enhance case navigation where supported.
- Major next-section entrances become eligible within .78viewport. This is a bounded transition at a neighbouring chapter, not a mandatory pin on every row. Reverse input remains native. Menu section selection uses the same scroll owner over950ms while the menu rises away over700ms, then focus reaches the section.
- The central sequence has three complete photographic shots: Cathedral/light, Sminex/space, Hamlet/people. There are no decorative detail frames. Each has a factual label and a short explanatory sentence, with one monumental word. Stops .39 and .76 of its range, then the next section;1150ms per shot. Media enters from below. This is photography, never labelled video.

## Interaction and navigation

- The menu trigger is a contrasting compact block with an architectural aperture glyph, visually distinct from links. Menu uses the same real project media and native dialog/focus/Escape behavior. Delayed preview decodes are invalidated on every selection, including return to the already visible frame. Current native-dialog behavior requires browser confirmation.
- Locale navigation stores route, archive query, stable section identity and proportional offset, including opening and footer. It updates the actual destination href before the native light-mode branch. Restoration waits for font settling. The ribbed locale texture is removed; the transit is neutral. History-based archive changes invalidate pending previews.
- Archive pointer images stay inside an explicit media grid lane, preserving title/year columns. Lane bounds are cached with a layout revision and recomputed after resize. Keyboard previews occupy that actual track on desktop; narrow previews stay in flow. Grid and index have independent placement rules.
- Contextual negative aperture cursor supplements the native pointer on precise devices. It is disabled for touch/light/reduced mode; labels are supplementary. It moves into the native menu top layer while open. Cursor motion stops when settled. Buttons retain visible labels, hover/focus fills and a drawn entrance glyph. Source links use actual underline feedback.
- The genuine silent ZARINA video sits left of the desktop text and keeps its complete portrait frame. Playback control occupies its lower media rail. Video is paused offscreen/hidden; poster is set before light-mode returns. No false sound switch is offered for a file without audio. Mobile preserves the complete frame in its own stacked composition.
- Quiet architectural contours animate only while their section is observed visible and stop in light/reduced mode. The closing type rises through two padded line masks. Footer uses a verified museum photo behind a near-black readability veil; stripes and curtains are absent from the active composition.

## Verification status

Nine pure input/state tests and non-rendering integration fixtures cover source decisions, reversal, archive state/bounds and locale persistence. They do not establish rendered text clearance, native modal/focus, touch latency, compositor smoothness or physical device quality. Fresh browser captures and current frame/load measurements remain required; see qa-v5.md.
