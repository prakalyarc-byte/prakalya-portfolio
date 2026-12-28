# Verification

Verified locally on 29 December 2026, 01:07 IST. This record distinguishes the portfolio's own checks from evidence reported by the original project repositories.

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

## Project evidence

Eco-Loop's 672-sample baseline and optimized replays and 168 matched recorded decisions are preserved in a smaller public dataset; energy totals are checked against the original summaries. Action tokens and redundant audit payloads are excluded. The recorded model is `qwen2.5:1.5b`; it is not the current provider default. The failed comfort-budget flag and decrease in comfort compliance are disclosed.

AARTA's 12 benchmark runs were reproduced offline from its reviewed public commit with real tools and LLM calls disabled. These are simulated fixtures. All four variants retain known-negative indicators, producing 100% false-positive rates on those fixtures. High fixture recall is not general security effectiveness.

The PCOS metrics and charts come from the published aggregate evaluation of 13 supplied classifiers. Models were not loaded or retrained here; no patient records or model bundles are included. The supplied-holdout methodology and leakage limitations remain visible. The meal planner is explicitly rule-based.

The original four application test suites were **not** rerun for this portfolio. Their source files and verification notes are supporting repository evidence, not claims of tests executed during this delivery.

## Publication and deployment boundary

The source is prepared for the public `prakalyarc-byte/prakalya-portfolio` repository, with CI and screenshots. Vercel CLI reported no authenticated account. Device authorization was requested; its temporary deployment option was unavailable for this attempt. No deployment success, Git integration, preview URL or production URL is claimed.

Public DNS inspection found the existing apex A record `91.195.240.94` and Name.com nameservers. No DNS records were changed. An HTTPS request to the existing domain failed its TLS handshake; this is not a deployed portfolio endpoint. The intended canonical URL is `https://prakalya.dev`.

To complete activation, authenticate Vercel, import the public repository on the eligible personal plan, deploy, add the apex and `www` domains, and obtain the exact project-specific DNS targets from Vercel. Apply only those required records at Name.com, preserving unrelated records. Verify ownership, propagation, HTTPS, the `www` redirect and production functionality afterward. See [deployment instructions](DEPLOYMENT.md).

## Known limits

- Production-domain and Vercel verification await account access.
- Browser emulation is not testing on a physical phone; field INP is not available.
- Artistic project studies and simplified architecture flows are explanatory, not exact physical / architectural models.
- Historical graph states and older screenshots were not reconstructed without evidence.
- Original backend apps are not hosted by this portfolio. Its exhibits use recorded, simulated, aggregate or representative material as labeled.
- No blanket code / asset license is assigned, and no analytics or paid AI service is configured.
