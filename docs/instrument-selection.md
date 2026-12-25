# Industrial thermometer selection examples

The six English product pages share the example format in `src/instrument-selection.mjs`. Each source link sits next to its example. These are named catalog comparisons and hypothetical installations. No equivalent complete instrument was established from the legacy Basstor probe, PID controller or refrigerator thermostat listings. Do not transfer component ratings to these instruments.

## Infrared target coverage

The Fluke 62 MAX+ optical diagram gives an 85 mm spot at 900 mm, defined at 90% energy. The 12:1 approximation gives 75 mm. For a flat 90 mm target normal to the viewing axis and 5 mm aiming displacement, the near-edge margin is (90 − spot) / 2 − 5 mm. Background radiation can still affect a reading with positive margin. Use the chart at the measured distance and reset its value when changing distance or optics.

## Digital temperature range

Use the Reotemp DT TRC-0420 standard Celsius specification with 0.40 °C fixed error plus 0.2% of the absolute reading. Choose the largest magnitude in the required interval. Code 2 spans −50 to 200 °C at 0.1 °C resolution. Code 4 spans −200 to 600 °C at 1 °C resolution. Range coverage alone cannot establish suitability. The 0.50 °C budget and cleaning cycle are illustrative.

## Panel clearance

ASME Y14.5 provides drawing and tolerancing context. Every dimension in this example is assumed. Reference the cabinet, meter and plug to consistent surfaces. Minimum clearance is the shallowest available depth less the largest body projection, additional plug projection and cable envelope. Check access for removal separately.

## Reference correction

The Global ACI decision rule guidance explains guard bands. This example assumes a documented inclusive acceptance rule with a guard band equal to the expanded uncertainty of the whole comparison. Add the signed correction once. Compare the absolute difference from the corrected reference plus uncertainty to the tolerance half-width using integer millidegrees. A negative margin calls for review under the agreed rule. It does not prove nonconformity.

## Remote digital connection

Reotemp DTR TRC-0420 codes 010 and 240 give a 10 ft connection and 24 in stem. Convert using exactly 304.8 mm/ft and 25.4 mm/in. The cable path, service allowance and minimum reach are assumed. Check each independently and confirm the insertion limit and permissible cable arrangement with the supplier.

## Gas actuated dial

WIKA TM 73.01 gives a 20 m maximum length and 30 mm minimum bend radius for the F73 spiral sleeve with PVC coating. Both example paths exceed 15 m, requiring confirmation of the minimum insertion length. These limits depend on the selected construction. Use the thermometer calculator independently of the capillary thermostat tool.
