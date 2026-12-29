# Phase 3: the signature engineering experience

This release extends the existing Next.js exhibition in the same repository and Vercel project. The recoverable baseline is commit `1681c4f513b9a343d52767d4ffd4812ac313777b`, tagged `phase2-before-phase3-20261229`. The baseline audit checked all 13 existing professional routes, inspected desktop/tablet/mobile renders, and reproduced the short-laptop hero issue: the work and résumé actions were below the 529px viewport.

## Exhibition and professional reading

Short desktop layouts now prioritize the name, engineering focus, description and four primary destinations without reducing body copy below 16px. The existing serif/Manrope pairing and project accents continue across the new reading experiences. Mobile typography and the original navigation destinations remain intact.

The deterministic WebGL fingerprint assembles filaments into project bundles before settling, with spring-integrated pointer depth and rotation. Existing controls, technology selection, SVG fallback, pause/reset and accessible project buttons remain. Project forms preserve ridge identity as the geometry changes; the marketplace study separates five software layers. Project-colored illustrative flow markers follow the active form. These are artistic representations, separate from recorded telemetry, real application captures and evaluation data. Rendering remains limited in pixel ratio and cadence, suspended offscreen/when hidden, and disposed on unmount. Reduced motion defaults to the SVG alternative. Native scroll choreography and progressive shared-image transitions preserve ordinary navigation and browser history.

Browsers supporting native `content-visibility` defer layout and painting of distant project cards and homepage reading sections. Their server-rendered content remains in the document; routing, search, accessibility alternatives and controls retain their implementations. The hero renders immediately. Printing explicitly restores full rendering, and browsers without support use the original layout behavior.

## New evidence experiences

![Decision Journal, captured from the production build](screenshots/phase3-journal.png)

- `/decisions`: eight expandable Engineering Decision Journal records across the four projects. Every record has context, implemented approach, a documented or explicitly analytical comparison, trade-offs, limitations, evidence and a future question. Descriptions analyze reviewed implementations without attributing undocumented personal intent.
- `/compare`: fifteen engineering dimensions, multi-project selection, shared/distinct lenses, role-based selection, evidence links and a semantic comparison table. Shared technologies are computed from the existing graph; no capability scores are introduced. Missing evidence is qualified to the reviewed snapshot.
- `/notes`: four substantive implementation readings, with their own deep links, conceptual flow diagrams, related decisions, limitations and further questions. These contain no invented personal experiences or research contributions.
- `/connections`: optional Constellation View uses project barycenters and measured rectangle placement, reserving project hubs before placing technology labels. Search, categories, focus/all modes, pan, zoom, fit/reset, evidence panels and the accessible list remain. Narrow screens use the focused touch layout. The layout is deterministic, with a collision-free shelf safeguard for unusually large measured labels.

Homepage entries, Work, Recruiter View, case studies, footer, command palette, Ask Prakalya and the sitemap connect these experiences. Existing demos, X-Ray tabs, filters, timeline, activity, themes and original source qualifications remain available. Recruiter View retains minimal motion and gains direct comparison/journal links.

![Recruiter View, captured from the production build](screenshots/phase3-recruiter.png)

## Résumé and privacy

The final authoritative uploaded PDF remains the source. There is no LaTeX source in the provided source materials. The public derivative retains the corrected Technical Skills typography, one-page layout, selectable native text, project descriptions and eight clickable hyperlinks. Its four contact fields remain evenly spaced and centered. The phone and academic grade field are physically removed; saves are non-incremental with garbage collection, rather than an overlay that retains the removed text. All text spans outside the removed fields retain their original content, font, size and geometry; 144dpi raster checks verify the remaining pixels.

Public PDF SHA-256: `a040d680b8ec1120e9cda904ac3f70d54bbf560c61179895d46385143b7d9b9a`.

The profile no longer stores an academic grade value. Education, degree, specialization, coursework and May 2027 graduation remain. Ask Prakalya handles academic-grade questions with the requested contact response before any other retrieval branch. The LinkedIn destination remains `https://www.linkedin.com/in/prakalya-k-r/`. Private source materials are ignored by Git and deployment.

Earlier public Git commits contain superseded personal information. This was reported before implementation; history is preserved and no force-push or history rewrite is part of this release. A current-release privacy check cannot erase third-party caches or previously published Git history.

## Genuine walkthrough and boundaries

Eco-Loop includes the genuine 53-second recording linked by the original project, inspected using the connected Drive metadata and video-review tools. The source is silent. Web delivery uses 1280×546 at 24fps: approximately 3.1MB MP4 with fast start and 3.9MB WebM for codec compatibility, native controls, descriptive captions, a transcript and `preload="none"`. A browser loads one supported format. The original burned-in caption strip was cropped and replaced by evidence-reviewed captions, preserving the actual application footage. Context distinguishes the stored run, current provider settings and failed comfort-budget flag. Source: [original recording](https://drive.google.com/file/d/1q4T2th_b2sd2bHDMqjXnl5n1nQI39Pkl/view).

Genuine footage for the other three projects was not present in the reviewed materials. Their actual screenshots and interactive demonstrations remain; no application footage is fabricated. Original project backends are not deployed. No analytics, paid dependencies, subscription changes, DNS changes or new external AI services are introduced.

## Verification and rollback

Detailed results and production verification accompany the release pull request and [verification record](VERIFICATION.md). Browser emulation supplements desktop/tablet/mobile review; it does not establish physical-device performance or field Core Web Vitals.

The privacy changes are isolated in commit `f7e203c`, tagged `phase3-privacy-baseline-20261229`. Revert only the subsequent Phase 3 feature commit on a new branch, verify and merge normally to retain the sanitized résumé and profile. Do not revert the entire Phase 3 merge or promote the older Phase 2 deployment: both would restore superseded personal information. The original pre-Phase-3 checkpoint remains available for historical recovery, with that privacy caveat. Do not reset or force-push shared history.
