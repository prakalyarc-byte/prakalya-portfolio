# Deployment

Use Vercel's eligible free personal plan. No paid infrastructure or AI service is required. No environment variables are mandatory.

## Published project

- Production: <https://prakalya-portfolio.vercel.app>
- Source: <https://github.com/prakalyarc-byte/prakalya-portfolio> (public)
- Vercel team and project: `prakalya-portfolio`, Hobby plan.
- Connected GitHub owner: `prakalyarc-byte`; production branch: `main`.

The production deployment and GitHub connection were verified on 29 December 2026. Pushes to `main` trigger production deployments; other connected branches support previews. The first deployment was made with the authenticated official CLI. No paid services or required application secrets were added.

## Recreating deployment

Import `prakalyarc-byte/prakalya-portfolio` into the intended Vercel account, choose Next.js, and use `npm ci` / `npm run build`. Keep production on `main`; connect the Git integration to enable preview and automatic production deployments. The checked-in `vercel.json` contains the build settings.

Alternatively, authenticate the official Vercel CLI and deploy with `vercel --prod`. Keep deployment tooling outside the application dependency tree. Never put an access token into this repository or chat.

After a deployment, verify the homepage, all four case studies, all exhibits, the résumé download, SVG fallback, metadata and `/api/activity` fallback. A successful local build does not prove a production deployment or Git integration.

## Existing custom domain

Both `prakalya.dev` and `www.prakalya.dev` are attached to the Vercel project. `prakalya.dev` is canonical; `www` is configured to redirect to it with HTTP 308. The public redirect and custom-domain HTTPS still require working DNS.

Use the exact project-specific DNS values returned by Vercel's domain settings / verification. At Name.com, change only the required website A / CNAME records and any ownership-verification record Vercel specifically requests. Preserve unrelated MX, TXT, CAA and other DNS records. Do not change nameservers or buy a domain, hosting or SSL.

Vercel returned these exact recommended records for this project on 29 December 2026:

| Type  | Host       | Answer                                |
| ----- | ---------- | ------------------------------------- |
| A     | `@` / root | `216.198.79.1`                        |
| A     | `@` / root | `64.29.17.1`                          |
| CNAME | `www`      | `bee54d0336cede0e.vercel-dns-017.com` |

In Name.com, use the default TTL. Replace the existing website parking A record `91.195.240.94` and conflicting website records at those hosts. A blank host field may represent the root domain. Keep unrelated email records, TXT records and nameservers intact. Vercel reported domain ownership verified and requested no ownership TXT record. Name.com account access is not connected to this workspace, so the owner must save these records.

After saving, re-check the current project recommendations rather than assuming these targets never change:

```sh
vercel domains verify prakalya.dev --project prakalya-portfolio --scope prakalya-portfolio --json
vercel domains verify www.prakalya.dev --project prakalya-portfolio --scope prakalya-portfolio --json
```

Check propagation, certificate issuance, valid HTTPS and the public `www` redirect after DNS resolves correctly. Canonical metadata is already set to `https://prakalya.dev`.

Official references: [Vercel domain setup](https://vercel.com/docs/domains/set-up-custom-domain), [Vercel CLI domains](https://vercel.com/docs/cli/domains), [Name.com DNS records](https://www.name.com/support/articles/206127137-adding-dns-records-and-templates).

## Search indexing

`/sitemap.xml`, `/robots.txt`, page-specific canonical URLs, Person / SoftwareSourceCode structured data and fingerprint-derived Open Graph imagery are included. Once the production domain works, verify ownership in Google Search Console using a scoped DNS TXT record and submit `https://prakalya.dev/sitemap.xml`.
