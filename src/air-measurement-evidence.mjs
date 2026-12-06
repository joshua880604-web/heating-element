// Published component data and transparent calculations support the named
// selection tasks; they do not establish ratings for a HeatThermo assembly.
const stripSource = 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/FinnedStripCatalogPages.pdf';
const ductInstall = 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/DuctHtrInstall.pdf';
const ductCatalog = 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/DuctHtrCatalogPages.pdf';
const fanSource = 'https://www.energy.gov/sites/prod/files/2014/05/f16/fan_sourcebook.pdf';
const loggerSource = 'https://www.picotech.com/data-logger/picolog-tc-08-thermocouple-data-logger';

export const airMeasurementEvidence = [
  ['finned-ceramic-strip-heaters', [
    'Ceramic Finned Strip: Verify the Internal Construction and Mounting Slots',
    [
      'Pages 8-12–8-13 of the ',
      ['Tempco finned strip catalog', stripSource],
      ', describe a resistance coil inside a ceramic insulator, housed in rectangular stainless steel tubing with remaining voids filled with magnesium oxide. This identifies the internal construction; the appearance of a ceramic terminal insulator alone does not establish it.',
    ], {
      anchor: 'ceramic-finned-strip-construction-and-slots',
      answer: 'Confirm internal construction and mounting hardware before substituting a finned ceramic strip heater. Tempco describes a ceramic-insulated coil and magnesium-oxide fill inside a metal sheath; an external ceramic terminal does not identify that construction. Its nominal 2 × 1⅜ in fin envelope excludes tabs, terminals and wiring space. This family lists a 5/16 × 1/2 in standard slot and a 1/2 × 5/8 in secondary-bushing slot for 300 V and above. Verify the actual voltage, selected bushing, fastener, mounting centers and allowed movement together. These catalog dimensions do not establish an interchangeable assembly or its permitted loading at the installed airflow.',
      table: [
        ['Published construction or dimension', 'Replacement check'],
        ['Internal insulation and outer fins', 'The source specifies the internal ceramic and magnesium-oxide fill separately from the 304 stainless steel sheath and nickel-plated steel fins, with stainless steel fins optional. Identify the actual section and materials rather than selecting by the terminal’s appearance.'],
        ['Width and height including fins', 'The nominal fin envelope is 2 in wide and 1⅜ in high: 50.8 × 34.925 mm by exact unit conversion. Check mounting tabs, terminals and wire clearance separately; this fin envelope is not a complete installation drawing.'],
        ['Standard mounting slot', '5/16 × ½ in, equivalent to 7.9375 × 12.7 mm. Slot size does not supply the distance between mounting centres or establish how the strip is allowed to expand.'],
        ['Slot for secondary insulating bushing', 'The source lists ½ × ⅝ in, equivalent to 12.7 × 15.875 mm, for 300 V and above. Confirm the selected bushing, fastener and drawing before assuming that a higher-voltage replacement uses the standard slot.'],
        ['Heat-transfer conditions', 'The catalog separates still-air and moving-air performance. Its moving-air chart uses 600 ft/min, about 3.05 m/s. Apply the selected construction’s temperature and loading conditions; the fins alone do not establish a power rating or a universal minimum airflow.'],
      ],
      tableNote: 'These are Tempco construction and nominal dimensional references, not HeatThermo stock dimensions or approvals. Exact inch conversions do not add manufacturing tolerances. Obtain the active length, mounting-centre coordinates, terminal format, allowed expansion and rating conditions for the complete requested heater. Keep sheath loading and total fin area identified separately.',
      links: [
        ['Compare the general finned-strip mounting and airflow task', '/heating-elements/strip-heaters/finned/#compare-finned-strip-and-tubular'],
        ['Review the separate ceramic-strip tab and terminal example', '/heating-elements/strip-heaters/ceramic/#ceramic-strip-catalog-voltage-and-mounting'],
      ],
    },
  ]],
  ['duct-heaters', [
    'Duct Heater Wiring Diagram: Match Supply, Branch Circuits and Controls',
    [
      'The ',
      ['Tempco duct-heater installation recommendations, p. 11-111', ductInstall],
      ', call for checking the heater schematic before changing factory prewiring. They also give construction-specific conductor and branch-circuit conditions. A matching duct frame or an identical terminal-box appearance does not identify the correct wiring diagram.',
    ], {
      anchor: 'duct-heater-wiring-diagram-verification',
      table: [
        ['Drawing or rating field', 'How to interpret it'],
        ['Rated-load current examples', 'For the catalog’s balanced 240 V three-phase resistive loads, 6 kW FDH01003 gives 6,000/(√3 × 240) ≈ 14.4 A, while 9 kW FDH01042 gives about 21.7 A. These are calculated line currents at rated load, not measured branch currents or a wiring schematic.'],
        ['Supply and branch identification', 'Record line voltage, phase, total power, each circuit’s load and the terminal assignments on the same model-specific drawing. Distinguish separate heat stages from the internal branch circuits; their number and switching arrangement must come from the actual design.'],
        ['Manufacturer conductor condition', 'Tempco specifies supply-conductor ampacity of at least 125% of maximum heater load, with conductors rated for the enclosure ambient. This source instruction does not select a wire cross-section without the applicable installation, conductor and equipment conditions.'],
        ['Manufacturer branch-circuit condition', 'The source divides heaters drawing more than 48 A into smaller branch circuits of 48 A or less and notes that circuit count can change. Do not infer the internal circuit drawing from total kW alone. Verify the actual supplied configuration.'],
        ['Control and protection path', 'Identify control supply, switching devices, airflow proving, independent temperature limits and the required fan run-on sequence separately from element power. Obtain the approved drawing for those interfaces instead of borrowing another heater’s diagram.'],
      ],
      tableNote: 'The current examples use the rated electrical fields on p. 11-113B of the cited catalog and assume a balanced load fully energised at rated voltage. They do not specify cold-start current, fuse size, cable gauge, contactor rating or a HeatThermo panel design. The 125% and 48 A statements belong to the cited manufacturer instructions; confirm the requirements applying to the actual equipment and installation.',
      links: [
        ['Check the catalog FDH rating examples', ductCatalog],
        ['Calculate line current for the specified supply', '/calculators/heater-amps/'],
        ['Review airflow limits separately from wiring fit', '#finned-duct-heater-airflow-reference'],
      ],
    },
  ]],
  ['fan-assisted-inline-duct-heaters', [
    'Inline Heater With Fan: Specify Flow at the System Pressure',
    [
      ['Improving Fan System Performance: A Sourcebook for Industry', fanSource],
      ', published by the U.S. Department of Energy and AMCA, explains fan/system curves and distinguishes total from static efficiency. The fan must meet the required flow at the installed system pressure. A free-air flow field or a heater kW field cannot supply that operating point.',
    ], {
      anchor: 'fan-heater-operating-point-and-power-basis',
      table: [
        ['Selection field', 'What it means for the complete assembly'],
        ['Flow and pressure at the same condition', 'Provide the required actual flow and temperature/density conditions. Sum the heater, filter, damper and duct losses at that flow using a consistent pressure basis, and review the matching fan curve and speed.'],
        ['Hypothetical pressure-budget example', 'If components require 100 Pa and 150 Pa on the same static-pressure basis at an assumed 600 m³/h, the total requirement is 250 Pa at that flow. The actual fan curve must be checked against that point; free-air flow is not a substitute.'],
        ['Air power is not fan electrical input', '600 m³/h is 0.1667 m³/s. Multiplying by the assumed 250 Pa gives about 41.7 W of static air power. Fan efficiency and motor/drive losses are still needed for electrical input; 41.7 W is neither a selected motor rating nor the heater output.'],
        ['Heating power is a separate calculation', 'Use mass flow, specific heat and required temperature rise for heat delivered to the air. Keep that heat duty separate from fan shaft or electrical power and review the enabled heating stages at minimum installed flow.'],
        ['Restrictions and operating modes', 'Check clean and loaded filters, damper positions, fan speeds and inlet disturbances. Confirm stable operation, flow proving and the approved response to loss of flow. A controller command percentage is not a measurement of airflow through the heater.'],
      ],
      tableNote: 'The flow and pressure values above are independent teaching assumptions, not a fan curve, quoted fan size or HeatThermo assembly performance. Static and total pressure must not be mixed when comparing requirements and ratings. Obtain the actual fan curve, heater pressure-loss data, installed duct conditions and control sequence before selecting the combination.',
      links: [
        ['Check the inline section’s heating duty and connection fit', '/heating-elements/duct-heaters/inline/#inline-duct-heater-sizing-and-fit'],
        ['Keep the general duct-heater airflow requirements in view', '/heating-elements/duct-heaters/#finned-duct-heater-airflow-reference'],
      ],
    },
  ]],
  ['fine-wire-thermocouples', [
    'Fine-Wire Response Test: Check the Logger Timing Before Claiming a Fast Result',
    [
      'A small junction does not make the measurement chain sample faster. As an instrument example, ',
      ['Pico’s TC-08 specifications', loggerSource],
      ', list 100 ms conversion time per thermocouple channel plus 100 ms for cold-junction compensation. Keep this acquisition timing separate from the thermal response of the wire and bead.',
    ], {
      anchor: 'fine-wire-response-and-acquisition-timing',
      table: [
        ['Test-plan field', 'Interpretation and example'],
        ['Instrument conversion-time budget', 'For the cited TC-08 specification with cold-junction compensation, one active thermocouple channel gives 100 + 100 = 200 ms; eight channels give 8 × 100 + 100 = 900 ms. Confirm the actual operating mode and same-channel timestamp interval in the recorded data.'],
        ['Hypothetical fast-response requirement', 'An independently assumed 20 ms response criterion is ten times shorter than the one-channel 200 ms conversion budget above. That acquisition budget alone cannot establish the timing of a 20 ms crossing; select a test system with appropriate timing resolution and uncertainty.'],
        ['Define the response threshold', 'Specify whether the result is t63, t90 or another defined fraction of a measured temperature step. Record the step start and reference temperatures, medium, velocity or contact, bead geometry, exposed wire and support.'],
        ['Check recorded data, not only the display', 'Retain actual per-channel timestamps, channel count, averaging and filtering settings. A smaller display or export interval does not by itself demonstrate that the hardware made independent measurements at that rate.'],
        ['Keep the sensor claim configuration-specific', 'Measure the complete junction and fixture under the agreed conditions. Conductor gauge, a logger’s bit resolution and a successful continuity test do not establish a thermocouple response time.'],
      ],
      tableNote: 'The TC-08 is a third-party instrument timing example, not an endorsement for the hypothetical fast test. The 20 ms criterion is not a measured or advertised HeatThermo probe response. The manufacturer permits disabling cold-junction compensation when all channels are voltage inputs; do not treat that as thermocouple temperature mode. Confirm the actual mode, timing and reference-junction treatment.',
      links: [
        ['Define the same response fraction and thermal conditions', '/guides/grounded-vs-ungrounded-thermocouples/#compare-junction-response-time'],
        ['Compare instrument logging modes and full-scan timing', '/temperature-controls/thermocouple-data-loggers/#thermocouple-logger-catalog-comparison'],
        ['Keep conductor, bead and insulation dimensions separate', '#omega-5tc-conductor-diameter-reference'],
      ],
    },
  ]],
];
