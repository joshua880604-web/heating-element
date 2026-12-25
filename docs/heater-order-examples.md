# Heater ordering examples

Reviewed 2026-12-25 against `5a27871`. These examples belong to four existing English URLs. Keep the comparison visible without JavaScript. The two buttons per page load illustrative inputs into the existing calculator. The RFQ preview identifies unchanged examples. Confirm every application against a drawing and the current rating.

| Primary decision | Historical catalog data used | Assumptions used only for comparison |
| --- | --- | --- |
| Cartridge heater bore fit | [10 × 100 mm at 220 V](https://www.basstor.com/heating-elements/10mm-x-100mm-cartridge-heater-220-volt.html) and [6 × 47.5 mm at 120 W](https://www.basstor.com/heating-elements/6mmx47-5mm-heater-cartridge-120w.html) are separate records. | Measured body and bore limits. A deeper constriction changes the sign of the minimum clearance. |
| Tubular heater active length | [Straight heater](https://www.basstor.com/tubular-heater/straight-tubular-heater.html), first 220 V, 800 W, Ø12 mm, 800 mm row. The source describes a finned construction. | Assume the drawing confirms 800 mm of sheath. Use the cylinder under the fins, 40 or 60 mm unheated at each end and a hypothetical limit of 3 W/cm². |
| Finned tubular heater cleaning clearance | [Air heater](https://www.basstor.com/tubular-heater/tubular-air-finned-heater-element.html), U row at 220 V and 2 kW, tube Ø12 mm, M18, listed overall 500 mm. Compare the endpoints of the stated 4–5 turns per inch. | Axial fin thickness and deposits on both faces. The calculation only predicts geometry. |
| Immersion heater batch time | [Electric immersion heater](https://www.basstor.com/tubular-heater/electric-immersion-heater.html), 220 V rows at 6 kW and 9 kW with tube lengths of 250 and 300 mm. | Fully mixed 120 kg water batch, 20 to 70 °C, vessel capacity 20 kJ/K, average loss 0.6 kW and full transfer of rated input before tank losses. |

The engineering references in the page sections cover measurement and selection methods. They do not certify these parts. Keep the following out of production claims until confirmed.

- Cartridge diameter, resistance and wattage tolerances and electrical acceptance thresholds repeated across models without inspection conditions.
- Shifted labels in oven and U-shaped tables, and unverified allowable heat loads.
- Fin outside diameter inferred from tube diameter, thread pitch inferred from M18 or a cooling rating inferred from turn count.
- Tank connection standards inferred from DN dimensions, actual insertion inferred from tube length and phase inferred from voltage.

Run `node --test test/heater-order-examples.test.mjs` to compare the presets and displayed results with independent calculations. After a production build check the catalog shortcut, both presets, return link, clear and reset behavior and the product and estimate in the quote preview.
