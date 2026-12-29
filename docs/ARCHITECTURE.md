# Architecture

The portfolio is a Next.js App Router application with strictly typed React components and custom CSS. Professional pages and all four case studies are statically rendered. No original project backend, model artifact or external AI service is required.

## Content and evidence

`src/content/projects.ts` is the canonical reviewed project inventory. Each technology ID maps to the actual repository file supporting its use. The same records supply the case studies, archive, skills evidence, deterministic retrieval and graph.

`src/lib/graph.ts` creates project, discipline, language, framework, database, infrastructure and capability nodes, and commit-pinned evidence edges. Project-to-project edges exist only for shared evidenced technologies. `public/data/inventory.json` records the reviewed commits and file paths; it does not contain copies of the repositories.

Résumé-reported facts live in `src/content/profile.ts`. They are labeled separately from repository evidence. The original résumé and personal source files are ignored and never deployed. The public PDF has the phone number and telephone link removed.

## Engineering Fingerprint

`src/lib/fingerprint.ts` produces deterministic filaments from stable project/technology identifiers. Each project owns a bundle, and each evidenced technology edge produces three ridges. Stable per-edge phases preserve existing ridge identity as reviewed content grows. Uniform ridges represent relationships, not proficiency or project quality.

The renderer loads Three.js after the readable first render. It reuses buffer geometries, interpolates matching vertices into four artistic project studies, caps rendering resolution, reduces mobile detail, limits frame cadence, and pauses offscreen or when the document is hidden. It disposes its animation frame, GPU resources, observers and event listeners on unmount. A server-rendered SVG is available before initialization and when WebGL fails; `?static=1` explicitly exercises that fallback. Reduced motion disables automatic rotation and geometric interpolation.

The optional scroll narrative uses ordinary IntersectionObserver events and a sticky visual. The same project selection can be made with keyboard-operable buttons. There is no scroll interception or forced scroll progression.

Native `content-visibility: auto` defers distant project-card and homepage-section layout in supporting browsers, with an intrinsic-size placeholder. It does not conditionally remove source content or replace interactive components. The hero and sticky transformation narrative are excluded; print overrides restore full rendering.

Phase 2 uses nested open whorl curves rather than intersecting project loops. Every evidenced edge retains its stable project / technology identity and three ridges across all five forms. Assembly uses geometry draw ranges, with four project beacons and screen-projected pointer selection. HTML project controls and tooltips provide equivalent touch and keyboard access. The technology spotlight has prerendered SVG variants as well as WebGL highlighting. Reduced motion starts with the static view; explicit 3D opt-in remains available.

## Engineering Atlas

Phase 3 adds `src/lib/constellation-layout.ts`: a deterministic measured-rectangle search around project barycenters. It reserves project hubs first and places other nodes near their evidenced relationships without adding graph edges. Narrow screens retain the focused touch layout; the categorized map and list remain separate presentation choices.

`src/lib/atlas-layout.ts` packs category groups from measured DOM node and heading rectangles. `ResizeObserver` and font readiness update those measurements when text wraps or a container changes width. The layout keeps measured nodes apart instead of estimating text around fixed SVG points. Focused subgraphs reduce edge clutter; navigation categories do not create new evidence relationships.

The map has selection, project expansion, category / text / role filtering, pan, keyboard navigation, zoom, fit and reset. A normal HTML evidence panel stacks on narrower screens. A categorized, collapsible list provides an equivalent alternative. Geometry invariants and browser label-bound checks cover the requested viewport widths; separate browser screenshot baselines track the focused map in both themes.

## Decision records, comparisons and notes

`src/content/journal.ts` connects eight implementation analyses and four editorial notes to existing reviewed decision records. `decisionEvidence` resolves the commit-pinned source rather than duplicating source URLs. Every analytical alternative is distinguished from a documented comparison. Personal intent is not reconstructed.

