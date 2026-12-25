# Thermocouple wire and service selection examples

The [selection data](../src/thermocouple-service.mjs) adds examples to 39 existing English product pages. Twelve pairs of presets reuse the calculators already assigned to those products. The other cases compare records or dimensions without introducing a new tool. Each record links the method, component or technical guidance it uses. Trial readings and drawing assumptions are specific to the example.

## Historical catalog review

| Source | Use and limits |
| --- | --- |
| [Type K wire](https://www.basstor.com/high-temperature-cable/k-type-thermocouple-wire.html) | The packing row lists 100 m rolls. Confirm KX grade, available cut length and pair resistance separately. The example resistance and input limit are assumptions. |
| [Type K exhaust](https://www.basstor.com/thermocouple/exhaust-gas-temperature-sensor-type-k.html) and [exhaust gas probe](https://www.basstor.com/thermocouple/exhaust-gas-thermocouple.html) | Both identify an approximately 5 mm OD and 80 mm front section. The example requires a drawing confirming installed reach. Neither the thread equivalence nor a response time or maximum temperature is inferred. |
| [Waterproof](https://www.basstor.com/thermocouple/waterproof-thermocouple.html), [double](https://www.basstor.com/thermocouple/double-thermocouple.html) and [autoclave](https://www.basstor.com/thermocouple/thermocouple-for-autoclave.html) | The specification tables contain Pt100 records. No RTD accuracy, ratings, terminations or dimensions were transferred to thermocouples. |
| [Needle](https://www.basstor.com/thermocouple/type-k-needle-thermocouple.html) and [food probe](https://www.basstor.com/thermocouple/food-thermocouple.html) | Mixed sensor and material options give no guaranteed junction setback or sanitary approval. The worked guide example identifies the Testo model separately. |
| [Exposed junction](https://www.basstor.com/thermocouple/type-k-thermocouple-exposed.html) and [handheld](https://www.basstor.com/thermocouple/handheld-thermocouple.html) | Confirm the alloy, build code and reader input independently. Generic lead counts and meter response times cannot establish sensor response. |
| [Connection head](https://www.basstor.com/thermocouple/explosion-proof-thermocouple-head.html) | A general enclosure description does not document approval of the installed combination. US classified locations require a site-specific assessment. |

## Technical checks

- [NIST Type N](https://its90.nist.gov/downloadFiles/type_n.tab.txt), [Type K](https://its90.nist.gov/downloadFiles/type_k.tab.txt) and [Type T](https://its90.nist.gov/downloadFiles/type_t.tab.txt) provide the rounded nominal EMF points. The N/K comparison uses the same endpoints for both curves. The K/T comparison uses a 0 °C reference.
- The Type K page checks roll length and electrical resistance per run. The Type T page tests the intersection of the cable grade and jacket intervals. The shielded cable page converts a local voltage span into a temperature span. The shielded probe page instead traces the electrical disturbance across the input boundary.
- Fine wire tests channel scan time, the bare junction tests a finite pulse, and the fast-response page derives the largest permissible time constant. The head assembly example uses interpolation on a measured trace. A nominal time constant alone does not validate the acquisition system.
- Thermocouple tolerance intervals for the T5R product apply to the specified wire sizes only. A listed interval cannot establish suitability during furnace venting.
- Fixed-gland cable budgets, liquid level constraints and probe placement must use the same drawing datum throughout each comparison. Heat-penetration and turbine examples are diagnostic comparisons only. Use the applicable qualified process or equipment procedure for release and protection decisions.

Run `node --test test/thermocouple-service.test.mjs` to verify case ownership, the 24 calculator records, fixed arithmetic and the displayed results. Run `node --test` and `SITE_URL=https://heatthermo.com npm run build` for the whole site.
