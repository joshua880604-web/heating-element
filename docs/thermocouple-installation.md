# Thermocouple installation and accessory cases

The English selection examples use the existing product pages and inquiry products. The questions below extend each page’s original decision. The two trial rows compare installation records or hypothetical design choices. An example is not a rating, recommendation to modify equipment or a completed customer order.

## Catalog audit

| Historical page | Accepted use | Limits of the evidence |
| --- | --- | --- |
| [Spring bayonet](https://www.basstor.com/thermocouple/spring-bayonet-temperature-sensor.html) and [adjustable Type J](https://www.basstor.com/thermocouple/spring-adjustable-thermocouple-type-j.html) | M12 × 1.5 and a nominal 5 mm by 30 mm tip identify a catalog example. | No spring travel, locking pin position or preload inferred. |
| [Pipe clamp](https://www.basstor.com/thermocouple/pipe-surface-type-k-thermocouple-clamp.html) | The 1.5 m lead is a useful route check. | Coil diameter and element temperature were excluded as limits for the installed clamp. |
| [Ceramic protection tube](https://www.basstor.com/thermocouple/flange-r-s-b-k-type-corundum-platinum-rhodium.html) | The OD column identifies a 16 mm ceramic tube. | The trial support diameter is independent. No generic 2500 °C claim, response time or pressure rating carried over. |
| [Type K wire](https://www.basstor.com/high-temperature-cable/k-type-thermocouple-wire.html) | A 100 m roll illustrates usable length and trim. | No implied KX grade, guaranteed resistance per meter, tolerance or availability. |
| [Type S cable](https://www.basstor.com/high-temperature-cable/thermocouple-cable-type-s.html) | Excluded the conductor specification. | The conductor row naming Chromel and Alumel conflicts with the title. Use the compensating designation and the cable certificate. |
| [Threaded probe](https://www.basstor.com/thermocouple/j-type-thermocouple-m6-screw.html) and [flanged probe](https://www.basstor.com/thermocouple/flanged-thermocouple.html) | Require separate process interface drawings. | Conflicting pitch entries and a threaded table without flange dimensions cannot establish interchangeability. |
| [Surface probe](https://www.basstor.com/thermocouple/surface-thermocouple.html), [MI probe](https://www.basstor.com/thermocouple/mineral-insulated-thermocouple.html) and [armored probe](https://www.basstor.com/thermocouple/armored-thermocouple.html) | Verify sensing location and construction from the drawing. | Mixed RTD and thermocouple records cannot establish patch dimensions, allowable bending or flex life. |
| [Plug and socket](https://www.basstor.com/thermocouple/thermocouple-connector-male-and-female.html) | Identify each half separately. | Generic material options cannot establish contact alloys, polarization or an assembled temperature rating. |

## Independent checks

See each record’s source link in [the selection data](../src/thermocouple-installation.mjs). The external references describe the component or method. Local trial dimensions, tolerances, temperature histories and acceptance thresholds remain illustrative.

- Use the installed seating face, locked pin plane or contact location as the measurement origin. In a spring assembly subtract installed span from free reach. For a formed sheath sum tangent lengths and arc lengths along the centerline.
- Subtract both radial layers for a lined hole or insulated pipe. Check a flat shoe on a cylindrical surface using the sagitta at the junction. Treat these as geometry checks only.
- Apply absolute error bounds conservatively to the difference between two checks. A nonzero change alone does not isolate the sensor from the rest of the loop.
- The [IEC 60584-3 scope](https://webstore.iec.ch/en/publication/63754) covers extension and compensating cables. The SCA example uses the [Yamari table](https://yamari.co.jp/english/knowledge/symbols-for-types-of-compensating-lead-wires) for the contact range. A jacket rating cannot replace that range.
- For a Type K PCB example use the [ITS-90 reference](https://its90.nist.gov/downloadFiles/type_k.tab.txt) at 200 °C, the common transition temperature and the compensation sensor. Compare the corrected EMF against the interval corresponding to one displayed temperature count.
- [Omega MPJ](https://assets.dwyeromega.com/spec/MPJ.pdf) dimensions apply to separate openings in the specified product series. The outer envelope is not a cutout template.

Run `node --test test/thermocouple-installation.test.mjs` for arithmetic and product mapping, then `node --test` and `SITE_URL=https://heatthermo.com npm run build` for the complete site.
