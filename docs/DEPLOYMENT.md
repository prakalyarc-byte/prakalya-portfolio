# Deployment

Use Vercel's eligible free personal plan. No paid infrastructure or AI service is required. No environment variables are mandatory.

## Published project

- Production: <https://prakalya.dev>
- Vercel alias: <https://prakalya-portfolio.vercel.app>
- Source: <https://github.com/prakalyarc-byte/prakalya-portfolio> (public)
- Vercel team and project: `prakalya-portfolio`, Hobby plan.
- Connected GitHub owner: `prakalyarc-byte`; production branch: `main`.

The production deployment and GitHub connection were verified on 29 December 2026. A push of commit `9ee8832` to `main` triggered a production deployment with source `git`, which reached `READY`. Other connected branches support previews. A separate CLI preview also reached `READY` and uses Vercel Authentication. The first production deployment was made with the authenticated official CLI. No paid services or required application secrets were added.

## Recreating deployment

Import `prakalyarc-byte/prakalya-portfolio` into the intended Vercel account, choose Next.js, and use `npm ci` / `npm run build`. Keep production on `main`; connect the Git integration to enable preview and automatic production deployments. The checked-in `vercel.json` contains the build settings.

Alternatively, authenticate the official Vercel CLI and deploy with `vercel --prod`. Keep deployment tooling outside the application dependency tree. Never put an access token into this repository or chat.

After a deployment, verify the homepage, all four case studies, all exhibits, the résumé download, SVG fallback, metadata and `/api/activity` fallback. A successful local build does not prove a production deployment or Git integration.

## Existing custom domain

Both `prakalya.dev` and `www.prakalya.dev` are attached to the Vercel project. Normal unsigned HTTPS requests confirmed HTTP 200 at `prakalya.dev` and HTTP 308 from `www.prakalya.dev` to `https://prakalya.dev/`, with certificate validation enabled. Public DNS returned the expected A and CNAME records, and the existing Name.com nameservers remain in place.

Use the exact project-specific DNS values returned by Vercel's domain settings / verification. At Name.com, change only the required website A / CNAME records and any ownership-verification record Vercel specifically requests. Preserve unrelated MX, TXT, CAA and other DNS records. Do not change nameservers or buy a domain, hosting or SSL.

Vercel returned these exact recommended records for this project on 29 December 2026:

| Type  | Host       | Answer                                |
| ----- | ---------- | ------------------------------------- |
| A     | `@` / root | `216.198.79.1`                        |
| A     | `@` / root | `64.29.17.1`                          |
| CNAME | `www`      | `bee54d0336cede0e.vercel-dns-017.com` |

The owner saved these records in Name.com with TTL 300, replacing the website parking record. In Name.com's editor, the root host field is blank. Keep unrelated email records, TXT records and nameservers intact during future maintenance. Vercel verified domain ownership without requesting an ownership TXT record. Registrar changes were performed by the owner; account access was not shared with this workspace.

After saving, re-check the current project recommendations rather than assuming these targets never change:

```sh
vercel domains verify prakalya.dev --project prakalya-portfolio --scope prakalya-portfolio --json
vercel domains verify www.prakalya.dev --project prakalya-portfolio --scope prakalya-portfolio --json
```

After any future DNS changes, check propagation, certificate issuance, valid HTTPS and the public `www` redirect again. Canonical metadata is set to `https://prakalya.dev`.

Official references: [Vercel domain setup](https://vercel.com/docs/domains/set-up-custom-domain), [Vercel CLI domains](https://vercel.com/docs/cli/domains), [Name.com DNS records](https://www.name.com/support/articles/206127137-adding-dns-records-and-templates).

## Search indexing

`/sitemap.xml`, `/robots.txt`, page-specific canonical URLs, Person / SoftwareSourceCode structured data and fingerprint-derived Open Graph imagery are included. Once the production domain works, verify ownership in Google Search Console using a scoped DNS TXT record and submit `https://prakalya.dev/sitemap.xml`.