`src/content/comparison.ts` derives fifteen comparison dimensions from reviewed technology, architecture, evaluation and limitation records. The interactive table computes presence across the selected projects, while shared technologies use the original technology IDs. A missing cell means evidence was not recorded for that dimension. Role personalization uses the existing interest provider.

The new `/decisions`, `/compare`, `/notes` and note detail routes are statically rendered around small client interactions. Navigation, assistant retrieval and sitemap entries use the same content. The genuine walkthrough is a self-hosted optimized derivative with WebVTT and a descriptive transcript; it loads media only on demand.

## Presentation and routing

Typography, spacing and motion tokens live in `src/styles/tokens.css`. Manrope is a locally served 24.5 KB Latin variable font, licensed under the included SIL OFL; headings retain the editorial serif treatment. Existing shared component styles use the same type tokens. Project identity, Atlas and exhibition presentation have dedicated stylesheets.

The creative homepage remains the default. `/recruiter` provides a concise professional route using the same profile and project evidence. Role selection prioritizes relevant projects without removing the others. Shared project-image transitions progressively enhance normal Next.js routing through the browser View Transitions API, with a route-ready signal, bounded fallback and reduced-motion bypass. Essential content is visible before client effects, and native navigation remains available when the API is absent.

## Interactive exhibits

Static fingerprint and project studies are served from prerendered `/art/[form]` SVG routes, generated from the same canonical graph and versioned by reviewed commits. Reusing these cached images keeps large path strings out of the page HTML and React hydration. The WebGL boundary exports only the scene primitives in use, and geometry allocation yields between small batches to limit blocking work.

On small screens, the generated SVG is the default rendering. An explicit **3D** control loads the interactive renderer on demand, preserving the sculpture and project exploration while avoiding mandatory graphics startup on mobile. Desktop initializes the visible sculpture automatically. All essential controls and professional content remain HTML.

The SVG representation samples 48 segments per ridge while the desktop WebGL geometry retains its higher detail. Every evidenced edge still has three ridges in either renderer. The artwork cache version changes when representation details change. Ridge material appearance updates only when selection, role or theme changes; a theme observer also repaints paused scenes.

- **AI Decision Replay:** lazy-loads 672 exact baseline and optimized samples, and 168 audit-linked decisions. Tokens, redundant audit payloads and nonexistent model reasoning are omitted. The stored comfort-budget failure remains visible.
- **Security Workflow Explorer:** displays reviewed scenario fixtures and 12 offline reproduced benchmark runs. Real tools and LLMs were disabled. The measured 100% known-negative indicator rate is shown alongside recall; no real-world effectiveness is inferred.
- **Follow the Request:** a browser-side representative walkthrough of actual REST endpoints, service boundaries and SQL entity relationships, using fictional item #42.
- **ML Model Observatory:** published aggregate metrics for 13 supplied classifiers, the deployed forest's confusion matrix, original ROC / feature-importance charts and preprocessing explanations. No patient records, health inputs or inference are present.

Each case study shares four Under the Hood layers: experience, architecture, actual source excerpts and evidence. Diagrams have text alternatives and source links.

## Retrieval and public activity

The assistant uses deterministic local matching over reviewed facts. It is labeled as local search, includes evidence links and abstains on unsupported questions. Questions stay in the browser.

`/api/activity` requests only public GitHub metadata, intersects the result with reviewed repositories, validates fields and caches for an hour. A dated reviewed snapshot works if GitHub is unavailable or rate-limited. A successful activity refresh cannot add new graph claims.

## Security and privacy

No credentials are needed. External strings render through React text nodes. Source highlighting does not inject HTML. The server sets CSP, frame, MIME-sniffing, referrer and permissions headers. The site has no analytics, cookies for tracking, contact database, public scanners or arbitrary execution endpoint. A localStorage entry stores only the visitor's theme preference.

The CSP permits inline scripts and styles for Next.js hydration and the pre-render theme script; it blocks external scripts, embeds and connections from the browser. No external AI integration is configured.
