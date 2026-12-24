# English product search intent review

24 December 2026 · baseline `c8c3e08` · [US keyword and URL map](keyword-map.md)

## Scope and evidence

All 299 product and family URLs have distinct primary phrases after case, whitespace and punctuation normalization. Their first engineering questions are also distinct. The review covered 44,551 unordered pairs including 236 direct parent and child pairs.

To prioritize close readings, compare TF–IDF cosine similarity for English words and adjacent word pairs in four fields. Weight product name, title and primary phrase together at 35%, introduction at 30%, first engineering question and answer at 20%, and description at 15%. Inspect close matches alongside the supporting phrases, the actual order item, and the next action on each page. Similarity alone cannot establish a ranking loss.

A second pass removed plurals and common modifiers. It collapsed “thermocouples with connection head” and “thermocouple connection heads” into one phrase. The word “with” changes the order from a component to an assembly. Similarly, “ceramic thermocouple protection tubes” and “ceramic thermocouples with protection tubes” share most words. Both pairs need a visible distinction before the user requests a quote.

The available historical Search Console exports give page-filtered queries for threaded probes, cartridge heaters and flexible heaters. The cartridge family appeared for singular and plural miniature queries. The flexible family appeared for both broad and foil-related terms. These signals help choose links. Separate query and page tables cannot identify which two URLs ranked together in one market. No URL consolidation, primary phrase changes or redirects were justified.

## Buying decisions

The first paragraph changed on 36 existing URLs. It includes 25 contextual links to existing catalog destinations. The table covers both ends of each decision, including destinations whose copy was already specific.

| Query family | Decision on the starting page | When to move to a different page |
| --- | --- | --- |
| Cartridge heater | Compare the fit across tool bores | Miniature heaters address lead clearance at a small bore entrance |
| Cartridge watt density | High density requires checking each winding zone | Low density requires enough active length at a given power and diameter |
| Cartridge with sensor | Locate the internal thermocouple junction | A heater with controller requires a zone count and switching load |
| Flexible heater | Establish the usable contact area | Polyimide addresses pattern placement, silicone addresses pad attachment, foil-faced heaters address the defrost cycle |
| Silicone pad | Allow clearance at the lead exit | A thermostatic pad adds a switching point and restart conditions |
| Threaded probe | Check fixed reach and head rotation | Compression fittings allow positioning during installation subject to ferrule constraints |
| Connection head | For a complete assembly, dimension neck and insertion independently | Replacement housing requires thread and wired cover clearance checks |
| Ceramic protection | A spare tube must accept the existing insert | For a complete probe, locate the junction against the furnace support |
| Mineral insulation | Specify the finished bent probe and transition | Cable stock is ordered for fabrication by length and conductor count |
| Shielding | Check the complete probe grounding arrangement | Replacement wire requires a screen path through the connectors |
| Melt bolt | Determine fixed projection from the seat | Adjustable travel belongs with retractable tips |
| Types K, J, T, E, N | Evaluate probe response, instrumentation or process exposure | Route grade and polarity questions to KX, JX, TX, EX or NX on the corresponding wire page |
| Types S and C | Check the furnace zone or atmosphere | Type S compensating leads and Type C bare conductor pairs have separate ordering requirements |
| Channel selection | Operators select one probe for a shared display | A timed scan needs a multiplexer and a revisit interval |
| Inline air heating | Fit the heater section and adapters to existing ductwork | With a fan in scope, check the curve against a loaded filter |
| Strip heater | Distinguish platen contact from fin spacing across an air bank | Finned ceramic strips require local airflow checks along the channel |
| Flanged immersion | Check vessel interface and bundle withdrawal | A PTFE assembly also needs clearance through a lined nozzle |
| Oil heating | Include tank heat capacity during warm-up | Check hydraulic reservoir coverage over the cylinder stroke |

Shared words were retained when the order item was already clear. Examples include a pizza oven sensor versus its heating element, RTD versus thermocouple transmitter inputs, and silicon carbide versus silicon nitride protection tubes. The general watt density formula stays with the guide.

## Measurement after release

Compare 26 November–23 December 2026 with 25 December 2026–21 January 2027, excluding release day. Use completed data for each market separately. Export date, query, page, country, clicks, impressions and position together. Start with US Web results. Keep device filters consistent.

Check the share of impressions by landing URL for each exact query, then compare total query clicks and CTR. Investigate repeated switches to a less useful destination alongside a decline in combined performance. Check seasonality and sample size before drawing conclusions. Inspect the miniature, threaded, foil, connection head and selector queries first. Confirm quote starts and completed leads independently.
