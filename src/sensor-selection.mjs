// Model references and example assumptions are recorded in docs/sensor-selection.md.
export const sensorExamples = new Map([
  ['ds18b20-sensors', {
    title: 'Can four waterproof DS18B20 probes return fresh readings every 250 ms?',
    intro: 'Assume four externally powered probes on a dedicated 1-Wire bus. Start one conversion for all four, then read each probe by its own ROM address. Allow 12 ms per addressed read and 4 ms total for the start command and other overhead. Replace these times with measured worst cases on your host.',
    table: [
      ['Slowest setting', 'Full cycle', 'Time left'],
      ['10 bits', '239.5 ms', '+10.5 ms'],
      ['11 bits', '427 ms', '−177 ms'],
    ],
    caseText: 'At 10 bits the bus needs 187.5 + 4 × 12 + 4 = 239.5 ms. A single 11-bit probe can push the shared wait to 375 ms. Use Skip ROM with Convert T to start the group, then Match ROM for each scratchpad read. Check the CRC. A valid CRC alone cannot prove that a new conversion finished.',
    next: 'For a replacement such as a Ø6 × 50 mm probe with a 1 m lead, record the new ROM address against its physical location. Send the bus layout, supply mode, resolution and timing trace. Test the sealed probe’s thermal response separately from the update rate.',
    source: ['Analog Devices DS18B20 conversion timing and 1-Wire commands', 'https://www.analog.com/media/en/technical-documentation/data-sheets/ds18b20.pdf'],
    tool: 'dsBusCycle',
    presets: [
      ['Four at 10 bits', {bits: 10, count: 4, read: 12, other: 4, cycle: 250}],
      ['One of four at 11 bits', {bits: 11, count: 4, read: 12, other: 4, cycle: 250}],
    ],
  }],
  ['duct-temperature-sensors', {
    title: 'Will the probe clear a moving damper and still reach mixed air?',
    intro: 'A traverse in this example finds representative air 120–135 mm inside the duct. The nearest point of the full damper sweep is 140 mm from the inner wall along the probe axis. Require a 5 mm gap. The drawing shows 203.2 mm from seat to tip with the sensing point 5 mm behind the tip.',
    table: [
      ['Seat to wall', 'Air depth', 'Tip gap'],
      ['65 mm', '133.2 mm', '1.8 mm'],
      ['75 mm', '123.2 mm', '11.8 mm'],
    ],
    caseText: 'Both positions reach the measured air band. Only the second leaves the requested clearance. Moving the seat outward by 10 mm gains 10 mm at the tip but also brings the sensor 10 mm closer to the wall. If the air profile changes with damper position, repeat the traverse at minimum and maximum flow.',
    next: 'Send a section drawing with the mounting face, insulation, swept envelope and sensing point. Check the closest approach across the full blade width, including shaft play and probe deflection. Confirm that any proposed spacer preserves the support and seal.',
    source: ['Dwyer Series TE duct mounting drawings and probe length codes', 'https://assets.dwyeromega.com/spec/TE.pdf'],
    tool: 'ductReach',
    presets: [
      ['Original seat', {reach: 203.2, wall: 65, setback: 5, obstacle: 140, gap: 5}],
      ['Seat 10 mm farther out', {reach: 203.2, wall: 75, setback: 5, obstacle: 140, gap: 5}],
    ],
  }],
  ['infrared-thermocouple-sensors', {
    title: 'Why does a centered infrared sensor pick up the roller after a strip change?',
    intro: 'The new strip narrows to 18 mm. Its center can wander 1.5 mm, and the bracket can place the optical axis another 1 mm off center. When both errors act toward the same edge, use 2.5 mm offset. Compare two hypothetical spot sizes at normal incidence.',
    table: [
      ['Spot', 'Edge margin', 'Coverage'],
      ['14 mm', '−0.5 mm', 'Overhang'],
      ['10 mm', '+1.5 mm', 'Inside strip'],
    ],
    caseText: 'For 1 mm of clear strip beyond the spot on each side, the largest acceptable diameter is 18 − 2 × (2.5 + 1) = 11 mm. Check the whole working distance range as the web lifts or sags. Use the selected model’s spot chart and stated energy fraction. The two trial sizes are illustrative.',
    next: 'Record the reading at both travel limits on a sample at a stable temperature. If the reading still changes with full coverage, check reflections from the roller, strip finish and window transmission. Send the minimum width, offset, distance range and receiver input type.',
    source: ['Omega OS36 optical and emissivity conditions', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/OS36.pdf'],
    tool: 'spotMargin',
    presets: [
      ['14 mm spot', {width: 18, spot: 14, shift: 2.5}],
      ['10 mm spot', {width: 18, spot: 10, shift: 2.5}],
    ],
  }],
  ['bimetal-thermometers', {
    title: 'Which dial covers an 85–95 °C process check with a ±2 °C instrument allowance?',
    intro: 'Compare two WIKA model 52 scales at nominal size 63 mm. The higher scale moves the top of the specified measuring interval above 95 °C, but it also changes the listed error limit. Use the row for the exact size and scale.',
    table: [
      ['Scale (°C)', 'Measuring range (°C)', 'Error limit'],
      ['0–100', '10–90', '±1 °C'],
      ['0–120', '10–110', '±2 °C'],
    ],
    caseText: 'The 0–100 °C dial is 5 °C short at the upper end of the required band. Its ±1 °C limit cannot be claimed at 95 °C. The 0–120 °C dial covers the band but uses the entire ±2 °C instrument allowance. If that allowance includes installation and reading effects, review the uncertainty budget before approval.',
    next: 'Specify the lowest and highest decision points, allowed instrument error and dial size. Check stem immersion at the lowest liquid level. During acceptance, compare settled readings on both heating and cooling against a reference near the upper decision point.',
    source: ['WIKA model 52 accuracy table, TM 52.01, page 4', 'https://www.wika.com/media/Data-sheets/Temperature/Dial-thermometers/ds_tm5201_en_co.pdf'],
    tool: 'dialInterval',
    presets: [
      ['0–100 °C scale', {low: 85, high: 95, start: 10, end: 90, error: 1, budget: 2}],
      ['0–120 °C scale', {low: 85, high: 95, start: 10, end: 110, error: 2, budget: 2}],
    ],
  }],
]);
