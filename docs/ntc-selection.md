# NTC probe replacement and testing

The existing English probe page owns the purchasing decision at the controller terminals. The guide owns identification, electrical tests and the divider model. The calculator directory links to the guide. No separate routes for resistance values, sealing styles or PTC sensors are required.

## Source review

* [Basstor printer NTC](https://www.basstor.com/ds18b20/ntc-sensor.html) explicitly identifies 100 kΩ at 25 °C and B25/50 of 3950 K. Use those two numbers for an identification example. Neither an assembly rating nor a tolerance at printing temperature follows from this pair.
* The [legacy HVAC listing](https://www.basstor.com/showroom/Straight-Tubular-Metal-or-Plastic-House-Ntc-Thermistor-Sensor-for-HVAC.html) mixes probe and powered interface details. Exclude its IP codes, dimensions, voltage, stated accuracy and temperature limits. The threaded port dimensions are illustrative. Ask which seals and cable entries were included in immersion testing.
* [Vishay 29049](https://www.vishay.com/docs/29049/ntcle100.pdf) lists 10 kΩ for the 103 option, B25/85 of 3977 K and 2% R25 tolerance for G. Its nominal curve has 39 rows from −40 to 150 °C. The last five points are above the continuous zero-power limit. The 85 °C controller and harness windows are hypothetical, independent of the element table.
* [Murata NTC characteristics](https://www.murata.com/en-us/products/thermistor/ntc/overview/basic/characteristic) explains interval beta and thermal dissipation. The 2 mW/K factor and 0.20 K allowance are examples. Use the actual mounting and medium. The divider ignores input loading and assumes steady DC with resistance fixed at the initial test point. Peak power follows from (Rfixed + Rntc)² ≥ 4 Rfixed Rntc.
* [TDK limit sensors](https://product.tdk.com/en/techlibrary/applicationnote/howto_limt-sensor.html) describes the steep PTC transition. Protection settings depend on the relay and sensor chain. No trip value is inferred from an NTC curve.

## Reproduction

Run `node --test` and `SITE_URL=https://heatthermo.com npm run build`. Verify both harness examples, the four guide calculators and the inquiry preview. The calculated 50 °C to 25 °C ratio for constant beta 3950 K is exp(−3950 × 25 / (298.15 × 323.15)). Keep the full result until display.
