# Verification

## Phase 3 signature release — 29 December 2026

The production build passes TypeScript, ESLint, 52 unit tests, content validation and a dependency audit with zero known vulnerabilities. All 82 desktop/mobile browser cases passed, including the original 66 cases and 16 new signature cases. Four new light/dark constellation snapshots were reviewed and compared normally; the existing Atlas baselines continue to pass. The final narrow motion update was rebuilt and verified separately in a real WebGL browser.

Coverage includes all four case studies and demos, X-Ray tabs, original Atlas modes, Constellation View, the Decision Journal, comparison lenses/role selection, four Engineering Notes, native video playback/captions, recruiter and résumé routes, local retrieval, command search, themes, reduced motion, private-file exclusion, metadata and internal navigation. Layout checks cover 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920px; primary hero actions are checked at 529, 600 and 720px heights. Automated WCAG A/AA checks include the new editorial pages, open decision records, dark themes and reduced motion. These checks are not a formal accessibility certification or physical-device lab.

Real WebGL frame checks verified stable pause, changed pixels after rotation, living motion, all four transformations, pointer drag, offscreen suspension, native scroll choreography and a shared-image route transition with working browser back. Reduced motion retains SVG. Actual desktop, tablet and mobile renders were reviewed.

The current public PDF SHA-256 is `a040d680b8ec1120e9cda904ac3f70d54bbf560c61179895d46385143b7d9b9a`. It remains one page with eight correct hyperlinks, native ATS reading order, centered contacts and the corrected Technical Skills typography. Phone and academic grade fields are absent from text, links, metadata, objects and decompressed streams. Text/font/geometry and pixel comparisons against the authoritative original exclude only the two intentionally changed fields. The private original is unchanged and untracked. The final source and production-asset scan checked 293 textual files without finding private values, outdated LinkedIn URLs or recognizable secret patterns.

Lighthouse 13.9.1 used fresh Edge browsers and the official desktop/default mobile configurations. The refreshed **Phase 2 hosted baseline** measured 82 desktop / 69 mobile performance, with 100 accessibility, best practices and SEO. The **Phase 3 local build** measured 99 desktop / 81 mobile performance and 100 in the other three categories. Local LCP was 0.4s / 1.7s, CLS 0 / 0 and total blocking time 100ms / 730ms. The different origins make these diagnostic comparisons, not proof of a production performance improvement. Mobile performance remains below the 90 target in this run; field INP is not established. Final preview and production results are recorded on the release pull request.

See [Phase 3](PHASE3.md) for the implementation, genuine media provenance, preserved features, privacy-safe rollback checkpoint and remaining boundaries.

## Previous résumé refresh and LinkedIn — 29 December 2026

The final user-provided `Resume.pdf`, with corrected Technical Skills typography, is authoritative for résumé content. The public derivative from this earlier refresh had SHA-256 `121339fdb07c90e44a4b53d12f8bc4ee51d3159704f247a0a11faf0c61195de6`; Phase 3 replaces it with the privacy-refined derivative documented in [Phase 3](PHASE3.md). All earlier résumé drafts are superseded. The private original remains unchanged in ignored `source-materials/` and is excluded from Git and deployment.

The public PDF remains one page. The phone text, telephone annotation and associated separator were removed. The four remaining contact fields were reflowed and horizontally centered with consistent 8-point separator spacing, using the original embedded contact fonts and font size. Their clickable rectangles were rebuilt to follow the relocated text; all eight non-phone link destinations and the project-link rectangles were preserved. Native PDF reading order remains name, contacts, education and body. Every body text span retains its original font and size, with geometry equivalent within 0.001 point. Raster comparison at 144 dpi found identical pixels outside the contact row, including the corrected Technical Skills section. Extracted text, metadata, PDF objects and decompressed streams were checked for the removed phone value. The final PDF was visually reviewed, and its LinkedIn URI is exactly `https://www.linkedin.com/in/prakalya-k-r/`.

The shared profile, About, résumé page, Recruiter View, contact links, structured data, local assistant and résumé project periods use the updated content. Résumé-listed skills remain separate from source-backed graph relationships. Versioned download links use the new public hash while the existing PDF URL continues to serve the replacement. Regression coverage checks public PDF integrity, both download URLs, all LinkedIn destinations, local retrieval, project periods and private-file 404 responses.

