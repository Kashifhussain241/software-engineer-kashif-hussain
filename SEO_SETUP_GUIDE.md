# SEO Setup & Search Console Guide

## 1. Update Your Production Domain
Before submitting to search engines, replace `https://kashif-portfolio.vercel.app/` with your final live domain in:
- `index.html` (`canonical`, `og:url`, `og:image`, `twitter:image`, and JSON-LD `@id` / `url` fields)
- `public/robots.txt` (`Sitemap:` URL)
- `public/sitemap.xml` (`<loc>` URL)

## 2. Connect Google Search Console
1. Visit [Google Search Console](https://search.google.com/search-console/).
2. Add a **URL prefix** or **Domain** property for your live portfolio URL.
3. Verify ownership via DNS TXT record (recommended for custom domains) or the HTML meta verification tag in `index.html`.
4. Open **Sitemaps** in the left sidebar and submit `sitemap.xml`.
5. Use **URL Inspection** on `/` and click **Request Indexing**.

## 3. Connect Bing Webmaster Tools
1. Visit [Bing Webmaster Tools](https://www.bing.com/webmasters/).
2. Import directly from your verified Google Search Console property or add the site manually.
3. Submit `sitemap.xml`.

## 4. Validate Structured Data & Social Previews
- **Google Rich Results Test:** https://search.google.com/test/rich-results
- **Schema Markup Validator:** https://validator.schema.org/
- **PageSpeed Insights:** https://pagespeed.web.dev/
- **LinkedIn Post Inspector:** https://www.linkedin.com/post-inspector/ (to refresh Open Graph preview cache after deployment)

## 5. Optional Analytics (GA4)
If you choose to add Google Analytics 4 later, store your Measurement ID in an environment variable (`VITE_GA_MEASUREMENT_ID`) rather than hardcoding credentials, and load the script only when configured.
