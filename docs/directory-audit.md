# Directory links and engineering inquiries

Reviewed against `ef5724d` on 2026-12-25. The sitemap retains 496 URLs. This update changes 31 existing entry pages and keeps their titles, descriptions, H1s, canonicals and language alternatives.

| Entry point | Coverage | Buyer action |
| --- | --- | --- |
| Six home pages | Nine product families per language | Open a product, run its first calculation or request an engineering quote |
| English product catalog | 299 products across 13 pages | 184 link to their own calculation, one links to the dedicated thermocouple calculator and 114 link to the product checklist |
| Heating elements | 156 English cards | Filter the family and follow the same product actions |
| Five translated catalogs | 26 products per language | Open a local calculator or preselect the product on the translated RFQ |
| English calculator directory | 247 calculators and two charts | Filter by application or tool and open the relevant section |
| Five translated calculator directories | 26 tools per language | Compare required inputs and units before opening a calculation |

The 639 card placements include repeated products across entry points. Each main card link stays on the product URL. The links underneath it are separate and work without JavaScript. The application calculator directory determines which English calculation takes priority. A product's quick check takes precedence where available.

## Verification

- Build with the production site origin and run `node --test`. Check every directory ItemList against its rendered destinations. Compare English paginated cards with the search index.
- Search each translated catalog and tool directory for Pt 100, Pt-100, Pt1000 and SSR. Clear a zero-result search and confirm that all groups return. Check the initial expansion state in the English calculator directory.
- At 320, 390 and 1280 CSS pixels check for horizontal page overflow. For Flexible Heaters in each language, test both the engineering link and the calculator estimate. Confirm that the quote form selects the product in the same language.
- In the browser event queue, check `calculator_click` from the card and calculator directory and `quote_click` from the engineering link. Use `placement`, `product_id` where available, and `language` for attribution. These events measure navigation. A click does not confirm a delivered inquiry.
