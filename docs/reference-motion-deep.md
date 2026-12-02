# Additional live reference study — 3 November 2026

This is a bounded desktop and responsive-phone inspection of the five supplied Awwwards references plus the current Mondragon 4 / Lars Dekker site. All primary destinations were taken from the visible Awwwards Visit Site links. Only one isolated research tab was used; its per-tab device override was cleared and the tab closed afterwards. No application or hosting files were edited.

Evidence is in `docs/reference-evidence-extra/`. Desktop views use the native approximately 1280 × 720 browser surface. Phone captures are freshly navigated/reloaded, CSS viewport 390 × 620, verified through rendered layout and explicit CDP screenshot clips. This is responsive viewport testing, not a claim of physical iPhone/touch-device testing. `getScreenshot()` and the wrapper screenshot API produced improperly scaled/cropped phone output; phone evidence was replaced with accurate explicit-clip captures. An invalid larger desktop compositor capture was removed. Do not reuse earlier cropped phone captures from other research.

Observations below distinguish actual UI responses from design interpretation. Awwwards labels such as “WebGL” or “GSAP” are not treated as proof of a particular motion.

## 1. Grids — Obys, DES Season 03

Source: https://www.awwwards.com/sites/grids-1 → https://grids03.obys.agency/

**Observed desktop.** The entry is an immense cropped black pixel/block word on a pale gray field. It fills beyond the viewport instead of sitting as a polite headline. After scrolling, the enormous block lettering compresses toward the top while a white contents composition appears: tiny grotesk text, a very large empty left region, and a dense numbered lecture index on the right. A separate smooth grotesk “GRIDS S03” title sits near the lower edge. Farther down, the block word becomes a very narrow vertical visual stripe at the far left; the main chapter area is open white space punctuated by solid black horizontal bars, numbered labels and a small grayscale film image. These are genuinely different scroll states, not an inference from the DOM.

**Hover limit.** Pointer movement over a lecture entry was attempted. No specific hover-only reveal was conclusively observed. Do not claim the listed Awwwards “Grids Hover” video was reproduced.

**Observed phone.** The site explicitly displays: “Sorry, this experience is designed for desktop. Meanwhile visit DES and Obys.” The giant block artwork remains behind this small centered-bottom message. This is an intentional mobile fallback, not a responsive version of the desktop experience. Screenshot `grids-mobile-unavailable.jpg` verifies it.

**Typography character.** An architectural pixel display word is contrasted with tiny, tight, neutral grotesk information and a much smoother large sans title. The interest comes from extreme scale change and empty space, not several competing font families.

**BYRO use.** The strongest transferable principle is one identity form changing its relationship to the viewport. BYRO can move through the real SVG mark and keep the same event room alive instead of replacing the room at the hero boundary. The mark should feel structural, not like an ordinary heading with a fade.

**Exclude.** The desktop-only fallback, black ruled index, tiny educational catalog, pixel alphabet, and extreme informational smallness. None should dictate BYRO’s visual language or mobile behavior.

Evidence: `grids-desktop-entry.jpg`, `grids-desktop-contents.jpg`, `grids-desktop-chapter.jpg`, `grids-mobile-unavailable.jpg`.

## 2. ONFORM

Source: https://www.awwwards.com/sites/onform → https://www.onform.studio/

**Observed entrance and hero.** Navigation first presents an uninterrupted saturated blue field. The settled desktop hero has blue surrounding an architectural image, a small round next-image thumbnail/slideshow control, a plain-grotesk two-line statement and an enormous condensed white “WEBSITES TAKE FORM” near the bottom. The architectural image also changes to a full hero background during the slideshow; this is directly observed across frames. The lower boundary has a shallow curved white cutout. Timing and exact easing were not measured.

**Observed menu.** Opening the top-right pill retains and darkens the current architectural hero image. Four gigantic condensed rows appear on the left, alternating ivory and blue, with arrows. A large real project photograph fills the right half. Closing/navigating reverses this composition. The studio menu link moves into the same page’s studio section after the menu transition completes.

**Observed substantive content.** Studio is not a token slogan: a long, large grotesk studio statement follows. It starts blue and continues in light gray below the current reading position, with inline windmill, lightning, and hand illustrations. Further page content exists for approach, featured work, pricing and contact. Only the studio reading composition and menu-to-studio transition were visually inspected deeply; the Awwwards featured-work transition was not reproduced.

