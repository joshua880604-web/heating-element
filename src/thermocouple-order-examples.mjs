// Catalog dimensions and illustrative readings are distinguished in the copy.
// Sources and excluded fields are recorded in docs/thermocouple-order-examples.md.
const nist = ['NIST Monograph 175, ITS-90 thermocouple tables', 'https://doi.org/10.6028/NIST.MONO.175'];
const typeTable = type => [`NIST ITS-90 Type ${type} table (text)`, `https://its90.nist.gov/downloadFiles/type_${type.toLowerCase()}.tab.txt`];

export const thermocoupleOrderExamples = new Map([
  ['thermocouples', {
    title: 'Which bayonet probe belongs on a machine with an unreadable tag?',
    intro: 'Start at the controller. An M12 × 1.5 adapter with a 5 mm diameter, 30 mm long tip appears in both Type K and Type J catalog examples. The fit alone cannot identify the alloy pair.',
    table: [
      ['Candidate', '100 °C tip', '200 °C tip'],
      [['Type K', '/thermocouples/type-k/'], '4.096 mV', '8.138 mV'],
      [['Type J', '/thermocouples/type-j/'], '5.269 mV', '10.779 mV'],
    ],
    caseText: 'These nominal signals assume a 0 °C reference junction. At 200 °C the two outputs differ by 2.641 mV. If the drawing says J but the controller is set to K, check the wiring history and test the disconnected assembly at known temperatures before ordering. A transmitter output cannot be compared directly with this table.',
    next: 'Send the input setting, extension wire markings and a photo of the tip beside the adapter. Mark the seated reach and spring travel separately. Ask for the thermocouple type to be marked on the spare.',
    source: nist,
  }],
  ['type-k', {
    title: 'Will a replacement bayonet probe settle in a 12-second dwell?',
    intro: 'A catalog Type K bayonet tip measures 5 mm across and 30 mm long. Even when a spare fits, contact pressure and junction construction can change the lag. Compare two hypothetical installed tests on the same fixture after an 80 °C step.',
    table: [
      ['Time constant', 'Time to ±2 °C', 'Lag at 12 s'],
      ['5 s', '18.44 s', '7.26 °C'],
      ['3 s', '11.07 s', '1.47 °C'],
    ],
    caseText: 'For a first-order response without dead time, multiply the time constant by ln(80 / 2). Only the 3 s example reaches the target before sampling. A quoted 3 s time to 63.2% of a step applies only under the stated test conditions.',
    next: 'Specify the step, allowed lag and sampling time. Request a response trace with the intended spring compression and contact surface. Check controller filtering separately before changing the tip.',
    source: ['DwyerOmega thermocouple response time', 'https://www.dwyeromega.com/en-us/resources/thermocouples-response-time'],
    tool: 'kResponse',
    presets: [
      ['5 s response constant', {step:80, band:2, tau:5, time:12, candidate:3}],
      ['3 s response constant', {step:80, band:2, tau:3, time:12, candidate:5}],
    ],
  }],
  ['type-j', {
    title: 'Should I reject an M6 probe that reads 9.760 mV at 200 °C?',
    intro: 'Measure the temperature where the Type J leads meet copper. For the same raw meter reading and a verified 200 °C tip, two assumed terminal temperatures lead to different conclusions. Both transitions must be at the same temperature.',
    table: [
      ['Terminals', 'Expected raw', 'Reading minus expected'],
      ['20 °C', '9.760 mV', '≈ 0 µV'],
      ['40 °C', '8.720 mV', '≈ +1040 µV'],
    ],
    caseText: 'Subtract the terminal EMF from the tip EMF. At 20 °C the result agrees to the nearest microvolt. At 40 °C, check the actual terminal temperature, meter mode and extension pair before rejecting the probe. Do not subtract terminal EMF again from a compensated indication.',
    next: 'Record raw mV, both temperatures and the reference uncertainty together. For the screw replacement, verify thread pitch, seating face and projection on the old part. The M6 designation alone leaves those details open.',
    source: typeTable('J'),
    tool: 'jBench',
    presets: [
      ['20 °C terminals', {tip:200, terminal:20, reading:9.760}],
      ['40 °C terminals', {tip:200, terminal:40, reading:9.760}],
    ],
  }],
  ['type-t', {
    title: 'Does a warm freezer reading justify ordering a new probe?',
    intro: 'Move a calibrated reference with the Type T probe and align their sensing points. In this example the reference reads −38.0 °C near the door (A) and −40.0 °C at the center (B). Allow both to stabilize at each position.',
    table: [
      ['Trial', 'Probe at A / B (°C)', 'Error at A / B (°C)'],
      ['First run', '−36.6 / −39.8', '+1.4 / +0.2'],
      ['Lead rerouted', '−37.8 / −39.8', '+0.2 / +0.2'],
    ],
    caseText: 'The reference still shows a 2.0 °C chamber gradient after the repeat. The extra 1.2 °C error near the door disappears when more lead is kept inside the chamber. Repeat with the same load and fan cycle to test for heat conducted along the lead.',
    next: 'Before replacing the sensor, compare the remaining error with the process limit and measurement uncertainty. Send the mounting sketch, probe diameter and length of lead inside the cold space.',
    source: ['Fluke guidance on reference probe alignment and immersion', 'https://www.fluke.com/en-us/learn/blog/temperature-calibration/industrial-temperature-readout-and-probe-selection-guide'],
    tool: 'tChamber',
    presets: [
      ['First run', {probeA:-36.6, refA:-38, probeB:-39.8, refB:-40}],
      ['Lead rerouted', {probeA:-37.8, refA:-38, probeB:-39.8, refB:-40}],
    ],
  }],
  ['type-n', {
    title: 'Which probe needs an earlier recheck after a furnace trial?',
    intro: 'Compare the change in error for each candidate. In this illustrative Type N replacement trial, both probes initially read 901.2 °C against a 900.0 °C reference. After equal exposure the corrected reference reads 900.8 °C.',
    table: [
      ['Candidate', 'As found', 'New error', 'Change'],
      ['A', '904.3 °C', '+3.5 °C', '+2.3 °C'],
      ['B', '902.3 °C', '+1.5 °C', '+0.3 °C'],
    ],
    caseText: 'For A, the display rose by 3.1 °C but the reference rose by 0.8 °C. The change in error is +2.3 °C. With a hypothetical 2 °C review threshold for change, recheck A first. B still needs a separate check against the absolute error limit.',
    next: 'Record the alloy pair, sheath, insertion mark, exposure hours and cycle count for each candidate. Repeat at the same depth and check reference uncertainty before attributing drift to the alloy or setting an inspection interval.',
    source: ['NIST thermocouple comparison calibration', 'https://www.nist.gov/pml/sensor-science/temperature-humidity/thermocouples-calibrations-services'],
    tool: 'probeShift',
    presets: [
      ['Candidate A', {initial:901.2, refInitial:900, later:904.3, refLater:900.8}],
      ['Candidate B', {initial:901.2, refInitial:900, later:902.3, refLater:900.8}],
    ],
  }],
  ['type-s', {
    title: 'Will a 650 mm ceramic assembly put the junction inside the mapped zone?',
    intro: 'The Type S catalog example lists 650 mm length and 500 mm insertion. Assume the drawing confirms 500 mm from the mounting seat to the outer tip. The mapped zone extends from 480 to 510 mm from that seat.',
    table: [
      ['Junction setback', 'Position with ±3 mm variation', 'Closest limit'],
      ['12 mm', '485–491 mm', '5 mm inside'],
      ['22 mm', '475–481 mm', '5 mm outside'],
    ],
    caseText: 'Subtract the setback from the insertion, then apply the combined position variation. The second junction can lie 5 mm short of the zone even though the ceramic ends are level. The 150 mm difference between catalog lengths tells you nothing about the internal setback.',
    next: 'Ask for a section drawing showing the junction and mounting seat. Include allowance for movement in service, verify hot clearance at the ceramic tip and confirm the mapped zone after any lining change.',
    source: ['WIKA TE 65.80, ceramic protection tubes and insertion dimensions', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6580_en_co.pdf'],
    tool: 'sJunction',
    presets: [
      ['12 mm setback', {reach:500, offset:12, tolerance:3, near:480, far:510}],
      ['22 mm setback', {reach:500, offset:22, tolerance:3, near:480, far:510}],
    ],
  }],
  ['type-e', {
    title: 'Can a linear millivolt input replace a Type E transmitter?',
    intro: 'Check a point between the endpoints. Suppose a PLC scales 0 to 13.421 mV linearly to display 0 to 200 °C. Even with an ideal 0 °C reference junction, an endpoint test misses the error halfway through the span.',
    table: [
      ['Tip', 'Type E signal', 'Linear display'],
      ['100 °C', '6.319 mV', '94.17 °C'],
      ['200 °C', '13.421 mV', '200.00 °C'],
    ],
    caseText: 'At 100 °C the linear display gives 200 × 6.319 / 13.421, about 5.83 °C low. A fixed offset would spoil both endpoints. Check for Type E linearization and cold-junction compensation at the actual copper transitions.',
    next: 'Send the input module model and its configured range. Specify whether the spare ends in Type E leads or includes a transmitter with a temperature-linear output. Check the midpoint again after configuration.',
    source: typeTable('E'),
  }],
  ['type-r', {
    title: 'Can a low-temperature check distinguish Type R from Type S?',
    intro: 'A 100 °C check gives little separation. Similar ceramic tubes can contain different platinum alloy pairs. Compare these nominal outputs with a 0 °C reference junction before accepting a substitute.',
    table: [
      ['Check point', 'Type R', 'Type S', 'R minus S'],
      ['100 °C', '0.647 mV', '0.646 mV', '1 µV'],
      ['1200 °C', '13.228 mV', '11.951 mV', '1277 µV'],
    ],
    caseText: 'At the displayed table precision, the lower point differs by just one count on a 1 µV display. At the higher point the difference is 1.277 mV. A simulator can check the configured channel at that point without heating the probe. It cannot identify the installed wires.',
    next: 'Match the element certificate to the head marking and input curve. If the identity is uncertain, request a traceable comparison within the approved working range before using the spare.',
    source: nist,
  }],
  ['type-b', {
    title: 'Does a near-zero room-temperature signal mean the furnace probe failed?',
    intro: 'A healthy Type B pair can produce almost no voltage near ambient. These are theoretical outputs at a 0 °C reference, rounded to 1 µV. A bench with both ends at the same temperature also gives zero.',
    table: [
      ['Tip', 'Type B signal', 'What it can tell you'],
      ['20 °C', '−0.003 mV', 'A small negative value alone cannot prove reversed polarity.'],
      ['40 °C', '0.000 mV', 'A rounded zero cannot establish continuity.'],
    ],
    caseText: 'By comparison, the nominal output at 1200 °C is 6.786 mV with the same reference. Check the readout separately with a suitable simulator and the correct reference setting. A successful simulation leaves the probe and field wiring untested.',
    next: 'Have a qualified technician check the isolated circuit for an open connection under the site procedure. Request a comparison at an approved operating point and include the tube condition, polarity markings and input range with the replacement inquiry.',
    source: typeTable('B'),
  }],
]);