Final local checks passed: TypeScript, ESLint, 42 unit tests, content validation, production build and six focused desktop/mobile browser cases. The complete existing Phase 2 suite is retained alongside the new résumé cases, for 66 browser cases in CI.

## Phase 2 refinement — 29 December 2026

The current refinement passed TypeScript, ESLint, 38 unit tests, content validation and a production build with 52 prerendered pages/assets, including 28 graph-derived artwork routes and four project sharing images. `npm audit` reports zero known vulnerabilities. No package dependencies changed.

All 62 desktop/mobile browser cases passed. A subsequent normal Atlas screenshot comparison passed, followed by four final responsive and visual cases after correcting two narrow selector layouts. Tests cover all original features and the new Atlas, Recruiter View, reset controls, theme persistence, route transitions and technology spotlight. Atlas label rectangles were checked at all nine requested widths. Overflow regression checks also include the 320px archive and 844×390 landscape Evolution layout.

The initial Phase 2 public résumé has since been replaced by the updated, phone-redacted derivative documented above. Private material and credentials remain ignored. See [Phase 2](PHASE2.md) for changes, rendered review, dependency choices and rollback.

### Final local measurements

Lighthouse 13.9.1 measured the optimized production build with fresh Microsoft Edge 159 browsers, official desktop/default mobile configurations and other browser checks stopped. The SVG fallback retains every source-backed ridge while reducing its raw fingerprint asset from 134,070 to 73,672 bytes (45%). The rendered mobile fingerprint and all four forms were inspected after this change.

| Configuration                              | Performance | Accessibility | Best practices | SEO |
| ------------------------------------------ | ----------: | ------------: | -------------: | --: |
| Phase 2 final local desktop                |         100 |           100 |            100 | 100 |
| Phase 2 final local mobile simulation      |          93 |           100 |            100 | 100 |
| Refreshed Phase 1 hosted desktop           |          93 |           100 |            100 | 100 |
| Refreshed Phase 1 hosted mobile simulation |          88 |           100 |            100 | 100 |

| Phase 2 lab metric       | Desktop | Mobile simulation |
| ------------------------ | ------: | ----------------: |
| Largest Contentful Paint |   0.4 s |             1.7 s |
| Cumulative Layout Shift  |       0 |                 0 |
| Total Blocking Time      |   60 ms |            310 ms |

The refreshed Phase 1 measurements were taken against the still-live original site on the same machine; hosting and machine load differ from the local Phase 2 measurement. The earlier Phase 1 hosted result was 98/93. These lab scores are variable and are not field Core Web Vitals or a guarantee. Field INP remains unavailable.

### Hosted preview and accessibility follow-up

The GitHub-triggered feature preview at application commit `e0153b36980b3cc239b31eaa501ea5effa4e416c` passed checks of 13 professional routes and 17 assets/endpoints, public PDF integrity, production security headers, all four demos, Atlas, Recruiter View, X-Ray, static graphics, persistent themes and dark-theme axe scans on desktop/mobile. Temporary automation access was revoked, leaving zero bypass keys. GitHub CI passed all 62 browser cases, including Linux visual baselines, plus the source/build checks.

The final label review aligned visible reset text and confusion-matrix accessible names and gave command search a natural text label. Expanded WCAG 2.1/2.2 Level A and AA checks and affected interactions passed 10 desktop/mobile cases. The lighter SVG then passed eight fingerprint, static/reduced-motion and WebGL-failure cases. Final source checks again passed 38 unit tests, types, lint and content validation.

