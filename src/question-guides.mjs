export const compressionFittingSizeGuide = {
  slug: 'thermocouple-compression-fitting-size',
  group: 'sensing',
  name: 'Does a 1/4-Inch Thermocouple Fitting Fit a 6 mm Probe?',
  description: 'Does a 1/4-inch fitting fit a 6 mm thermocouple? Separate the probe diameter, ferrule size and process thread before choosing a replacement.',
  quoteProduct: 'compression-fitting-thermocouples',
  terms: ['thermocouple'],
  related: ['compression-fitting-thermocouples', 'threaded-thermocouple', 'thermowells'],
  readNext: ['thermocouple-installation', 'thermocouple-types', 'thermowell-selection-guide'],
  answer: [
    'The answer depends on which dimension “1/4 inch” describes',
    'If 1/4 inch identifies the equipment-side pipe thread, the fitting can have a separate 6 mm probe bore. If it identifies the probe outside diameter, it means 6.35 mm, so compatibility with a 6 mm probe cannot be assumed. Confirm the probe size, process thread and specified ferrule together before ordering.',
  ],
  sections: [
    ['Read the probe size and process thread as two separate fields',
      'A thermocouple compression fitting connects a probe sheath to an equipment port. The ferrule grips the sheath; the process connection mounts the fitting body. A matching thread on one side does not establish the right gripping size on the other.',
      { anchor: 'probe-size-versus-process-thread', table: [
        ['Wording on a drawing or listing', 'What the dimensions mean', 'What to confirm'],
        ['6 mm probe × 1/4 NPT', '6 mm identifies the probe size; 1/4 NPT identifies the mounting thread.', 'The selected body and ferrule must be specified for the actual 6 mm sheath and the mating NPT port.'],
        ['1/4 in probe × 1/4 NPT', 'The probe size is 6.35 mm; the second 1/4 callout identifies a pipe thread.', 'Do not treat the first dimension as a 6 mm probe size.'],
        ['6 mm probe × G 1/4', '6 mm identifies the sheath; G 1/4 identifies a parallel pipe-thread designation.', 'Match the actual port and sealing face; this is not an NPT designation.'],
        ['1/4 in thermocouple fitting', 'The wording does not identify which interface the dimension describes.', 'Request the complete drawing or both the probe-size and process-connection fields.'],
      ], tableNote: 'These are examples of reading dimension callouts, not a list of stocked configurations or approved pressure ratings. The full selected fitting drawing defines its interfaces.' },
    ],
    ['A 1/4-inch probe is 6.35 mm, not 6 mm',
      'The inch is exactly 25.4 mm, so a 1/4-inch probe designation corresponds to 6.35 mm. The nominal diameter difference from a 6.00 mm probe is 0.35 mm. That subtraction is a unit comparison, not an allowable ferrule clearance or a sealing test.',
      { anchor: 'six-mm-versus-quarter-inch-probe', table: [
        ['Comparison', 'Value', 'Meaning for replacement'],
        ['1/4 × 25.4 mm', '6.35 mm', 'The nominal outside diameter of a quarter-inch probe.'],
        ['Metric probe designation', '6.00 mm', 'A different nominal probe size; obtain its actual tolerance.'],
        ['Difference between the nominal labels', '6.35 − 6.00 = 0.35 mm', 'This does not qualify a quarter-inch ferrule for a metric sheath.'],
      ], tableNote: 'Use the actual sheath limits and the manufacturer-specified gripping size. A bore that admits the probe does not by itself establish retention, sealing, temperature suitability or pressure capability.' },
    ],
    ['Check the ferrule as well as the fitting body',
      'Identify the body, nut and ferrule as a selected assembly. Confirm the ferrule material, intended probe diameter, gripping length and whether it can be released after tightening. An old ferrule may already be locked to the removed probe. A fitting body that accepts several ferrule options does not establish that any installed ferrule fits every probe size.',
      { anchor: 'match-the-ferrule-to-the-probe', table: [
        ['Component or condition', 'Check before ordering'],
        ['Probe sheath', 'Outside diameter and tolerance at the gripping point, material, surface condition and usable straight length.'],
        ['Ferrule', 'Specified gripping size, material, part identification where available, and permitted reuse or adjustment.'],
        ['Fitting body and nut', 'Compatible ferrule construction and complete process-connection drawing.'],
        ['Required service', 'Medium, temperature, pressure where applicable, mechanical support and specified inspection criteria.'],
      ], tableNote: 'Do not use extra tightening, an improvised sleeve or a reworked ferrule as evidence that a mismatched size is acceptable. Obtain a fitting and ferrule qualified for the selected sheath and service.' },
    ],
    ['Three replacement situations that need different decisions',
      'Describe what is staying on the equipment and what is changing. A change of probe diameter, process connection or insertion length is a different replacement problem.',
      { anchor: 'compression-fitting-replacement-scenarios', table: [
        ['Your situation', 'Selection decision'],
        ['The equipment has a 1/4 NPT port and the new probe is 6 mm.', 'Specify those two fields separately. A fitting with that process thread and a suitable 6 mm gripping arrangement may be reviewed; the thread label alone is insufficient.'],
        ['The old probe is 1/4 inch and the new probe is 6 mm.', 'Keep the equipment thread requirement, but review a gripping arrangement for the new diameter. Do not assume the old ferrule can be reused.'],
        ['The replacement is marked G 1/4 or BSP while the drawing specifies NPT.', 'Identify the complete thread designation and sealing arrangement before choosing an adapter or replacement. Shared nominal size does not establish interchangeability.'],
      ] },
    ],
    ['Confirm insertion depth after the fitting is seated',
      'Locate the equipment mounting or sealing reference on the actual installed drawing. Measure from that reference to the probe tip, then mark where the ferrule grips the straight sheath. A dimension from a loose fitting nose does not automatically give the installed tip position. Include the nozzle, wall, seal stack and clearance to the nearest obstruction.',
      { anchor: 'fitting-seat-and-probe-depth', links: [
        ['Review adjustable probe and fitting dimensions', '/thermocouples/threaded-probes/compression-fitting/#compression-fitting-thermocouple-drawing'],
        ['Review the installed reference for a threaded probe', '/thermocouples/threaded-probes/#threaded-probe-measurements'],
        ['Check usable thermowell depth separately', '/guides/thermowell-selection-guide/#thermowell-insertion'],
      ] },
    ],
    ['Standards behind the dimensional distinction',
      [
        'The inch-to-metre conversion is listed in ', ['NIST SP 811, Appendix B', 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication811e2008.pdf#page=62'],
        '. ', ['ASME B1.20.1', 'https://www.asme.org/codes-standards/find-codes-standards/b1201-pipe-threads-general-purpose-inch'],
        ' covers general-purpose inch pipe threads, including NPT. ', ['ISO 228-1', 'https://www.iso.org/standard/33777.html'],
        ' covers pipe threads where pressure-tight joints are not made on the threads. These standards identify different dimensional and jointing systems; they do not certify a particular fitting, ferrule or installed assembly.',
      ], { anchor: 'fitting-size-technical-references' },
    ],
  ],
  faq: [
    ['Does 1/4 NPT mean a 6.35 mm probe bore?', 'No. It identifies a nominal pipe-thread connection. The probe bore and ferrule size are separate fields on the fitting drawing.'],
    ['Can I reuse a quarter-inch ferrule on a 6 mm probe?', 'Do not assume compatibility or reuse. Obtain the specified ferrule and fitting arrangement for the actual metric sheath, its material and the required service.'],
    ['Does matching the process thread prove the fitting will hold pressure?', 'No. Review the complete body, ferrule, sheath, seal, materials and temperature conditions, together with the required assembly rating and verification records.'],
    ['Can changing the compression fitting change the tip position?', 'Yes. Confirm the seated mounting reference, fitting length, grip position and tip dimension on the installed assembly.'],
  ],
  rfqChecklist: [
    'What to send for a matched probe and compression fitting',
    'If a dimension is unknown, identify it as unknown and include a drawing or clear photo with the measurement reference visible.',
    { anchor: 'fitting-size-rfq-checklist', table: [
      ['Field', 'Include in the inquiry'],
      ['Probe', 'Actual outside diameter and tolerance, sheath material, straight gripping length and required sensing type.'],
      ['Equipment port', 'Full thread designation, sealing face and the mating-port drawing.'],
      ['Installed position', 'Required reference-to-tip length, wall or nozzle stack, adjustment need and withdrawal access.'],
      ['Service and records', 'Medium, normal and peak temperature, pressure where applicable, and required acceptance or leak-test evidence.'],
      ['Existing parts', 'Original fitting, nut and ferrule identification; explain which components must remain in the equipment.'],
    ], links: [['Request a matched compression fitting thermocouple', '/request-a-quote/?product=compression-fitting-thermocouples#replacement-fitting-checklist']] },
  ],
};

export const threeWireIdentificationSection = [
  'Is a Three-Wire Replacement Probe a Pt100 RTD or a Thermocouple?',
  'Wire count and a seller’s product title do not identify the sensing principle. A third conductor can belong to an RTD connection, a shield or another documented function. Check the probe marking, connection drawing and actual instrument input before choosing a replacement.',
  { anchor: 'identify-three-wire-replacement-probe', table: [
    ['Evidence to identify', 'Pt100 or Pt1000 RTD', 'Thermocouple'],
    ['Sensor designation', 'A specified platinum resistance curve and nominal resistance.', 'A specified thermocouple type, such as K or J.'],
    ['Instrument function', 'Compatible resistance input and excitation, with the correct lead mode.', 'Compatible thermocouple input and reference-junction arrangement.'],
    ['Meaning of an extra conductor', 'Confirm the element-end assignments for the selected 2-, 3- or 4-wire connection.', 'Use the actual drawing to identify a shield, drain or any other conductor; do not assign it by color or count.'],
    ['Replacement decision', 'Match the curve, wiring and physical assembly.', 'Match the thermocouple type, polarity, extension wiring and physical assembly.'],
    ['A “3” in the product name', 'Check whether it means three leads, a dimension or a model suffix.', 'A three-inch probe or a dual-element assembly does not establish a three-conductor pinout.'],
  ], tableNote: 'A controller family that lists both RTD and thermocouple options may use different ordered input versions, terminals or configuration. Check the actual order code and terminal diagram. Continuity, color or one room-temperature resistance reading alone does not establish the sensor type or calibration.', links: [
    ['Review the Pt100 identification and wiring checks', '/guides/pt100-wiring-diagram/#check-rtd-sensor'],
    ['Review thermocouple input and signal checks', '/guides/how-to-test-a-thermocouple/#thermocouple-test-setup'],
  ] },
];

export const pt100ControllerReplacementSection = [
  'Can a Pt100 Replacement Sensor Connect to a Thermocouple Input?',
  'A bare Pt100 cannot directly replace a thermocouple on an input that accepts only thermocouple signals. A Pt100 needs a compatible resistance-measurement input with excitation. A thermocouple input measures a small voltage and uses the specified reference-junction compensation. Changing the plug or adding a wire does not convert one signal into the other.',
  { anchor: 'pt100-replacement-thermocouple-input', table: [
    ['Actual installed input', 'Replacement decision', 'Evidence to check'],
    ['Thermocouple-only input', 'Use the specified thermocouple, or review a compatible input module or signal-conversion arrangement.', 'Actual controller or module order code, supported thermocouple type, terminal drawing and extension wiring.'],
    ['Configurable RTD/thermocouple input', 'A Pt100 can be considered only when the installed hardware supports it and the input is wired and configured accordingly.', 'Supported RTD curve, two-, three- or four-wire mode, range and the terminal assignment for that mode.'],
    ['Product family lists several input options', 'Identify the fitted version before choosing a sensor. A family-level list is insufficient.', 'Complete order code, hardware options and the manual revision for that unit.'],
    ['Controller receives a transmitter output', 'Match the transmitter to the sensor and its output to the receiving input.', 'For example, a Pt100 transmitter with a 4–20 mA output needs a compatible current input and matching range scaling; its output is not a thermocouple signal.'],
  ], tableNote: 'Keep the controller supply voltage, sensor input and heater-control output as separate fields. A matching supply voltage or a controller display that powers on does not establish sensor compatibility. For an actual conversion, review the complete measurement and control chain, including its limits and required verification.', links: [
    ['Identify a three-wire replacement probe first', '#identify-three-wire-replacement-probe'],
    ['Check the Pt100 input and terminal arrangement', '/guides/pt100-wiring-diagram/#connect-rtd-to-plc'],
    ['Review RTD temperature transmitter requirements', '/temperature-controls/rtd-transmitters/'],
    ['Send the probe and input details for an RTD review', '/request-a-quote/?product=rtd#replacement-input-checklist'],
    ['Send the installed controller requirements', '/request-a-quote/?product=pid-temperature-controllers#replacement-input-checklist'],
  ] },
];

export const heaterContinuityNoHeatSection = [
  'Why Does an Industrial Heating Element Have Continuity but No Heat?',
  'Continuity only shows that the meter detects a conducting path between the tested points. It does not establish the correct element resistance, power reaching the heater during a heat demand, or the condition of every branch in a heater bank. Identify the tested circuit before deciding that the heater or controller needs replacement.',
  { anchor: 'heater-continuity-but-no-heat', table: [
    ['Observation', 'What it can mean', 'Next evidence to obtain'],
    ['The complete bank has continuity, but one zone or branch stays cold.', 'Other connected branches can provide a path around an open element.', 'The wiring diagram and isolated resistance readings for each individual element or branch, with the tested terminals identified.'],
    ['An isolated element has continuity, but its resistance is unexpected.', 'The audible continuity threshold is meter-specific. A beep does not establish the specified resistance or voltage rating.', 'A numerical resistance reading at a known temperature, the actual part rating and its specified cold-resistance limits.'],
    ['Isolated cold resistance is within specification, but the heater does not heat during a demand.', 'The power circuit may not be delivering energy through the element. A controller output indication alone does not prove power-stage conduction.', 'The demand and interlock state, fault indications, circuit drawing and qualified operating measurements for the actual heater branch.'],
    ['The heater is energized, but the process temperature barely rises.', 'Available power, duty cycle or heat transfer may differ from the process requirement.', 'Actual branch power or suitable voltage/current records, the control mode, heated zone, sensor location, flow or liquid level, and the process load.'],
  ], tableNote: 'Resistance and continuity checks require isolation, disconnection as specified and verification that the circuit is de-energized. Energized voltage/current measurements belong to qualified personnel following the equipment procedure. For SCR or SSR control, record the switching mode and use instruments suitable for the waveform and measurement interval; a single unsynchronized reading can be misleading.', links: [
    ['See why a bank can still conduct with one open branch', '#parallel-heater-bank-resistance'],
    ['Separate the element, phase bank and line-terminal readings', '/heating-elements/immersion-heaters/flanged/#flanged-heater-element-bank-and-line-resistance'],
    ['Keep conductor resistance and insulation checks separate', '#cold-and-insulation-resistance'],
    ['Prepare a replacement heater inquiry with existing circuit records', '/request-a-quote/?product=tubular-heaters#replacement-heater-checklist'],
  ] },
];

export const heaterContinuityNoHeatFaq = [
  'Does continuity prove that a heating element will heat?',
  'No. Check the numerical cold resistance of the isolated circuit against its specification, then verify that the power circuit delivers the required energy during a heat demand. A connected heater bank can retain continuity through other branches even when one element is open. Insulation to the sheath requires a separate specified test.',
];