**Observed phone.** After fresh reload at 390 px, the image fills the hero. The logo and menu stay at the top; the round slideshow control and location label form a compact row; the statement becomes a readable short block; the huge condensed headline wraps to two lines. The phone menu retains the darkened hero world, stacks its four full-width navigation rows, and places the project image underneath. This is an actual rearrangement, not a desktop crop.

**Typography character.** Very forceful condensed sans for hero and navigation; neutral grotesk for reading. No serif climax here.

**BYRO use.** Most relevant for world continuity through the menu: opening navigation need not transport the visitor into another design. The event room can remain visible with a carefully controlled darkening layer, while navigation gains enough hierarchy to be usable. The substantial studio statement supports a BYRO Approach that explains what the team does and how it works.

**Exclude.** Alternating colored navigation cards, pill borders, screenshot preview panel, playful inline illustrations, curved hero border and text crossing the image without a protected reading zone. BYRO’s menu should be directly in the room with no frames. BYRO’s serif should remain a rare emotional climax rather than adopting this condensed display system.

Evidence: `onform-desktop-hero.jpg`, `onform-desktop-menu.jpg`, `onform-desktop-statement.jpg`, `onform-mobile-hero.jpg`, `onform-mobile-menu.jpg`.

## 3. Maria Vasilyeva

Source: https://www.awwwards.com/sites/maria-vasilyeva-portfolio → https://www.mariavasilyeva.com/

**Observed entrance.** A black loader shows a numeric percentage and horizontal rules. Large high-contrast serif phrases repeat and slide through the ruled bands (“loading the playlist” and related musical language). Multiple overlapping text positions are visible before the white portfolio scene opens. This is a real kinetic entry; no claim is made about exact duration.

**Observed home interaction.** The white scene has a thin horizontal strip of tiny project images crossing the viewport and a fixed central selection line. Larger project images expand into a collage near the selected area. Scrolling changed the selected project from Phantom to Photoncycle and changed the larger collage and bottom project link. The central strip continues far beyond the viewport; it is spatial navigation, not a regular list of project cards. The side rails carry rotated identity, menu, sound and annotation controls. Sound was initially OFF and was not enabled.

**Observed menu.** The same side rails survive as the center becomes black. Four large high-contrast serif words form the navigation. Thin gestural strokes cross the words; hover/current-selection states add handwriting-style semantic annotations such as “All,” “About,” and “Thoughts.” Selecting Overture navigates to About through a black transition. This menu is typographic and has no conventional framed panel.

**Observed About.** The opening white composition is centered: a small portrait, narrow supporting lines and a large stacked serif statement. Further scroll changes to a black composition with white copy above a larger portrait. The page preserves the edge rails and thin guide rules. This is a clear change of reading mode. It is not evidence that BYRO should invert backgrounds at its hero boundary.

**Observed phone.** The identity and Menu move into a horizontal black top bar, while sound and annotation controls form a bottom bar. The project image score remains horizontal with very small thumbnails; the current project name and View project sit at the bottom. The black menu scales into a centered vertical serif composition with annotation strokes and ample dark space. The mobile navigation is genuinely recomposed from side rails to top/bottom rails.

**Typography character.** Thin, high-contrast, tightly set display serif; handwritten secondary marks; small serif/typewriter-like utility text. This is intentionally musical and literary. It is precisely the direction that could turn BYRO into an unwanted notebook/newspaper if copied too literally.

**BYRO use.** Borrow the confidence of a typographic climax and the feeling that navigation belongs to one continuous world. A serif phrase can make an emotional beat after the giant SVG passage, with grotesk doing the rest. The selected-project dynamics show how a stable visual axis can organize changing images without many cards.

**Exclude.** Ruled paper, handwritten labels, rotated utility rails, repeated obscuring loader phrases, tiny score thumbnails, sound toggles, pseudo-editorial furniture, and the complete serif body system. BYRO should never ask the user to decipher overlapping title motion to read essential content.

Evidence: `maria-desktop-entry.jpg` (settled home, despite its filename), `maria-desktop-scroll-project.jpg`, `maria-desktop-menu.jpg`, `maria-desktop-about.jpg` (transition/menu frame, do not treat as settled About), `maria-desktop-about-scroll.jpg` (black About content), `maria-mobile-home.jpg`, `maria-mobile-menu.jpg`.

## 4. Gil Huybrecht

Source: https://www.awwwards.com/sites/gil-huybrecht → https://gilhuybrecht.com/