Protected Vercel previews intentionally prevent indexing and inject a feedback toolbar that the production CSP blocks. Their SEO/best-practice scores therefore do not represent the public site. The [release pull request](https://github.com/prakalyarc-byte/prakalya-portfolio/pull/1) records the final CI run, production deployment and public-domain verification. Production release is gated on the final branch checks and preview.

## Archived Phase 1 verification

Local and hosted verification completed on 29 December 2026. Hosted checks were repeated after the final mobile layout change. This record distinguishes the portfolio's own checks from evidence reported by the original project repositories.

## Executed checks

| Check                       | Actual result                                                                                                |
| --------------------------- | ------------------------------------------------------------------------------------------------------------ |
| Clean `npm ci` installation | Passed from the committed lockfile                                                                           |
| Strict TypeScript           | Passed                                                                                                       |
| ESLint                      | Passed                                                                                                       |
| Vitest                      | 26 tests passed                                                                                              |
| Production build            | Passed; professional pages, case studies and five artwork routes prerendered                                 |
| Playwright                  | 46 tests passed across desktop and mobile Chromium / Microsoft Edge profiles                                 |
| Dependency audit            | 0 known vulnerabilities, including development dependencies                                                  |
| Content and artifact scan   | Passed                                                                                                       |
| Public PDF privacy          | Original phone digits absent from extracted text, annotations and public text assets; telephone link removed |

The browser suite covers all professional routes, source-linked case studies, Under the Hood layers, all four exhibits, search and technology filtering, shared interest highlighting, graph navigation, timeline filters, local retrieval and abstention, command search, theme persistence, keyboard navigation, résumé links, static rendering, WebGL initialization failure, project-study controls and scroll selection, activity fallback, local links and responsive layouts. Mobile graphics opt-in is exercised explicitly.

After adding mobile offscreen layout containment, a fresh production build and 16 focused desktop / mobile browser tests passed, including ordinary scrolling, project-study controls, filters, reduced motion, WebGL failure, responsive widths and automated accessibility scans.

## Rendered review and accessibility

Actual pages were inspected at 375px mobile and 1440px desktop in light and dark themes. Browser layout checks cover 375, 768, 1280, 1440 and 1920 pixels and found no horizontal overflow. The checked-in desktop and mobile screenshots are actual local production renders.

Automated axe scans found no WCAG A / AA violations on Home, Work, About, Contact, Connections and Résumé in the desktop and mobile suite. Additional dark-theme scans of Home and all four exhibits found no violations. Keyboard navigation, native dialog behavior, tabs, reduced motion and the non-WebGL alternative were exercised. These automated and targeted checks do not constitute an independent accessibility certification or testing on physical mobile hardware.

## Lighthouse lab measurements

Lighthouse 13.9.1 against the local production server, using separate official desktop and mobile configurations with Microsoft Edge 159. No other browser test suite ran during measurement.

| Configuration     | Performance | Accessibility | Best practices | SEO |
| ----------------- | ----------: | ------------: | -------------: | --: |
| Desktop           |         100 |           100 |            100 | 100 |
| Mobile simulation |          95 |           100 |            100 | 100 |

| Lab metric               | Desktop | Mobile simulation |
| ------------------------ | ------: | ----------------: |
| Largest Contentful Paint |   0.6 s |             1.6 s |
| Cumulative Layout Shift  |       0 |                 0 |
| Total Blocking Time      |   50 ms |            250 ms |
| First Contentful Paint   |   0.3 s |             1.1 s |

These are local, simulated lab measurements, not production field Core Web Vitals. INP has not been established from real traffic. Scores vary with machine load, cache state, browser and hosting. The 95-point performance aspiration is a target, not a guarantee. Remaining opportunities include framework JavaScript, unused responsive CSS and artwork cache / delivery tuning.

### Final hosted measurements

Lighthouse 13.9.1 also measured **<https://prakalya.dev>** after application commit `ed414b708ad95351b19f1c6a2665cdc3a1ab3bb5` deployed successfully. Each configuration used a fresh Microsoft Edge 159 browser; browser suites were stopped during measurement. Desktop used the official desktop configuration; mobile used the default simulated mobile CPU and network settings.

| Configuration            | Performance | Accessibility | Best practices | SEO |
| ------------------------ | ----------: | ------------: | -------------: | --: |
| Hosted desktop           |          98 |           100 |            100 | 100 |
| Hosted mobile simulation |          93 |           100 |            100 | 100 |

| Hosted lab metric        | Desktop | Mobile simulation |
| ------------------------ | ------: | ----------------: |
| Largest Contentful Paint |   0.4 s |             1.7 s |
| Cumulative Layout Shift  |       0 |                 0 |
| Total Blocking Time      |  120 ms |            320 ms |
| First Contentful Paint   |   0.4 s |             1.2 s |

These are measured lab results from the live site, with the same field-data limitations as the local runs. Hosted mobile performance remains below the 95-point aspiration; framework hydration and layout work remain optimization opportunities. No Lighthouse score or Total Blocking Time result is a measurement of field INP.

## Project evidence

Eco-Loop's 672-sample baseline and optimized replays and 168 matched recorded decisions are preserved in a smaller public dataset; energy totals are checked against the original summaries. Action tokens and redundant audit payloads are excluded. The recorded model is `qwen2.5:1.5b`; it is not the current provider default. The failed comfort-budget flag and decrease in comfort compliance are disclosed.

AARTA's 12 benchmark runs were reproduced offline from its reviewed public commit with real tools and LLM calls disabled. These are simulated fixtures. All four variants retain known-negative indicators, producing 100% false-positive rates on those fixtures. High fixture recall is not general security effectiveness.

The PCOS metrics and charts come from the published aggregate evaluation of 13 supplied classifiers. Models were not loaded or retrained here; no patient records or model bundles are included. The supplied-holdout methodology and leakage limitations remain visible. The meal planner is explicitly rule-based.

The original four application test suites were **not** rerun for this portfolio. Their source files and verification notes are supporting repository evidence, not claims of tests executed during this delivery.

## Publication and deployment

The source is published in the public [prakalyarc-byte/prakalya-portfolio repository](https://github.com/prakalyarc-byte/prakalya-portfolio), with CI and screenshots. [GitHub Actions run 52382921414](https://github.com/prakalyarc-byte/prakalya-portfolio/actions/runs/52382921414) passed for application commit `ed414b708ad95351b19f1c6a2665cdc3a1ab3bb5`, including all 26 unit tests and 46 browser tests, installation, types, lint, audit, content checks and production build.

The first production deployment completed successfully on Vercel's Hobby plan. The public production alias is **<https://prakalya-portfolio.vercel.app>**; an unsigned HTTPS request returned HTTP 200 with valid TLS and the expected security headers. The Vercel API confirms that GitHub owner `prakalyarc-byte`, repository `prakalya-portfolio` and production branch `main` are connected. No account upgrade or paid infrastructure was configured.

Anonymous production checks passed on the Vercel alias and were repeated successfully on **<https://prakalya.dev>** after the final application deployment. They covered all 12 professional and case-study routes, 12 asset / data / API endpoints, the custom 404 and security headers. The served public résumé's SHA-256 matches the locally verified, phone-redacted PDF. Five artwork endpoints returned successfully. Browser checks against the hosted site passed at 1440px desktop and 375px mobile: all four interactive exhibits, graph inspection, SVG fallback and responsive layout. Desktop WebGL initialized; mobile used its default SVG view. Neither profile raised a JavaScript page error or horizontal overflow on the checked routes.

A separate [preview deployment](https://prakalya-portfolio-nu8cre345-prakalya-portfolio.vercel.app) reached `READY`. It uses Vercel Authentication protection; the production alias is publicly accessible without sign-in.

The owner saved the required website DNS records in Name.com. Public resolution confirmed both recommended apex A records and the exact `www` CNAME; Name.com nameservers were preserved. Vercel confirmed correct configuration, domain ownership and issued certificates for both hostnames. Unsigned requests through normal DNS with TLS validation enabled returned **HTTP 200 at <https://prakalya.dev>** and **HTTP 308 from <https://www.prakalya.dev> to the canonical apex**. Redirects preserve paths and query strings; HTTP also redirects to HTTPS. No registrar credentials were shared. See [Deployment](DEPLOYMENT.md) for the exact records and future checks.

## Known limits

- Hosted mobile Lighthouse performance is 93, below the 95-point aspiration.
- Browser emulation is not testing on a physical phone; field INP is not available.
- Artistic project studies and simplified architecture flows are explanatory, not exact physical / architectural models.
- Historical graph states and older screenshots were not reconstructed without evidence.
- Original backend apps are not hosted by this portfolio. Its exhibits use recorded, simulated, aggregate or representative material as labeled.
- No blanket code / asset license is assigned, and no analytics or paid AI service is configured.
