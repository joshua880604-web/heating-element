# Lichengda industrial heating and temperature sensing website

English B2B catalog for Xiamen Lichengda Precision Manufacturing Co., Ltd. (厦门利诚达精密制造有限公司), covering made-to-spec thermocouples, tubular heaters, immersion heaters and related industrial heating elements.

## Local development

Requires Node.js 22 or newer. There are no npm dependencies.

```sh
npm run dev
```

Open `http://localhost:4173`. Set `PORT` to use another port. Run `npm run build` after editing the source to regenerate `dist/`. The local server reads the built pages on each request.

- `src/catalog.mjs` defines catalog entries, configurations, applications and guides.
- `src/build.mjs` generates HTML pages.
- `public/` contains styles, browser behavior and assets.

## Production build

Use the actual hosting domain for the production build.

```sh
SITE_URL='https://example.com' npm run build
```

Publish the contents of `dist/` to a static host at the root of the configured domain. The build adds canonical URLs, a sitemap, a sitemap reference in robots.txt and a curated `llms.txt` index when `SITE_URL` is set.

Simplified Chinese pages under `/zh-cn/` use `<meta name="googlebot" content="noindex">`. Keep them crawlable so Google can read this directive. The shared sitemaps and language links remain available to other search engines.

The site displays Lichengda as the brand and the English and Chinese company names in the footer. The current logo mark is provisional, and the product illustrations should be replaced with approved product photography before public launch.

The footer and quote page link to `stella@lichengdaheating.com` and WhatsApp `+86 18606007249`. The quote form opens a prefilled WhatsApp message or email draft. The visitor reviews and sends it in the selected app. Download RFQ creates an email draft with any selected attachments and also supports long inquiries. Use `RFQ_EMAIL` to override the recipient and `SITE_NAME` to override the site brand during a build.

## Sitemap dates

A production build includes a page's `lastmod` when its main content matches the dated record in `src/page-revisions.json`. The initial dates come from comparing end-of-day Git revisions in UTC. They describe content changes, not crawl or deployment times. The comparison covers text, links, alt text and local image and document bytes. It ignores the shared header, footer, factory gallery shortcut and contents menu.

After a substantial edit, record the actual UTC date and the exact paths that changed. For example, to record the December 8 threaded probe revision:

```sh
SITE_URL=https://heatthermo.com npm run build -- --record-lastmod 2026-12-08 /thermocouples/threaded-probes/
```

Review and commit the revision file with the content. Unchanged pages keep their dates. A normal build warns about new or changed pages without a matching record and retains their URLs without a date. Run `node --test` to check this behavior.

## Inquiry measurement

All seven languages use the same GA4 event names. The production tag reports the page path without the search string or fragment. Custom inquiry events use the selected catalog ID, language, inquiry mode and a numeric flag for an included calculation. Do not add message text, contact details, filenames or calculator inputs to analytics.

| Event | Meaning |
| --- | --- |
| `quote_click` | A link to an inquiry page, with `placement` and `has_estimate` |
| `email_click`, `whatsapp_click` | A direct contact link in the notice, header, content or footer |
| `rfq_view`, `rfq_start` | Form initialized and first interaction with a field, once per load |
| `rfq_mode_change` | A switch between Quick Inquiry and Engineering RFQ |
| `rfq_email_draft_open`, `rfq_whatsapp_open` | Request to open an external composer |
| `rfq_download` | A draft or text download, distinguished by `file_format` |

Use `rfq_mode`, `language`, `product_id` and `rfq_source_page` as event dimensions when reporting. The old localized `rfq_email_open` event only applies to historical data. None of these actions proves delivery. Reconcile qualified requests with the sales inbox or CRM separately.

## IndexNow

The IndexNow key file in `public/` is intentionally public. Keep its name and contents in sync with `scripts/indexnow.mjs`. No Cloudflare credentials are needed. The main branch workflow waits for the matching Cloudflare build to succeed, checks the public key and sitemap, then sends new and changed content hashes from `src/page-revisions.json` to the shared IndexNow endpoint. Follow the sitemap revision process above for all languages. Date-only edits, previews, removed pages and unchanged pages are skipped. No submissions occur in the website build or in visitor browsers.

To preview a batch locally, run `node scripts/indexnow.mjs <previous-production-commit>` from a clean checkout of the published commit. Supply a full Git SHA. Only append `--send` to recover a missed submission after confirming the live deployment. HTTP 200 acknowledges receipt. HTTP 202 indicates pending verification. Neither guarantees indexing. Check Bing Webmaster Tools under IndexNow for submission history.
