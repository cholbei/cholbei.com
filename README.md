# cholbei.com

The public website for Cholbei: Laravel products, free templates, development services and complementary affiliate resources.

## Positioning

CommerceCore is the first product: a modular Laravel commerce platform currently in development and release preparation. Target audiences are Laravel developers, small agencies and businesses. Final scope, pricing, licence, demo and support terms are not published yet. Laravel development, installation, customization and business websites are separately scoped services.

## Service packs

- Laravel development
- Installation and customization
- Business websites and lightweight systems

Current product positioning follows the sibling `cholbei/README.md`. The earlier business model document describes the previous service-focused positioning.

## Local preview

The marketing homepage can be served through XAMPP at `http://localhost/cholbei.com/`. The API-driven Resources section requires Cloudflare Pages Functions; see `README-resources.md` for Wrangler setup.

## Resources

Hostinger is the first hosting affiliate placement on the homepage and `/resources/`, alongside the existing Envato/Impact asset discovery section. Resources is linked from the homepage navigation. Product data remains live through Envato, affiliate links are generated server-side through Impact, and no product database is used.

## Deployment

Deploy through Cloudflare Pages with repository root `cholbei.com` (or `/` when this repository contains only the site), framework preset **None**, build command `npm run build`, and build output directory `dist`. Keep the `functions/` directory at the project root; Cloudflare compiles it separately from the static output. Do not publish the repository root: it contains automation records and development documentation.

The build regenerates the information and blog pages, normalizes SEO metadata and structured data, runs the existing checks and the full static SEO audit, then copies only public pages and asset types to `dist`. Failure stops the build. `dist` is ignored by Git. Configure the Envato/Impact secrets and variables described in `README-resources.md` in Cloudflare before deployment. Preview hosts, API responses, affiliate redirects and Resources search/detail variants are noindexed; public landing/category/editorial pages are indexable by default.

Run `npm.cmd run build` on Windows. Run `npm.cmd run check` for all offline checks, or `npm.cmd run check:seo` for metadata, sitemap, structured data, headings, image alt text and local link validation. Supported dynamic category pages are also checked with mocked marketplace data.

Production verification must confirm all 14 sitemap URLs return 200 with matching canonical URLs, HTTPS/non-www redirects preserve paths, an unknown URL returns 404, API/affiliate responses carry noindex, and production Resources load with configured integrations. Submit `https://cholbei.com/sitemap.xml` in Google Search Console and inspect indexing and Core Web Vitals after deployment. Local checks cannot establish actual indexing, affiliate attribution, analytics receipt or field performance.

Cloudflare deployment configuration is managed in the Pages dashboard. There is intentionally no `wrangler.toml`: the incomplete local configuration failed Pages CI validation because it lacked the existing project name. Set build command `npm run build`, output directory `dist`, and Functions compatibility date `2026-10-01` in the dashboard. Keep existing production/preview variables and secrets there. Local `npm run dev` pins the same date explicitly.

## Hostinger partnership

Partner referral: `https://www.hostinger.com?REFERRALCODE=ZFGHOSSAI3JC`; coupon: `ZFGHOSSAI3JC`. The supplied 20% discount is shown with eligibility and checkout terms, without guaranteed prices or compatibility claims. Links use `rel="sponsored noopener"` and nearby commission disclosure.

`assets/img/partners/hostinger-partner.svg` is copied byte-for-byte from the supplied partner ZIP. Keep its colours, text and proportions unchanged and its background uncluttered. Remove the badge and partner claims if partner status ends. Recheck the coupon with Hostinger when offers change. No campaign or commission-rate promises are shown to visitors.
