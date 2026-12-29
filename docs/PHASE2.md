# Phase 2: an interactive engineering exhibition

Phase 2 refines the existing portfolio and its evidence. The original routes, four case studies, four engineering demos, four Under the Hood tabs, filters, command search, local assistant, public résumé, contact links, themes and reduced-motion alternatives remain available. `/recruiter` is the new professional summary route.

## Presentation and interaction

The hero names Prakalya immediately, states the engineering focus and provides work, résumé and professional links. A local Manrope variable font supports body text and controls; serif headings retain the editorial identity. Body text is 16–17px, navigation 15px, project descriptions 16–18px and project titles start at 32px. Small labels have a 12px minimum. Project previews use genuine application screenshots with distinct layouts, verified outcomes and adjacent qualifications.

The deterministic fingerprint now follows nested open-whorl curves, retaining stable project/technology-derived identities. A short filament assembly, project beacons, pointer picking and inertia, keyboard project controls, contextual tooltips and a technology spotlight make it explorable. Pause and reset remain visible. Mobile and coarse-pointer devices default to generated SVG with explicit 3D opt-in. Reduced motion keeps the same information without requiring animation.

Four artistic structures retain continuous geometry: six building floor planes, agent workflow clusters, four software layers and a branching ML pipeline. Source-linked flow chips explain the genuine architectures; the art is labeled separately from simulation geometry. Native scrolling remains in control. Shared project-image View Transitions progressively enhance normal routing. Unsupported browsers use ordinary navigation.

The Engineering Atlas replaces fixed label coordinates with category packing based on actual rendered node and heading dimensions, observed through `ResizeObserver` and font readiness. Focused relationships reduce clutter. Search, role and category filters, project expansion, zoom, pan, fit, reset, keyboard navigation, a responsive evidence panel and a categorized list all use the original source-backed graph.

Engineering X-Ray retains Experience, Architecture, Source and Evidence, adding optional architecture tracing. Every demo has explicit controls, reset and data-context guidance. Playback pauses offscreen and in inactive tabs. Evolution has year navigation and expandable milestones. Ask Prakalya remains local deterministic search. GitHub activity distinguishes reviewed technology stacks from GitHub's detected primary language.

![Engineering Atlas](screenshots/atlas.webp)

![Recruiter View](screenshots/recruiter.webp)

## Verification and limits

The initial rendered baseline confirmed the reported problems: mobile project descriptions were 12px, project metadata 7px and the hero résumé link 9px. Desktop navigation was 12px. AI/ML and Cybersecurity graph labels overlapped on both mobile and desktop.

The Phase 2 local production build passed TypeScript, lint, 38 unit tests, the content scan and a dependency audit with zero known vulnerabilities. All 62 browser cases passed across desktop and mobile profiles. Normal comparison runs passed the reviewed Atlas screenshot baselines. A final four-case run passed after the narrow archive selector and landscape timeline fixes, covering ten widths including 844px landscape. The requested nine widths are 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px.

An additional browser sweep visited all 13 professional routes across nine portrait widths and two landscape sizes. It found two selector overflows, which were corrected and added to regression coverage; it recorded no page errors. Actual desktop/mobile, light/dark, project, Atlas, Recruiter, X-Ray and demo renders were reviewed. Committed screenshots are real production-build captures. Automated accessibility checks include professional pages, dark themes, reduced motion and all four demos. Automation supplements visual and keyboard review; this is not a formal accessibility certification or physical-device lab.

No npm packages were added. The 24,532-byte Latin Manrope variable font is locally hosted with its OFL license. Existing Three.js and native browser animation APIs supply the enhanced motion. No paid APIs or services are required.

The mobile SVG keeps all graph-derived ridges using fewer polyline segments, reducing the raw fingerprint artwork by 45%. Final local Lighthouse measured 100 desktop / 93 mobile performance and 100 in accessibility, best practices and SEO. These are simulated lab measurements; see the verification record for methodology and comparison. Final label checks also include WCAG 2.1 Level A rules, with visible and accessible control names aligned.

Existing evidence caveats remain: Eco-Loop's stored run and comfort trade-off, AARTA's offline fixture limitations and known-negative indicator rate, and PCOS's supplied holdout, leakage and lack of clinical validation. Original project test suites were not rerun. No health inference, scanners, patient data or original project backends are deployed. The final user-provided résumé replaces all previous versions: the phone field, telephone annotation and associated separator were removed, and the remaining contacts were centered and evenly spaced using the original fonts. All other content, corrected typography and hyperlinks are preserved. The shared LinkedIn destination is `https://www.linkedin.com/in/prakalya-k-r/`.

Performance measurements and release verification are recorded in [Verification](VERIFICATION.md). Field INP cannot be established from these lab tests. WebGL output depends on the device; SVG and HTML controls retain the content. Browser View Transitions are an enhancement, not a routing requirement. Public GitHub activity can be delayed or rate-limited and has a dated reviewed fallback.

## Release and rollback

Phase 2 uses the existing GitHub repository, Vercel project and canonical domain. A branch preview must pass browser verification before merging to `main`. DNS, subscriptions, environment variables and original project repositories are outside this change.

The annotated tag `phase1-before-phase2-20261229` preserves commit `5fcde7d41103fc27973ce4753cbec071e0290e81`. To restore Phase 1 immediately, select the preceding production deployment in Vercel and use its rollback action. For a durable source rollback after a merge commit, create a branch from current `main`, run `git revert -m 1 <phase-2-merge-commit>`, verify and merge the revert through the normal workflow. Avoid resetting or force-pushing shared `main`.