**Observed entrance.** A plain black screen with a centered percentage appears before the portfolio. It is deliberately restrained compared with Maria and Siena.

**Observed desktop grid.** A very small white grotesk header lays out identity, availability, services, recognition, Profile and Email across one line of columns. A large interval of black space separates this from a dense sequence of project screenshots with small labels and image numbers. Fixed lower-left Grid/Gallery and lower-right Normal/Star Wars controls provide alternate views. Clicking Gallery morphs the regular screenshot rows into much larger staggered images occupying irregular positions on the same black field. Normal was inspected; Star Wars was not activated, so no motion claim about it is justified.

**Observed Profile.** The same black world and small utility header continue. Large plain-grotesk paragraphs occupy almost the whole width, with small numbered section labels. “Profile” leads straight into “Approach” and then practical information. There is no decorative container around the reading. This is particularly useful evidence that substantive agency/personality content can remain visually powerful without becoming a generic brochure.

**Observed phone.** The header collapses to name, Profile and Email. Project groups have two substantial screenshots side by side rather than the many-column desktop index; desktop services/recognition are removed from the opening header. Profile becomes a narrow large-type reading column with natural paragraph separation. Gallery and Star Wars mode controls are absent from the inspected phone opening.

**Typography character.** Tight, neutral medium grotesk, broad scale range, white on black. The font is named generically `sans` in its rendered style; no specific commercial family is asserted.

**BYRO use.** Strongest reference for the content after the spectacle. Keep the event room visually present but give Approach a real reading rhythm: large concise statements, smaller practical detail, enough breathing room, and straightforward navigation. Every apparent project should be real; the design does not require invented portfolio material.

**Exclude.** Dense screenshot inventory, tiny desktop utility text, mode toggles and gallery spectacle as a substitute for explaining the team. Do not import Star Wars/perspective motion based on its label alone.

Evidence: `gil-desktop-gallery.jpg` (regular grid), `gil-desktop-gallery-view.jpg` (staggered gallery), `gil-desktop-profile.jpg`, `gil-mobile-grid.jpg`, `gil-mobile-profile.jpg`.

## 5. Siena Film Foundation

Source: https://www.awwwards.com/sites/siena-film-foundation → https://siena.film/

**Observed entry.** A cream Siena brand mark appears large on black above an explicit Enter button. Clicking Enter produces a visibly layered/blurred filmstrip transition, then a dark full-scene film poster interface. Small usage instructions appear and can be dismissed. This gate is observed, not recommended for BYRO.

**Observed desktop scene and drag.** The selected film is an enormous image with a dark vignette/grain, film title, credits, reviews and Explore placed directly on it. Partial preceding/following films remain visible above/below, suggesting a continuous reel. Holding and dragging vertically changed the selected movie and retained the interface; one decisive drag passed from Outsider Freud through later titles to The Housewife. The movement was visibly inertial across several films. Ordinary wrapper scroll did not conclusively advance it in this session; use the verified drag behavior as evidence.

**Observed menu.** A cream ticket-shaped top-right control expands downward into navigation while the current film remains visible. Opening it changes the control to a close cross. The menu includes Work, About, Contact and smaller legal/social rows. It is highly coherent with cinema but explicitly framed and ticket-like.

**Observed About.** A dark transition leads to two pointed-arch character images flanking a stacked custom display headline. The design has visible guides/borders and ticket navigation. It is coherent art direction, but this is not BYRO’s appropriate container language.

**Observed phone.** The selected film becomes one tall poster occupying the phone, with two review columns above the title, credits and a large Explore control. The persistent menu reduces to a small ticket control, then opens a broad cream ticket sheet over the dimmed poster. The current selected film is preserved from the desktop session; this was not a new first-visit intro. Wrapper scrolling/dragging on the narrow mouse-emulated viewport did not establish the touch navigation behavior. Do not describe physical swipe physics as verified.

**Typography character.** The Siena mark is highly distinctive and flared; film display text is a custom rounded/quirky sans, combined with small tracked supporting labels. The scene itself, texture and actual footage do most of the emotional work.

**BYRO use.** The event must feel like an inhabited scene, not background decoration behind a layout. Retain one authentic dark room through logo, letter passage and Approach. Current image should survive menu opening. Inertia can create weight when applied to one intentional focal interaction.

**Exclude.** Mandatory Enter, tutorial panel, ticket borders, framed cinema credits, star reviews, arch image masks, dense poster ornament and any decorative 3D object. BYRO’s event credibility must come from its authentic material and readable content, not simulated cinema packaging.

