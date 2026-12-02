# Reference technical research — 3 November 2026

Bounded read-only research. No shared browser, application/docs edits, hosting changes or plugin installation. Exact primary pages, their public styles/scripts and attributable creator sources were inspected. **This is source inspection, not a visual animation audit.** Root is doing desktop/mobile observation. Script names, bundled libraries, capability branches and CSS declarations do not prove what visitors actually see or how well it works.

## Exact destinations

| Requested reference | Resolved primary destination | Identity/source qualification |
|---|---|---|
| `bleibtgeich.dev` | [bleibtgleich.dev](https://bleibtgleich.dev/) | Correct spelling has an **l** in `gleich`. Page identifies Maksym Ponomarenko/bleibtgleich; creator's own [2026 case study](https://tympanus.net/codrops/2026/09/23/bleibtgleich26-a-180-turn-from-brutalism-to-minimalism/) links this domain. |
| Mondragon4 | [mondragon4.framer.website](https://mondragon4.framer.website/) | Current preview shows Lars Dekker. [Framer's primary marketplace entry](https://www.framer.com/marketplace/templates/mondragon-4/) credits Sabo Sugi and links this exact preview. It is a template demonstration, not a real portfolio whose case facts BYRO may adopt. |
| Wix transparent videos | [www.wix.com/transparent-videos](https://www.wix.com/transparent-videos) | Source retrieval returned English primary page; root browser observed a locale redirect to [ru.wix.com/transparent-videos](https://ru.wix.com/transparent-videos). Locale-dependent response should be recorded in visual evidence. |
| IMDDay | [imdday.ch/index.html](https://imdday.ch/index.html) | `/` also works. Source title remains IMDDay 2026, while the top event treatment now references 2027; body retains 2026 programme. Avoid treating its content consistency as a model. |
| Fiddle Experiments | [exp.fiddle.digital](https://exp.fiddle.digital/) | Primary experimental hub, not the main studio website. [About](https://exp.fiddle.digital/about) provides project authorship. |
| Niccolò Miranda | [www.niccolomiranda.com](https://www.niccolomiranda.com/) | Non-www redirects here. Current title is Miranda — Paper Portfolio. |
| 2xA | [2xa.studio](https://2xa.studio/) | Live studio site. [About](https://2xa.studio/about) names its team and describes the code-driven practice. |

## Publicly observable type and implementation

Font names below come from `@font-face`, page tokens or in-memory font name-table inspection. A declared/downloadable face is not proof that every element uses it. These references establish no BYRO font licence, Cyrillic coverage or permission to copy font files.

### bleibtgleich

- [Primary stylesheet](https://cdn.prod.website-files.com/6a2fcc5552066493ef9a5cf9/css/dev-bleibtgleich26.webflow.shared.0b7dfa3e6.min.css) declares **Akzidenz Grotesk Pro Medium**, weight 500, `font-display:swap`. Both body and display tokens point to that family. The display system uses scale-derived sizes and tight line-height rather than a collection of unrelated faces.
- HTML identifies Webflow and loads GSAP 3.15.0, MorphSVG, ScrollTrigger, SplitText, CustomEase, Draggable/Inertia, Barba, Lenis 1.3.21, Three.js 0.128.0 and Socket.IO 4.5.4. Loaded dependencies establish available infrastructure, not that every effect uses WebGL.
- **Creator explanation:** Maksym's [Codrops article](https://tympanus.net/codrops/2026/09/23/bleibtgleich26-a-180-turn-from-brutalism-to-minimalism/) explains per-line SVG blur/threshold text reveals; two delayed SVG clipping paths for image reveals; persistent navigation/cursor/scrollbar across Barba page swaps; desktop-only custom scrollbar; and explicit cleanup/re-measurement after transitions. It credits Eduardo Lunardi's Infinite Canvas and OSMO for adapted building blocks. These are author-reported methods, not this agent's visual findings.
- Source review found 991/992px UI divisions and Webflow 479/767/991px rules. No reduced-motion query was found in the fetched home HTML/main CSS; that is a **limited-source observation**, not proof of no fallback elsewhere.
- BYRO engineering implication: borrow the discipline of one transition state and explicit completion/re-measurement, not its socket chat, dial or entire effect catalogue. Text filters need clear final readable states, reserved line space and a direct reduced-motion path.

### Mondragon 4

- Framer-generated React/motion site. Its inline CSS declares **Zalando Sans**, regular/medium/semibold/bold and italics; Inter resources and fallback metrics also appear. Main Framer text styles explicitly reference Zalando Sans.
- [Public entry module](https://framerusercontent.com/sites/5qv90xVJuA0RniRM31mUMx/script_main.D-Ub9nI7.mjs) imports React, motion and Framer modules. Responsive variants divide approximately at **810px** and **1200px**. Initial HTML was about 696kB in this source fetch; this is document size only, not load speed or a performance score.
- Framer's appear-animation bootstrap reads `prefers-reduced-motion:reduce`. This proves that mechanism exists; it does **not** establish that every custom interaction honours it.
- [Creator listing](https://www.framer.com/marketplace/templates/mondragon-4/) calls out custom-coded components. It currently differs from older indexed price/licence details; do not repeat cached pricing or imply the preview is unrestricted reusable source.
- Root should verify preview placement at every row, fast pointer changes, keyboard focus, touch activation and whether the large titles retain enough room when the preview appears. Source inspection alone does not confirm those behaviours.

### Wix transparent videos

- Page identifies Wix/Thunderbolt and React 18.3.1. Generated CSS contains video-poster/canvas states and reduced-motion rules, including visible poster/control treatment and disabled view-transition animations.
- Custom uploaded font files use opaque CSS aliases. Font name tables resolve the key aliases to **Helvetica Neue LT Pro 55 Roman**, **75 Bold**, **45 Light** and **Helvetica Neue W01 55 Roman**. Wix Madefor and other standard Wix font resources are also declared; do not describe all these as applied page typography.
- [Wix's primary technical article](https://www.wix.com/playground/post/stretching-the-design-limits-with-transparent-videos) explains that uploaded alpha-channel material is converted through its platform into a deliverable MP4. Do not infer that an ordinary exported MP4 universally preserves alpha without the Wix processing/rendering pipeline.
- [Official support](https://support.wix.com/en/article/wix-editor-adding-and-setting-up-a-transparent-video) documents automatic/click/hover playback choices, a 240p minimum resize, and that OS reduced-motion or some mobile power-saving modes can prevent motion playback.
- BYRO implication: an alpha-cutout object can cross section boundaries only if it has an authentic company reason and suitable media. Keep an intentional poster/final frame and ordinary actions when playback is suppressed. Do not turn a still into a simulated film or invent BYRO transparent footage.

### IMDDay

- [index.css](https://imdday.ch/index.css) declares **Neue Montreal** from `PPNeueMontreal-Medium-5MFWIR62.woff2` and uses a main-font token; the source filename supports PP Neue Montreal Medium identification.
- [index.js](https://imdday.ch/index.js) is a public approximately 1.53MB bundle including Three.js. Application code explicitly creates an antialiased WebGL renderer with `preserveDrawingBuffer:true` and sets pixel ratio from `window.devicePixelRatio`. It waits for `document.fonts.ready`; an application media query distinguishes desktop at 1024px. These are code observations, not frame-rate claims.
- CSS layout queries include 768/769px; no reduced-motion query was found in the fetched CSS/JS. The module contains pointer/touch handling, observers and per-frame update infrastructure, but that does not demonstrate equivalent accessible input.
- Footer directly credits **KiloKilo** for visual concept and website and links [kilokilo.ch](https://kilokilo.ch). It reserves each artist's rights in their visuals. This is stronger authorship evidence than gallery tags or guessing from the framework.
- Root checks: text remains available during font/render failure; high-DPR mobile devices do not receive excessive canvas resolution; portrait/landscape and touch remain workable; reduced motion does not require the deforming/canvas layer to navigate.

### Fiddle Experiments

- Nuxt/Vue-generated page. CSS declares **KH Teka**, **KH Teka Mono**, **Dela Gothic One**, a separate katakana face (`JP`) and an icon font. The hub explicitly offers List/Grid and an About route; their existence in markup does not establish focus/history/state retention.
- [Public entry bundle](https://exp.fiddle.digital/_nuxt/entry.a59f3271.js) is approximately 1.26MB in this fetch and contains Three.js/WebGLRenderer, ScrollTrigger, observers and animation-frame infrastructure. The page module-preloads GLTFLoader, shader and responsive modules. Dynamic experiment imports separate individual demonstrations.
- A source capability branch tests coarse pointer, touch points and viewport width. No reduced-motion query was found in the fetched CSS/entry bundle. Neither observation proves the actual mobile fallback or motion outcome.
- [Primary About page](https://exp.fiddle.digital/about) credits **Dmytro Troshchylo — Design**, **Olha Skrypka — inspiration**, **Vlad Penev — Engineering**. Direct HTML retrieval succeeded even though the web extraction tool could not open that route.
- BYRO implication: a parallel image grid and typographic index are useful navigation modes; ensure both expose the same real projects, maintain the chosen filter, and have real buttons/links outside any canvas. Do not make experimental colour/sound controls into unexplained decoration.

### Niccolò Miranda

- [Primary CSS](https://cdn.prod.website-files.com/5f2429f172d117fcee10e819/css/miranda-paper-portfolio.webflow.1c78bb630.min.css) declares **Canopee**, **Domaine Display Condensed** regular/medium and **Editorial New** light/medium. These concrete face choices underpin the paper/editorial identity; they are not generic serif labels.
- Source loads Webflow, Locomotive Scroll 4.1.3, GSAP 3.7.1 and Butter Slider. Its own inline initialization selects scroll direction from a data attribute and enables smooth scrolling.
- Current HTML additionally imports the author's [paper-curtain.mjs](https://cdn.jsdelivr.net/gh/niccolomiranda/portfolio@fa29f26/paper-curtain.mjs), which creates a WebGL curtain and observes canvas size with ResizeObserver. The author-owned source is better evidence for the current implementation than old clone tutorials. No reduced-motion branch appeared in that module or fetched main CSS.
- The HTML contains a device-rotation notice and separate narrow-screen CSS. Root should verify whether this blocks content in any mobile landscape state; the string itself does not prove an active overlay.
- BYRO implication: study purposeful editorial type hierarchy and continuous material language. Paper styling, forced orientation, always-on smooth scrolling and the creator's own content do not transfer automatically to a theatrical production company.

### 2xA

- [Primary CSS](https://2xa.studio/public/dist/assets/style-TyInWDPO.css) declares **HelveticaProRoman** and variable **2XAMONOVF** (weights 100–900); Geist/GeistMono resources are also declared. Main font tokens distinguish sans and mono. The `2XAMONOVF` internal name alone does not prove an original typeface authorship claim.
- [Public main bundle](https://2xa.studio/public/dist/assets/main-CzlVfecv.js), approximately 753kB in this fetch, contains GSAP/ScrollTrigger, Lenis and Three.js/WebGL code. Dynamic modules name separate hero, intro, manifesto-canvas, contact-canvas, projects, lazy, footer and experimentation units. Module names are architecture evidence, **not a description of observed choreography**.
- CSS includes 584/768/1024/1280/1512px divisions. The reduced-motion matches found are narrow: cookie-modal transition duration in CSS, and a scrolling helper's `shouldAnimate()` in JS. They do not prove a complete reduced-motion alternative for the site's generative scenes.
- [Primary About](https://2xa.studio/about) identifies a practice organised around systems, inputs and transformations, and names its team. No separate authoritative technical case study for this current homepage was established in this pass.
- BYRO implication: a coherent rule can govern changing scene compositions without adding many different effects. Root should test lazy module cleanup, invisible video/canvas work, resize and full keyboard navigation; do not import generic computational graphics as BYRO event evidence.

## Transfer principles and verification limits

1. Reference typography can inform role, density, width and rhythm. BYRO still needs a separately licensed, tested Cyrillic/English system; preserve the authentic SVG mark geometry.
2. Split text and clipping must settle to readable content, including interrupted transitions, delayed fonts and reduced motion. Never hide overflow merely to conceal collisions.
3. Keep only one owner for each transform/mask; explicitly finish or cancel rapid menu/language/navigation changes. A library list is not a motion specification.
4. Native links, touch actions and a complete static reading order remain available without canvas, hover or autoplay. Root's browser tests—not this note—establish actual fallbacks.
5. Document sizes above are observed decoded-source bytes, not total requests, transferred compressed bytes, load budgets, CWV or measured responsiveness.

## BYRO video handoff

`work/byro-video-sources.json` contains the freshly extracted official post 127/602 video URLs, one representative video-poster source each, exact DOM mapping and stable project-context links. Retrieval was unauthenticated and used no account cookies or credentials. Public CDN delivery URLs carry ephemeral signatures: keep them in working research, not application source/packages; re-extract if they expire. Earlier HTTP/MP4/ffprobe payload verification is recorded. Root still needs to inspect frames, framing, project association, audio and rights before selecting media.
