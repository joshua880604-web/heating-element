# RTD selection examples

The English RTD directory has 13 routes, including the Pt100 family page. The RTD transmitter and calibrator retain their existing controls routes. Each comparison extends the decision on that page. The wiring guide keeps the general connection diagrams, and the chart keeps the resistance tables. All 15 selection examples and their linked method sources are in [rtd-selection.mjs](../src/rtd-selection.mjs).

## Legacy data screened

* The Basstor [three-wire](https://www.basstor.com/thermocouple/3-wire-rtd-temperature-sensor-pt100.html) and [four-wire](https://www.basstor.com/thermocouple/4-wire-pt100-temperature-sensor.html) tables both list a 4 × 30 mm Pt100. Use this as a candidate envelope. Confirm the shoulder datum, pitch and active zone on the order drawing. The 1 mm seal and 10 mm zone are trial inputs.
* Both [motor bearing](https://www.basstor.com/thermocouple/bearing-temperature-sensor-pt100.html) and [bearing sensor](https://www.basstor.com/thermocouple/bearing-temperature-sensor.html) tables list Ø10 × 50 mm and M16 × 1.5. Thread advance assumes a single start and direct axial motion. The starting projection is hypothetical. A case dimension cannot establish spring load, operating clearance or travel.
* Exclude the nominal Pt1000 model from [this table](https://www.basstor.com/thermocouple/pt1000-rtd-sensor.html) because its model row says Pt100. Exclude the [conflicting thread size](https://www.basstor.com/thermocouple/m6-thread-pt100-rtd-temperature-sensor.html), blanket temperature ranges and fixed ±1 or ±2 °C labels. No approval, production tolerance or performance claim follows from these examples.

## Technical checks

* [TI SBAA275](https://www.ti.com/lit/an/sbaa275/sbaa275.pdf) supplies the nominal curve and wiring principles. For Pt1000, compute R(t + Δt) − R(t) using the IEC 60751 coefficients at both endpoints. C is −4.183 × 10⁻¹² below zero and zero elsewhere. The nominal curve interval is distinct from the rated assembly interval. The cable check counts both leads and one total contact allowance. Compare before rounding, then round the displayed available length down to whole millimeters. The 9 m comparison holds cable resistance constant to isolate sensor slope.
* The three-wire connector comparison uses simple subtraction near zero. The duplex comparison applies the Class A expression at 150 °C within [TR10-A](https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6001_en_co.pdf) limits. The 0.30 °C alarm is illustrative.
* [Vishay PTS](https://www.vishay.com/docs/28762/pts.pdf) current values apply only to the 1206 example. Use I²R at 0 °C. In the separate wire-wound example, doubling excitation gives a fourfold rise under the stated model. The worst-case bound for extrapolating the zero-current reading is (4 + 1) × 0.010 / 3 K. Recheck settling and drift.
* Spring travel, threaded projection, flange span and surface mounting comparisons use hypothetical installed dimensions or readings. The TR21-A insert relation and TR33 connector and neck limits apply only to the versions identified on the pages. Recheck the applicable drawing, assembly materials and operating limits.
* The linear transmitter comparison converts a current deviation using the configured span divided by 16 mA. The Fluke 712B example uses Figure 9 for simulation. The resistance values are theoretical circuit values, independent of the calibrator display resolution.

Run `node --test` and build with `SITE_URL=https://heatthermo.com npm run build`. The RTD selection tests verify each calculator association, both preset results, the displayed cable limits on re-entry and the seven static comparisons.
