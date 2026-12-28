# Deployment

Use Vercel's eligible free personal plan. No paid infrastructure or AI service is required. No environment variables are mandatory.

## Account deployment

Import `prakalyarc-byte/prakalya-portfolio` into the intended Vercel account, choose Next.js, and use `npm ci` / `npm run build`. Keep production on `main`; connect the Git integration to enable preview and automatic production deployments. The checked-in `vercel.json` contains the build settings.

Alternatively, authenticate the official Vercel CLI and deploy with `vercel --prod`. Keep deployment tooling outside the application dependency tree. Never put an access token into this repository or chat.

After a deployment, verify the homepage, all four case studies, all exhibits, the résumé download, SVG fallback, metadata and `/api/activity` fallback. A successful local build does not prove a production deployment or Git integration.

## Existing custom domain

Add `prakalya.dev` and `www.prakalya.dev` in the Vercel project's domain settings. Make `prakalya.dev` canonical and configure `www` to redirect to it.

Use the exact project-specific DNS values returned by Vercel's domain settings / verification. At Name.com, change only the required website A / CNAME records and any ownership-verification record Vercel specifically requests. Preserve unrelated MX, TXT, CAA and other DNS records. Do not change nameservers or buy a domain, hosting or SSL.

DNS records cannot be specified accurately before Vercel has assigned the project and returned its required targets. Check propagation, domain ownership, certificate issuance, HTTPS and the `www` redirect after making the authorized changes. Canonical metadata is already set to `https://prakalya.dev`.

Official references: [Vercel domain setup](https://vercel.com/docs/domains/set-up-custom-domain), [Vercel CLI domains](https://vercel.com/docs/cli/domains), [Name.com DNS records](https://www.name.com/support/articles/206127137-adding-dns-records-and-templates).

## Search indexing

`/sitemap.xml`, `/robots.txt`, page-specific canonical URLs, Person / SoftwareSourceCode structured data and fingerprint-derived Open Graph imagery are included. Once the production domain works, verify ownership in Google Search Console using a scoped DNS TXT record and submit `https://prakalya.dev/sitemap.xml`.
