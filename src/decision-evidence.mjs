// Match the existing question by its stable fragment. The numbers in these
// follow-up checks use the page example, independent of any edited form inputs.
export const decisionEvidence = new Map([
  ['oven-element-heated-length', [
    'At fixed diameter and power, the surface load ratio is the old heated length divided by the new one. Here 2,400 ÷ 2,000 = 1.20, a 20% increase. Compare the start and end of each hot section with the oven baffles. ',
    ['Tempco’s tubular heater guide', 'https://www.tempco.com/wp-content/uploads/Resources/10-Tubular-Resources/TubularWattDnsty.pdf'],
    ' describes the sheath area used for this comparison.',
  ]],
  ['radiator-hot-clearance', [
    'If the seal seats the rod another 1 mm toward the divider, the example’s 4.48 mm hot gap falls to 3.48 mm. Use the compressed seal position on the replacement drawing. ',
    ['OpenStax on linear expansion', 'https://openstax.org/books/college-physics-2e/pages/13-2-thermal-expansion-of-solids-and-liquids'],
    ' explains the free expansion model. A restrained rod needs a separate mechanical check.',
  ]],
  ['cast-in-heater-tooling-mass', [
    'Doubling the allowed warm-up to 30 minutes halves the average sensible heat demand to about 0.73 kW for this assembly. Heat lost during the longer interval must be estimated separately. ',
    ['OpenStax heat balance equations', 'https://openstax.org/books/university-physics-volume-2/pages/1-key-equations'],
    ' give the basis for adding the heat stored in each mass.',
  ]],
  ['threaded-head-clearance', [
    'In the example, a 42 mm obstruction radius and 2 mm allowance leave 40 mm for the rotating envelope. Include any gland that must rotate with the head. A smaller head alone may leave the same interference. ',
    ['ASME Y14.5', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing'],
    ' covers datum references for the drawing. The installation allowance comes from the equipment layout.',
  ]],
  ['handheld-probe-meter-match', [
    'At 100 °C with a 0 °C reference, the nominal outputs are 4.096 mV for K and 4.279 mV for T. The 0.183 mV difference exists even with perfect contacts. Check the meter menu before ordering the replacement. ',
    ['NIST Type K table', 'https://its90.nist.gov/downloadFiles/type_k.tab.txt'], ' and ', ['NIST Type T table', 'https://its90.nist.gov/downloadFiles/type_t.tab.txt'],
    ' give the nominal values. Probe tolerance and meter error are separate.',
  ]],
  ['flanged-thermocouple-insert-depth', [
    'The example’s 289 mm is a seated distance. Ask where the supplier measures the free insert length and how much spring travel remains at both tolerance limits. Adding extra length twice can bottom out the spring. ',
    ['WIKA’s TC10-A data sheet', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6501_en_co.pdf'],
    ' illustrates how thermowell engagement and insert dimensions interact for one design.',
  ]],
  ['assembly-approval-review', [
    'For a US installation, match the area classification and ignition hazard to the equipment approval. Record the certificate or listing reference for the revised assembly. If the adapter or transmitter is outside the documented configuration, stop the substitution pending review. ',
    ['OSHA 1910.307(c)', 'https://www.osha.gov/laws-regs/regulations/standardnumber/1910/1910.307'],
    ' sets out US equipment suitability requirements. Apply the site’s governing rules in other jurisdictions.',
  ]],
  ['autoclave-feedthrough-reach', [
    'A cable long enough in total can still be too short inside a fixed gland. In this example, a 1.1 m internal leg misses the required route by 100 mm. Measure both sides with the validation fixture installed. ',
    ['Health Canada’s moist heat validation guide', 'https://www.canada.ca/en/health-canada/services/drugs-health-products/compliance-enforcement/good-manufacturing-practices/guidance-documents/guide-validation-terminal-sterilization-process-drugs-gui-0074/process-validation-sterilization-moist-heat.html'],
    ' addresses probe placement during heat distribution and penetration studies for drug sterilization.',
  ]],
  ['type-c-atmosphere-cycle', [
    'For a Type C probe, use the cycle log to align the first air admission with the junction temperature at that instant. If the log only gives the peak furnace setting and final unloading temperature, it leaves the exposure during venting unknown. ',
    ['Omega’s T5R/T3R data sheet', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/T5R_T3R.pdf'],
    ' describes tungsten–rhenium use in controlled atmospheres. Verify the vent sequence for the actual assembly.',
  ]],
  ['threaded-rtd-sensitive-zone', [
    'A 2 mm increase in reach would bring the upstream edge of the sensing element just flush with the port in this example. A recessed element or thicker seal uses up that gain. Allow for stem conduction as well. ',
    ['Fluke’s probe selection guide', 'https://www.fluke.com/en-us/learn/blog/temperature-calibration/industrial-temperature-readout-and-probe-selection-guide'],
    ' relates minimum immersion to probe diameter and sensing element length.',
  ]],
  ['identify-thermocouple-accessory', [
    'For a damaged cabinet socket, photograph the mounting face and measure the panel cutout, panel thickness and rear clearance. Keep the mating plug’s alloy code in the order so a mechanically similar socket does not introduce a wrong metal pair. ',
    ['Omega’s MPJ panel jack specifications', 'https://www.dwyeromega.com/en-us/miniature-thermocouple-panel-jack-connectors/p/MPJ'],
    ' illustrate the difference between a plug interface and a panel mounting requirement.',
  ]],
  ['vacuum-feedthrough-pin-view', [
    'For one channel, trace the positive pin from its numbered vacuum-side contact to the air-side harness terminal. Repeat for the negative leg. Mark both viewing directions on the sketch before comparing connector drawings. ',
    ['Accu-Glass thermocouple feedthrough catalog', 'https://www.accuglassproducts.com/sites/default/files/catalog/subminiature_d_thermocouple.pdf'],
    ' shows an example with thermocouple and power contacts. Use the pin map supplied for your part.',
  ]],
  ['connector-pair-survey', [
    'For the two worn panel sockets in this example, the order is 2 female jacks and 0 plugs if both cable ends pass inspection. Confirm the cutout and alloy code on the installed jacks before specifying a mating series. ',
    ['Omega MPJ series', 'https://www.dwyeromega.com/en-us/miniature-thermocouple-panel-jack-connectors/p/MPJ'],
    ' shows miniature jack choices by thermocouple type.',
  ]],
  ['defrost-heater-batch-order', [
    'If the 24 units each need a left and a right coil element, allocating two spares to each side changes the 52-piece line into 26 left and 26 right. Keep the 26 pan heaters on their own line. ',
    ['Heatcraft’s LUC-HD technical guide', 'https://magna.heatcraftrpd.com/dA/7cde283419/technicalBulletins/LUC_HD_MAGNA.pdf'],
    ' lists coil and drain pan defrost heaters separately by part number and voltage.',
  ]],
  ['conduit-bend-coverage', [
    'With 300 mm of active coverage, this bend has 4.38 mm left over. A centered pattern leaves about 2.19 mm per end. A 3 mm shift would leave one end short even though the total length looks adequate. ',
    ['OpenStax on arc length', 'https://openstax.org/books/algebra-and-trigonometry-2e/pages/7-1-angles'],
    ' defines the radius and angle relation. Use the approved bend geometry for your conduit.',
  ]],
  ['radiant-zone-shadow', [
    'For the example rack, the emitter would have to be 4.6 m high just for the center ray to graze the top. That still leaves part of a finite emitter hidden. Check the full emitter outline and approved mounting limits before proposing relocation. ',
    ['Ceramicx on radiant heat transfer', 'https://www.ceramicx.com/why-infrared/heat-transfer/types-of-heat-transfer'],
    ' explains how the visible fraction of the source affects the energy reaching the target.',
  ]],
  ['process-gas-reference-flow', [
    'Using the normalized number directly for inlet velocity would overstate it by about 2.67 times at 300 kPa absolute. Confirm that the flowmeter and heater supplier use the same reference pressure and temperature. ',
    ['NASA Glenn’s equation of state', 'https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/equation-of-state/'],
    ' gives the ideal gas relation. Use a real-gas property model when compressibility changes appreciably.',
  ]],
  ['panel-thermometer-depth', [
    'A right-angle connector that saves 6 mm in depth would turn the example’s 4 mm interference into 2 mm of nominal clearance if the cable allowance stays the same. Check its lateral sweep and unplugging space against the adjacent module. ',
    ['ASME Y14.5', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing'],
    ' describes the use of common datums. Measure cabinet depth and instrument projection from the same installed face.',
  ]],
  ['shelf-temperature-spread', [
    'An offset of +0.1 K would bring the example’s shelf readings to 36.4 and 37.6 °C, still outside both limits. Repeat the map with the same shelf loading over a full control cycle to separate position differences from cycling. ',
    ['PTB’s DKD-R 5-7 chamber calibration guideline', 'https://oar.ptb.de/files/download/681c53fc53218de84f08e974'],
    ' treats spatial inhomogeneity and temporal instability separately.',
  ]],
  ['exhaust-channel-comparison', [
    'If the center reading falls from 515 to 505 °C while its neighbors stay at 498 and 502 °C, the local excess falls from 15 to 5 K. Match the channel numbers to their physical positions before interpreting that change. ',
    ['GE Vernova’s exhaust spread monitoring description', 'https://www.gevernova.com/gas-power/services/gas-turbines/upgrades/modified-exhaust-spread-algorithm'],
    ' illustrates how turbine-specific logic uses adjacency. The local mean here supplies no trip threshold.',
  ]],
  ['runoff-timing', [
    'If runoff ends at minute 15 instead of 19, the heater covers all 10 minutes of runoff in this example. Persistent ice would then warrant checking the outlet slope, cold spots and actual pan temperature. ',
    ['Danfoss ERC 21X controller guide', 'https://assets.danfoss.com/documents/latest/526526/BC194286421698en-001101.pdf'],
    ' defines the d06 drip-off delay before compressor restart. Record the pan heater current independently of that setting.',
  ]],
  ['seal-pulse-energy', [
    'At one seal every two seconds, the same 240 J pulse averages 120 W, twice the four-second value. Compare jaw temperature immediately before each pulse at both rates before changing the ribbon. ',
    ['OpenStax on electric power and energy', 'https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy'],
    ' explains the distinction between energy and its rate of delivery.',
  ]],
  ['heat-gun-air-rise', [
    'At 400 L/min with the same density and useful heat input, the example’s bulk rise reaches 125 K. This estimate cannot predict the cutout temperature. Have the airflow restriction investigated before replacing the core and keep thermal protection in service. ',
    ['Tempco’s air heater selection guidance', 'https://www.tempco.com/Products/Electric-Heaters-and-Elements/Process-Heaters/Duct-Heaters.htm'],
    ' relates air velocity to element loading. Use the tool maker’s limits for the specific core.',
  ]],
  ['hot-zone-support-travel', [
    'A 4 mm forward allowance leaves only 0.4 mm after the calculated 3.6 mm relative movement. Include the slot position tolerance and verify the reverse travel during cooldown. Check that an expansion value quoted as a percentage has already been integrated over temperature. ',
    ['OpenStax on thermal expansion', 'https://openstax.org/books/college-physics-2e/pages/13-2-thermal-expansion-of-solids-and-liquids'],
    ' explains free linear growth for a temperature change.',
  ]],
  ['lining-junction-projection', [
    'The example loses 15 mm of junction projection. Restoring that projection with an 8 mm setback requires 195 mm of reach. This exceeds the example’s 190 mm limit by 5 mm. Review the mount and junction design before ordering a longer probe. ',
    ['ASME Y14.5', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing'],
    ' covers datum references for comparing drawings. Temperature agreement still needs a furnace check.',
  ]],
  ['fan-sweep-clearance', [
    'The 2.7 mm gap assumes the stated movements already cover the relevant extremes. If a further 0.6 mm bracket tolerance moves the tube toward the blades, the calculated gap falls to 2.1 mm. Compare that result with the appliance maker’s required separation. ',
    ['ASME Y14.5', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing'],
    ' provides the drawing framework for locating both parts from a common reference.',
  ]],
  ['dryer-branch-power', [
    'At 240 V the healthy pair draws 10 A + 6.67 A. A full-stage reading near 10 A is consistent with the 36 Ω path being inactive. A qualified technician should distinguish an open branch from an uncommanded stage using the appliance wiring diagram. ',
    ['OpenStax on electrical power', 'https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy'],
    ' gives the resistive load equations used here.',
  ]],
  ['hot-plate-replacement-hole-layout', [
    'For the illustrated 4 mm shift, a round hole with only 2 mm of diameter clearance over its fastener allows just 1 mm of radial movement. With the plate edges fixed, the fit is still short by 3 mm. Check both axes before proposing a change. ',
    ['ASME Y14.5', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing'],
    ' covers datum and position controls. The clearance values here are hypothetical.',
  ]],
  ['soleplate-channel-web', [
    'Keeping the center depth at 9 mm but reducing the channel depth to 3 mm would leave 1.6 mm of metal after a 0.4 mm shift toward the channel. Check the effect on steam passage area before changing the cut. Confirm material thickness at the closest section on the finished casting. ',
    ['ASME Y14.5', 'https://www.asme.org/codes-standards/find-codes-standards/y14-5-dimensioning-tolerancing'],
    ' covers dimensional references. The appliance design must supply the minimum acceptable web.',
  ]],
  ['retort-sample-time', [
    'The example’s reference rises 0.2 °C per second. A 1 s clock mismatch alone can account for the remaining 0.2 °C difference during that ramp. Compare a stable hold as well and retain the original time stamps. ',
    ['The CFIA heat penetration study guidance', 'https://inspection.canada.ca/en/food-safety-industry/packing-food/heat-penetration-studies'],
    ' describes sensor placement and recording for studies. Interpolation here is a diagnostic check only.',
  ]],
  ['kx-cable-shield-at-connector', [
    'On the cable schedule, mark three paths separately for the two conductors and the screen. A connector can have two signal pins plus a separate grounding strap. Verify the mating half too before concluding that the screen stops at the joint. ',
    ['Omega’s HGST connector', 'https://www.dwyeromega.com/en-us/low-noise-standard-size-thermocouple-connectors/p/HGST'],
    ' illustrates a strap arrangement. Follow the instrument grounding plan for the actual installation.',
  ]],
  ['immersion-thermocouple-level-window', [
    'Suppose the process requires 30 mm of junction immersion and 10 mm of dry clearance. The example permits at most 15 mm of upward travel for immersion but needs at least 20 mm for dryness. The 5 mm conflict calls for a different transition position or probe construction. ',
    ['Fluke’s probe selection guide', 'https://www.fluke.com/en-us/learn/blog/temperature-calibration/industrial-temperature-readout-and-probe-selection-guide'],
    ' explains why the required immersion depends on the probe design.',
  ]],
  ['type-e-extension-wire-red-white', [
    'Document one channel end to end. For a confirmed ANSI Type E to IEC EX transition, record red to white on the negative path and purple to violet on the positive path. If a service splice changes core colors, verify both segments against their own markings. ',
    ['Omega’s ANSI and IEC color chart', 'https://assets.omega.com/landing-pages/colorcodes/tc_colorcodes.pdf'],
    ' shows the two conventions side by side.',
  ]],
  ['armor-travel-coverage', [
    'A 420 mm sleeve starting at 80 mm reaches 500 mm, leaving 10 mm beyond the required end at 490 mm. Check whether the added sleeve pushes the first flexible bend into a clamp at the opposite travel limit. ',
    ['igus cable carrier guidance', 'https://www.igus.com/cable-carriers/resources/energy-chains-designing-filing-com'],
    ' explains how bend radius and strain relief affect a moving cable. Verify the armored assembly’s own flex rating.',
  ]],
  ['uhv-pressure-rise', [
    'Repeat the measurement over a second equal interval without changing the isolated volume or temperature. A rise of 1.5 µPa in 600 s instead of 3 µPa would halve the calculated gas load to 5 × 10⁻¹⁰ mbar·L/s. Compare the trend with a blanked port before isolating the feedthrough for leak testing. ',
    ['Leybold’s pressure rise test guide', 'https://www.leybold.com/content/leybold/en-us/knowledge/vacuum-fundamentals/leak-detection/pressure-rise-and-drop-tests.html'],
    ' explains how gas release can affect the pressure trace.',
  ]],
  ['runner-card-loading', [
    'For the six zones above, divide the combined 4,800 W by 230 V before rounding. Multiplying six rounded display values gives 20.88 A instead of 20.87 A. Use the unrounded current and actual phase assignments when checking the shared feed. ',
    ['OpenStax on electrical power', 'https://openstax.org/books/college-physics-2e/pages/20-4-electric-power-and-energy'],
    ' gives the resistive load relationship at full conduction. The controller manual governs card and supply limits.',
  ]],
  ['spa-heat-window', [
    'For a slow warm-up complaint, confirm the supply configuration against the heater code. Gecko lists the remote 0613-421009 assembly at 4 kW on 240 V and 1 kW on 120 V. At the lower rating, the same ideal heating task takes four times as long before losses. ',
    ['Gecko’s North American aftermarket catalogue', 'https://geckoalliance.com/wp-content/uploads/2024/02/Catalogue_Aftermarket_NA_2024_EN.pdf'],
    ' lists the two ratings for this assembly. Verify the installed control pack and its wiring diagram before comparing heater output.',
  ]],
]);