Evidence: `siena-desktop-entry.jpg`, `siena-desktop-film.jpg`, `siena-desktop-menu.jpg`, `siena-desktop-about.jpg`, `siena-mobile-film.jpg`, `siena-mobile-menu.jpg`. `siena-mobile-drag.jpg` is an unchanged narrow-viewport test; do not cite it as a successful swipe transition.

## 6. Current Mondragon 4 / Lars Dekker

Source: https://mondragon4.framer.website/ (and its visible About Me destination)

**Current identity verified.** The live page is Lars Dekker, independent art director, white background and black sans. It is not an older version inferred from a saved screenshot.

**Observed desktop.** The opening is an asymmetric Swiss-style composition: small navigation/social columns, left-side metrics, an enormous two-line name and small portrait, a service list and practical contact details. Scrolling brings a compact sticky horizontal header. Larger biography paragraphs sit off-axis with an animated typographic 3D-like word form nearby. After that, “40+ Cases” introduces a large continuously moving horizontal service ticker with small colorful artwork separators. Below it, staggered colorful project images also pass horizontally. The ticker is not a stack of giant vertical service rows on this current version.

**Pointer hover verified.** Pointer was moved over the giant service text. The service ticker continued moving and no distinct hover image reveal was established. A computed rendered style on Product Design was 80 px / 77 px, weight 500, Zalando Sans. Several frames showed Product Design leaving the viewport and Branding/Web Development taking its place. Do not assert a hover pause/reveal. About Me was also inspected: it contains biography, education, experience, Ricky section and awards; no giant service-row stack was found there.

**Observed phone after reload.** At verified CSS width 390, the layout is genuinely different: logo and availability beside a hamburger; the title and portrait occupy the left; service list is right aligned; contact details sit below. A colorful collage form inhabits the upper-right area. The menu opens a plain white full-width navigation view with large links and separated social links. The huge services remain a horizontally clipped moving ticker above the case-image sequence; the phone is not a desktop crop. The sticky header can overlap sections while scrolling, as in the evidence.

**Typography character.** Zalando Sans, medium, clean and broad, generous display scale and modest body size. It has less luxury/serif character than the BYRO direction.

**BYRO use.** Scale, asymmetric placement and content hierarchy can make a real team feel authored. The phone demonstrates why the composition must be rebuilt, not simply shrunk. Large words can extend beyond the viewport as a deliberate interval, but core content must remain readable.

**Exclude.** White Swiss page, metrics without evidence, fabricated template client/work claims, colorful AI-style renders, floating typographic 3D, continuous ambient ticker as the core experience, promo panels and sticky text collisions. None supports the user’s dark real-event atmosphere.

Evidence: `lars-desktop-hero.jpg`, `lars-desktop-service-hover.jpg`, `lars-mobile-hero.jpg`, `lars-mobile-menu.jpg`, `lars-mobile-service-ticker.jpg`.

## BYRO synthesis — implementation implications, not observed reference claims

1. **Keep the user’s exact sequence.** Real giant SVG mark over an authentic dark event room → short entry fill → inertial detail cursor mask → letter scroll passage. The mask is a local material/detail reveal, not another replacement logo or light flashlight. The letter passage should move the visitor through the real mark; it should not merely fade the word out.
2. **The room is the continuity device.** The same scene survives into a substantive Approach. A restrained lighting/readability layer can change while the spatial identity remains. Avoid a premature clean page reset just after the logo moment.
3. **One climax font.** Serif for rare emotional peaks; grotesk for navigation, body and practical details. Maria offers evidence for a strong serif moment, while Gil offers evidence for clear large-type substantive content. Neither should be copied wholesale.
4. **Menu belongs in that room.** Darken/slow the scene enough for reading, use direct unframed text, and keep the mark/world relationship legible. Onform and Siena prove continuity is effective, but their colored cards and tickets should be excluded.
5. **Phone has its own choreography.** Use a deliberate full phone composition; preserve the mark and room, shorten entry duration and letter travel, provide native readable content and direct tap controls. Grids’ desktop-only fallback and Maria’s tiny project score are exclusions. No hover dependency should hide essential content.
6. **Protect meaning.** All projects/images must be authentic. Substantive Approach should explain BYRO’s capabilities, role and process without fake case studies or decorative 3D. Essential copy must be stable when read; animated masks and letters should not obscure it.

