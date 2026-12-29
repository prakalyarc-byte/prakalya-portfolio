# Updating the work

The public site changes through a reviewed content commit. GitHub activity never writes case-study content automatically.

1. Confirm the repository is public and inspect its actual implementation. Resolve the exact commit and review dependencies, tests, documentation, limitations and asset rights. Never load untrusted model binaries.
2. Add or update the typed record in `src/content/projects.ts`. Give the project a stable ID. Map each technology ID to a real supporting file path, use the pinned commit for evidence, and keep quantitative claims tied to their evaluation context.
3. Add new technology definitions only when evidence supports them. The graph, skills list, archive and fingerprint derive from these same records. Do not change existing stable IDs to refresh the artwork.
4. Review screenshots for credentials, contact details, student records and health data. Place only necessary optimized public assets in `public/images/`, with descriptive alt text and source provenance. Preserve the original private source materials outside publication.
5. For a new project, extend the `ProjectId` type and case-study content. Give its artistic form a meaningful geometry mapping in `src/lib/fingerprint.ts` if appropriate. Existing four demos stay isolated from original backends; do not assign an unrelated existing demo to the new project.
6. Update the inspected-path inventory, source excerpts, aggregate datasets, retrieval answers, publication milestones and dated activity snapshot as needed. Explicitly distinguish repository creation from development dates. Add historical graph states only when actual historical evidence supports them.
7. Run `npm run typecheck`, `npm run lint`, `npm test`, `npm run check:content`, `npm run build` and `npm run test:e2e`. Inspect desktop, mobile, reduced-motion and static-graphics views. Review the staged diff and assets for privacy before pushing.

All existing filaments use project/technology ID pairs for phase generation. New edges add ridges while existing identities remain stable. Node size, ridge count and degree are not proficiency measurements.

When adding a technology, review its navigation category in `src/lib/atlas-layout.ts`. Category grouping organizes the Atlas; the canonical evidence edges continue to come from project source paths. The SVG technology spotlight and project-sharing images are regenerated from the same inventory during the build.

Check the homepage evidence highlights, Recruiter View, project-specific artwork and local assistant when the reviewed inventory changes. Maintain disclosure of recorded, simulated, illustrative and academic material. A public repository's primary language is separate from its actual reviewed technology stack.

Atlas visual baselines live alongside the browser tests. After an intentional layout or content change, generate proposed snapshots with `npm run test:e2e -- tests/e2e/phase2.spec.ts --update-snapshots`, inspect the rendered images, and then run the tests normally to compare against the reviewed baselines. Do not approve snapshot changes merely to silence a failure. Responsive tests also check actual label rectangles at 320, 375, 390, 430, 768, 1024, 1280, 1440 and 1920 pixels.

For résumé updates, keep the original in ignored `source-materials/`. Create a separate public PDF, remove private phone numbers and all telephone links, remove academic grade fields, sensitive identifiers and metadata, and inspect both extracted text and the rendered PDF. Never restore academic grade values to the profile, assistant data or public assets. Update the professional summary and provenance together.

The current authoritative file is the final `Resume.pdf` with corrected Technical Skills typography. Remove the phone and associated separator, reflow and horizontally center the remaining contact fields with consistent spacing, and rebuild their clickable rectangles. Preserve the original embedded fonts, one-page layout, native text reading order, body content and all non-phone link destinations. `resumeDocument` in `src/content/profile.ts` records the verified public hash and cache revision; update both after verification. Shared résumé skills and project periods live in that module. LinkedIn is defined once in `src/content/projects.ts` and supplies page links, structured data and Ask Prakalya. Keep résumé-listed skills separate from implementation-backed graph edges.
