# Prakalya — The Digital Mind

**Engineering intelligent, secure systems.**

[Live portfolio](https://prakalya.dev) · [Vercel alias](https://prakalya-portfolio.vercel.app) · [Public source](https://github.com/prakalyarc-byte/prakalya-portfolio)

A professional engineering portfolio built around a reproducible visual identity: an Engineering Fingerprint generated from reviewed project and technology relationships. Next.js App Router, React, strict TypeScript, Three.js and custom CSS. No API keys or original application backends are required.

![Portfolio desktop view](docs/screenshots/phase3-desktop.png)

## The experience

- A recognizable graph-derived fingerprint with a 2.6-second staged filament assembly, project beacons, technology spotlight, spring-integrated pointer depth, accessible project controls and a mobile SVG default with optional 3D.
- Four continuous artistic transformations: building, agent network, application layers and ML data field. Ordinary scrolling and direct controls share the same state.
- Four commit-pinned case studies: **Eco-Loop**, **AARTA**, **Campus Marketplace** and **PCOS Detection**.
- **Under the Hood:** genuine application imagery, selectable architecture, actual source excerpts and evidence with limitations.
- Four lazy-loaded exhibits: recorded AI decisions, simulated security workflows, representative application requests and aggregate model evaluation.
- **Engineering Atlas:** measured, collision-aware category layouts, focused relationships, project expansion, search, filters, pan, zoom, fit, reset and an equivalent categorized list at the existing `/connections` route.
- A quiet **[Recruiter View](https://prakalya.dev/recruiter)** with evidence-linked skills, experience, projects, availability and résumé access. Role preferences prioritize work without hiding the rest.
- A searchable archive, expandable documented milestones and shared interest highlighting.
- **Ask Prakalya:** a source-linked local portfolio assistant, explicitly labeled as deterministic search.
- **[Decision Journal](https://prakalya.dev/decisions):** eight expandable, evidence-linked implementation analyses, with documented or analytical comparisons and explicit trade-offs.
- **[Project Comparison](https://prakalya.dev/compare):** fifteen reviewed engineering dimensions, shared/distinct capability lenses, role personalization and an accessible table.
- **[Engineering Notes](https://prakalya.dev/notes):** four substantive readings of the reviewed implementations, with diagrams, evidence and limitations.
- Optional **Constellation View** retains the categorized Atlas and accessible list, with measured project-centered clustering and a dedicated mobile focus.
- A genuine 53-second Eco-Loop walkthrough, with native playback, corrected descriptive captions, transcript and on-demand video loading.
- Cached public GitHub activity with a reviewed snapshot fallback.
- Light / dark themes, command search, résumé download, print summary and direct professional contact.
- Static professional content, reduced-motion support, adaptive graphics and no visitor tracking.
- Readable 16–17px body type, 15px navigation, 12–14px metadata and project-specific social previews. The local Manrope font includes its SIL OFL license; no runtime packages were added for Phase 2.

<img src="docs/screenshots/phase3-mobile.png" alt="Actual Phase 3 portfolio at a 390-pixel mobile viewport" width="260" />

## Evidence, not embellishment

The public source repositories were reviewed at pinned commits. `src/content/projects.ts` supplies the case studies, archive, skills and graph. Important claims link to actual repository files. `public/data/inventory.json` records reviewed paths and known gaps.

Eco-Loop's stored `qwen2.5:1.5b` replay predates its current provider configuration. Its 0.35% electricity reduction is presented with the comfort compliance decrease and failed comfort-budget flag. AARTA's reproduced fixture benchmark shows its 100% known-negative indicator rate alongside recall. The PCOS project identifies Random Forest as the deployed model, distinguishes comparison leaders, and preserves leakage / clinical-validation limitations.

The public site contains no scanners, target input, medical inference, patient tables, model binaries or original private source materials. The public résumé excludes the private telephone number and academic grade information; the original was preserved. No blanket open-source license has been assigned; see [NOTICE.md](NOTICE.md). See [Phase 3](docs/PHASE3.md) for the latest refinement and privacy boundaries.

## Local development

Node.js 24 and npm are used for the verified environment. Exact dependency versions and `package-lock.json` are committed.

```sh
npm ci
npm run dev -- --hostname 127.0.0.1 --port 3333
```

The application needs no environment variables. `.env.example` documents that boundary. The canonical domain in metadata is `https://prakalya.dev`.

```sh
npm run typecheck
npm run lint
npm test
npm run check:content
npm audit
npm run build
npm run test:e2e
```

Browser tests use the installed Microsoft Edge on Windows by default. Set `PORTFOLIO_BROWSER=chromium` to use installed Playwright Chromium, matching CI. The suite starts a production server on port 3333. Use `/?static=1` to inspect the intentional graphics fallback. Atlas screenshot tests compare reviewed light and dark baselines at three sizes; geometric checks cover nine widths.

## Structure

```text
src/app/                 Static pages, case-study routes, metadata and activity API
src/content/             Reviewed profile, project records, excerpts and aggregates
src/lib/                 Canonical graph, deterministic geometry and local retrieval
src/components/          Shared interface, fingerprint and isolated exhibits
src/styles/              Design system, responsive layouts and motion
public/data/             Reviewed inventory and preprocessed recorded simulation
public/images/           Necessary optimized public screenshots and charts
tests/                   Content / graph tests and browser verification
```

See [Phase 2 refinement](docs/PHASE2.md), [Architecture](docs/ARCHITECTURE.md), [Content updates](docs/CONTENT.md), [Deployment](docs/DEPLOYMENT.md) and [Verification](docs/VERIFICATION.md).

To evolve the fingerprint, review the new repository and its rights, add a stable project record with source-backed technology relationships, update the evidence inventory, and run verification before publishing. New verified edges create new ridges while existing identifier-derived phases remain stable.

GitHub Actions verifies installation, types, lint, content boundaries, graph / retrieval tests, audit, production build and desktop / mobile browser behavior. The production site runs on Vercel's Hobby plan. The connected GitHub repository deploys `main` to production and provides branch previews; a GitHub-triggered production deployment was verified. The existing `prakalya.dev` domain serves the portfolio over HTTPS, with `www` redirecting to it. See [Deployment](docs/DEPLOYMENT.md) for DNS records and maintenance.
