# Meanwhile

A small, shared-by-clock garden. Each visitor sees the same hand-drawn world, which changes through a repeating five-minute planting cycle.

## Run locally

Open `index.html` in a browser. The animation runs offline without a build step, server, or dependencies.

The live GitHub Pages site counts page views with one low-priority [GoatCounter](https://tpeek-meanwhile.goatcounter.com/) image request per load. It skips local copies, preview modes, embeds, and browsers signaling Global Privacy Control or Do Not Track. The request omits the referrer, query string from the page, and URL fragment.

## Publish with GitHub Pages

The Pages workflow checks the canonical URL, sitemap and sharing card before publishing from `main`. Run `node .github/check-seo.mjs` to repeat the check locally. The 1200 × 630 image in `garden.png` also appears when JavaScript is disabled.

In the repository settings, set **Pages → Build and deployment → Source** to **GitHub Actions**. The live site is [Meanwhile](https://tpeek.github.io/meanwhile/).

### Google Search Console

Use the `https://tpeek.github.io/meanwhile/` property in [Search Console](https://search.google.com/search-console/).
Keep the `google-site-verification` tag in `index.html` when editing the homepage.
In **Sitemaps**, check that Google processed the [live sitemap](https://tpeek.github.io/meanwhile/sitemap.xml)
and compare discovered pages with the deployed URLs. Use URL Inspection on the garden homepage to confirm indexing.
