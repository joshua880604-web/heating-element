// Illustrative follow-up cases for the existing decision tables. Tie each
// example to its product and opening question so a new topic needs review.
const nist = type => [`NIST Type ${type} table`, `https://its90.nist.gov/downloadFiles/type_${type.toLowerCase()}.tab.txt`];

export const workedCases = new Map([
  ['thermocouples', {
    anchor: 'thermocouple-replacement-signal-path', title: 'Allow for the local gradient',
    text: 'If the temperature rises by 2 °C per millimetre of insertion over those last 10 mm, the shallower junction would read about 20 °C lower. Compare profiles at the same load before applying a fixed correction. The gradient can change with throughput.',
  }],
  ['surface-mount-thermocouple', {
    anchor: 'stationary-surface-mount-choice', title: 'Check the drawing from the bolt center',
    text: 'If the sensing spot is 25 mm away and the contact center reaches only 18 mm in that direction, the pickup misses by 7 mm. A larger mounting hole does not extend its reach. Mark both centers on the same view.',
  }],
  ['handheld-thermocouple-probes', {
    anchor: 'handheld-probe-meter-match', title: 'Separate meter selection from probe contact',
    text: 'At 100 °C with a 0 °C reference, the nominal signals are 4.096 mV for Type K and 4.279 mV for Type T. Check the selected input with the corresponding simulator setting, then compare contact methods using the same probe type.',
    sources: [nist('K'), nist('T')],
  }],
  ['flanged-thermocouple', {
    anchor: 'flanged-thermocouple-insert-depth', title: 'Check the top seat revision',
    text: 'If a new support raises the seat from 45 to 51 mm above the flange, the required seated reach rises from 289 to 295 mm. With the same free insert length, that removes 6 mm of spring compression. Verify minimum preload at the deepest tolerance.',
  }],
  ['explosion-proof-thermocouples', {
    anchor: 'assembly-approval-review', title: 'Review the proposed assembly',
    text: 'Ask for the certificate schedule and drawing revision covering the adapter, entry and transmitter together. Match any special conditions of use to the site. Hold the substitution if the file only identifies the empty head.',
  }],
  ['thin-film-rtd-elements', {
    anchor: 'thin-film-rtd-excitation-power', title: 'Check a pulsed input',
    text: 'At 0.5 mA a nominal 1,000 Ω element dissipates 0.25 mW while energized. At 20% duty with zero off-current the average is 0.05 mW. Compare pulse length with the mounted element’s thermal response before estimating the temperature at the sampling instant.',
  }],
  ['dual-element-rtd-probes', {
    anchor: 'duplex-pt100-channel-agreement', title: 'Set two acceptance criteria',
    text: 'With the two elements at opposite Class A limits in this example, the separation reaches 100.35 − 99.65 = 0.70 °C. If a 0.20 °C mismatch would trigger an alarm, specify pair matching at the alarm temperature as well as individual accuracy.',
  }],
  ['bearing-rtd-probes', {
    anchor: 'bearing-rtd-pocket-depth', title: 'Can a different free length solve it?',
    text: 'The deepest pocket requires at least 31.5 + 1 = 32.5 mm of free reach. The shallowest allows at most 29.5 + 3 = 32.5 mm. That leaves no tolerance for the free length. Review the spring travel or pocket variation before ordering.',
  }],
  ['sensor-accessories', {
    anchor: 'identify-thermocouple-accessory', title: 'Check the mounting side',
    text: 'For an illustrative 2 mm door with a 1.5 mm backing plate, the jack must accommodate a 3.5 mm stack if both layers are clamped. A retainer rated for a 3 mm maximum would fall short even with the correct cutout.',
  }],
  ['thermocouple-feedthroughs', {
    anchor: 'vacuum-feedthrough-pin-view', title: 'Trace one channel end to end',
    text: 'Suppose the approved schedule maps air contacts 1 and 2 to vacuum contacts 4 and 3 respectively. Mark the positive conductor 1 → 4 and the negative 2 → 3 if 1 is positive. Confirm those paths against the isolated assembly before copying the schedule to other channels.',
  }],
  ['thermocouple-terminal-blocks', {
    anchor: 'thermocouple-block-gradient', title: 'Estimate a missing Type K segment',
    text: 'If both legs change to copper at 50 °C and compensation occurs at 35 °C, the missing voltage is about 2.023 − 1.407 = 0.616 mV. The compensated signal reads low. This assumes equal transition temperatures within each pair. A jumper in only one leg requires its own material path.',
    sources: [nist('K')],
  }],
  ['high-temperature-lead-wire', {
    anchor: 'heater-lead-terminal-temperature', title: 'Compare two crimps at 8 A',
    text: 'A 2 mΩ joint dissipates 8² × 0.002 = 0.128 W. At 10 mΩ the same joint dissipates 0.64 W. Investigate the termination and crimp specification when only one joint runs hot. These losses alone cannot predict the sleeve temperature.',
  }],
  ['wireless-thermocouple-systems', {
    anchor: 'wireless-thermocouple-short-excursion', title: 'Budget the alarm delay',
    text: 'With a 5 s sample interval, 2 s for evaluation and up to 15 s for delivery, notification can take 22 s even before probe lag. A 20 s event could end first. Verify the alarm path separately from the stored trace.',
  }],
  ['temperature-calibration-baths', {
    anchor: 'calibration-bath-probe-alignment', title: 'Check both sensing spans',
    text: 'If the loaded uniform zone extends from 75 to 105 mm below the liquid surface, a 40 mm sensing length centered at 90 mm spans 70 to 110 mm. It extends 5 mm beyond each boundary. Use a wider verified zone or a shorter active length.',
  }],
  ['retractable-melt-bolt-thermocouples', {
    anchor: 'melt-bolt-seat-to-channel', title: 'Translate projection into travel',
    text: 'For a requested 2 mm projection, the tip must reach 32 mm from the seat. Starting at 27 mm requires 5 mm of travel. If the actual seat moves 1 mm farther from the channel, that same setting leaves only 1 mm of projection.',
  }],
  ['self-adhesive-thermocouples', {
    anchor: 'adhesive-thermocouple-junction-offset', title: 'Specify the fixture accuracy',
    text: 'With the junction located to ±1 mm and only 2 mm from center to either target edge, the remaining placement allowance is ±1 mm. A fixture holding ±0.5 mm leaves 0.5 mm of worst-case margin before any thermal movement.',
  }],
  ['reference-thermometers', {
    anchor: 'reference-comparison-guard-band', title: 'Decide how to handle equality',
    text: 'At 0.06 °C expanded uncertainty the sum is 0.24 + 0.06 = 0.30 °C. It meets a ≤ 0.30 °C rule but misses a strict < 0.30 °C rule. Compare unrounded values and record the agreed inequality on the report.',
  }],
  ['hot-plate-heating-elements', {
    anchor: 'hot-plate-replacement-hole-layout', title: 'Check whether the bolts can enter',
    text: 'With the plate fixed against its locating edges, a 6 mm bolt in an 8 mm clearance hole allows only (8 − 6) ÷ 2 = 1 mm of center offset. A 4 mm pattern shift exceeds that by 3 mm even before manufacturing tolerances.',
  }],
  ['tube-skin-thermocouples', {
    anchor: 'tube-skin-contact-clock-position', title: 'Resolve the viewing direction',
    text: 'Reversing the viewing end changes the intended 1 o’clock mark to 11 o’clock on the original view. The shorter arc between them is π × 120 × 60 ÷ 360 ≈ 62.8 mm. Put a viewing arrow on the installation sketch.',
  }],
  ['bare-wire-thermocouples', {
    anchor: 'bare-wire-response-time', title: 'Set a response requirement',
    text: 'For a first-order sensor to complete 90% of a step in 0.50 s, its time constant must be at most 0.50 ÷ ln(10) ≈ 0.217 s. Only the 0.20 s example meets that sensor-only requirement. Allow time for acquisition separately.',
  }],
  ['stranded-thermocouple-wire', {
    anchor: 'stranded-thermocouple-strand-count', title: 'Compare strand constructions',
    text: 'Nineteen 0.12 mm strands provide 19 × π × 0.12² ÷ 4 ≈ 0.215 mm² per leg. That is close to the seven-strand example. Ask whether the terminal accepts the finer strands and verify pull retention on a representative termination.',
  }],
  ['incoloy-tubular-heating-elements', {
    anchor: 'incoloy-heater-replacement-diameter', title: 'Check a fixed mounting envelope',
    text: 'If only 1,100 mm can be active, the 8 mm tube has π × 0.8 × 110 ≈ 276.5 cm² of area. Holding the original average loading would allow about 1,056 W. Flag the 144 W difference for process review before changing the heater.',
  }],
  ['multipair-thermocouple-extension-cable', {
    anchor: 'multipair-cable-duplex-spares', title: 'Count terminal positions too',
    text: 'A 16-pair cable needs 32 signal positions at each end if every conductor is landed individually. A 28-position strip accommodates only 14 pairs. Reserve any required shield terminations separately.',
  }],
  ['type-j-thermocouple-wire', {
    anchor: 'type-j-wire-replacement-fit', title: 'Allow for jacket variation',
    text: 'A proposed 4.1 ± 0.2 mm round jacket spans 3.9 to 4.3 mm. The small end is still 0.1 mm below the example gland minimum. Request the guaranteed finished diameter range before accepting the nominal size.',
  }],
  ['type-k-thermocouple-wire', {
    anchor: 'kx-extension-loop-resistance', title: 'Check a hotter cable route',
    text: 'If the combined resistance rises to 1.6 Ω/m along the full 55 m, the circuit reaches 16 + 55 × 1.6 = 104 Ω. The new length ceiling is 52.5 m. Obtain the hot resistance for both conductors before choosing the gauge.',
  }],
  ['type-n-thermocouple-wire', {
    anchor: 'type-n-probe-existing-cable', title: 'Estimate the wrong-cable signal',
    text: 'Using nominal curves from 25 to 90 °C, Type K adds 3.682 − 1.000 = 2.682 mV. Type N should add 2.480 − 0.659 = 1.821 mV. The excess is 0.861 mV. With a 500 °C tip and ideal compensation, 16.748 + 0.861 = 17.609 mV would indicate about 522.4 °C on Type N. At equal end temperatures the mismatch can disappear. Check the cable before adjusting the input.',
    sources: [nist('K'), nist('N')],
  }],
  ['type-e-thermocouple-wire', {
    anchor: 'type-e-extension-wire-red-white', title: 'Check the sign independently',
    text: 'For a Type E measuring junction at 100 °C and a 0 °C reference, the nominal raw signal is +6.319 mV. Swapping one pair of leads reverses the sign. A near-zero reading with both ends at room temperature cannot settle a polarity dispute.',
    sources: [nist('E')],
  }],
  ['pcb-thermocouple-connectors', {
    anchor: 'pcb-connector-cold-junction-location', title: 'Estimate the channel difference',
    text: 'For a Type K tip at 200 °C, start with 8.138 mV. Subtract the transition voltage and add 1.203 mV for compensation at 30 °C. At 31 °C the result is 8.138 − 1.244 + 1.203 = 8.097 mV (about 199 °C). At 39 °C it is 7.770 mV (about 191 °C). These rounded table estimates assume each contact pair is isothermal. Check the board under load before trimming either channel.',
    sources: [nist('K')],
  }],
  ['cast-barrel-extrusion-heaters', {
    anchor: 'extruder-barrel-zone-sensor-pocket', title: 'A 5 mm shift puts the pocket 3 mm beyond the limit',
    text: 'The new center is 65 mm, so it misses the 60 mm target by 5 mm and exceeds the 62 mm upper limit by 3 mm. Ask for a revised drawing with a 40 mm offset from the upstream edge. Have the manufacturer check wall thickness, depth and separation from the embedded heater and cooling passages. Do not drill an existing casting.',
  }],
  ['thermostatic-silicone-pad-heaters', {
    anchor: 'thermostat-pad-cycle-range', title: 'Check the width of the control band',
    text: 'The required plate band is only 60 − 55 = 5 °C wide. The assumed 8 °C differential already exceeds that by 3 °C at the switch. Shifting the nominal opening point alone cannot fit both thresholds inside the band.',
  }],
  ['high-temperature-thermocouple-connectors', {
    anchor: 'high-temperature-connector-mating-half-and-cable-limits', title: 'Check the local peak',
    text: 'If the installed cable exit reaches 195 °C, a component limited to 180 °C at that location is 15 °C over its limit. A ceramic plug elsewhere leaves that shortfall unchanged. Review a compatible termination or relocate the joint and measure again.',
  }],
]);
