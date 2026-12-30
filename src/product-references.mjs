import { applianceVerification } from './appliance-verification.mjs';
import { wellVerification } from './well-verification.mjs';
import { vaporVerification } from './vapor-verification.mjs';
import { kitchenVerification } from './kitchen-verification.mjs';
import { waterVerification } from './water-verification.mjs';
import { mountVerification } from './mount-verification.mjs';
import { tankVerification } from './tank-verification.mjs';
import { sheathVerification } from './sheath-verification.mjs';
import { bathVerification } from './bath-verification.mjs';
import { flowVerification } from './flow-verification.mjs';
import { airVerification } from './air-verification.mjs';
import { infraredVerification } from './infrared-verification.mjs';
import { stripVerification } from './strip-verification.mjs';
import { cartridgeVerification } from './cartridge-verification.mjs';
import { cartridgeCases } from './cartridge-cases.mjs';
import { insertCases } from './insert-cases.mjs';
import { bandCases } from './band-cases.mjs';
import { contactCases } from './contact-cases.mjs';
import { controllerCases } from './controller-cases.mjs';
import { powerCases } from './power-cases.mjs';
import { connectionCases } from './connection-cases.mjs';
import { sensorCases } from './sensor-cases.mjs';
import { purchaseCases } from './purchase-cases.mjs';
import { serviceSections } from './service-reviews.mjs';
import { t5rRows } from '../public/thermocouple-checks.js';
import { englishBenchmarks } from './catalog-benchmarks.mjs';
import { parameterExamples } from './parameter-examples.mjs';
import { processCases } from './process-cases.mjs';
import { serviceCases } from './service-cases.mjs';
import { applicationCases } from './application-cases.mjs';
import { replacementCases } from './replacement-cases.mjs';
import { dutyCases } from './heater-duty.mjs';
import { controlSelection } from './control-selection.mjs';
import { wireSelection } from './wire-selection.mjs';
import { pt100Ohms } from '../public/rtd-checks.js';
import { heaterSelectionCases } from './heater-selection.mjs';
import { thermocoupleToleranceBands } from '../public/measurement-checks.js';
import { referenceMillivolts, thermocoupleRangesC } from '../public/thermocouple-reference.js';
import { productFitEvidence } from './product-fit-evidence.mjs';
import { liquidAndWiringEvidence } from './liquid-and-wiring-evidence.mjs';
import { protectionAndNobleWireEvidence } from './protection-and-noble-wire-evidence.mjs';
import { airMeasurementEvidence } from './air-measurement-evidence.mjs';
import { liquidDutyEvidence, steamCapacityUnitEvidence } from './liquid-duty-evidence.mjs';
import { sensorFitEvidence } from './sensor-fit-evidence.mjs';
import { cableAndMountEvidence } from './cable-and-mount-evidence.mjs';
import { keywordProductEvidence } from './keyword-product-evidence.mjs';
import { polyimideAndRtdEvidence } from './polyimide-and-rtd-evidence.mjs';
import { ceramicAndTraceEvidence } from './ceramic-and-trace-evidence.mjs';
import { wireAndUnitsProductEvidence } from './wire-and-units-evidence.mjs';
import { padAndMultipairEvidence } from './pad-and-multipair-evidence.mjs';
import { wellAndFlowEvidence } from './well-and-flow-evidence.mjs';
import { coilAndHoseEvidence } from './coil-and-hose-evidence.mjs';
import { castInterfaceEvidence } from './cast-interface-evidence.mjs';
import { alloyAndCfEvidence } from './alloy-and-cf-evidence.mjs';
import { terminalAndAirQualityEvidence } from './terminal-and-air-quality-evidence.mjs';
import { threeProductSelectionEvidence } from './three-product-selection-evidence.mjs';
import { heaterCircuitAndFitEvidence } from './heater-circuit-and-fit-evidence.mjs';
import { mountingAndRtdClassEvidence } from './mounting-and-rtd-class-evidence.mjs';
import { cartridgeInstallationEvidence } from './cartridge-installation-evidence.mjs';
import { enclosureControlEvidence } from './enclosure-control-evidence.mjs';
import { thermocoupleTransitionEvidence } from './thermocouple-transition-evidence.mjs';
import { powerControlMeasurementEvidence } from './power-control-measurement-evidence.mjs';

const nistReference = 'https://doi.org/10.6028/NIST.MONO.175';
export const typeKReferenceChart = {
  slug: 'type-k-thermocouple-chart',
  name: 'Type K Thermocouple Reference Data',
  description: 'Nominal Type K thermocouple output from −270 to 1,372 °C in 1 °C steps, with a 0 °C reference junction. Voltages are rounded to 0.001 mV.',
  range: thermocoupleRangesC.K,
  columns: [['Sensing tip temperature', '°C'], ['Output at a 0 °C reference junction', 'mV']],
  valueAt: temperature => referenceMillivolts('K', temperature).toFixed(3),
  citation: ['NIST Monograph 175, ITS-90 Type K reference function', nistReference],
};

export const pt100ReferenceChart = {
  slug: 'pt100-resistance-chart',
  name: 'Pt100 Resistance Reference Data',
  description: 'Nominal resistance of an IEC 60751 Pt100 element, 100 Ω at 0 °C, from −200 to 660 °C in 1 °C steps. Resistance is rounded to 0.01 Ω.',
  range: [-200, 660],
  columns: [['Element temperature', '°C'], ['Pt100 resistance', 'Ω']],
  valueAt(temperature) {
    return pt100Ohms(temperature).toFixed(2);
  },
  citation: ['IEC 60751:2022, Industrial platinum resistance thermometers and platinum temperature sensors'],
};

export const typeKMillivoltChart = `/guides/${typeKReferenceChart.slug}/`;
export const pt100ResistanceChart = `/guides/${pt100ReferenceChart.slug}/`;

const thermocoupleCurves = {
  K: ['−270 to 1,372 °C', [[-40, '−1.527'], [0, '0.000'], [100, '+4.096'], [600, '+24.905']]],
  J: ['−210 to 1,200 °C', [[-40, '−1.961'], [0, '0.000'], [100, '+5.269'], [400, '+21.848']]],
  T: ['−270 to 400 °C', [[-50, '−1.819'], [0, '0.000'], [100, '+4.279'], [300, '+14.862']]],
  E: ['−270 to 1,000 °C', [[-40, '−2.255'], [0, '0.000'], [100, '+6.319'], [400, '+28.946']]],
  N: ['−270 to 1,300 °C', [[0, '0.000'], [100, '+2.774'], [500, '+16.748'], [1000, '+36.256']]],
  R: ['−50 to 1,768.1 °C', [[0, '0.000'], [500, '+4.471'], [1000, '+10.506'], [1500, '+17.451']]],
  S: ['−50 to 1,768.1 °C', [[0, '0.000'], [500, '+4.233'], [1000, '+9.587'], [1500, '+15.582']]],
  B: ['0 to 1,820 °C', [[500, '+1.242'], [1000, '+4.834'], [1500, '+10.099'], [1700, '+12.433']]],
};

const thermocoupleReferences = Object.entries(thermocoupleCurves).map(([type, [interval, readings]]) => [
  `type-${type.toLowerCase()}`,
  [`Type ${type} Nominal Output at a 0 °C Reference Junction`, [
    `Use these values to check the Type ${type} instrument input or compare a measured signal at a known reference temperature. The `,
    ['NIST ITS-90 reference function', nistReference],
    ` spans ${interval}. Confirm the assembled probe’s working range and tolerance from its specification.`,
  ], {
    anchor: 'reference-output',
    table: [['Measuring junction temperature', 'Nominal output (mV)'],
      ...readings.map(([temperature, voltage]) => [`${String(temperature).replace('-', '−')} °C`, voltage]),
    ],
    links: [['Compare thermocouple types and instrument inputs', '/guides/thermocouple-types/#thermocouple-reference-intervals']],
  }],
]);

const thermocoupleFamilyReference = [
  'Compare Thermocouple Designations and Reference Signals',
  [
    'Choose the letter designation supported by the instrument. These nominal signals use a 0 °C reference junction and come from the ',
    ['NIST ITS-90 reference functions', nistReference],
    '. Verify the working range, materials and tolerance of the installed assembly for your process.',
  ],
  {
    anchor: 'reference-output',
    table: [
      ['Thermocouple designation', 'Measuring junction', 'Nominal output (mV)', 'Reference function interval'],
      ...Object.entries(thermocoupleCurves).map(([type, [interval, readings]]) => {
        const comparisonTemperature = ['R', 'S', 'B'].includes(type) ? 1000 : 100;
        const voltage = readings.find(([temperature]) => temperature === comparisonTemperature)[1];
        return [[`Type ${type}`, `/thermocouples/type-${type.toLowerCase()}/#reference-output`], `${comparisonTemperature} °C`, voltage, interval];
      }),
    ],
  },
];

export const platinumRtdResistanceTable = [
  ['Element temperature', 'Pt100 (Ω)', 'Pt1000 (Ω)'],
  ['−50 °C', '80.31', '803.1'],
  ['0 °C', '100.00', '1,000.0'],
  ['25 °C', '109.73', '1,097.3'],
  ['100 °C', '138.51', '1,385.1'],
  ['200 °C', '175.86', '1,758.6'],
];
const platinumRtdReference = [
  'IEC 60751 Nominal Resistance for Pt100 and Pt1000',
  [
    'Use the nominal resistance for a known element temperature to check the instrument curve and wiring. The values follow the ',
    ['IEC 60751 platinum curve', '/glossary/#iec-60751'],
    '. Confirm the probe’s tolerance class and working range with its specification and include lead resistance when evaluating measurements.',
  ],
  {
    anchor: 'reference-resistance',
    table: platinumRtdResistanceTable,
    links: [
      ['Look up nominal Pt100 resistance by temperature', pt100ResistanceChart],
      ['Check 2-, 3- and 4-wire RTD connections', '/guides/pt100-wiring-diagram/'],
    ],
  },
];

const ds18b20Reference = [
  'DS18B20 IC Specifications',
  'These values apply to the DS18B20 sensing IC under the conditions in its Rev. 4 datasheet. Confirm the assembled probe’s temperature and immersion limits, cable rating and response time for the installation.',
  {
    anchor: 'ds18b20-ic-specifications', sizingTool: 'dsBusCycle',
    table: [
      ['IC parameter', 'Value and condition'],
      ['Measurement range', '−55 to +125 °C'],
      ['Temperature error', '±0.5 °C from −10 to +85 °C'],
      ['Local supply (VDD)', '3.0 to 5.5 V DC'],
      ['Resolution and maximum conversion time', '93.75 ms at 9 bits, 187.5 ms at 10 bits, 375 ms at 11 bits and 750 ms at 12 bits.'],
    ],
    links: [['Check the digital input and wiring', '/guides/thermocouple-vs-rtd/#identify-a-digital-probe-input']],
  },
];

const pipeThreadPitchReference = [
  'NPT and BSPP Thread Pitch Reference',
  'Use a pitch gauge to check the number of threads per inch and confirm the callout with the port drawing. ASME B1.20.1 NPT uses a tapered thread with a 60° form. ISO 228-1 BSPP (G) uses a parallel thread with a 55° form. For example, 1/2 NPT and G 1/2 both have 14 threads per inch. Confirm the full thread designation, engagement and sealing method before ordering.',
  {
    anchor: 'pipe-thread-pitch',
    table: [
      ['Nominal size', 'NPT (threads/in)', 'BSPP (threads/in)'],
      ['1/8', '27', '28'],
      ['1/4', '18', '19'],
      ['3/8', '18', '19'],
      ['1/2', '14', '14'],
      ['3/4', '14', '14'],
      ['1', '11.5', '11'],
      ['1 1/4, 1 1/2 and 2', '11.5', '11'],
    ],
  },
];

// The pitch data also serves RTDs, thermowells and immersion heaters. Only the
// fixed thermocouple probe needs this two-port replacement example.
const probeThreadIdentification = [
  pipeThreadPitchReference[0],
  'A replacement request says “1/2 inch” and the old head is stamped 1/2 NPT. That marking may identify the cable entry. Trace the sheath to the fitting that actually screws into the equipment. If the port drawing calls for G 1/2, order the matching process connection and confirm the specified seal. Both threads have 14 threads per inch (TPI). They are not interchangeable.',
  {
    ...pipeThreadPitchReference[2],
    answer: 'Mark the process thread and the cable entry separately on a photo. Measure the smooth sheath outside diameter with calipers. A 1/2-inch sheath measures 12.7 mm across, while 1/2 NPT is a nominal pipe size.',
    drawing: {
      src: '/assets/threaded-probe-interfaces.svg', width: 880, height: 490,
      alt: 'Section through a fixed threaded probe with a cable entry at the head, a separate process connection at the wall, and dimensions for sheath diameter and installed reach.',
      caption: 'Example of a parallel process thread with a face seal. Mark reach from the agreed installed face to the tip. For tapered NPT, obtain the installed reference and engagement from the drawing before comparing lengths.',
    },
    selectionCase: 'For a 1/8 NPT thermocouple, expect 27 TPI versus 28 on G 1/8. At 1/4 inch, compare 18 TPI on NPT with 19 on G 1/4. Use a pitch gauge to narrow the choices. Check taper, profile and sealing details against the mating drawing before ordering. Never force a trial fit.',
    tableNote: 'ASME B1.20.1 NPT has a tapered 60° thread form. ISO 228-1 G (BSPP) has parallel threads with a 55° form and seals outside the threads. A tapered port can also be a different standard, such as ISO 7-1 Rc.',
    links: [
      ['ASME B1.20.1 pipe threads', 'https://www.asme.org/codes-standards/find-codes-standards/b1201-pipe-threads-general-purpose-inch'],
      ['ISO 228-1 parallel pipe threads', 'https://www.iso.org/standard/33777.html'],
      ['Swagelok thread identification guide (PDF)', 'https://www.swagelok.com/downloads/webcatalogs/EN/MS-13-77.pdf'],
      ['Check installed reach and tolerance', '#threaded-probe-projection-check'],
      ['Need adjustable depth? Compare compression fitting probes', '/thermocouples/threaded-probes/compression-fitting/'],
    ],
  },
];

const screwInTypeKSelection = [
  'Specify a Screw-In Type K Thermocouple',
  'Start with the mating port and the required tip position. Record the temperatures at the measuring tip and at the cable exit separately so the probe and lead can be reviewed for the conditions at each location.',
  {
    anchor: 'screw-in-type-k-thermocouple',
    table: [
      ['Ordering detail', 'What to specify'],
      [['Process thread', '#pipe-thread-pitch'], 'Give the complete port thread designation and nominal size. For a BSPP (G) connection, show the specified sealing face and seal. For NPT, show the intended installed engagement and sealing method.'],
      [['Probe fit', '#threaded-probe-measurements'], 'Give the sheath material and outside diameter. On the installed drawing, measure from the seating or sealing reference to the probe tip and mark the intended sensing location.'],
      [['Tip temperature', '/thermocouples/type-k/#temperature-range'], 'Give the normal and peak temperatures at the tip, time at peak, process medium and pressure where applicable.'],
      [['Lead exit temperature', '/guides/thermocouple-wire-color-code/#thermocouple-wire-insulation-types'], 'Give the expected temperature where the cable joins the probe and the highest temperature along its route. Specify any insulation requirements for oil, washdown or repeated flexing.'],
      [['Junction and tolerance', '/thermocouples/type-k/#iec-thermocouple-tolerance'], 'Specify the junction construction, required tolerance class and temperature interval for acceptance.'],
      [['Type K wiring', '/guides/thermocouple-wire-color-code/#identify-thermocouple-wire-polarity'], 'Give the instrument input, lead length and polarity. Specify stripped leads or the connector to match.'],
    ],
    links: [['Request a quote for a threaded probe', '/request-a-quote/?product=threaded-thermocouple']],
  },
];

const immersionHeaterMountingComparison = [
  'Screw Plug vs. Flanged Immersion Heaters',
  'Start with the existing vessel connection. A screw plug fits a matching threaded port, while a flanged assembly bolts to a matching vessel flange. Review the path the heater takes into and out of the tank, then check where the heated section sits in service.',
  {
    anchor: 'screw-plug-vs-flanged-immersion-heater',
    table: [
      ['Selection check', 'Screw plug', 'Flanged'],
      ['Match the tank connection', 'Confirm the thread standard, size, pitch, usable engagement and sealing method.', 'Confirm the flange designation, facing, bolt pattern, gasket seat and assembly suitability for the vessel conditions.'],
      ['Check fitting and removal space', 'Check the opening for the bundle, the space swept by the plug and any attached enclosure during rotation, wrench access and the withdrawal path.', 'Compare the largest passing part, including supports, with the smallest clear opening along the path. Check bolt access and room to withdraw the bundle.'],
      ['Locate the active section', 'Dimension the inner tank wall and first heated point from the installed reference. Check that the active span fits the vessel geometry.', 'Measure from the mating face to the unheated section, heated section and far end of the bundle in the installed orientation.'],
      ['Check the lowest liquid level', 'Use the installed plug position to locate the highest heated point and check required liquid cover.', 'Use the installed bundle orientation to locate the highest heated point and check required liquid cover.'],
      ['Check the drawing for your mount', ['Screw plug insertion and first heated point', '/heating-elements/immersion-heaters/screw-plug/#screw-plug-heater-insertion'], ['Flanged bundle and clear opening', '/heating-elements/immersion-heaters/flanged/#flanged-heater-9kw-example']],
    ],
    tableNote: 'On the vessel drawing, show the connection and its surrounding obstructions, the minimum liquid level while heat can be on, and the intended service position. Include the fluid, temperature, pressure and electrical load for the assembly review.',
  },
];

const flangedHeaterFitExample = [
  '9 kW Flanged Immersion Heater Fit and Electrical Example',
  'This worked example pairs a DN100 PN16 raised-face flange with a nine-tube heater bundle. Use it to see how the bundle, support plate and electrical load are checked against an installation drawing.',
  {
    anchor: 'flanged-heater-9kw-example',
    drawing: {
      src: '/assets/heatthermo-flanged-immersion-heater-fit.webp', width: 2304, height: 1776,
      alt: 'Flanged immersion heater example showing a 100 mm clear opening, an 84 mm support plate and the envelope of nine tubes on a 24 mm pitch',
      caption: 'The 3 × 3 tube bundle has an approximately 80 mm enclosing diameter. The 84 mm support plate gives the smaller nominal radial clearance of 8 mm in the 100 mm example opening. Check the actual narrowest opening along the full withdrawal path.',
      download: ['Download both immersion heater drawings (PDF)', '/assets/heatthermo-immersion-heater-installation-drawings.pdf'],
    },
    table: [
      ['Check', 'Worked example'],
      ['Flange and passage', 'The example flange has a 220 mm outside diameter, a 180 mm bolt circle and eight 18 mm bolt holes for M16 bolts. The clear opening for the bundle is 100 mm in diameter.'],
      ['Insertion and heated length', 'Measure 800 mm axially from the sealing face to the end of the bundle. The first 100 mm is unheated and the next 700 mm is heated. Overall length including the terminal enclosure is 940 mm.'],
      ['Tube bundle envelope', 'Nine tubes of 12 mm outside diameter are arranged in a 3 × 3 grid on 24 mm centers. The width across one axis is 60 mm. The enclosing circle is 2 × 24 × √2 + 12 ≈ 79.9 mm, rounded to 80 mm on the drawing.'],
      ['Support plate and clearance', 'The support plate is 84 mm in diameter. In the 100 mm opening, the centered radial clearances are about 10 mm for the tube bundle and 8 mm for the support plate. The support plate sets the smaller clearance.'],
      [['Three-phase load', '/calculators/heater-amps/#heater-amps-calculator'], 'The example uses a balanced star connection at 380 V line to line, with three nominal 1 kW, 220 V elements in parallel per phase. Phase voltage is about 219 V. At 9 kW total, calculated line current is about 13.7 A.'],
      [['Watt density per tube', '/guides/heating-element-watt-density/#watt-density-calculator'], 'A 12 mm tube with 700 mm of active length has about 264 cm² of cylindrical heated area. At 1 kW per tube the nominal surface watt density is about 3.8 W/cm². Review the actual duty and liquid conditions separately.'],
    ],
    tableNote: 'For a lined or reduced nozzle, use the smallest clear installed diameter anywhere along the insertion and withdrawal path. Subtract the diameter of the largest passing part and divide by two for centered radial clearance. Check tolerances, alignment and handling space on the assembly drawing.',
    links: [
      ['Check a lined or reduced nozzle against the support plate', '#flanged-heater-reduced-nozzle-clearance'],
      ['See what to mark on the installation drawing', '#flanged-heater-installation-drawing'],
      ['Compare flanged and screw plug mounting', '/heating-elements/immersion-heaters/#screw-plug-vs-flanged-immersion-heater'],
    ],
  },
];

const flangedReducedNozzleCheck = [
  'Flanged Heater Clearance at a Lined or Reduced Nozzle',
  'Compare every restriction along the service path with the largest part that must pass through it. In the 9 kW drawing example, the Ø84 mm support plate sets the clearance before the approximately Ø80 mm tube bundle does.',
  {
    anchor: 'flanged-heater-reduced-nozzle-clearance',
    answer: 'Use the largest passing feature and the smallest opening along the installation path. In this configuration example, the Ø84 mm support plate controls before the approximately Ø80 mm tube bundle. An Ø88 mm opening leaves 4 mm total diametral room, or 2 mm per side only when circular and centered. Positive nominal room alone does not approve the fit.',
    drawing: {
      src: '/assets/heatthermo-flanged-heater-reduced-nozzle-clearance.webp', width: 2304, height: 1776,
      alt: 'Three circular nozzle openings compared with the same 84 millimetre flange heater support plate, showing nominal radial clearances of 8, 2 and minus 1 millimetres',
      caption: 'The Ø100 mm opening and Ø84 mm plate come from the 9 kW configuration example. The Ø88 mm and Ø82 mm openings illustrate possible reductions. Calculated values assume centered, circular profiles without tolerances.',
    },
    table: [
      ['Smallest clear circular opening', 'Nominal radial clearance around the Ø84 mm plate'],
      ['Ø100 mm, configuration example', '(100 − 84) ÷ 2 = 8 mm'],
      ['Ø88 mm, illustrative restriction', '(88 − 84) ÷ 2 = 2 mm'],
      ['Ø82 mm, illustrative restriction', '(82 − 84) ÷ 2 = −1 mm. The plate cannot pass straight through.'],
      ['Diametral room is not clearance per side', 'At the Ø88 mm restriction, 88 − 84 = 4 mm is the total difference in diameters. Dividing by two gives 2 mm nominal radial clearance for centered circles; it does not give 4 mm on each side.'],
      ['Use finished limits and actual alignment', 'For circular profiles with parallel axes, start with (smallest opening diameter − largest passing-part diameter) / 2. An axis offset e reduces the smallest local gap by e. In the nominal Ø88 / Ø84 mm example, that gap is 2 mm − e; 2 mm offset leaves contact on one side. Check tilt, ovality, projections and the complete service path separately.'],
    ],
    tableNote: 'For a real assembly, use the largest allowable plate and the smallest measured or specified opening through the lining, gasket, nozzle and vessel wall. Check alignment, ovality and handling space separately and verify the full withdrawal route.',
    links: [['Return to the 9 kW configuration and bundle dimensions', '#flanged-heater-9kw-example']],
  },
];

const threadedProbeDrawingLengthCheck = [
  'Compare Two PT 3/8 Probe Drawings With Different Tip Reach',
  'Both supplied component drawings specify PT 3/8 and a Ø6 mm sheath. The dimension from the probe-side end of the threaded fitting to the tip is 100 mm on the cable version and 400 mm on the connection-head version.',
  {
    anchor: 'pt-three-eighths-probe-drawing-comparison',
    drawing: {
      src: '/assets/heatthermo-pt-threaded-probe-length-comparison.webp', width: 2304, height: 1776,
      alt: 'Aligned engineering comparison of two six millimetre PT 3/8 probes showing 100 and 400 millimetre dimensions measured from the probe-side end of the fitting',
      caption: 'The 100 mm and 400 mm dimensions share the same type of component datum. Use the seated position of the fitting in the mating port to determine the actual installed tip location.',
    },
    table: [
      ['Drawing dimension', 'Cable version', 'Connection-head version'],
      ['Fitting callout', 'PT 3/8', 'PT 3/8'],
      ['Sheath outside diameter', 'Ø6 mm', 'Ø6 mm'],
      ['Fitting front to tip', '100 mm', '400 mm'],
    ],
    tableNote: 'Include the full thread designation and sealing arrangement. The longer drawing adds 300 mm beyond the same component datum. Verify the available bore, seating position and target sensing point on the equipment drawing.',
    links: [['Find the installed measurement reference', '#threaded-probe-measurements']],
  },
];

const typeKProbeClearanceCheck = [
  'Check a Type K Probe Sheath and Transition Against the Opening',
  'The compact Inconel 600 Type K drawing shows the sheath and the transition sleeve at different diameters. Check which part of the assembly must pass through the smallest opening.',
  {
    anchor: 'type-k-probe-sheath-and-transition-clearance',
    drawing: {
      src: '/assets/heatthermo-type-k-probe-passage-check.webp', width: 2304, height: 1776,
      alt: 'Type K drawing limits of 2.10 millimetres for the Inconel sheath and 6.10 millimetres for the transition sleeve compared with an illustrative 2.20 millimetre bore',
      caption: 'Use the upper limits on the component drawing. A Ø2.20 mm example bore gives 0.10 mm diametral clearance at the maximum sheath diameter. The transition sleeve stays outside this opening.',
    },
    table: [
      ['Feature on the component drawing', 'Drawing dimension', 'Largest outside diameter from the callout'],
      ['Inconel 600 sheath', 'Ø2.0 ± 0.1 mm', 'Ø2.10 mm'],
      ['Transition sleeve', 'Ø6.0 ± 0.1 mm', 'Ø6.10 mm'],
    ],
    tableNote: 'The example assumes a Ø2.20 mm minimum bore and gives 0.05 mm centered radial clearance at the straight sheath. If the transition must pass through the opening, check its envelope and any crimp or cable features separately. Verify straightness, surface finish, alignment and fit at the operating temperature.',
    links: [['See the Type K assembly drawing and axial dimensions', '#type-k-probe-drawing']],
  },
];

const evaporatorDefrostOemReference = [
  'OEM Defrost Heater Catalog Reference for P/N 818801',
  'Use this True OEM catalog entry to cross-check the original heater details for a replacement inquiry.',
  {
    anchor: 'defrost-heater-818801-oem-reference',
    table: [
      ['Catalog field', 'Listed value'],
      ['OEM part number', '818801'],
      ['Voltage and power', '115 V, 450 W'],
      [['Calculated nominal resistance', '/guides/heating-element-resistance/#heater-resistance-calculator'], '115² ÷ 450 ≈ 29.4 Ω from the catalog ratings. Use the specified cold resistance and tolerance to judge an isolated meter reading.'],
      ['Lead length', '18.5 in (about 470 mm)'],
      ['Catalog size (L × W × H)', '627.1 × 82.6 × 93.7 mm'],
      ['Catalog weight', '1.0 lb (about 0.45 kg)'],
      ['Example cabinet model listed', 'GDM-35F-HC~FGD01'],
    ],
    tableNote: 'Confirm the cabinet model and serial number for the original part. The catalog dimensions are useful for identification. Confirm installed dimensions, clip centers, the developed heated span and cold ends from a part drawing or a measured sample before specifying the replacement.',
    links: [['View the True OEM catalog entry', 'https://shoptrueoemparts.truemfg.com/products/heater-part-818801']],
  },
];

const crankcaseBeltHeaterOemReference = [
  'OEM Catalog Comparison for 40 W Crankcase Belt Heaters',
  'Danfoss lists both belt heaters for the HHP015, HHP019, HHP021 and HHP026 compressor models, among others. Match the original part number and check the voltage specified for the heater circuit on the equipment wiring diagram.',
  {
    anchor: 'crankcase-heater-oem-voltage-reference',
    table: [
      ['Danfoss part number', 'Rated heater voltage', 'Rated heater power'],
      [['120Z0055', 'https://store.danfoss.com/en/p/120Z0055'], '230 V', '40 W'],
      [['120Z0056', 'https://store.danfoss.com/en/p/120Z0056'], '400 V', '40 W'],
    ],
    tableNote: 'Use the original drawing or a measured sample to check the shell diameter at the heater seat, usable band width, clamp position and lead exit before specifying a replacement.',
  },
];

const enclosureHeaterThermostatReference = [
  'Catalog Examples of Enclosure Heaters With Fixed Thermostats',
  [
    'Both ',
    ['STEGO CSF 060 catalog variants', 'https://www.stego-group.com/products/csf-060'],
    ' below are listed at 50 W and 120–240 V AC. Check the switching values and current part reference for the replacement.',
  ],
  {
    anchor: 'enclosure-heater-thermostat-catalog-examples',
    table: [
      ['STEGO part number', 'Nominal switch-on', 'Nominal switch-off'],
      ['06001.0-00', '5 °C', '15 °C'],
      ['06002.0-00', '15 °C', '25 °C'],
    ],
    tableNote: 'Check the manufacturer’s switching tolerances and power curve. These temperatures refer to the thermostat sensing conditions. Compare the coldest cabinet surface with the actual dew point to confirm performance.',
  },
];

const foilRefrigerationCatalogReference = [
  'Catalog Examples of Aluminum Foil Heaters for Refrigeration',
  'SUPCO lists both adhesive-backed foil heaters for drain pans, drain troughs and cabinet mullions. Compare the catalog pad sizes with the available mounting surface.',
  {
    anchor: 'foil-heater-refrigeration-catalog-reference',
    table: [
      ['SUPCO part number', 'Catalog pad size', 'Voltage and power'],
      [['SH222', 'https://supco.com/web/supco_live/products/SH222.html'], '24 × 1¼ in (about 609.6 × 31.8 mm)', '115 V, 10 W'],
      [['SH225', 'https://supco.com/web/supco_live/products/SH225.html'], '10½ × 10½ in (about 266.7 × 266.7 mm)', '115 V, 15 W'],
    ],
    tableNote: 'Keep the listed pads intact during installation. For a custom pad, mark any cutouts and unheated margins on the drawing. Use the specified active heating area to calculate watt density.',
  },
];

const finnedStripReplacementReference = [
  'Catalog Examples of Finned Strip Heater Replacement Ratings',
  [
    'Tempco lists these two 350 W finned channel strip heaters with the same 10½ in (266.7 mm) length and T1 terminal format. The ',
    ['manufacturer catalog', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/FinnedStripCatalogPages.pdf'],
    ' gives the ratings on page 8-14.',
  ],
  {
    anchor: 'finned-strip-catalog-replacement-examples',
    answer: 'Match voltage as well as power when replacing a finned strip heater. The cited Tempco CSF00519 and CSF00520 both have a 10½ in catalog length, 350 W rating and T1 terminals, but require 120 V and 240 V respectively. Independently calculated nominal resistance is about 41.14 Ω and 164.57 Ω at those rated points; these are not measured cold-resistance acceptance limits. Catalog length and terminal type alone do not confirm active length, mounting centers, fin clearance or the actual airflow through the installed heater.',
    table: [
      ['Tempco part', 'Catalog length', 'Power', 'Voltage'],
      ['CSF00519', '266.7 mm', '350 W', '120 V'],
      ['CSF00520', '266.7 mm', '350 W', '240 V'],
    ],
    tableNote: 'Confirm the original part number and heater circuit voltage. Check the mounting centers, fin envelope and space for terminal covers and wiring on the equipment drawing.',
  },
];

const stripSlotReference = [
  'Channel Strip Heater Mounting Slot Dimensions',
  [
    'Page 8-3 of the ',
    ['Tempco channel strip heater catalog', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/ChannelStripCatalogPages.pdf'],
    ' lists separate standard and special-bushing mounting slots. The table gives slot width and overall length.',
  ],
  {
    anchor: 'strip-heater-channel-slot-reference',
    answer: 'Slot length is not the available one-way expansion travel. In the independent example, a 1/4 in shank centered in a 1/2 in long slot leaves (1/2 − 1/4) ÷ 2 = 1/8 in, or 3.175 mm, in either direction before tolerances. Measure the actual starting position and compare available movement with relative heater-to-support growth. The separate 0.96 mm free-growth example does not approve the mount. For the cited Tempco family, tab support permits movement at the opposite end from the fixed terminal end, while surface heating uses full-length contact clamping; follow the instructions for the selected arrangement.',
    table: [
      ['Tempco slot configuration', 'Width × length, in', 'Width × length, mm'],
      ['Standard', '5/16 × 1/2', '7.94 × 12.70'],
      ['Special bushings', '1/2 × 5/8', '12.70 × 15.88'],
    ],
    tableNote: 'For its tab-supported arrangement, Tempco specifies a firm terminal-end mount and freedom for thermal expansion at the opposite end. It specifies full-length clamping on a smooth surface for surface mounting. Review the corresponding instructions for the selected heater.',
  },
];

const omegaMpjPanelReference = [
  'Omega MPJ Miniature Panel Cutout and Spacing',
  [
    'The ',
    ['Omega MPJ Series data sheet', 'https://assets.dwyeromega.com/spec/MPJ.pdf'],
    ' lists these dimensions for its miniature spring-clip panel jack. MPJ-K-F is the Type K example.',
  ],
  {
    anchor: 'thermocouple-panel-jack-omega-mpj-reference',
    table: [
      ['Panel layout detail', 'Listed MPJ dimension', 'Nominal edge gap in the illustrated layout'],
      ['Rectangular cutout width × height', '8.1 × 16.7 mm', ''],
      ['Horizontal center spacing', '14.3 mm', '6.2 mm'],
      ['Minimum row-to-row center spacing', '23.8 mm', '7.1 mm'],
    ],
    tableNote: 'The edge gaps are calculated from the listed dimensions and represent the nominal panel material between adjacent openings. Check the latest cutout drawing and tolerances, clip fit, rear terminals and plug access for the actual enclosure.',
  },
];

const kanthalMosi2Reference = [
  'Kanthal Super 1700 Two-Shank Element and Passage Dimensions',
  [
    'Pages 15–17 of the ',
    ['Kanthal Super handbook', 'https://www.kanthal.com/globalassets/kanthal-global/downloads/super-handbook_b_eng.pdf'],
    ' give a straight-terminal 9/18 ordering example and list a passage-brick hole diameter for this element size.',
  ],
  {
    anchor: 'mosi2-kanthal-super-catalog-example',
    table: [
      ['Dimension', 'Kanthal handbook value'],
      ['Heating-zone diameter / terminal diameter', '9 mm / 18 mm'],
      ['Two-shank center spacing', '60 mm'],
      ['Terminal length / heating-zone length in the ordering example', '450 mm / 560 mm'],
      ['Passage-brick hole diameter for the 9/18 size', '23 mm'],
    ],
    tableNote: 'The centered-hole calculation uses nominal sizes. Actual fit also depends on tolerances, alignment and the approved holder and passage brick. Check the furnace lining and support drawing for the selected element.',
  },
];

const kanthalGlobarSdReference = [
  'Kanthal Globar SD Rod Dimensions and Resistance Reference',
  [
    'The ',
    ['Kanthal Globar SD handbook', 'https://www.kanthal.com/globalassets/kanthal-global/downloads/silicon-carbide-heating-elements-globar-sd_b_eng_lr.pdf'],
    ' lists standard maximum dimensions by diameter on page 5. Its ordering guidance separates overall length from the heated span.',
  ],
  {
    anchor: 'sic-globar-sd-catalog-dimensions',
    table: [
      ['Globar SD rod diameter', 'Listed maximum hot-zone length', 'Listed maximum overall length'],
      ['16 mm', '900 mm', '1,325 mm'],
      ['20 mm', '1,000 mm', '1,800 mm'],
      ['25 mm', '1,250 mm', '1,950 mm'],
    ],
    tableNote: 'Page 14 gives 1,000 °C element temperature as the reference for nominal resistance. Confirm the hot and cold lengths, end orientation and resistance data for the selected rod. The dimensional ceilings and the illustrated rods are separate reference data.',
  },
];

const ptfeClearanceReference = [
  'PTFE Heater Installation Clearances and Catalog Example',
  [
    'Page 4 of the ',
    ['Process Technology Heater Reference Guide', 'https://www.processtechnology.com/wp-content/uploads/2024/05/heaterinstallation.pdf'],
    ' gives these installation checks. Apply the instructions for the selected heater construction and tank.',
  ],
  {
    anchor: 'ptfe-heater-manufacturer-clearance-reference',
    answer: 'The cited guide gives three separate checks: low-level shutoff at least 1 in (25.4 mm) above the top of the hot zone, at least 1 in between the heater sheath and tank at all points, and at least 2 in (50.8 mm) above accumulated parts or sludge. Measure the bottom gap from the highest expected accumulation, not just the bare tank floor. One clearance does not replace the other two; apply the selected heater’s installation instructions.',
    table: [
      ['Installation check', 'Reference guide minimum'],
      ['Low-level shutoff above the top of the hot zone', '1 in (25.4 mm)'],
      ['Sheath clearance from the tank', '1 in (25.4 mm)'],
      ['Clearance above accumulated parts or sludge', '2 in (50.8 mm)'],
    ],
    tableNote: 'The Process Technology HX data sheet separately lists a 10 W/in² design, single-phase ratings from 500 W to 9,000 W and a catalog voltage range of 120 to 480 V. Check the available model and its approved watt density for the actual solution, level, deposit history and agitation.',
    links: [['View the Process Technology HX data sheet', 'https://www.processtechnology.com/wp-content/uploads/2024/05/hx-datasheet-2022-0521.pdf']],
  },
];

const cartridgeControllerReference = [
  'Catalog Example of PID Drive and SSR Load Checks',
  'Check the drive and power ratings separately. The following Omron values are reference examples for one heater zone.',
  {
    anchor: 'cartridge-controller-catalog-drive-and-load',
    table: [
      ['Catalog component', 'Signal side', 'Load-side detail'],
      ['Omron E5CC-QX2AUM-000 PID controller', '12 V DC ±20% PNP SSR drive, 21 mA maximum output load.', 'Use the output to command a compatible switching input.'],
      ['Omron G3NA-210B-UTU solid-state relay, DC-input version', '4 to 32 V DC operating input, 7 mA maximum input current.', 'At 40 °C, Omron lists 0.1 to 4 A without a heat sink and 0.1 to 10 A with the specified heat sink.'],
    ],
    tableNote: 'The 4 A heater zone reaches the published no-heat-sink limit at 40 °C. Review the actual current, switching duty and cabinet ambient. Use the manufacturer’s derating and installation instructions for the selected relay and heat sink.',
    links: [
      ['View the Omron E5CC-U catalog', 'https://www.ia.omron.com/data_pdf/cat/e5_c_e5_c-t_h177-e1_14_18.pdf?id=3101'],
      ['View the Omron G3NA input and load ratings', 'https://www.ia.omron.com/products/family/992/specification.html'],
    ],
  },
];

const hotRunnerCoilReference = [
  'Mini-Coil Catalog Example With and Without a Thermocouple',
  [
    'For the selected axial cam-clamp configuration, the ',
    ['Tempco catalog', 'https://www.tempco.com/Tempco/Resources/05-Coil-And-Cable-Resources/MiniCoilBndHtrCatalogPages.pdf'],
    ' lists the same 0.750 in inside diameter, 2.00 in length and 240 V, 323 W rating for these two part numbers on page 5-27.',
  ],
  {
    anchor: 'hot-runner-coil-catalog-example',
    answer: 'Check sensor configuration separately from the coil heater’s size and electrical load. Tempco HRN00103 is heater-only; HRY00113 includes a Type J thermocouple. Both listed axial cam-clamp versions have a 0.750 in inside diameter, 2.00 in catalog length and 323 W rating at 240 V. Independently calculated rated-load current is about 1.35 A and nominal V²/P resistance about 178.33 Ω; these are not measured cold-resistance limits. For the Type J version, verify sensor polarity, input configuration, sensing location and connector pins separately from the heater power leads. The catalog dimensions do not establish the complete nozzle fit or pinout.',
    table: [
      ['Tempco part number', 'Sensor configuration'],
      ['HRN00103', 'Heater only'],
      ['HRY00113', 'With Type J thermocouple'],
    ],
    tableNote: 'Confirm clamping, terminal clearance and the sensor input on the actual nozzle assembly before selecting a replacement.',
  },
];

const ductSensorLengthReference = [
  'Catalog Probe-Length Options for Duct Temperature Sensors',
  [
    'The ',
    ['Dwyer Series TE catalog', 'https://assets.dwyeromega.com/spec/TE.pdf'],
    ' lists these probe length options and identifies DFG as duct mounting with a general-purpose enclosure. Specify the sensor type separately when comparing configurations.',
  ],
  {
    anchor: 'duct-sensor-catalog-lengths', sizingTool: 'ductReach',
    table: [
      ['Catalog probe length code', 'Listed probe length', 'Metric equivalent'],
      ['04', '4 in', '101.6 mm'],
      ['08', '8 in', '203.2 mm'],
    ],
    tableNote: 'Check the assembly drawing for the location of its sensing element. Account for duct wall, insulation and any mounting standoff when locating that point in the installed air stream.',
  },
];

const siliconeHeaterMountingReference = [
  'Catalog Temperature Ratings by Silicone Heater Mounting Option',
  [
    'On page 9-7, the ',
    ['Tempco silicone rubber heater catalog', 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf'],
    ' gives separate maximum operating temperatures for its stock smooth and pressure-sensitive adhesive-backed heaters.',
  ],
  {
    anchor: 'silicone-heater-stock-mounting-ratings',
    table: [
      ['Tempco stock construction', 'Listed maximum operating temperature'],
      ['Standard smooth', '450 °F (232 °C)'],
      ['Pressure-sensitive adhesive (PSA) backing', '300 °F (149 °C)'],
    ],
    tableNote: 'These ratings apply to the listed catalog constructions. Review the actual bond line, watt density, mounting surface and operating cycle for the selected assembly.',
  },
];

const thinFilmRtd0805Reference = [
  'Manufacturer Body and Reflow Dimensions for a Thin-Film RTD',
  [
    'The ',
    ['Vishay PTS datasheet, document 28762', 'https://www.vishay.com/docs/28762/pts.pdf'],
    ' gives the following PTS 0805 dimensions on page 2. Its mounting table lists the reflow and wave soldering patterns separately.',
  ],
  {
    anchor: 'thin-film-rtd-0805-manufacturer-reference',
    table: [
      ['Dimension', 'Listed PTS 0805 value'],
      ['Body length × width', '2.00 ± 0.10 mm × 1.25 ± 0.15 mm'],
      ['Body height', '0.45 mm (+0.10/−0.05 mm)'],
      ['Recommended reflow pad length × width', '0.90 × 1.40 mm per pad'],
      ['Gap and total reflow land span', '0.90 mm gap, 2.70 mm end to end'],
    ],
    tableNote: 'Confirm the specified resistance, tolerance and part revision for the actual order. Review the mounting materials and measuring current for self-heating in the assembled device.',
  },
];

const polyimideHeaterCatalogReference = [
  'Same-Size Polyimide Film Heaters With Different Voltage Ratings',
  [
    'Page 9-8 of the ',
    ['Tempco flexible heater catalog', 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf'],
    ' lists these Kapton® film heater examples in its standard non-stock table. The resistance values below are derived from the rated voltage and watts.',
  ],
  {
    anchor: 'polyimide-heater-catalog-same-size-ratings',
    table: [
      ['Tempco catalog part', 'Listed outline', 'Rated voltage and power', 'Nominal resistance from V²/P'],
      ['SHK00004', '2 × 4 in', '120 V, 40 W', '360 Ω'],
      ['SHK00024', '2 × 4 in', '240 V, 40 W', '1,440 Ω'],
    ],
    tableNote: 'Page 9-4 lists 0.008 in (0.20 mm) nominal thickness for the SHK heater construction. Confirm the installed thickness at the bond and lead termination from the selected part drawing. Use the nameplate and manufacturer’s resistance specification when verifying a replacement.',
    links: [['Check heater voltage, wattage and resistance', '/guides/heating-element-resistance/']],
  },
];

const scrPhaseConfigurationReference = [
  'Manufacturer Example of Two-Leg and Three-Leg SCR Control',
  [
    'The ',
    ['Eurotherm EPack catalog page', 'https://www.eurotherm.com/products/power-control/power-controllers/epack-compact-scr-power-controllers/'],
    ' identifies separate 2PH and 3PH variants for three-phase systems. Specify the load connection and balance when selecting a model.',
  ],
  {
    anchor: 'scr-power-controller-phase-configuration',
    answer: 'Specify the load connection and current in each supply line before selecting a three-phase SCR controller. Eurotherm describes EPack 2PH as two-leg control for three-phase loads, particularly balanced loads; EPack 3PH controls all three legs and is described for unbalanced loads as well. In the independent balanced 18 kW, 400 V delta example at full conduction, each 6 kW branch carries 15 A while each supply line carries about 26.0 A. Use the line-current basis for the controller review, then check the selected topology, firing mode, cold-load behavior and thermal ratings. The example is not a wiring diagram or an unbalanced-load calculation.',
    table: [
      ['Eurotherm variant', 'Manufacturer description', 'What to confirm on the equipment drawing'],
      ['EPack 2PH', 'Three-phase, two-leg control, described as suited to balanced loads.', 'Confirm the load balance during operation and that the proposed wiring and firing mode are supported.'],
      ['EPack 3PH', 'Three-phase, three-leg control. Eurotherm describes control of each phase for unbalanced loads as well.', 'Provide current by line and the load arrangement. Confirm the actual model ratings, alarms and cooling.'],
    ],
  },
];

const heatTraceDeratingReference = [
  'Rated Current at Controller Ambient for Raychem Elexant 4010i',
  [
    'Page 2 of the ',
    ['Raychem Elexant 4010i data sheet H60447', 'https://cdn.chemelex.com/Product%20Documents/Data%20Sheets/RAYCHEM-DS-H60447-Elexant4010i-EN.pdf'],
    ' lists the same three maximum-current values for its electromechanical relay (EMR) and solid-state relay (SSR) versions.',
  ],
  {
    anchor: 'heat-trace-controller-raychem-catalog-ratings',
    table: [
      ['Controller ambient', '4010i EMR maximum', '4010i SSR maximum'],
      ['40 °C', '32 A', '32 A'],
      ['50 °C', '24 A', '24 A'],
      ['60 °C', '16 A', '16 A'],
    ],
    tableNote: 'The catalog lists a maximum of 277 V AC nominal at 50/60 Hz. Check the selected variant and its mounting environment. Calculate the actual cable load with the cable manufacturer’s startup data and use the specified circuit protection.',
  },
];

const raychemBtvColdStartReference = [
  'Raychem 5BTV Circuit Length at Different Startup Temperatures',
  [
    'Page 3 of the ',
    ['Raychem BTV data sheet H51086', 'https://cdn.chemelex.com/Product%20Documents/Data%20Sheets/RAYCHEM-DS-H51086-BTV-EN.pdf'],
    ' lists these maximum lengths for 5BTV-CR/CT at 120 V on a 20 A breaker.',
  ],
  {
    anchor: 'self-regulating-cable-raychem-btv-reference',
    table: [
      ['Ambient at startup', 'Listed maximum heating cable length'],
      ['50 °F (10 °C)', '270 ft'],
      ['0 °F (−18 °C)', '190 ft'],
      ['−20 °F (−29 °C)', '165 ft'],
      ['−40 °F (−40 °C)', '145 ft'],
    ],
    tableNote: 'The Celsius values are the rounded equivalents in the catalog. Check the actual cable, voltage, protection and installation limits. Compare heat output against the heat loss at the maintenance temperature as a separate check.',
    links: [['Compare controller ambient and current ratings', '/temperature-controls/heat-trace-controllers/#heat-trace-controller-current-derating']],
  },
];

const pipeClampDiameterReference = [
  'Steel Pipe Outside Diameters and Two Type K Clamp Examples',
  [
    'The ',
    ['Wheatland standard pipe brochure', 'https://www.wheatland.com/wp-content/uploads/2017/12/Standard-Pipe-Brochure-2.pdf'],
    ' lists the same outside diameter in Schedule 40 and Schedule 80 for the two nominal sizes below.',
  ],
  {
    anchor: 'pipe-clamp-thermocouple-pipe-and-probe-reference',
    table: [
      ['Pipe or clamp', 'Catalog outside diameter or fit range'],
      ['ASTM A53 steel pipe, NPS 1', '33.4 mm (1.315 in)'],
      ['ASTM A53 steel pipe, NPS 1¼', '42.2 mm (1.660 in)'],
      [['Fluke 80PK-8 clamp', 'https://www.fluke.com/en-us/product/accessories/probes/fluke-80pk-8'], '6.4–34.9 mm pipe diameter'],
      [['Fluke 80PK-10 clamp', 'https://www.fluke.com/en-us/product/accessories/probes/fluke-80pk-10'], '32–64 mm pipe diameter'],
    ],
    tableNote: 'These are nominal pipe dimensions and published diameter ranges for two reference probes. Measure the actual pipe and confirm contact, usable temperature range, lead clearance and meter input.',
  },
];

const dualThermocoupleWikaReference = [
  'WIKA TC10-B Dual Sensor and Transmitter Connections',
  [
    'Page 9 of the ',
    ['WIKA TC10-B data sheet TE 65.02', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6502_en_co.pdf'],
    ' describes the sensor connections for a single-input transmitter and for the T38 in redundancy mode.',
  ],
  {
    anchor: 'dual-thermocouple-wika-tc10b-reference',
    table: [
      ['TC10-B transmitter arrangement', 'Sensor pairs used', 'What the receiving system gets'],
      ['Single-input transmitter as described in the data sheet', 'Sensor 1 connected. Sensor 2 leads are insulated and left unconnected in the head.', 'One transmitter output from sensor 1.'],
      ['T38 configured for redundancy', 'Both sensors connected to the same T38.', 'One 4–20 mA loop. The configured redundancy determines the response to a sensor fault.'],
    ],
    tableNote: 'Identify both pairs and their polarity by the selected assembly drawing. Specify separate receiver inputs if both readings must be available independently, and confirm the required electrical isolation and failure response.',
    links: [['View the WIKA T38 input and output specifications', 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-transmitters/ds_te3801_en_co.pdf']],
  },
];

const stegoPtcInrushReference = [
  'STEGO HG 140 PTC Heater Capacity and Inrush Examples',
  [
    'The ',
    ['STEGO HG 140 catalog', 'https://www.stego-group.com/en-us/products/hg-140'],
    ' lists these heating capacities and inrush currents. Its operating-voltage range is 120–240 V AC/DC.',
  ],
  {
    anchor: 'ptc-stego-hg140-catalog-inrush',
    table: [
      ['STEGO part', 'Listed heating capacity', 'Listed inrush current'],
      ['14007.0-00', '100 W', '4.5 A'],
      ['14008.0-00', '150 W', '9 A'],
    ],
    tableNote: 'STEGO notes about 10% lower heating capacity below 140 V AC/DC. The catalog figures are for the listed heater assemblies. Check the intended supply, lowest startup temperature and peak duration when assessing the branch and switching equipment.',
  },
];

const tempcoCartridgeHeatedLengthReference = [
  'Tempco Type N Cartridge Heater Cold-End Dimensions',
  [
    'Page 2-5 of the ',
    ['Tempco Hi-Density Cartridge Heater catalog', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf'],
    ' gives this example for a standard Type N termination. The dimensions can change with the termination style.',
  ],
  {
    anchor: 'high-density-cartridge-tempco-heated-length',
    answer: 'Use the active heated length rather than the full body when calculating sheath loading. In the cited standard Hi-Density Type N lead-termination example, 6 − 3/8 − 1/4 = 5⅜ in of effective heated length. With the drawing’s independently assumed actual diameter of 0.500 in and 300 W, that gives about 35.53 W/in²; using the full 6 in instead gives about 31.83 W/in². These are calculation results, not permitted loadings for an arbitrary bore. Cold sections vary with the selected construction and termination.',
    table: [
      ['Dimension', 'Catalog example'],
      ['Overall heater body length', '6 in'],
      ['Unheated lead end', '3/8 in'],
      ['Unheated disc end', '1/4 in'],
      ['Effective heated length', '5-3/8 in'],
      ['Independent loading calculation used in the drawing', 'For the assumed actual 0.500 in diameter and 300 W: 300 ÷ (π × 0.500 × 5.375) ≈ 35.53 W/in². Substituting the full 6 in body gives about 31.83 W/in² and includes unheated surface. The diameter and power are illustrative inputs, not a selected Tempco part or a HeatThermo rating.'],
    ],
    tableNote: 'The illustrated diameter and wattage are calculation inputs. The catalog’s maximum recommended watt density chart uses an oxidized mild steel block and a thermocouple 1/2 in from the heater. Review the actual bore fit, tool material, sensor placement and operating temperature for the proposed loading.',
  },
];

const tempcoCartridgeJunctionReference = [
  'Tempco Built-In Type K Junction Options',
  [
    'Page 2-58 of the ',
    ['Tempco cartridge heater catalog', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf'],
    ' identifies these built-in Type K junctions. Each option has a different sensing position or sheath connection.',
  ],
  {
    anchor: 'cartridge-heater-tempco-junction-reference',
    answer: 'Choose the sensing position as well as the thermocouple type and sheath connection. In the cited Tempco examples, TK1 is grounded at the disc end, TK2 is ungrounded 1/8 in behind the end disc, and TK3 is ungrounded at the heater’s center. The manufacturer describes TK3 as a heater-core measurement and advises against using it to control process temperature. Mark the required tool or process measurement point and confirm how the selected junction relates to it; a built-in Type K label alone does not establish that the intended point is being measured.',
    table: [
      ['Tempco option', 'Junction location', 'Sheath connection'],
      ['TK1', 'At the disc end', 'Grounded'],
      ['TK2', '1/8 in (3.175 mm) behind the end disc', 'Ungrounded'],
      ['TK3', 'Center of the heater length and diameter', 'Ungrounded'],
    ],
    tableNote: 'Tempco describes TK3 as a heater-core measurement and advises against using it to control process temperature. Confirm the selected options, available diameter, minimum length and actual thermal contact with the tool.',
  },
];

const omegaWasherSeatReference = [
  'Omega WT Washer Thermocouple Hole and Body Dimensions',
  [
    'The ',
    ['Omega WT data sheet', 'https://assets.dwyeromega.com/spec/WT.pdf'],
    ' lists the fastener hole and complete washer body dimensions separately. These two ordering codes use Type K and the catalog 12 in lead option.',
  ],
  {
    anchor: 'washer-thermocouple-omega-wt-reference',
    table: [
      ['Omega part', 'Nominal screw designation', 'Listed hole diameter', 'Listed body width × length'],
      ['WTK-8-12', '#8 / M4', '4.32 mm', '6.5 × 22 mm'],
      ['WTK-10-12', '#10 / M4.5', '4.95 mm', '9 × 25 mm'],
    ],
    tableNote: 'Both are catalog grounded-junction examples. Use the latest part drawing for hole and seat tolerances. Check the full fastening stack and access for the side-exit lead.',
  },
];

const wikaFlangedRtdImmersionReference = [
  'WIKA TR10-F Protection Tube and Immersion Reference',
  [
    'Pages 11, 13 and 16 of the ',
    ['WIKA TR10-F data sheet TE 60.06', 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6006_en_co.pdf'],
    ' locate the U1 datum and list the tube sizes and standard insertion lengths.',
  ],
  {
    anchor: 'flanged-rtd-wika-tr10f-reference',
    table: [
      ['Check', 'WIKA reference or worked example'],
      ['Straight protection tube, form 2F', '12 mm outside diameter with 2.5 mm wall is one listed option.'],
      ['Standard U1 lengths for form 2F', '225, 315 and 465 mm'],
      ['Immersion into the process medium', 'The data sheet calls for at least 10 times the protection tube outside diameter. For 12 mm OD this gives 120 mm.'],
      ['Illustrated nozzle example', '225 mm flange-face insertion minus 115 mm to the process opening leaves 110 mm immersed.'],
    ],
    tableNote: 'The nozzle distance is illustrative. Use the actual installed flange assembly and application requirements to check insertion, mechanical loads and clearance inside the vessel.',
  },
];

const ceramicxQuartzEnvelopeReference = [
  'Ceramicx Single-Tube Quartz Body and Lead Dimensions',
  [
    'Pages 1 and 2 of the ',
    ['Ceramicx STQH dimension drawings', 'https://www.ceramicx.com/download/18.3d9c369a19ed430dce8d7/1781683430089/STQH_drawings_25w50.pdf'],
    ' show the two body sizes and identify the unheated region.',
  ],
  {
    anchor: 'quartz-emitter-ceramicx-stqh-reference',
    table: [
      ['Ceramicx model', 'Listed body envelope', 'Separate lead dimension shown'],
      ['STQH 100', '100 × 100 mm', '120 mm'],
      ['STQH 112', '112 × 112 mm', '120 mm'],
    ],
    tableNote: 'The 105 mm reflector opening is an example. Use the current drawing and installed tolerances to check the tube body, support positions, leads and service access.',
  },
];

const sanitaryWikaTr21Reference = [
  'WIKA TR21-A Insert Length With TW22 Protection Tube',
  [
    'Pages 3 and 11–12 of the ',
    ['WIKA TR21-A data sheet TE 60.26', 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6026_en_co.pdf'],
    ' distinguish the process insertion and the replacement insert length. The table uses the 1 to 1½ in ASME BPE Tri-Clamp row.',
  ],
  {
    anchor: 'sanitary-rtd-wika-tr21a-dimensions',
    table: [
      ['Dimension', 'Value for this example'],
      ['Flange outside diameter D', '50.5 mm'],
      ['Neck tube length M', '20.35 mm'],
      ['Selected process insertion U1', '50 mm'],
      ['Calculated replacement probe insertion l1', '70.35 mm'],
    ],
    tableNote: 'WIKA recommends face-sensitive measuring resistors for protection tube insertion lengths under 50 mm. Check the current tube drawing, spring travel and complete process connection for the selected assembly.',
  },
];

const ceramicxTroughReference = [
  'Ceramicx Trough Emitter Body Dimensions and Spacing',
  'Ceramicx lists these body dimensions for its full and half trough models. Both product pages give a 5 mm minimum recommended gap between elements and a recommended radiation distance of 100–200 mm.',
  {
    anchor: 'ceramic-ir-ceramicx-trough-catalog-dimensions',
    table: [
      ['Ceramicx emitter', 'Listed body dimensions', 'Available catalog power range'],
      [['Full trough element FTE', 'https://www.ceramicx.com/infrared-products/infrared-element/ceramic-element/ceramic-trough-element/full-trough-element-fte'], '245 × 60 × 35 mm', '150–1,000 W'],
      [['Half trough element HTE', 'https://www.ceramicx.com/infrared-products/infrared-element/ceramic-element/ceramic-trough-element/half-trough-element-hte'], '122 × 60 × 35 mm', '125–500 W'],
    ],
    tableNote: 'The 249 mm layout includes two bodies and one nominal 5 mm gap. Use the specific mounting drawings and allow for the reflectors, enclosure and connections. Evaluate the installed heat distribution with the actual target and line speed.',
  },
];

const radixLeadWireReference = [
  'Radix MGT-450 Examples by Finished Wire Diameter',
  [
    'The ',
    ['Radix MGT-450 catalog', 'https://www.radix-wire.com/products/high-temp/450c-550c/mgt-450/'],
    ' lists both examples at 14 AWG with 41 strands and gives separate outside diameters and voltage ratings.',
  ],
  {
    anchor: 'high-temperature-wire-radix-mgt-reference',
    table: [
      ['Radix part', 'Listed outside diameter', 'Listed rating and UL style'],
      ['BDT14C041', '3.07 mm', '450 °C, 300 V, UL 5128'],
      ['BFT14C041', '3.53 mm', '450 °C, 600 V, UL 5107'],
    ],
    tableNote: 'Check the part-specific finished diameter, bend radius and fit range of the approved grommet or gland. The wire temperature rating and the temperature rating of the termination are separate checks.',
  },
];

const handheldThermocoupleReaderReference = [
  'Single- and Dual-Channel Handheld Type K Thermometer Examples',
  'Testo lists a Type K instrument range of −50 to +1,000 °C for both readers. Check the probe’s temperature limits, contact geometry and connector separately before choosing the complete measurement setup.',
  {
    anchor: 'handheld-type-k-reader-comparison',
    answer: 'Choose the handheld reader by input count, then check the actual probe and measurement conditions. Testo 925 has one Type K input; Testo 922 has two inputs and a differential display. Both readers list a −50 to +1,000 °C instrument range, but that range does not rate every attached probe. The optional 0602 0393 surface probe lists −60 to +300 °C and a short-term limit of +500 °C; the short-term limit does not establish suitability for sustained measurements at 350 °C. Testo specifies reader accuracy separately from probe accuracy. Keep the selected model’s units, accuracy conditions and digit allowance, and evaluate probe tolerance and surface contact separately. Readings of 80 °C and 65 °C differ by 15 K; this subtraction does not establish the accuracy of the difference.',
    table: [
      ['Testo model', 'Inputs / display', 'Included probes'],
      [['testo 925 (0563 0925)', 'https://www.testo.com/en-US/testo-925/p/0563-0925'], 'One Type K input for spot readings at one location.', 'One Class 1 Type K probe, part 0602 4093.'],
      [['testo 922 (0563 0922)', 'https://www.testo.com/en-US/testo-922/p/0563-0922'], 'Two Type K inputs with a differential temperature display for comparing two points.', 'Two Class 1 Type K probes, part 0602 4093.'],
    ],
    tableNote: 'For a supply and return check, readings of 80 °C and 65 °C give a difference of 15 K. Use probes suited to both measurement points. The optional Testo 0602 0393 surface probe has a listed range of −60 to +300 °C. For a sustained 350 °C surface check, select a probe rated for that duty.',
    links: [
      ['Compare surface and insertion probe designs', '/thermocouples/handheld-probes/'],
      ['View the Testo 925 data sheet', 'https://static.testo.com/image/upload/US/testo-925-datasheet-198x-231x-us.pdf'],
      ['View the Testo 922 data sheet', 'https://static.testo.com/image/upload/US/testo-922-datasheet-198x-229x-us.pdf'],
      ['View the Testo 0602 0393 surface probe specifications', 'https://www.testo.com/en-US/fast-action-surface-probe-with-spring-thermocouple-for-une/p/0602-0393'],
    ],
  },
];

const wirelessThermocoupleSystemReference = [
  'Wireless Thermocouple Examples by Receiver and Recording Interval',
  'Specify how often the logger must record a temperature and how soon that reading must reach the receiving system. Check both intervals with the receiver, network and alarm settings you intend to use.',
  {
    anchor: 'wireless-thermocouple-receiver-and-reporting',
    answer: 'Select the receiving architecture and distinguish measurement time from data delivery. In the cited local MadgeTech RFTCTemp2000A setup, a separate RFC1000 transceiver connects to a Windows PC running MadgeTech 4; Testo Saveris 2-T3 uses Wi-Fi and the Testo Cloud. Saveris measurement and communication intervals are separate and depend on the cited Cloud plan. With a supported Advanced configuration measuring every 5 minutes and communicating every 15 minutes, three measurements per channel are scheduled in each upload period. That calculation does not guarantee delivery time or recovery after a dropout. Verify the actual receiver, licence and network configuration, then compare original measurement timestamps with arrival times, missing records, duplicates and stale-value indications during a controlled interruption test.',
    table: [
      ['Model', 'Input / receiver', 'Timing / memory'],
      ['MadgeTech RFTCTemp2000A', 'One external thermocouple input plus an internal ambient channel. The local PC setup uses a separate RFC1000 transceiver connected by USB to a Windows PC running MadgeTech 4.', 'The listed measurement interval is 1 second to 24 hours, with 16,128 stored readings per channel. Verify the update time at the PC during the site trial.'],
      ['Testo Saveris 2-T3 (0572 2033)', 'Two external J, K or T thermocouple inputs. The logger sends readings to the Testo Cloud over Wi-Fi.', 'Measurement and communication intervals are configured separately. Testo lists 15 minutes to 24 hours for each interval on Basic and 1 minute to 24 hours on Advanced. The operating manual lists memory for 10,000 readings per channel.'],
    ],
    tableNote: 'On Testo Advanced, a 5-minute measuring interval and a 15-minute communication interval schedule three measurements per channel in each upload period. Record both the measurement times and when the data becomes available. In a test setup, interrupt the link briefly and check which readings are available after reconnection.',
    links: [
      ['Compare measurement timing and record plans', '/temperature-controls/thermocouple-data-loggers/#thermocouple-logger-channel-timing-and-record-plan'],
      ['View the MadgeTech RFTCTemp2000A specifications', 'https://www.madgetech.com/download/rftctemp2000a-specification-sheet/?wpdmdl=201638'],
      ['View the MadgeTech RFTCTemp2000A receiver setup', 'https://www.madgetech.com/download/rftctemp2000a-product-user-guide/?wpdmdl=201634'],
      ['View the Testo Saveris 2 data sheet', 'https://static.testo.com/image/upload/US/testo-saveris-2-datasheet-us.pdf'],
      ['View the Saveris 2 operating instructions', 'https://static.testo.com/image/upload/Instruction-manual-and-Software/Instruction-manuals/testo-saveris-2-instruction-manual-us.pdf'],
    ],
  },
];

const thermocoupleLoggerCatalogReference = [
  'Manufacturer Examples of Multi-Channel Thermocouple Logging',
  'Compare how each manufacturer specifies timing and data storage. For a test plan, give the required interval between readings on the same channel with all intended channels enabled.',
  {
    anchor: 'thermocouple-logger-catalog-comparison',
    drawing: {
      src: '/assets/heatthermo-pico-tc08-host-recording-reference.png', width: 2304, height: 1776,
      alt: 'Original Pico TC-08 reference diagram with eight thermocouple inputs, host acquisition, USB power from the host and host-managed CSV records',
      caption: 'Pico TC-08 is the manufacturer reference in this original functional diagram. Its eight inputs feed a USB-connected instrument; the illustrated PicoLog host acquires and stores the records and supplies USB power. The arrows show data and power roles, not a USB connector pinout or a HeatThermo model.',
      download: ['Download the original TC-08 reference diagram (PDF)', '/assets/heatthermo-pico-tc08-host-recording-reference.pdf'],
    },
    table: [
      ['Manufacturer model', 'Inputs and timing', 'Recording and retrieval'],
      [['PicoLog USB TC-08', 'https://www.picotech.com/data-logger/picolog-tc-08-thermocouple-data-logger'], '8 thermocouple inputs. The specified conversion time adds 100 ms per channel and 100 ms for cold-junction compensation. That totals about 0.9 s for a scan of all eight inputs with compensation enabled.', 'USB connection and power. PicoLog 6 supports CSV export.'],
      [['Testo 176 T3', 'https://www.testo.com/en-UK/testo-176-t3/p/0572-1763'], '4 external thermocouple inputs. The specified interval is 1 s to 24 h for logging and 2 s to 24 h for online measurement.', 'Battery-powered with memory for up to 2 million measurement values. Transfer readings by USB or an optional SD card.'],
    ],
    tableNote: 'Check the recorded interval in the intended mode. For an unattended test, specify how long the run lasts, which channels record together and the required export format.',
    links: [['View the Testo 176 T3 data sheet', 'https://static.testo.com/image/upload/HQ/testo-176-t3-t4-data-sheet.pdf']],
  },
];

const thermocoupleMultiplexerReference = [
  'Thermocouple Multiplexer Examples and Full-Scan Timing',
  'Both Keysight modules fit the DAQ970A and DAQ973A mainframes and have built-in thermocouple reference junctions. Use the temperature scan rate when estimating how often each probe will be read.',
  {
    anchor: 'thermocouple-multiplexer-model-comparison',
    answer: 'Use thermocouple-capable channel count and temperature-mode scanning rate when selecting a thermocouple multiplexer. Keysight DAQM901A has 20 thermocouple-capable channels plus two dedicated current inputs; DAQM902A has 16 thermocouple-capable channels. In the cited DAQ970A/DAQ973A systems, nominal temperature rates are 50 and 150 channels/s respectively. Dividing 16 enabled thermocouple channels by those rates gives about 0.32 s and 0.11 s per scan. These are count/rate estimates, not guaranteed revisit intervals or simultaneous samples. Verify consecutive timestamps for the same probe with the actual scan list, integration settings, settling delays and triggers enabled.',
    table: [
      ['Keysight module', 'TC inputs / relays', 'Nominal rates'],
      ['DAQM901A', '20 thermocouple-capable channels switched by armature relays. Two additional inputs are dedicated to current measurements.', '50 channels/s in temperature mode and 80 channels/s for DC voltage or resistance.'],
      ['DAQM902A', '16 thermocouple-capable channels switched by reed relays.', '150 channels/s in temperature mode and 250 channels/s for DC voltage or resistance.'],
    ],
    tableNote: 'At the listed temperature rates, a scan of 16 thermocouple inputs takes about 0.32 s on the DAQM901A or 0.11 s on the DAQM902A. These estimates use channel count divided by the nominal rate. To verify the actual revisit interval, compare consecutive timestamps for the same channel with the intended scan list, integration settings, triggers and delays enabled.',
    links: [
      ['Compare logger channel timing and record intervals', '/temperature-controls/thermocouple-data-loggers/#thermocouple-logger-channel-timing-and-record-plan'],
      ['Verify the instrument input during calibration', '/guides/temperature-sensor-calibration/#verify-a-transmitter-or-controller-input'],
      ['View the Keysight DAQ970A and DAQ973A technical overview (pp. 12 and 21)', 'https://www.keysight.com/content/dam/keysight/en/doc/ungate/technical-overviews/5992-3168.pdf'],
    ],
  },
];

const campbellRemoteReferenceBlock = [
  'AM25T Manufacturer Reference: Locate the Remote Reference Block',
  ['The ', ['Campbell Scientific AM25T product description', 'https://www.campbellsci.com/products/am25t'], ' describes 25 thermocouple selections connected sequentially to a common differential measurement path. A PRT attached to the module grounding bar provides the temperature reference used with the measurements. Keep the actual module and compatible logger instruction together when reviewing cold-junction compensation.'],
  {
    anchor: 'am25t-remote-reference-block',
    drawing: {
      src: '/assets/heatthermo-campbell-am25t-reference-block.png', width: 2304, height: 1776,
      alt: 'Original Campbell AM25T functional reference with 25 thermocouple selections, a PRT at the module grounding bar and a compatible logger using the selected millivolt and reference-temperature measurements',
      caption: 'Original functional reference for Campbell AM25T. The dashed reference path represents a value used in compensation, not an additional physical terminal. Use the manufacturer instruction for the PRT measurement, selected-channel sequence, control, power and actual connections. These are manufacturer-specific features, not specifications for every multiplexer.',
      download: ['Download the original AM25T reference diagram (PDF)', '/assets/heatthermo-campbell-am25t-reference-block.pdf'],
    },
    table: [
      ['AM25T source feature', 'System review'],
      ['25 thermocouple selections', 'The module switches the low-level measurement path in sequence. Confirm the actual logger, channel assignments and programming instruction.'],
      ['Common differential output path', 'The selected thermocouple signal reaches a compatible differential input. This is a raw measurement path, not a universal Modbus temperature-output claim.'],
      ['PRT at the module grounding bar', 'Use the documented reference-temperature measurement for that module. The receiving instrument location can have a different temperature from the module reference block.'],
      ['Reference block and thermal gradients', 'The manufacturer describes the block, ground plane and cover as measures to reduce thermal gradients. Preserve the documented installation conditions and verify the assembled path.'],
    ],
    tableNote: 'This example explains the reference-temperature location. It does not assign AM25T channel count, timing or compatibility to another module, and it is not a terminal wiring drawing. Specify the exact module, logger and firmware or program before reviewing the installed system.',
    links: [['Read the AM25T manufacturer product and compatibility information', 'https://www.campbellsci.com/products/am25t']],
  },
];

const omronSsrAcDcOutputReference = [
  'Omron SSR Model Reference: DC Input and Heater Output Are Separate',
  ['Page 4 of the ', ['Omron G3NA data sheet', 'https://www.ia.omron.com/data_pdf/cat/g3na_j166-e1_2_12.pdf?id=992'], ' lists input ratings separately from load ratings. The DC-input versions of G3NA-210B-UTU and G3NA-D210B-UTU share a 5–24 V DC rated input and a 4–32 V DC operating input range, while their load outputs are different. Compare the complete model and input version when specifying a cartridge-heater zone.'],
  {
    anchor: 'cartridge-controller-ac-dc-ssr-model-reference',
    drawing: {
      src: '/assets/heatthermo-omron-g3na-ac-dc-output-reference.png', width: 2304, height: 1776,
      alt: 'Original Omron G3NA comparison showing 4 to 32 volt DC operating inputs for two DC-input versions, a 19 to 264 volt AC output range for G3NA-210B-UTU and a 4 to 220 volt DC output range for G3NA-D210B-UTU',
      caption: 'Two independent manufacturer-model comparisons, not a proposed parallel drive or complete heater circuit. The DC-input versions have the same listed operating input-voltage range; the source gives different AC and DC load-voltage ranges. Input-table conditions are 25 °C. Check load current, heat sink, cabinet ambient and required protective functions separately.',
      download: ['Download the original AC and DC SSR comparison (PDF)', '/assets/heatthermo-omron-g3na-ac-dc-output-reference.pdf'],
    },
    table: [
      ['Omron model / DC-input version', 'Input rating at 25 °C', 'Load-voltage fields'],
      ['G3NA-210B-UTU', 'Rated 5–24 V DC; operating 4–32 V DC', 'Rated 24–240 V AC; operating 19–264 V AC'],
      ['G3NA-D210B-UTU', 'Rated 5–24 V DC; operating 4–32 V DC', 'Rated 5–200 V DC; operating 4–220 V DC'],
    ],
    tableNote: 'These voltage fields belong to the cited input versions and manufacturer models. They do not establish a complete cartridge-kit rating, load-current allowance, cooling arrangement or shutdown function. For a 12 V DC heater, identify the actual DC source and the selected output’s DC load capability; a matching control-input voltage alone is not the load-side review.',
    links: [['Read Omron G3NA input and output specifications', 'https://www.ia.omron.com/products/family/992/specification.html']],
  },
];

const thermocoupleSelectorOemReference = [
  'Catalog Examples of Two-Pole Thermocouple Selector Switches',
  'Use these Omega catalog examples to compare channel count, contact action and panel fit. Both switches select a thermocouple pair and include a separate off position.',
  {
    anchor: 'thermocouple-selector-switch-catalog-comparison',
    drawing: {
      src: '/assets/heatthermo-omega-sw142g-six-channel-reference.png', width: 2304, height: 1776,
      alt: 'Original Omega SW142G-6-B functional reference showing six probe selections and two linked paths carrying CH3 positive and negative to a compatible thermocouple readout',
      caption: 'The Omega SW142G-6-B catalog reference has six measuring selections, two poles and break-before-make action. This original diagram illustrates the settled CH3 pair only. Check the actual terminal map, separate OFF arrangement and readout recovery from the ordered documents. Line colors distinguish paths and are not thermocouple wire-color codes.',
      download: ['Download the original six-channel selection diagram (PDF)', '/assets/heatthermo-omega-sw142g-six-channel-reference.pdf'],
    },
    table: [
      ['Omega model', 'Channels and contacts', 'Mount and terminals'],
      ['OSW3-12', '12 positions plus off, two poles, silver-plated contacts and make-before-break action.', '76 mm (3 in) size with screw terminals. Use the model mounting template to mark the panel opening.'],
      ['SW142G-6-B', '6 positions plus off, two poles, gold-plated contacts and break-before-make action.', '¼ DIN, 96 mm square bezel, 92 mm diameter panel cutout and 63 mm panel depth. Push-in terminals.'],
    ],
    tableNote: 'Use the mounting template for the exact opening and allow rear clearance for the wires. Check how the shared readout should behave between positions before selecting a contact action.',
    links: [['View the Omega OSW and SW14 catalog specification', 'https://assets.omega.com/pdf/process-switches/selector-switch/OSW_SW14.pdf']],
  },
];

const thermocoupleTransmitterMountReference = [
  'Head-Mount vs. DIN-Rail Thermocouple Transmitters',
  'Both WIKA T16 models use a 4–20 mA output. The standard versions use a 10–35 V DC loop supply. The listed Type K factory setting assigns 0 °C to 4 mA and 600 °C to 20 mA.',
  {
    anchor: 'thermocouple-transmitter-mounting-reference',
    answer: 'Select a thermocouple transmitter by its configured input, mounting and complete loop. WIKA T16.H has a Ø44 × 24.5 mm module and 33 mm mounting-hole centers; T16.R is 17.5 mm wide, 113.5 mm high and 99 mm deep. Check lid clearance, terminal access and cable routing separately from these module dimensions. The cited Type K factory setting maps 0–600 °C to 4–20 mA; an independent linear-scaling calculation gives 300 °C at 12 mA. Confirm the actual unit’s sensor type, polarity, cold-junction compensation, configured span and receiver scaling before treating those factory settings as the installed configuration.',
    table: [
      ['WIKA model', 'Module dimensions', 'Installed fit check'],
      ['T16.H', 'DIN Form B connection head with extended mounting space. Ø44 × 24.5 mm module with 33 mm between mounting-hole centers.', 'Check the head drawing for mounting-hole spacing, lid clearance and room to route the sensor leads.'],
      ['T16.R', 'Rail mounting per IEC 60715. Module is 17.5 mm wide, 113.5 mm high and 99 mm deep.', 'Allow space on the rail and clearance for terminal wiring. Check where the thermocouple or matching extension cable terminates.'],
    ],
    tableNote: 'Use the actual configured input and span when setting up the receiver. At the listed factory scaling, 12 mA corresponds to 300 °C. Verify the loop voltage at the highest specified current.',
    links: [
      ['Check the 4–20 mA loop voltage budget', '#thermocouple-transmitter-loop-voltage'],
      ['Check independent analog loops and rail-module conditions', '/temperature-controls/din-rail-temperature-transmitters/#din-rail-transmitter-width-and-channels'],
      ['View WIKA data sheet TE 16.01 (pp. 5–6 and 11)', 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-transmitters/ds_te1601_en_co.pdf'],
    ],
  },
];

const thermocoupleConditionerInputReference = [
  'Thermocouple Signal Conditioner Examples for 0–10 V and 4–20 mA',
  'Both PR electronics modules use a separate 16.8–31.2 V DC supply. For 0–10 V output, the manuals specify a receiving input impedance above 10 kΩ. For 4–20 mA output, the total load can be up to 600 Ω.',
  {
    anchor: 'thermocouple-conditioner-model-comparison',
    answer: 'Identify whether the signal conditioner receives a thermocouple pair or an analog signal from another instrument. PR electronics 3114 supports direct thermocouple input, including K, J and T, with internal cold-junction compensation; 3104 converts standard current or voltage signals. The cited manuals specify a separate 16.8–31.2 V DC supply, a voltage-output load above 10 kΩ and a current-output load up to 600 Ω. For the stated 3104 configuration of 4–20 mA input to 0–10 V output, an independent ideal linear calculation gives 5 V at 12 mA. Match the actual input type, output range, receiving load, supply and PLC scaling.',
    table: [
      ['PR model', 'Input signal', 'Setup check'],
      ['3114 universal converter', 'Accepts a direct thermocouple input, including Types K, J and T, with internal cold-junction compensation.', 'Select the thermocouple type and assign a temperature to each output endpoint. Verify the PLC response to an open sensor.'],
      ['3104 isolated converter', 'Accepts standard analog signals such as 4–20 mA from an existing temperature transmitter or 0–10 V from another instrument.', 'Select the incoming and outgoing spans with the DIP switches. Match the PLC channel to the selected output.'],
    ],
    tableNote: 'With a 3104 set to convert 4–20 mA to 0–10 V, check for 0 V at 4 mA, 5 V at 12 mA and 10 V at 20 mA. Set the PLC analog channel to the selected output range and verify its temperature scaling.',
    links: [
      ['Check the voltage budget for a loop-powered transmitter', '/temperature-controls/thermocouple-transmitters/#thermocouple-transmitter-loop-voltage'],
      ['View the PR 3114 manual', 'https://www.prelectronics.com/filearkiv/pdf-ftp/3100_series/3114/manual/3114v106_en.pdf'],
      ['View the PR 3104 manual', 'https://www.prelectronics.com/filearkiv/pdf-ftp/3100_series/3104/manual/3104v112_en.pdf'],
    ],
  },
];

const thermocoupleCalibratorReference = [
  'Thermocouple Calibrator Examples for Type K and 4–20 mA Checks',
  'Both Fluke instruments can simulate a Type K input and measure the transmitter’s loop current. The listed source accuracies apply at 18–28 °C ambient after a five-minute warm-up, on a one-year calibration cycle.',
  {
    anchor: 'thermocouple-calibrator-type-k-comparison',
    answer: 'Use a thermocouple signal calibrator to check the receiving instrument or transmitter input; checking the complete probe requires a temperature source and reference measurement. Keep the source function and reference-junction conditions with every accuracy figure. For the cited 714B Type K one-year source row covering −100 to +400 °C, the external-junction limit is ±0.3 °C; the stated internal-junction addition gives ±0.5 °C. Retain the 18–28 °C ambient and five-minute warm-up conditions. These are source limits, not complete probe accuracy or calibration uncertainty. For an independently specified linear transmitter span of 100–300 °C to 4–20 mA, the nominal check points are 4 mA at 100 °C, 12 mA at 200 °C and 20 mA at 300 °C. Set acceptance criteria separately and follow the selected instrument’s connection and compensation procedure.',
    table: [
      ['Fluke model', 'Source / loop functions', 'K source limit (100–300 °C)'],
      ['714B thermocouple calibrator', 'Sources and measures 17 thermocouple types and −10 to +75 mV. Its separate current input measures 0–24 mA.', '±0.3 °C with an external reference junction. Add 0.2 °C to the limit when using internal compensation.'],
      ['725 multifunction process calibrator', 'Sources and measures thermocouples, RTDs and DC current. Its 24 V loop supply can power a compatible two-wire transmitter and is rated up to 22 mA.', '±0.8 °C. The instrument uses automatic reference-junction compensation.'],
    ],
    tableNote: 'Select the same thermocouple type on the source and the instrument under test. Use matching thermocouple leads and follow the specified reference-junction setup. For a transmitter set to 100–300 °C with a linear 4–20 mA output, the nominal outputs are 4 mA at 100 °C, 12 mA at 200 °C and 20 mA at 300 °C. For a display check, compare the indicated temperature with each simulated setpoint using the test plan’s acceptance limits.',
    links: [
      ['Keep the reference-junction accuracy conditions', '#thermocouple-calibrator-reference-junction-accuracy'],
      ['Verify a transmitter or controller input', '/guides/temperature-sensor-calibration/#verify-a-transmitter-or-controller-input'],
      ['Check the voltage budget for a loop-powered transmitter', '/temperature-controls/thermocouple-transmitters/#thermocouple-transmitter-loop-voltage'],
      ['View the Fluke 714B manual', 'https://media.fluke.com/beab1716-14dd-40d8-977b-b10800c246d2_original%20file.pdf'],
      ['View the Fluke 725 manual', 'https://media.fluke.com/01877c17-1269-4999-80f8-b10800c25a2d_original%20file.pdf'],
    ],
  },
];

const dryBlockCalibratorReference = [
  'Dry Block Calibrator Examples by Temperature Range and Insert Fit',
  'Choose a dry well that covers the required test points, then check whether both the test probe and reference can reach its working zone. WIKA specifies stability over 30 minutes at a steady temperature in a standard insert.',
  {
    anchor: 'dry-block-calibrator-model-comparison',
    answer: 'Choose a dry-block calibrator by test temperature, insert fit and the complete probe-comparison requirements. WIKA lists −50 to +200 °C for CTD9100-COOL and +40 to +650 °C for CTD9100-650. At setpoints up to 100 °C, the cited stability figure for each is ±0.05 K, defined over 30 minutes at a stable temperature in a standard insert. WIKA separately lists accuracy of ±0.25 K for COOL and ±0.50 K for 650. The stability figure alone is not a ±0.05 K accuracy claim for an inserted probe. Include the reference, axial and radial temperature differences, immersion and probe loading in the comparison assessment. The drilled inserts list 150 mm overall length and 145 mm drilling depth; neither dimension alone locates the sensing regions or verifies the loaded working zone.',
    table: [
      ['WIKA model', 'Range / time stability', 'Insert Ø × length'],
      ['CTD9100-COOL', '−50 to +200 °C, with ±0.05 K stability. Active cooling supports test points below ambient.', 'Ø28 × 150 mm aluminum insert.'],
      ['CTD9100-650', '+40 to +650 °C. Stability is ±0.05 K up to 100 °C, and WIKA lists ±0.10 K at 600 °C.', 'Ø28 × 150 mm brass insert.'],
    ],
    tableNote: 'For the drilled inserts on both models, WIKA lists a 150 mm insert length and a 145 mm bore depth. One two-bore option pairs a 5.0 mm bore with a 6.5 mm bore. Check the actual sheath diameters and how far each probe can enter, then place both sensing regions at the same depth in the verified working zone. Include temperature gradients and reference uncertainty when assessing the probe comparison.',
    links: [
      ['Check insert depth and nominal bore clearance', '#dry-block-insert-length-and-bore-clearance'],
      ['Check the source and reference arrangement', '/guides/temperature-sensor-calibration/#calibration-reference-and-source'],
      ['View WIKA data sheet CT 41.28 (pp. 3, 8 and 10)', 'https://www.wika.com/media/Data-sheets/Calibration/Portable-temperature-calibrators/ds_ct4128_en_co.pdf'],
    ],
  },
];

const calibrationBathReference = [
  'Liquid Calibration Bath Examples by Temperature Range and Probe Fit',
  'A stirred calibration bath can hold short-stem probes or probes of different diameters in a common working zone. Check the opening with the holder fitted and measure the available immersion at the operating fill level.',
  {
    anchor: 'calibration-bath-model-comparison',
    answer: 'Select the bath and calibration fluid together, then check probe access and the loaded working zone. The cited WIKA CTB9100-225 version covers +40 to +255 °C, but its fluid table recommends DC 200.50 silicone oil in that bath from +80 to +255 °C. A 60 °C test point lies inside the bath range but below that cited fluid-use band; confirm a suitable fluid and operating procedure for the required points. Fluke 7102 lists a Ø48 mm access opening, a Ø64 mm internal well and 139 mm mechanical depth. That depth alone does not specify operating fluid height or usable probe immersion. Place the reference and test sensing regions in the verified zone, allow circulation and assess stability and uniformity with the intended holder and probe loading. Published bath stability is not the uncertainty of the complete comparison.',
    table: [
      ['Model', 'Range / time stability', 'Probe access / depth'],
      ['Fluke 7102 Micro-Bath', '−5 to +125 °C at 23 °C ambient. With Fluke 5010 oil, stability is ±0.015 °C at −5 °C and ±0.03 °C at 121 °C.', 'Ø48 mm access opening. The well is 64 mm in diameter and 139 mm deep.'],
      ['WIKA CTB9100-225 (255 °C version)', '+40 to +255 °C with a suitable fluid. WIKA lists ±0.05 K stability over 30 minutes at a stable temperature.', 'Ø60 mm working area with a listed insertion depth of 150 mm. Check access with the intended probe fixture fitted.'],
    ],
    tableNote: 'Place the reference and test sensing regions at the same depth in the verified working zone. For multiple probes, leave space for liquid circulation and wait for the loaded bath to stabilize. Check the manufacturer’s fluid limits for the test temperatures and allow for thermal expansion and probe displacement when setting the fill level.',
    links: [
      ['Check reference readout and probe accuracy together', '/temperature-sensors/digital-thermometers/reference/#reference-thermometer-readout-and-probe-accuracy'],
      ['Check the calibration source and reference arrangement', '/guides/temperature-sensor-calibration/#calibration-reference-and-source'],
      ['View the Fluke 7102 user guide', 'https://media.fluke.com/710d4a5d-e77f-4568-8148-b10800c24057_original%20file.pdf'],
      ['View WIKA data sheet CT 46.30', 'https://www.wika.com/media/Data-sheets/Calibration/Calibration-baths/ds_ct4630_en_co.pdf'],
    ],
  },
];

const pidControllerOutputReference = [
  'PID Controller Examples by Relay, SSR Drive and Current Output',
  'These Omron E5CC-U examples share a 48 × 48 mm front panel, a nominal 45 × 45 mm cutout for individual mounting and a 100–240 V AC supply. Check the socket and wiring clearance behind the panel when replacing the controller.',
  {
    anchor: 'pid-controller-output-model-comparison',
    answer: 'Match the complete PID controller order code to the receiving device. The cited Omron E5CC-U versions offer a 3 A, 250 V AC resistive relay contact, a 12 V DC ±20% SSR drive limited to 21 mA, or a linear current output with a 500 Ω maximum load. In the independent 1,200 W at 230 V example, rated heater current is about 5.22 A, above the relay contact rating. Use the SSR drive to operate a compatible control input, and select the external power device for the heater circuit. Confirm the actual output terminals, supply and mounting details before replacing the controller.',
    table: [
      ['Omron order code', 'Main control output', 'What to check on the receiving device'],
      ['E5CC-RW2AUM-000', 'SPDT relay contact rated 3 A at 250 V AC for a resistive load.', 'Check the load and switching duty. For a contactor coil, confirm coil voltage, inrush and the applicable inductive contact rating.'],
      ['E5CC-QX2AUM-000', '12 V DC ±20% PNP drive for an SSR, with a maximum output load of 21 mA.', 'Match the SSR input voltage and current draw to the drive output. Size the SSR load side against the heater circuit.'],
      ['E5CC-CX2AUM-000', 'Selectable 4–20 mA or 0–20 mA DC linear output, with a maximum load of 500 Ω.', 'Confirm the power controller accepts the selected current command and check the total series load.'],
    ],
    tableNote: 'A 1,200 W resistive heater at 230 V draws about 5.2 A at its rated conditions. This exceeds the 3 A resistive contact rating above. Select a separate heater-rated switching device and match its input to the controller output.',
    links: [
      ['Specify an SSR input and heater load', '/temperature-controls/solid-state-relays/'],
      ['Specify an SCR power controller and firing mode', '/temperature-controls/scr-power-controllers/#scr-power-controller-load-and-firing'],
      ['Check PID setup and tuning', '/guides/choose-a-heating-element/#pid-controller-setup'],
      ['View the Omron E5CC-U ordering and output specifications', 'https://www.ia.omron.com/data_pdf/cat/e5_c_e5_c-t_h177-e1_14_18.pdf?id=3101'],
    ],
  },
];

const rtdTransmitterModelReference = [
  'Pt100 and Pt1000 Transmitter Examples by Wiring and Loop Load',
  'Both WIKA series accept IEC 60751 Pt100 and Pt1000 inputs and provide 4–20 mA output. The H versions mount in a connection head and the R versions mount on a rail. The loop supply ratings below apply to the standard versions.',
  {
    anchor: 'rtd-transmitter-wiring-and-loop-load',
    table: [
      ['WIKA model', 'RTD wiring and measuring current', 'Loop supply and load'],
      ['T15.H / T15.R', 'One RTD in a 2-, 3- or 4-wire connection. Maximum measuring current is 0.2 mA for Pt100 and Pt1000.', '8–35 V DC. At 24 V, the published load formula gives approximately 744 Ω maximum.'],
      ['T38.H / T38.R', 'One RTD in a 2-, 3- or 4-wire connection, or two RTDs in 2- or 3-wire connections. WIKA lists a maximum measuring current of 0.33 mA for Pt100.', '10.5–42 V DC. The WIKA example gives 613 Ω maximum at 24 V. For HART communication, WIKA specifies a minimum load resistance of 230 Ω.'],
    ],
    tableNote: 'Use the lowest available supply voltage and the total series load, including the receiver and wiring. At 18 V and 350 Ω, the T15 load formula uses 21.5 mA, leaving about 10.48 V at the transmitter, above its 8 V minimum. The T38 formula uses 22 mA, leaving 10.30 V, below its 10.5 V minimum.',
    links: [
      ['Find the five RTD resistance and loop-current test points', '#rtd-loop-test-points'],
      ['Check the calibrator’s excitation current limits', '/temperature-controls/rtd-calibrators/#rtd-calibrator-excitation-comparison'],
      ['View WIKA T15 data sheet TE 15.01', 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-transmitters/ds_te1501_en_co.pdf'],
      ['View WIKA T38 data sheet TE 38.01', 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-transmitters/ds_te3801_en_co.pdf'],
    ],
  },
];

const dinRailTransmitterReference = [
  'DIN Rail Temperature Transmitter Examples by Width and Channel Count',
  'Start with the number of independent analog values the PLC needs. Then check the rail profile, module depth and terminal clearance for the selected transmitter.',
  {
    anchor: 'din-rail-transmitter-width-and-channels',
    answer: 'Count sensor inputs and independent analog outputs separately when choosing a DIN-rail transmitter. PR electronics 3331 has one isolated 4–20 mA output. WIKA T38.R accepts dual-sensor configurations but provides one configured 4–20 mA process value; in its sensor-2 digital mode, the second value is queried via HART. Eight independent, simultaneous 4–20 mA readings require eight analog loops. The existing eight-housing width totals exclude installation clearances. For the 3331 input/supply isolation, the manual separately lists a 2.5 kVAC test and working voltage of 300 VAC reinforced or 250 VAC for Zone 2/Div. 2 conditions. Match the applicable field and installation requirements; the test voltage is not a continuous working rating.',
    table: [
      ['Model', 'Width / depth', 'Inputs / output'],
      ['PR electronics 3331', '6.1 mm wide and 115 mm deep. The manual specifies a 35 × 15 mm DIN rail per EN 60715.', 'One Pt100 or one type J or K thermocouple input. One isolated 4–20 mA output powered by the loop.'],
      ['WIKA T38.R', '17.6 mm wide and 99 mm deep. Clips onto a 35 mm DIN rail per EN 60715.', 'Supports dual-sensor configurations, such as two 3-wire RTDs. Its single 4–20 mA output carries the configured process value. A compatible HART host can read the second sensor in digital mode.'],
    ],
    tableNote: 'For eight independently scaled 4–20 mA readings at the PLC, plan eight analog loops. Eight 3331 housings total 48.8 mm of rail width. Eight T38.R housings total 140.8 mm. Add end stops and any required spacing, and check terminal access and cable bend clearance on the cabinet drawing.',
    links: [
      ['Compare RTD transmitter inputs and loop load', '/temperature-controls/rtd-transmitters/#rtd-transmitter-wiring-and-loop-load'],
      ['Review head-mount and rail-mount thermocouple examples', '/temperature-controls/thermocouple-transmitters/#thermocouple-transmitter-mounting-reference'],
      ['View the PR electronics 3331 manual', 'https://www.prelectronics.com/filearkiv/pdf-ftp/3300_series/3331/manual/3331v107_en.pdf'],
      ['View WIKA T38 data sheet TE 38.01', 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-transmitters/ds_te3801_en_co.pdf'],
      ['View the WIKA T38 installation instructions', 'https://www.wika.com/media/Operating-instructions/Operating-instructions/Temperature/Temperature-transmitters/oi_t38_en_de.pdf'],
    ],
  },
];

const rtdCalibratorExcitationReference = [
  'Pt100 and Pt1000 Calibrator Examples by Wiring and Excitation Current',
  'Select the same RTD curve as the receiving instrument. Check the excitation current supplied by that instrument at each resistance you plan to simulate. For a pulsed input, include the pulse width and any separate sensor diagnostic pulses.',
  {
    anchor: 'rtd-calibrator-excitation-comparison',
    table: [
      ['Model', 'Pt100 and Pt1000 simulation wiring', 'Excitation limits in the Pt1000 resistance range'],
      ['Fluke 712B', 'Supports Pt100 (385) and Pt1000 (385). Use the two source terminals and the stacking leads shown in the manual for three- or four-wire transmitter inputs.', 'Resistance source mode accepts 0.05–0.8 mA for 400–1,500 Ω and 0.05–0.4 mA for 1,500–4,000 Ω. Fluke specifies excitation pulses as short as 5 ms.'],
      ['Beamex MC6', 'Supports Pt100 (385) and Pt1000 (385) simulation. Use the two leftmost R1 terminals and connect any extra sensing leads as shown in the manual.', 'From 650 to 4,000 Ω, excitation must exceed 0.1 mA and current × simulated resistance must stay below 3.25 V. Beamex lists a settling time below 1 ms with pulsed excitation.'],
    ],
    tableNote: 'At 200 °C, a nominal Pt1000 (385) is 1,758.6 Ω. With 0.6 mA continuous excitation, this point exceeds the 712B resistance source limit of 0.4 mA. On the MC6, 0.6 mA × 1,758.6 Ω is about 1.06 V, within the stated excitation limits at this point. Check the accuracy specification for your selected mode and test conditions.',
    links: [
      ['Look up the five resistance and loop test points', '#rtd-loop-test-points'],
      ['Verify the receiving instrument input', '/guides/temperature-sensor-calibration/#verify-a-transmitter-or-controller-input'],
      ['View the Fluke 712B manual', 'https://media.fluke.com/b48e6a74-19c1-4faf-addf-b10800c24414_original%20file.pdf'],
      ['View the Beamex MC6 specifications', 'https://www.beamex.com/app/uploads/2024/06/mc6-brochure.pdf'],
      ['View the Beamex MC6 wiring manual', 'https://www.beamex.com/app/uploads/2026/06/mc6-user-manualeng.pdf'],
    ],
  },
];

const rtdLoopTestReference = [
  'Five-Point Check for a 0–200 °C RTD Transmitter Span',
  'This commissioning example uses nominal IEC platinum RTD resistance and a transmitter configured for linear 4–20 mA output over 0–200 °C. Select the configured sensor curve and wire mode before simulating the input. Use the instrument specification to set acceptable deviations at each point.',
  {
    anchor: 'rtd-loop-test-points',
    table: [
      ['Simulated temperature', 'Pt100 (Ω)', 'Pt1000 (Ω)', 'Expected output (mA)'],
      ['0 °C', '100.00', '1,000.0', '4.00'],
      ['50 °C', '119.40', '1,194.0', '8.00'],
      ['100 °C', '138.51', '1,385.1', '12.00'],
      ['150 °C', '157.33', '1,573.3', '16.00'],
      ['200 °C', '175.86', '1,758.6', '20.00'],
    ],
    links: [['Verify a transmitter or controller input', '/guides/temperature-sensor-calibration/#verify-a-transmitter-or-controller-input']],
  },
];

const wireBenchTemperatures = ['0 °C', '25 °C', '50 °C'];
const wireBenchReadings = [
  ['K', '+4.096', '+3.096', '+2.073'],
  ['J', '+5.269', '+3.992', '+2.684'],
  ['T', '+4.279', '+3.287', '+2.243'],
  ['E', '+6.319', '+4.824', '+3.271'],
  ['N', '+2.774', '+2.115', '+1.434'],
];
const wireBenchCopy = [
  'For a bench check with a 100 °C sensing tip, use a complete thermocouple circuit with matching conductors and a DC millivolt meter. Keep both transitions to the meter’s copper leads at the same known temperature. Subtract the reference-temperature voltage from the sensing-tip voltage using the ',
  ['NIST ITS-90 reference functions', nistReference],
  '. These nominal outputs help check polarity and reference-junction effects. Check cable tolerance and insulation limits against the selected cable grade.',
];
const wireBenchLinks = [['Check cable markings and polarity', '/guides/thermocouple-wire-color-code/#thermocouple-wire-colors']];

const wireBenchReference = [
  'Thermocouple Circuit Output With a 100 °C Tip',
  wireBenchCopy,
  {
    anchor: 'wire-millivolt-check',
    table: [
      ['Type', ...wireBenchTemperatures.map(temperature => `${temperature} ref. (mV)`)],
      ...wireBenchReadings.map(([type, ...voltages]) => [`Type ${type}`, ...voltages]),
    ],
    links: wireBenchLinks,
  },
];

const thermocoupleWireReferences = wireBenchReadings.map(([type, ...voltages]) => [
  `type-${type.toLowerCase()}-thermocouple-wire`,
  [
    `Type ${type} Millivolt Check With a 100 °C Tip`,
    wireBenchCopy,
    {
      anchor: 'wire-millivolt-check',
      table: [
        ['Reference connection temperature', 'Nominal meter reading (mV)'],
        ...wireBenchTemperatures.map((temperature, index) => [temperature, voltages[index]]),
      ],
      links: wireBenchLinks,
    },
  ],
]);

export const awgSolidConductorTable = [
  ['Wire gauge', 'Bare solid diameter (mm)', 'Conductor area (mm²)'],
  ['14 AWG', '1.628', '2.081'],
  ['16 AWG', '1.291', '1.309'],
  ['18 AWG', '1.024', '0.823'],
  ['20 AWG', '0.812', '0.518'],
  ['22 AWG', '0.644', '0.326'],
  ['24 AWG', '0.511', '0.205'],
  ['26 AWG', '0.405', '0.129'],
  ['28 AWG', '0.321', '0.081'],
];

const awgReference = [
  'AWG Bare-Conductor Dimensions',
  'These nominal dimensions follow the American Wire Gauge diameter relationship for a solid round conductor. Use the conductor area when reviewing terminal fit. For stranded wires, confirm the strand count, individual strand size, bundle diameter and jacket outside diameter. Use the specified wire, terminal and installation conditions to check allowable current and temperature.',
  {
    anchor: 'awg-conductor-dimensions',
    table: awgSolidConductorTable,
  },
];

const rtdToleranceBands = [
  { className: 'AA', base: '0.10', slope: '0.0017', filmRange: '0 to 150', woundProbeRange: '−50 to 250', woundElementRange: '−100 to 350' },
  { className: 'A', base: '0.15', slope: '0.002', filmRange: '−30 to 300', woundProbeRange: '−100 to 450', woundElementRange: '−100 to 450' },
  { className: 'B', base: '0.30', slope: '0.005', filmRange: '−50 to 500', woundProbeRange: '−196 to 600', woundElementRange: '−196 to 660' },
  { className: 'C', base: '0.60', slope: '0.01', filmRange: '−50 to 600', woundProbeRange: '−196 to 600', woundElementRange: '−196 to 660' },
];
const rtdTemperatureLimit = ({ base, slope }) => `±(${base} + ${slope} × |t|)`;
const rtdToleranceNote = 'In the tolerance formula, |t| is the absolute value of the temperature in °C.';

const rtdThermometerTolerance = [
  'IEC 60751 Tolerance Classes for Assembled RTDs',
  [
    'Use the class and element construction to specify an assembled platinum RTD. The class limits and temperature intervals follow ',
    ['IEC 60751:2022', '/glossary/#iec-60751'],
    ' Table 2. At 100 °C, the limits are ±0.27 °C for Class AA, ±0.35 °C for Class A and ±0.80 °C for Class B. Confirm the declared class and range of the specific probe. Include lead resistance, instrument error, self-heating and mounting effects when checking the installed measurement.',
  ],
  {
    anchor: 'rtd-tolerance-classes',
    table: [
      ['Thermometer class', 'Temperature tolerance (°C)', 'Wire-wound range (°C)', 'Film range (°C)'],
      ...rtdToleranceBands.map(band => [band.className, rtdTemperatureLimit(band), band.woundProbeRange, band.filmRange]),
    ],
    tableNote: rtdToleranceNote,
  },
];

const rtdElementToleranceReferences = [
  ['thin-film-rtd-elements', 'Thin-Film Platinum Element Tolerance Classes', 'F', 'filmRange'],
  ['wire-wound-rtd-elements', 'Wire-Wound Platinum Element Tolerance Classes', 'W', 'woundElementRange'],
].map(([id, heading, prefix, range]) => [
  id,
  [
    heading,
    [
      'These bare-element tolerance classes follow ',
      ['IEC 60751:2022', '/glossary/#iec-60751'],
      ' Table 1. Confirm the specified element class and temperature interval, and check the completed thermometer against the required probe specification after assembly.',
    ],
    {
      anchor: 'rtd-element-tolerance',
      table: [
        ['Bare-element class', 'Temperature tolerance (°C)', 'Class range (°C)'],
        ...rtdToleranceBands.map(band => [`${prefix}${Number(band.base)}`, rtdTemperatureLimit(band), band[range]]),
      ],
      tableNote: rtdToleranceNote,
      links: [['Compare assembled RTD tolerance classes', '/temperature-sensors/rtd/#rtd-tolerance-classes']],
    },
  ],
]);

const thermocoupleClassRange = ([minimum, maximum]) => `${minimum} to ${maximum}`.replace('-', '−');
const thermocoupleToleranceAnchor = 'iec-thermocouple-tolerance';
const thermocoupleToleranceStandard = ['IEC 60584-1', '/glossary/#iec-60584'];

const thermocoupleAccuracyOrder = [
  'How to specify a high accuracy thermocouple for your application',
  'State the largest permitted error at each critical temperature and identify the equipment covered by that limit. A probe certificate alone cannot establish the accuracy of an installed controller, extension cable and probe together.',
  {
    anchor: 'specify-accuracy',
    table: [
      ['RFQ field', 'Freezer alarm example', 'Ask the supplier to confirm'],
      ['Limit', 'Rack air at −80 °C, ±0.5 °C for the full channel', 'Which parts the limit covers, including cold junction compensation.'],
      ['Range', 'Existing Type T input, −90 to −60 °C', 'Alloy, standard and class over this range. Is extra testing needed?'],
      ['Probe fit', 'Through-wall probe, insulated junction, TX extension pair', 'Depth, sheath diameter, seal and wire exit on the drawing. Check cable limits along its route.'],
      ['Test data', 'Requested points at −90, −80 and −60 °C', 'Serial numbers of parts tested together, deviations, uncertainty, corrections and acceptance rule.'],
    ],
    selectionCase: 'Would a Type T Class 3 certificate be enough? At −80 °C the IEC initial limit is ±1.2 °C. For the ±0.5 °C alarm example, request evidence for the complete channel at the alarm point before approving the quote. If the controller cannot apply the required corrections, review the input and sensor choice together.',
    tableNote: 'Illustrative purchase requirements. Include the controller model, wiring sketch, probe dimensions and quantity. Ask which calibration points and documentation can be supplied before placing an order.',
    links: [
      ['Check the IEC allowance at your temperature', '/guides/thermocouple-accuracy/#tolerance-calculator'],
      ['Review Type T installation in a freezer', '/thermocouples/type-t/'],
      ['Compare sensor options if the input can change', '/guides/thermocouple-vs-rtd/'],
      ['Send the required limits and drawing for engineering review', '/request-a-quote/?product=thermocouples#engineering-rfq'],
    ],
  },
];

const thermocoupleFamilyTolerance = [
  'Thermocouple Tolerance Class Ranges',
  [
    'Choose the thermocouple type, tolerance class and required temperature interval together. The ranges below cover the base-metal types in ',
    thermocoupleToleranceStandard,
    '. Open the type page for its permissible deviation. Confirm the working temperature of the assembled probe, including its sheath, junction and lead transition.',
  ],
  {
    anchor: thermocoupleToleranceAnchor,
    table: [
      ['Type', 'Class 1 (°C)', 'Class 2 (°C)', 'Class 3 (°C)'],
      ...Object.entries(thermocoupleToleranceBands).map(([type, bands]) => [
        [`Type ${type}`, `/thermocouples/type-${type.toLowerCase()}/#${thermocoupleToleranceAnchor}`],
        ...[0, 1, 2].map(index => bands[index] ? thermocoupleClassRange(bands[index]) : '—'),
      ]),
    ],
    tableNote: 'A dash indicates an unassigned class for the listed type.',
  },
];

const thermocoupleToleranceReferences = Object.entries(thermocoupleToleranceBands).map(([type, bands]) => [
  `type-${type.toLowerCase()}`,
  [
    `Type ${type} Tolerance Classes Under IEC 60584-1`,
    [
      'Use these permissible deviations for a new thermocouple over the specified class interval. ',
      thermocoupleToleranceStandard,
      ' defines the class limits. For acceptance, verify the ordered class and temperature range on the probe documentation. When evaluating the installed measurement, account for extension cable, instrument and reference-junction errors, as well as drift in service.',
    ],
    {
      anchor: thermocoupleToleranceAnchor,
      table: [
        ['Tolerance class', 'Class range (°C)', 'Permissible deviation (°C)'],
        ...bands.map((band, index) => [
          `Class ${index + 1}`,
          thermocoupleClassRange(band),
          `±max(${band[2]}, ${band[3]} × |t|)`,
        ]),
      ],
      tableNote: 'Use the larger of the fixed limit and the temperature-dependent term. The term |t| is the absolute value of the measuring junction temperature in °C.',
      links: [['Compare the class ranges for other thermocouple types', `/thermocouples/#${thermocoupleToleranceAnchor}`]],
    },
  ],
]);

const wikaSpringLoadedRtdReference = [
  'WIKA TR10-A Insert Tolerance and Spring Travel',
  [
    'Page 6 of the ',
    ['WIKA TR10-A data sheet TE 60.01', 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6001_en_co.pdf'],
    ' gives insert tolerances and thermowell fit guidance for this model.',
  ],
  {
    anchor: 'spring-loaded-rtd-wika-tr10a-reference',
    table: [
      ['Check', 'Published WIKA TR10-A values or guidance'],
      ['Standard 6 mm insert', 'Diameter tolerance +0/−0.10 mm, giving 5.90–6.00 mm.'],
      ['Thermowell bore relative to insert', 'Bore diameter no more than 1 mm larger than the insert diameter. WIKA notes that gaps above 0.5 mm reduce heat transfer and adversely affect response.'],
      ['Spring-loaded tip', '10 mm maximum spring travel. Select the installed length so the insert presses against the thermowell bottom.'],
    ],
    tableNote: 'Use the specified tolerances for the actual bore and insert. Check for both a free fit at the tightest diameter combination and acceptable heat transfer at the largest gap.',
  },
];

const moldMastersHotRunnerCardReference = [
  'Mold-Masters TempMaster M2+ Control Card Ratings',
  [
    'The ',
    ['Mold-Masters TempMaster M2+ specifications', 'https://www.moldmasters.com/products/controllers/tempmaster-m2-plus'],
    ' list interchangeable cards with different zone counts and per-zone current ratings.',
  ],
  {
    anchor: 'hot-runner-controller-mold-masters-card-reference',
    answer: 'Select a hot runner control card by each zone’s load and sensor input, as well as the number of zones. Mold-Masters lists its four-zone M2+ card at 15 A per zone and its two-zone option at 20 A per zone. In the independent 240 V resistive-load example, 2.40 kW draws 10 A and 4.32 kW draws 18 A: the latter exceeds a 15 A zone by 3 A even if other channels are unused. A 20 A zone clears only that current comparison. Verify simultaneous rack loading, connectors, wiring and the matching Type J or K input before selecting the complete controller.',
    table: [
      ['Zones per card', 'Current per zone'],
      ['6', '5 A'],
      ['4', '15 A'],
      ['2', '20 A'],
      ['2', '30 A'],
      ['1', '40 A'],
    ],
    tableNote: 'These ratings describe individual zones. Verify the power available to the populated rack, the expected simultaneous load, and the heater and sensor connections. The M2+ lists software-selectable Type J or K thermocouple inputs.',
  },
];

const kanthalCeramicFiberPanelReference = [
  'Kanthal Superthal Flat Ceramic Fiber Panel Specifications',
  [
    'The ',
    ['Kanthal Superthal flat panel data sheet', 'https://www.kanthal.com/globalassets/kanthal-global/downloads/superthal-heating-modules-flat-panels_ts_eng_lr.pdf'],
    ' describes panels designed for horizontal use with integrated MoSi₂ heating elements.',
  ],
  {
    anchor: 'ceramic-fiber-heater-kanthal-flat-panel-reference',
    table: [
      ['Selection item', 'Published flat panel specification'],
      ['Standard fiber thickness', '125 mm'],
      ['Maximum panel length', '1,000 mm'],
      ['Terminals', 'Straight or bent 90° with fixed contacts'],
      ['Maximum continuous operating temperature', '1,600 °C in air'],
    ],
    tableNote: 'Kanthal designs the panel dimensions and element layout for the application. Confirm the unit drawing and mounting details for the specified furnace cycle, atmosphere and available installation space.',
  },
];

const televacVacuumGaugeRangeReference = [
  'Televac 2A Gauge Tube Range and Mounting Orientation',
  [
    'The ',
    ['Televac 2A product specifications', 'https://www.frederickscompany.com/products/2a-thermocouple/'],
    ' give the base range and the model-specific extension with the MX2A.',
  ],
  {
    anchor: 'vacuum-gauge-televac-2a-reference',
    table: [
      ['Condition', 'Published value', 'Mounting orientation'],
      ['Base range', '0.001–20 Torr', 'Any within the stated interval'],
      ['With MX2A', '0.001–1,000 Torr', 'Vertical for the range above 20 Torr'],
    ],
    tableNote: 'The listed calibration medium is dry air or nitrogen. Confirm the required accuracy at the pressures of interest and check calibration for the actual process gas.',
  },
];

const e3dV6HeaterResistanceReference = [
  'E3D V6 40 W Cartridge Identification by Resistance',
  [
    'The ',
    ['E3D heater cartridge listing', 'https://e3d-online.com/products/high-precision-heater-cartridges'],
    ' identifies the two 40 W variants. The Heater Cartridge Verification table in the ',
    ['E3D V6 assembly guide', 'https://e3d-online.com/pages/e3d-classics-support-v6-hotend'],
    ' lists the resistance ranges to check before installation.',
  ],
  {
    anchor: 'e3d-v6-cartridge-resistance-reference',
    answer: 'The two cited E3D cartridges are both rated 40 W but use different supply voltages and verification ranges: 12 V corresponds to 3.1–3.8 Ω before installation, while 24 V corresponds to 12.3–15.1 Ω. The nominal V²/P calculations give 3.6 Ω and 14.4 Ω; they do not replace the manufacturer’s test ranges. Match the part and voltage marking to the supply and control hardware, then check resistance with the cartridge disconnected. A resistance reading alone does not establish the voltage rating of every unmarked heater.',
    table: [
      ['E3D part number', 'Rated voltage and power', 'E3D pre-installation resistance range'],
      ['E-HEATER-12V-40W', '12 V, 40 W', '3.1–3.8 Ω'],
      ['E-HEATER-24V-40W', '24 V, 40 W', '12.3–15.1 Ω'],
    ],
    tableNote: 'The nominal V²/P results are 3.6 Ω at 12 V and 14.4 Ω at 24 V. Check the voltage and wattage marking against the supply and measure resistance with the cartridge disconnected. If the marking is missing or the resistance is unexpected, confirm the part before powering it.',
  },
];

const flukePyrometerSpotReference = [
  'Fluke 62 MAX and 62 MAX+ Optical Spot Chart',
  [
    'Figures 12 and 13 on page 14 of the ',
    ['Fluke 62 MAX and 62 MAX+ user manual', 'https://media.fluke.com/a42b0cde-da13-4ce6-bd64-b10800c21180_original%20file.pdf'],
    ' show the optical spot diameter at three distances for each instrument.',
  ],
  {
    anchor: 'fluke-62-max-spot-chart-reference',
    answer: 'Use the exact model’s optical chart to check a small infrared target. At 900 mm, the Fluke manual lists a 100 mm spot for 62 MAX and an 85 mm spot for 62 MAX+, despite nominal ratios of 10:1 and 12:1. Fluke defines those optical-resolution ratios at 90% energy. In the independent example of a centered, circular 95 mm target viewed normally, the target is smaller than the 100 mm spot. The 85 mm spot fits the illustrated outline with only 5 mm nominal radial margin. That geometric comparison does not guarantee temperature accuracy. Allow for aiming variation, target movement and the projected area at an angled view, then assess emissivity, reflections and the optical path separately. A ratio calculation alone does not replace the model’s chart.',
    table: [
      ['Distance', '62 MAX (10:1)', '62 MAX+ (12:1)'],
      ['300 mm', '38 mm', '33 mm'],
      ['600 mm', '60 mm', '50 mm'],
      ['900 mm', '100 mm', '85 mm'],
    ],
    tableNote: 'Use the optical chart for your exact model. Allow for aiming variation and the projected target size at the viewing angle. Confirm emissivity and reflected radiation independently of the geometric spot check.',
    links: [
      ['Review fixed IR sensor band and target conditions', '/temperature-sensors/infrared-thermocouples/#infrared-thermocouple-calibration-band-and-target'],
    ],
  },
];

const omronSsrHeatSinkReference = [
  'Omron G3NA AC Load Ratings at 40 °C',
  [
    'The ',
    ['Omron G3NA load ratings', 'https://www.ia.omron.com/products/family/992/specification.html'],
    ' give different current limits at 40 °C air temperature with and without the specified heat sink.',
  ],
  {
    anchor: 'omron-g3na-ssr-heatsink-reference',
    answer: 'Check an SSR’s load rating at the installed air temperature and with the specified heat sink. Omron lists G3NA-225B-UTU at up to 25 A with its specified heat-sink arrangement and up to 4 A without a heat sink, both at 40 °C. The independent 2.88 kW, 240 V resistive-heater example draws 12 A at rated conditions and exceeds the no-heat-sink limit by 8 A. Being below 25 A is only one comparison: verify the exact relay variant, control input, heat sink, mounting, neighboring devices and current-versus-ambient curve for the installed assembly.',
    table: [
      ['Omron model', 'With specified heat sink', 'Without heat sink'],
      ['G3NA-210B-UTU', '0.1–10 A', '0.1–4 A'],
      ['G3NA-225B-UTU', '0.1–25 A', '0.1–4 A'],
      ['G3NA-240B-UTU', '0.1–40 A', '0.1–6 A'],
    ],
    tableNote: 'Omron specifies its optional heat sink or a heat sink of the specified size for the heat-sink ratings. Use the exact model’s current-versus-ambient curve and mounting instructions to check the installed system.',
  },
];

const thermonFpCircuitLengthReference = [
  'Thermon FP Cable Zone and Circuit Lengths at 240 V',
  [
    'The power output and maximum circuit length tables in the ',
    ['Thermon FP product specification', 'https://content.thermon.com/pdf/us_pdf_files/TEP0016-FP-Spec.pdf'],
    ' show how the limits change with the exact cable code and service voltage.',
  ],
  {
    anchor: 'thermon-fp-circuit-length-reference',
    table: [
      ['Thermon code at 240 V', 'Rated output', 'Heating zone length', 'Maximum circuit length'],
      ['FP 5-2', '5 W/ft', '40 in (102 cm)', '825 ft (251 m)'],
      ['FP 10-2', '10 W/ft', '30 in (76 cm)', '545 ft (166 m)'],
    ],
    tableNote: 'Thermon defines zone length as the distance between bus connections and the minimum circuit length for this cable. Use the installation instructions for permitted cut and termination positions. Check supply, protection and circuit layout against the project requirements.',
  },
];

const dwyerBtImmersionReference = [
  'Dwyer Series BT Stem Lengths and Minimum Immersion',
  [
    'The ',
    ['Dwyer Series BT specification and model chart', 'https://assets.dwyeromega.com/spec/BT.pdf'],
    ' list a 2 in (50.8 mm) minimum immersion in liquid and a 4 in (101.6 mm) minimum in gas. These two back-entry models share the same dial size and nominal process connection.',
  ],
  {
    anchor: 'dwyer-bt-stem-length-reference',
    table: [
      ['Dwyer model', 'Dial size', 'Catalog stem length', 'Process connection'],
      ['BTB3405D', '3 in', '4 in (101.6 mm)', 'Back, 1/2 NPT'],
      ['BTB3605D', '3 in', '6 in (152.4 mm)', 'Back, 1/2 NPT'],
    ],
    tableNote: 'Use the installed connection datum and actual intrusion into the medium when checking minimum immersion. Verify tip and withdrawal clearance for the longer stem. For a thermowell installation, confirm bore fit, tip contact and process-side immersion for the assembly.',
  },
];

const briskHeatDrumMaterialReference = [
  'BriskHeat 55 Gallon Silicone Heater Bands by Drum Material',
  [
    'The 120 V models in the ',
    ['BriskHeat silicone drum heater catalog', 'https://www.briskheat.com/cdn/shop/files/dh_silicone_rubber_drum-pail_heaters_heavy_duty_extra-heavy_duty-catalog.pdf?v=430990050566666059'],
    ' share a 566–589 mm listed drum diameter range. The catalog specifies separate bands for metal and poly drums.',
  ],
  {
    anchor: 'briskheat-drum-band-material-reference',
    table: [
      ['BriskHeat model', 'Drum material', 'Rated power at 120 V', 'Catalog watt density', 'Adjustable thermostat upper setting'],
      ['DHCS15', 'Metal', '1,200 W', '5.0 W/in²', '425 °F (218 °C)'],
      ['DPCS15', 'Poly', '300 W', '1.25 W/in²', '160 °F (71 °C)'],
    ],
    tableNote: 'The thermostat upper settings describe the heater controls. Use the container and contents limits to set the process temperature. Measure the outside diameter at the proposed band height and locate the band below the lowest expected contents level.',
    links: [['View the BriskHeat installation instructions', 'https://www.briskheat.com/cdn/shop/files/11663-silicone-drum-heater-instructions-reve.pdf?v=7573215167374863513']],
  },
];

const vishayNtcResistanceReference = [
  '10K thermistor resistance chart for Vishay NTCLE100E3103',
  [
    'The ',
    ['Vishay NTCLE100E3 data sheet, document 29049, pages 2 and 10', 'https://www.vishay.com/docs/29049/ntcle100.pdf'],
    ' lists 10 kΩ at 25 °C and B₂₅/₈₅ of 3,977 K for the 103 variant. The NTCLE100E3103GB0 ordering code specifies ±2% resistance tolerance at 25 °C.',
  ],
  {
    anchor: 'vishay-ntc-10k-curve-reference',
    answer: 'A 10K NTC thermistor has a nominal resistance of 10,000 Ω at 25 °C. The other values below apply to this specific Vishay curve.',
    table: [
      ['Temperature (°C)', 'Temperature (°F)', 'Nominal resistance (Ω)'],
      ...[
        332094, 239900, 175200, 129287, 96358, 72500, 55046, 42157,
        32554, 25339, 19872, 15698, 12488, 10000, 8059, 6535, 5330,
        4372, 3605, 2989, 2490, 2084, 1753, 1481, 1256, 1070, 915.4,
        786, 677.3, 585.7, 508.3, 442.6, 386.6, 338.7, 297.7, 262.4, 231.9, 205.5, 182.6,
      ].map((ohms, i) => [String(5 * i - 40), String(9 * i - 40), ohms.toLocaleString('en-US')]),
    ],
    selectionCase: 'At 50 °C the manufacturer lists 3,605 Ω. The single B₂₅/₈₅ approximation with 3,977 K gives about 3,563 Ω. The 42 Ω difference illustrates why a fitted model can disagree with the published curve between its reference points.',
    links: [['Estimate resistance using a specified B value', '/guides/ntc-thermistor-guide/#ntc-resistance-calculator']],
    tableNote: 'Vishay lists −40 to +125 °C for continuous use at zero power and up to 150 °C for short periods. The coating has no specified insulation properties. The chart gives nominal element values only. Check tolerance at each temperature and verify the completed probe’s sealing, insulation and working limits separately.',
  },
];

const kanthalNichromeWireReference = [
  'Kanthal Nikrothal 80 Resistivity and Calculated Resistance per Metre',
  [
    'The ',
    ['Kanthal Nikrothal 80 wire data sheet', 'https://www.kanthal.com/en/products/datasheets/material-datasheets/wire/resistance-heating-wire-and-resistance-wire/nikrothal-80/'],
    ' gives a resistivity of 1.09 Ω·mm²/m at 20 °C. The manufacturer lists a resistivity factor of 1.04 at 800 °C for this alloy.',
  ],
  {
    anchor: 'kanthal-nikrothal-80-wire-reference',
    table: [
      ['Illustrative round-wire diameter', 'Cross-sectional area (calculated)', 'Nominal resistance per metre at 20 °C (calculated)'],
      ['0.50 mm', '0.196 mm²', '5.55 Ω/m'],
      ['0.80 mm', '0.503 mm²', '2.17 Ω/m'],
    ],
    tableNote: 'Calculate R = ρL/A using the uncoiled conductor length and area. Verify the actual alloy and wire tolerance, terminal-to-terminal cold resistance, and thermal duty for the completed coil. The temperature factor is specific to the alloy and temperature.',
  },
];

const harviaSaunaElementRatingsReference = [
  'Harvia Sauna Element Ratings at 208 V and 240 V',
  'Check the published parts list for the exact stove and supply. Harvia lists two voltage and wattage pairs for the same Cilindro replacement element in this example.',
  {
    anchor: 'harvia-cilindro-dual-rating-reference',
    answer: 'Match the exact replacement part to the stove parts list and the voltage across each element. Harvia publishes 2,000 W at 208 V and 2,650 W at 240 V for SPY10-0017I. A fixed-resistance estimate from the 240 V rating gives about 1,990 W at 208 V; retain the published 2,000 W rating for that part rather than replacing it with the estimate. The separate 3,500 W references SPY10-0006 and SPY10-0007 are listed for 208 V and 240 V respectively. Matching watts alone therefore does not identify a replacement. Confirm the connection diagram, tube profile, supports and terminals for the selected stove.',
    table: [
      ['Harvia catalog reference', 'Voltage across one element', 'Published power per element'],
      [['SPY10-0017I', 'https://www.harvia.com/en-US/products/SPY10-0017I/heating-element-2650w-240v-2000w208v-hitemp'], '208 V / 240 V', '2,000 W at 208 V / 2,650 W at 240 V'],
      [['SPY10-0006', 'https://www.harvia.com/en-US/products/SPY10-0006/heating-element-3500w-208v'], '208 V', '3,500 W'],
      [['SPY10-0007', 'https://www.harvia.com/en-US/products/SPY10-0007/heating-element-3500w-240v'], '240 V', '3,500 W'],
    ],
    tableNote: 'Use the published voltage and power pair for the specified part. The constant-resistance estimate P₂ ≈ P₁ × (V₂/V₁)² explains the change in power for a given element. Verify the stove parts list, circuit diagram, support positions and terminal fit before ordering.',
  },
];

const wikaTw22SealReference = [
  'WIKA TW22 Aseptic Clamp and O-Ring Dimensions',
  [
    'The ',
    ['WIKA TW22 data sheet TW 95.22', 'https://www.wika.com/media/Data-sheets/Temperature/Thermowells/ds_tw9522_en_co.pdf'],
    ' lists these DIN 11864-3 form A groove connections for pipes conforming to DIN 11866 row A.',
  ],
  {
    anchor: 'wika-tw22-aseptic-seal-reference',
    table: [
      ['Nominal connection', 'Clamp outside diameter Ød10', 'Groove-side diameter Ød6', 'Listed O-ring (ID × section)'],
      ['DN 20', '50.5 mm', '32.3 mm', '22 × 3.5 mm'],
      ['DN 25', '50.5 mm', '38.3 mm', '28 × 3.5 mm'],
    ],
    tableNote: 'Match the connection standard and pipe series, seal geometry and dimensions, and the mating component drawing. Verify insertion and bore for the selected sensor, along with seal material and suitability for the cleaning cycle.',
  },
];

const tempcoQuartzHotZoneReference = [
  'Tempco KMH1 Quartz Heater Vertical Length and Hot Zone',
  [
    'Page 11-103 of the ',
    ['Tempco KMH quartz heater catalog', 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/Quartz1_3ElmntStrghtCatalogPages.pdf'],
    ' lists vertical length and hot-zone length separately. These rows apply to the single-tube KMH1.',
  ],
  {
    anchor: 'tempco-kmh1-hot-zone-reference',
    table: [
      ['KMH1 catalog row', 'Vertical length', 'Hot-zone length'],
      ['1,000 W', '17 in (432 mm)', '7 in (178 mm)'],
      ['2,000 W', '17 in (432 mm)', '12 in (305 mm)'],
    ],
    tableNote: 'Use the actual heater drawing to locate the hot-zone upper edge and select the low-level shutoff position. Verify the manufacturer’s minimum coverage, mounting clearance, impact protection and bath chemistry for the complete installation.',
    links: [['Calculate liquid cover for the two 17 in configurations', '#quartz-heater-same-length-and-liquid-cover']],
  },
];

const quartzSameLengthCoverCheck = [
  'Quartz Heater Replacement: Same Vertical Length, Different Liquid Cover',
  [
    'The KMH1 rows on ',
    ['Tempco catalog p. 11-103, Rev. 2 (8-18)', 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/Quartz1_3ElmntStrghtCatalogPages.pdf'],
    ', list 1,000 W and 2,000 W configurations with the same 17 in vertical length but different hot zones. The 8 in liquid height below is the independent example already used in this page’s illustration, measured upward from the installed tube tip. It is not a catalog minimum liquid level.',
  ], {
    anchor: 'quartz-heater-same-length-and-liquid-cover',
    answer: 'At the assumed liquid height of 8 in above the tube tip, the 7 in hot zone has 1 in of geometric cover, while the 12 in hot zone extends 4 in above the liquid. Both catalog configurations have a 17 in vertical length. A replacement with that same catalog dimension still needs its hot-zone position, required cover and low-level protection checked.',
    table: [
      ['Independent replacement check', 'Calculation and meaning'],
      ['1,000 W KMH1 reference at the assumed level', 'The source lists a 7 in hot zone. With both dimensions measured from the same installed tube-tip datum, 8 − 7 = 1 in (25.4 mm) of geometric cover. Compare that result with the actual unit’s required cover and operating-level margin.'],
      ['2,000 W KMH1 reference at the same level', 'The source lists a 12 in hot zone. At 8 in above the same datum, 8 − 12 = −4 in: 4 in (101.6 mm) of the active span would be exposed. Matching the 17 in catalog vertical length does not resolve this difference.'],
      ['Difference between the active spans', '12 − 7 = 5 in (127 mm). For the same tip position and required cover, the longer hot zone needs the liquid surface 5 in higher. Obtain the actual installed active-zone boundary and required margin before defining the permitted minimum level.'],
      ['Use one installed height reference', 'If the liquid level is measured from the tank floor, first subtract the installed tube-tip elevation. Geometric cover = liquid height above the tip − hot-zone upper-edge height above that same tip. Include mounts, guards, supports and normal level changes on the drawing.'],
      ['Keep rounded catalog conversions separate from tolerances', 'The exact conversions are 17 in = 431.8 mm, 7 in = 177.8 mm and 12 in = 304.8 mm. The source prints 432, 178 and 305 mm. These rounded labels do not establish manufacturing tolerances or an approved minimum-level setting.'],
    ],
    tableNote: 'The source dimensions belong to the cited single-tube KMH1 configurations. The 8 in liquid height is illustrative. Positive geometric cover is not approval of the installation or a universal low-level setting. Confirm the actual assembly drawing, required cover, detector and power-cutoff arrangement, guard, chemical compatibility and approved operating conditions; the same source excludes hydrofluoric acid and alkaline solutions.',
    links: [
      ['Retain the catalog vertical-length and hot-zone rows', '#tempco-kmh1-hot-zone-reference'],
      ['Review the guard and thermal-protection service fields', '#quartz-heater-guard-and-protector-service-fields'],
    ],
  },
];

const robertshawBulbFitReference = [
  'Robertshaw 5300 Capillary Lengths and Bulb Dimensions',
  'These two listed models have 36 in capillaries. Their sensing bulbs have different diameters and lengths.',
  {
    anchor: 'robertshaw-5300-bulb-dimensions',
    answer: 'Match the sensing bulb and contact duty separately when replacing a capillary thermostat. Robertshaw 5300-711 and 5300-761 both have 36 in capillaries, but their bulbs are 3/8 × 5-5/8 in and 3/16 × 12-5/8 in respectively. In the independent 7 in usable straight-pocket example, length subtraction leaves 1-3/8 in for the shorter bulb; the longer bulb exceeds the pocket by 5-5/8 in. These figures do not verify the bore, stop, fitting or sensing position. Both listings specify 120/277 V AC, 50 VA pilot duty. That is a control-circuit rating, not a 50 A contact rating or approval to switch the heater directly. Match the actual control load, switching action, setpoint range, capillary route and mounting drawing.',
    table: [
      ['Robertshaw model', 'Capillary', 'Bulb Ø × length', 'Setpoint range'],
      [['5300-711', 'https://www.robertshaw.com/parts/hot-thermostats/5300-series-electric-thermostat/5300-711/'], '36 in', '3/8 × 5-5/8 in', '200–400 °F'],
      [['5300-761', 'https://www.robertshaw.com/parts/hot-thermostats/5300-series-electric-thermostat/5300-761/'], '36 in', '3/16 × 12-5/8 in', '100–450 °F'],
    ],
    tableNote: 'Both OEM listings specify 120/277 V AC, 50 VA pilot duty. Confirm the switch action, circuit rating, usable pocket depth, sensing position and capillary routing when selecting a replacement.',
    links: [
      ['Compare automatic switching and reset conditions', '/temperature-controls/bimetal-switches/#wika-tfs135-switch-reset-reference'],
    ],
  },
];

const tempcoFinnedFormingReference = [
  'Tempco 0.315 in Sheath Fin Diameters and Forming Limits',
  [
    'Page 10-16A of the ',
    ['Tempco finned tubular heater specifications', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/FinnedTubularSpecsTolrncs.pdf'],
    ' lists two fin widths over the same 0.315 in sheath diameter. It also lists the minimum centerline bend radius for each factory-formed option.',
  ],
  {
    anchor: 'tempco-finned-tubular-forming-reference',
    table: [
      ['Sheath outside diameter', 'Fin strip width', 'Finned outside diameter', 'Minimum factory centerline bend radius'],
      ['0.315 in', '5/16 in', '0.92 in', '3/4 in (0.750 in)'],
      ['0.315 in', '3/8 in', '1.05 in', '7/8 in (0.875 in)'],
    ],
    tableNote: 'Check the actual fin envelope, finished dimensions and insertion path, including bends, brackets and terminals. Tempco calls for separate review of field bending limits. Verify airflow and heating duty for the specified fin construction.',
  },
];

const wikaCeramicTubeStackReference = [
  'WIKA TC80 AKK Ceramic Tube Dimensions and Material Options',
  [
    'Pages 7–8 of the ',
    ['WIKA TC80 data sheet TE 65.80', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6580_en_co.pdf'],
    ' identify a 26 mm outer ceramic tube option with a 2–4 mm wall and a 15 or 16 mm inner tube outside diameter. For AKK with a porous C 530 outer tube, WIKA specifies pairing it with a gas-tight inner tube.',
  ],
  {
    anchor: 'wika-tc80-ceramic-tube-reference',
    table: [
      ['WIKA ceramic grade', 'Described use or property', 'Published material temperature limit'],
      ['C 530', 'Fine-pored outer protection tube in combination with a gas-tight inner tube', 'Up to 1,600 °C'],
      ['C 610', 'Gas-tight ceramic option for the inner tube', 'Up to 1,500 °C'],
      ['C 799', 'High-purity, gas-tight ceramic option for the inner tube', 'Up to 1,600 °C'],
    ],
    tableNote: 'Review the actual atmosphere, thermal cycle, sealing interface and unsupported length. WIKA identifies sensitivity to temperature shock for C 799 and gives installation guidance on preheating and supporting ceramic tubes.',
  },
];

const briskHeatTapeControlReference = [
  'BriskHeat 288 W Heating Tape Control Options',
  'The two catalog parts below share a 120 V rating and a nominal tape size of 1 in × 4 ft.',
  {
    anchor: 'briskheat-heating-tape-control-reference',
    table: [
      ['BriskHeat part', 'Rated on-state power', 'Control function'],
      [['BSAT101004', 'https://www.briskheat.com/cdn/shop/files/bsat_xtremeflex_silicone_rubber_heating_tapes_with_time_percentage_control-catalog.pdf?v=4765574062488506725'], '288 W', 'Time-percentage control adjusts the fraction of time energized.'],
      [['HSTAT101004', 'https://www.briskheat.com/cdn/shop/files/hstat-mstat_xtremeflex_silicone_heating_tapes_with_adjustable_control-catalog_1.pdf?v=13789362063811809030'], '288 W', 'Adjustable thermostat, catalog range up to 425 °F (218 °C).'],
    ],
    tableNote: 'The HSTAT installation manual places the thermostat sensor under the control box and calls for good contact at the sensing location. Review the allowable surface temperature, ambient conditions, attachment and any additional control or limit requirements.',
    links: [['View the BriskHeat HSTAT installation manual', 'https://www.briskheat.com/cdn/shop/files/11699-hstat-and-mstat-instructions-revf.pdf?v=4477514162025663761']],
  },
];

const wikaConnectionHeadPortReference = [
  'WIKA BSZ-H Connection Head Cable Inlets and Neck Tube Threads',
  [
    'Page 4 of the ',
    ['WIKA TC10-B data sheet TE 65.02', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6502_en_co.pdf'],
    ' lists cable inlet threads separately from the connection to the neck tube.',
  ],
  {
    anchor: 'wika-bsz-h-head-port-reference',
    table: [
      ['WIKA head option', 'Published cable inlet options', 'Published neck tube options'],
      ['BSZ-H', '1 × M20 × 1.5 or 1 × ½ NPT', 'M24 × 1.5 or ½ NPT'],
      ['BSZ-H, two cable outlets', '2 × M20 × 1.5 or 2 × ½ NPT', 'M24 × 1.5'],
    ],
    tableNote: 'Confirm the ordered configuration from the full part description. Record the thread, cable size and usable clearance at each cable entry, the neck tube connection and the space for the terminal insert and raised cover.',
  },
];

const tempcoRightAngleElbowReference = [
  'Tempco R1 Copper Elbow Dimensions for 3/4 in Cartridges',
  [
    'Figures 1 and 2 on page 2-44 of the ',
    ['Tempco cartridge heater catalog', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf'],
    ' show the dimension references for the R1 copper elbow on the two cartridge constructions.',
  ],
  {
    anchor: 'tempco-r1-copper-elbow-reference',
    answer: 'At the source’s 3/4 in catalog diameter entry, the high-density R1 elbow lists axial A = 1¾ in and the low-density construction lists A = ¾ in; both list B = 1¼ in across the outlet. For the existing independent example of 1½ in axial space measured from the applicable A reference, the high-density elbow exceeds the space by ¼ in (6.35 mm), while the low-density elbow leaves a nominal ¾ in (19.05 mm). This screens the listed axial dimension only. Confirm the actual body diameter, insertion-length endpoint, outlet orientation, leads and complete removal path on the selected drawing.',
    table: [
      ['Tempco R1 construction', 'Catalog diameter entry', 'Dimension A along the insertion axis', 'Dimension B across the outlet'],
      ['High-density, Figure 1', '3/4 in (19.05 mm)', '1-3/4 in (44.45 mm)', '1-1/4 in (31.75 mm)'],
      ['Low-density, Figure 2', '3/4 in (19.05 mm)', '3/4 in (19.05 mm)', '1-1/4 in (31.75 mm)'],
    ],
    tableNote: 'The diameter entries identify catalog size groups; confirm the actual sheath diameter and tolerance for the selected heater. Use the manufacturer’s dimension references and the installed outlet orientation. Verify available space for the leads beyond the elbow, insulation temperature at the cold end, heated length and electrical rating.',
  },
];

const processTechnologyTitaniumMountReference = [
  'Process Technology 3T Titanium Heater Mounting Envelope',
  [
    'The ',
    ['Process Technology MOTS data sheet', 'https://www.processtechnology.com/wp-content/uploads/2024/05/3mots-datasheet-2022-0517.pdf'],
    ' identifies 3T as the titanium version and shows these dimensions on the standard mounting view. The catalog calls for vertical installation.',
  ],
  {
    anchor: 'process-technology-3t-mount-reference',
    table: [
      ['Location on the catalog drawing', 'Published dimension'],
      ['Center-to-center spacing of mounting holes', '8.00 in (203 mm)'],
      ['Mounting bracket width', '9.00 in (229 mm)'],
      ['Junction box width', '9.32 in (237 mm)'],
    ],
    tableNote: 'Measure the required access path, wall offset, conduit space and withdrawal clearance for the complete heater. Verify reaction to bath chemistry, the allowable immersion and any guard or support dimensions on the selected assembly drawing.',
    links: [['Compare the complete width with the assumed service opening', '#titanium-heater-opening-and-enclosure-width']],
  },
];

const titaniumOpeningWidthCheck = [
  'Titanium Heater Service Opening: Check the Junction Box as Well as the Bracket',
  [
    'Page 2 of the ',
    ['Process Technology MOTS data sheet DS_3MOTS_05172021', 'https://www.processtechnology.com/wp-content/uploads/2024/05/3mots-datasheet-2022-0517.pdf'],
    ', separates mounting-hole centers, bracket width and junction-box width. The 9.10 in clear opening below is the same independent assumption used in the existing page illustration. It is not a catalog dimension or a measured customer opening.',
  ], {
    anchor: 'titanium-heater-opening-and-enclosure-width',
    answer: 'If the junction box must pass straight through the assumed 9.10 in opening in the illustrated orientation, the 9.00 in bracket width alone gives the wrong conclusion. The bracket leaves 0.10 in total nominal width difference, but the 9.32 in box exceeds the opening by 0.22 in. Check the complete assembly and actual service route; the 8.00 in hole spacing is a mounting dimension.',
    table: [
      ['Independent width check', 'Calculation and interpretation'],
      ['Mounting-hole centers', 'The source’s 8.00 in center-to-center spacing locates the mounting holes. It does not define the outer bracket, junction box or installed conduit envelope.'],
      ['Bracket versus the assumed opening', '9.10 − 9.00 = 0.10 in total nominal width difference. If centered, that is 0.05 in per side for this width comparison only. It does not prove that the complete assembly can pass.'],
      ['Junction box versus the same opening', '9.32 − 9.10 = 0.22 in of nominal width interference, equivalent to 5.588 mm by exact conversion. Under the stated straight-passage orientation, the box is too wide even though the bracket width is smaller than the opening.'],
      ['Keep source dimensions and rounded conversions separate', 'The exact inch conversions are 8.00 in = 203.2 mm, 9.00 in = 228.6 mm and 9.32 in = 236.728 mm. The source drawing shows rounded metric labels of 203, 229 and 237 mm. These display differences do not establish manufacturing tolerances; use the selected assembly’s finished limits.'],
      ['Review the full installed route', 'Identify whether the box actually travels through this opening, the opening’s other dimensions, passage orientation, conduit, supports, guards and handling space. The catalog calls for vertical installation. Verify the approved installed position and service procedure on the actual tank drawing; a nominal one-axis width comparison does not define the whole removal method.'],
    ],
    tableNote: 'The 8.00 / 9.00 / 9.32 in fields belong to the cited manufacturer drawing. The 9.10 in opening is illustrative. This is a nominal width screen, not a HeatThermo assembly dimension, chemical-compatibility approval or complete installation-clearance calculation. Review actual tolerances, other protrusions, wetted materials, hot-zone immersion and the service route separately.',
    links: [
      ['Retain the original source mounting dimensions', '#process-technology-3t-mount-reference'],
      ['Review operating and cleaning exposures for the complete heater', '/heating-elements/immersion-heaters/chemical-tanks/#chemical-immersion-heater-chemistry-and-surface-loading'],
    ],
  },
];

const omegaFineWireDiameterReference = [
  'Omega 5TC Fine-Wire Conductor Diameters',
  [
    'The ',
    ['Omega 5TC data sheet, p. A-21', 'https://assets.dwyeromega.com/spec/5TC.pdf'],
    ' lists these gauges in its PFA-insulated, stripped-lead family. The catalog identifies K as one available thermocouple calibration.',
  ],
  {
    anchor: 'omega-5tc-conductor-diameter-reference',
    table: [
      ['Omega Type K ordering example, 1 m', 'Gauge', 'Catalog conductor diameter'],
      ['5TC-TT-K-30-36', '30 AWG', '0.25 mm (0.010 in)'],
      ['5TC-TT-K-36-36', '36 AWG', '0.13 mm (0.005 in)'],
      ['5TC-TT-K-40-36', '40 AWG', '0.08 mm (0.003 in)'],
    ],
    tableNote: 'Dimension the welded bead, exposed legs and insulated lead separately. Check maximum dimensions and strain relief for the exact assembly. Verify sensor response in the intended medium, flow and temperature step.',
  },
];

const omegaHighTempConnectorEnvelopeReference = [
  'Omega SHX Ceramic Miniature Connector Dimensions',
  [
    'The ',
    ['Omega SHX and USHX data sheet, p. G-35', 'https://assets.dwyeromega.com/spec/SHX.pdf'],
    ' lists a −29 to 650 °C range and accepts solid or stranded wire up to size 20 AWG. These Type K examples use the male and female dimensions shown in the catalog.',
  ],
  {
    anchor: 'omega-shx-ceramic-connector-reference',
    table: [
      ['Omega Type K part', 'Connector form', 'Body length', 'Additional axial dimension'],
      ['SHX-K-M', 'Glazed ceramic plug', '22.4 mm', '12.7 mm exposed blades when unmated'],
      ['SHX-K-F', 'Glazed ceramic socket', '26.9 mm', 'Use the catalog mating drawing to assess engagement'],
    ],
    tableNote: 'Check the complete plug and socket assembly, including cable exit and room for withdrawal. Confirm the temperature and conductor compatibility of both halves, contacts, insulation and strain relief.',
  },
];

const daltonWattFlexBoreReference = [
  'Dalton Watt-Flex 1/2 in Bore and Sheath Reference',
  [
    'The ',
    ['Dalton Watt-Flex cartridge heater specification', 'https://daltonelectric.com/cartridge-heaters'],
    ' places 1/2 in under “Available Diameters” and 0.495 in under “Nominal Diameters”, with a ±0.002 in tolerance for that size group. Its separate bore guidance says approximately 0.007 in larger than the “nominal heater diameter”. Confirm which dimension that guidance uses for the selected design before specifying a bore. The exact 0.507 in bore below is an independent calculation input, not a manufacturer-selected bore.',
  ],
  {
    anchor: 'dalton-watt-flex-bore-reference',
    answer: 'Keep the size label, published sheath field and selected bore separate. The cited 1/2 in size group lists a 0.495 in sheath field with ±0.002 in tolerance, giving 0.493–0.497 in. In an independently assumed exact 0.507 in bore, total cold diametral clearance is 0.010–0.014 in, nominally 0.012 in. The assumed bore is not a recommendation derived from the source’s approximate 0.007 in guidance: its nominal-diameter basis must be confirmed for the selected heater. Include actual bore limits and the specified gauging condition before evaluating fit.',
    table: [
      ['Dimension', 'Published value or derived result'],
      ['Available size designation in the source', '1/2 in (0.500 in)'],
      ['Published “Nominal Diameters” sheath field', '0.495 in ±0.002 in; derived limits 0.493–0.497 in'],
      ['Independently assumed exact bore', '0.507 in for this arithmetic example; not a manufacturer-selected or recommended bore'],
      ['Calculated total cold diametral clearance', '0.507 − 0.497 = 0.010 in minimum; 0.507 − 0.493 = 0.014 in maximum. Nominal difference: 0.507 − 0.495 = 0.012 in.'],
      ['Bore-guidance basis to confirm', 'The source’s approximate 0.007 in allowance refers to “nominal heater diameter”, while its table has separate size and sheath fields. Obtain the applicable dimension, finished-bore limits and installation drawing for the actual design rather than inferring a machining size here.'],
    ],
    tableNote: 'The 0.507 in exact bore is independently assumed, with no bore tolerance or shape error. It is not presented as Dalton’s recommended bore, a machining allowance or an approved hot fit. Retain the selected manufacturer’s written bore basis and gauging method, then check cold insertion, straightness, entry condition, thermal duty and extraction space. This source-specific split-sheath example does not define a fit for solid-sheath cartridges or a HeatThermo specification.',
  },
];

const wikaTubeSkinSheathBendReference = [
  'WIKA TC59-V Tube Skin Thermocouple Sheath Bending Radius',
  [
    'Page 7 of the ',
    ['WIKA TC59-V data sheet TE 65.59', 'https://www.wika.com/media/Data-sheets/Temperature/Tubeskin-thermocouples/ds_te6559_en_co.pdf'],
    ' lists four sheath diameters and gives a bending radius of five times the sheath diameter for the mineral-insulated metal-sheathed cable.',
  ],
  {
    anchor: 'wika-tc59v-sheath-bend-reference',
    table: [
      ['Listed sheath outside diameter', 'Bending radius calculated as five diameters'],
      ['6.0 mm', '30.0 mm'],
      ['6.4 mm', '32.0 mm'],
      ['7.9 mm', '39.5 mm'],
      ['9.5 mm', '47.5 mm'],
    ],
    tableNote: 'Apply the radius guidance to the specified sheath. Verify space for the full cable and its transition, the pad position, thermal movement and the approved routing and attachment for the equipment.',
  },
];

const wikaRtdM12PinReference = [
  'WIKA TR21-A M12 Connector Assignments by Output',
  [
    'Page 5 of the ',
    ['WIKA TR21-A data sheet TE 60.26', 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6026_en_co.pdf'],
    ' shows the same four-pin M12 × 1 interface with different electrical assignments.',
  ],
  {
    anchor: 'wika-tr21a-m12-pin-reference',
    table: [
      ['WIKA version', 'Pins 1 and 2', 'Pins 3 and 4'],
      ['Direct four-wire Pt100', '1 and 2 connect to the same element end', '3 and 4 connect to the other element end'],
      ['4–20 mA transmitter (TR21-A-xTT or TR21-A-xTB)', '1 is L+ (10–30 V per data sheet). 2 is unconnected.', '3 is L− (0 V). 4 is unconnected.'],
    ],
    tableNote: 'Check the exact output version, equipment wiring and specified connector viewing side. For a replacement, verify the receiving input type and the pin assignments on both mating halves.',
  },
];

const skuttKm1027ElementPartsReference = [
  'Skutt KM-1027 Single-Phase Replacement Elements by Position',
  [
    'The ',
    ['Skutt KM-1027 specification', 'https://skutt.com/products-page/ceramic-kilns/km-1027/'],
    ' lists 240 V and 208 V single-phase configurations. Select the corresponding voltage, phase and kiln model in the ',
    ['Skutt Parts Finder', 'https://skutt.com/ceramic-kilns/parts-finder/'],
    ' to view its element positions and part numbers.',
  ],
  {
    anchor: 'skutt-km1027-element-parts-reference',
    table: [
      ['Supply configuration', 'Top or bottom element (2 per kiln)', 'Center element (4 per kiln)'],
      ['240 V, single-phase', '0171-000', '0172-000'],
      ['208 V, single-phase', '1372-000', '1375-000'],
    ],
    tableNote: 'This example uses the two listed single-phase KM-1027 configurations. Match the kiln nameplate and serial number, supply and the exact coil position. Check the corresponding current parts list before replacing an element.',
  },
];

const testoNeedleTipReference = [
  'Testo Type K Needle Probe Shaft and Tip Dimensions',
  'The two Testo catalog probes have the same 5 mm shaft diameter. Their reduced tip lengths and diameters differ.',
  {
    anchor: 'testo-needle-tip-dimensions-reference',
    table: [
      ['Testo model', 'Shaft diameter and catalog shaft length', 'Tip diameter and length', 'Listed reaction time'],
      [['0602 1293', 'https://www.testo.com/en-US/waterproof-immersion-penetration-probe/p/0602-1293'], '5 mm × 114 mm', '3.7 mm × 50 mm', '7 s'],
      [['0602 2693', 'https://www.testo.com/en-US/waterproof-immersion-penetration-probe/p/0602-2693'], '5 mm × 60 mm', '1.5 mm × 14 mm', '3 s'],
    ],
    tableNote: 'Use the dimensions for the exact probe. Review bore clearance, available length at the reduced diameter and the required junction position. Verify response under the intended insertion depth and measurement conditions.',
  },
];

const omegaTerminalBlockRailReference = [
  'Omega DRTB Installed Height by DIN Rail',
  [
    'The ',
    ['Omega DRTB terminal block data sheet', 'https://assets.dwyeromega.com/spec/DRTB.pdf'],
    ' lists the same terminal block with different installed heights for two 35 mm DIN rail profiles.',
  ],
  {
    anchor: 'omega-drtb-din-rail-height-reference',
    table: [
      ['Rail profile', 'Listed installed height', 'Comparison with an illustrative 47.0 mm envelope'],
      ['35 × 7.5 mm', '43.5 mm', '3.5 mm of nominal height remains'],
      ['35 × 15 mm', '51.0 mm', 'Exceeds available height by 4.0 mm'],
    ],
    tableNote: 'The DRTB body is listed at 42.3 mm high and 10.7 mm nominal width. Measure available cabinet height from the same installed datum. Check the wire entry, insulation clearance and space for access to the miniature test connector.',
  },
];

const boilCoilKettleEnvelopeReference = [
  'Blichmann BoilCoil Insertion Reach and Transverse Width',
  [
    'The ',
    ['Blichmann BoilCoil general dimension drawing', 'https://morebeer.com/cdn/shop/files/boilcoil_dimensional_drawing_v2_8a69f95f-27f7-4946-862b-b6044494d724.PDF?v=6666761576329324797'],
    ' gives depth D from the illustrated mounting reference to the far edge, and transverse width d separately.',
  ],
  {
    anchor: 'blichmann-boilcoil-envelope-reference',
    table: [
      ['Blichmann model', 'Listed power at 240 V AC', 'Reach D', 'Width d', 'Coil center CL from reference'],
      ['BoilCoil 10', '3,750 W', '12.4 in', '11.4 in', '6.7 in'],
      ['BoilCoil 30', '5,750 W', '18.4 in', '17.4 in', '9.7 in'],
    ],
    tableNote: 'Read the voltage column first. The drawing lists the same BoilCoil 10 dimensions at 2,250 W for 120 V and 3,750 W for 240 V. The table above uses the 240 V row. Use the mounting reference on the manufacturer’s drawing. Check the reach, transverse clearance and path for insertion and removal with the actual vessel, fittings and internals. Verify minimum liquid coverage for the selected heater.',
    links: [['Calculate reach and compare it with the assumed obstruction', '#brew-kettle-reach-width-and-obstruction-check']],
  },
];

const brewKettleObstructionCheck = [
  'Brew Kettle Element Fit: Check Forward Reach and Transverse Width Separately',
  [
    'The ',
    ['Blichmann BoilCoil General Dimension Drawing, dated April 14, 2014', 'https://morebeer.com/cdn/shop/files/boilcoil_dimensional_drawing_v2_8a69f95f-27f7-4946-862b-b6044494d724.PDF?v=6666761576329324797'],
    ', uses D for reach from the illustrated mounting reference, d for transverse width and CL for the coil-center position. The 17.0 in obstruction distance below is the independent example already used in this page’s illustration, not a catalog vessel dimension.',
  ], {
    anchor: 'brew-kettle-reach-width-and-obstruction-check',
    answer: 'Against the assumed obstruction 17.0 in from the same mounting reference, BoilCoil 10’s 12.4 in reach leaves 4.6 in of nominal axial room. BoilCoil 30’s 18.4 in reach exceeds that distance by 1.4 in. Check the separate 11.4 and 17.4 in transverse widths and the complete installation path before accepting either assembly.',
    table: [
      ['Independent fit check', 'Calculation and installation meaning'],
      ['BoilCoil 10: forward reach', 'Using the source D = 12.4 in and the assumed 17.0 in obstruction distance, 17.0 − 12.4 = 4.6 in (116.84 mm) nominal axial room. This does not establish adequate transverse space, operating clearance or a route for insertion.'],
      ['BoilCoil 30: forward reach', 'With source D = 18.4 in, 17.0 − 18.4 = −1.4 in: the coil reaches 1.4 in (35.56 mm) beyond the assumed obstruction. Under this same-datum axial screen, it conflicts even though another dimension may look small enough.'],
      ['Transverse width is a different direction', 'The source d values are 11.4 in and 17.4 in. Compare each with the available width across the coil at its installed location. The assumed 17.0 in forward obstruction distance is not a stated transverse opening width.'],
      ['Coil-center position is not the far edge', 'The source CL values are 6.7 in and 9.7 in. For these circular envelopes, 6.7 + 11.4 / 2 = 12.4 in and 9.7 + 17.4 / 2 = 18.4 in. The source values are consistent with the far-edge reach; measuring only to the center omits the remaining half-width. This geometry relation is not a rule for every formed heater.'],
      ['Review the installed assembly', 'Obtain the actual vessel and heater drawings, finished dimensional limits, mounting reference, wall and fitting offsets, screens or baskets, liquid level and full service route. Verify the active section remains covered at the smallest operating batch. Positive nominal axial room does not establish full fit or minimum submergence.'],
    ],
    tableNote: 'The model dimensions remain Blichmann reference fields, not HeatThermo manufacturing dimensions or a compatible-replacement claim. The 17.0 in distance is illustrative. Exact inch-to-millimetre conversions in the arithmetic do not establish inspection tolerances. Use the selected complete assembly and actual kettle layout for fit, electrical, cleaning and operating review.',
    links: [
      ['Retain the original reach, width and center-position table', '#blichmann-boilcoil-envelope-reference'],
      ['Check the entire active section at minimum liquid level', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
    ],
  },
];

const stegoPtcFanHeaterDepthReference = [
  'STEGO PTC Fan Heater Depth and Rated Capacity',
  'These two STEGO catalog assemblies use a PTC resistor and fan. The published body dimensions and rated capacities differ.',
  {
    anchor: 'stego-ptc-fan-heater-depth-reference',
    table: [
      ['STEGO catalog model', 'Voltage', 'Body dimensions (H × W × D)', 'Published heating capacity'],
      [['CSL 028, 02810.0-00', 'https://www.stego-group.com/products/csl-028'], '230 V AC', '90 × 85 × 113 mm', '400 W at 20 °C ambient'],
      [['CS 032, 03209.0-00', 'https://www.stego-group.com/products/cs-032'], '220–240 V AC', '88 × 66 × 152.5 mm', '1,000 W'],
    ],
    tableNote: 'Compare depth using the installed orientation specified for the model. Include mount, terminal, cable and airflow space. The data describe complete catalog fan heater assemblies. Confirm the performance requirements for the installed air path.',
  },
];

const gracoHeatedHoseBendReference = [
  'Graco Power-Lock Heated Hose Bend Radius Around the Fluid Temperature Sensor',
  [
    'The ',
    ['Graco Power-Lock heated hose instructions, 309572ZAV', 'https://www.graco.com/content/dam/graco/tech_documents/manuals/309/309572/309572EN-ZAV.pdf'],
    ' list a minimum hose bend radius of 1.5 ft (18 in) in their fluid temperature sensor installation instructions.',
  ],
  {
    anchor: 'graco-power-lock-fts-bend-reference',
    table: [
      ['Fluid temperature sensor installation in the manual', 'Listed minimum hose bend radius'],
      ['With heated dual whip hose, p. 17', '1.5 ft (18 in)'],
      ['With non-heated whip hose or remote mix manifold, p. 19', '1.5 ft (18 in)'],
    ],
    tableNote: 'Use the hose and sensor instructions for the exact assembly. Show the smallest bend in every operating position and allow room for the fittings, sensor lead, strain relief and hose body.',
  },
];

const tempcoMiniatureColdEndReference = [
  'Tempco 1/8 in Miniature Cartridge Lead-End Cold Length',
  [
    'The ',
    ['Tempco miniature cartridge heater catalog', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityMiniatureCartridgeCatalogPages.pdf'],
    ' lists 1.25 in sheath examples and identifies separate lead-end unheated lengths for these terminations.',
  ],
  {
    anchor: 'tempco-miniature-cartridge-cold-end-reference',
    answer: 'A minimum unheated lead-end length does not state the actual active length. For the cited 1/8 in series, Type M3 requires at least 0.50 in at the lead end and Type W at least 0.25 in. On a nominal 1.25 in body, subtracting those minima leaves upper bounds of 0.75 in (19.05 mm) and 1.00 in (25.40 mm) before any tip or other cold sections are deducted. A longer actual cold section reduces the remaining span further. These nominal-body bounds exclude sheath-length tolerance. Confirm the selected size and termination’s winding drawing before calculating heated area.',
    table: [
      ['Termination for the 1/8 in series', 'Minimum lead-end unheated section', 'Remaining length on a 1.25 in body'],
      ['Type M3, fluoropolymer end plug and leads', '0.50 in', '0.75 in before any other unheated length'],
      ['Type W, stainless steel braid', '0.25 in', '1.00 in before any other unheated length'],
    ],
    tableNote: 'The remaining length is a dimensional upper bound before the tip and any other cold sections are allowed for. Verify the active length, lead clearance and surface loading of the approved configuration. These are nominal-body calculations; actual sheath-length tolerance is not included and must be considered separately.',
  },
];

const wikaTr33NeckReference = [
  'WIKA TR33 Tapered-Thread Neck Length by Process Temperature',
  [
    'The ',
    ['WIKA TR33 data sheet TE 60.33, p. 9', 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6033_en_co.pdf'],
    ' lists a separate neck length N (MH) on its tapered-thread drawing. Choose the neck together with the actual probe variant, temperature range and process fitting.',
  ],
  {
    anchor: 'wika-tr33-tapered-neck-reference',
    table: [
      ['Check on the TR33 drawing or specification', 'Published value'],
      ['Neck length N (MH) with tapered thread above 150 °C process temperature', '70 mm required'],
      ['Selectable neck lengths where the high-temperature requirement does not apply', '55 mm, 65 mm or 70 mm'],
      ['Temperature at the connector, Pt100 or Pt1000 version', '85 °C maximum'],
    ],
    tableNote: 'Match the dimensions to the exact variant. Verify the local connector temperature, thread engagement and cable clearance. The FKM O-ring version has a separate published temperature limit.',
  },
];

const wikaTfs135ResetReference = [
  'WIKA TFS135 Normally Closed Switching and Reset',
  [
    'The ',
    ['WIKA TFS135 data sheet TV 35.02', 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-switches/ds_tv3502_en_co.pdf'],
    ' describes the normally closed contact opening as temperature rises and returning to the closed state after cooling to the reset point.',
  ],
  {
    anchor: 'wika-tfs135-switch-reset-reference',
    answer: 'Specify the opening point, automatic reset and connector-dependent contact load separately. WIKA TFS135 has a fixed nominal switching temperature selected in 5 K steps from 50 to 130 °C, with ±5 K switch-point accuracy. Its normally closed contact opens on rising temperature and returns after cooling; the cited reset difference is typically 15–30 K. A measured opening at 100 °C therefore gives a typical 70–85 °C reset estimate, not a guaranteed reset tolerance. At 250 V AC, 50 Hz and resistive load, WIKA lists 2.5 A for the rectangular connector version and 1 A for M12 × 1. An independent 400 W, 250 V resistive-load calculation gives 1.6 A, above the M12 rating. Passing a current comparison alone does not approve the application. Check the actual connector temperature, mounting, circuit and permitted equipment restart behavior.',
    table: [
      ['Field', 'Published condition'],
      ['Nominal switching temperature choices', '50–130 °C, in 5 K steps'],
      ['Switch point accuracy', '±5 K'],
      ['Reset relative to the switching temperature', 'Typically 15–30 K lower'],
    ],
    tableNote: 'The example uses a measured switching temperature of 100 °C, giving a typical reset estimate of 70–85 °C. Verify actual opening and closing points, mounting, contact rating and required equipment reset behavior.',
    links: [
      ['Compare remote sensing-bulb fit and pilot-duty contacts', '/temperature-controls/capillary-thermostats/#robertshaw-5300-bulb-dimensions'],
    ],
  },
];

const tempcoTubularElectricalByDiameterReference = [
  'Tempco Tubular Element Electrical Limits by Sheath Diameter',
  [
    'The ',
    ['Tempco tubular design specifications, p. 10-3, Table 1', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularsSpecsTolrncs.pdf'],
    ' list electrical limits and sheath lengths by diameter. Use the rows to screen a proposed envelope before requesting a specific element.',
  ],
  {
    anchor: 'tempco-tubular-electrical-by-diameter',
    answer: 'Check voltage and current independently for the selected diameter and construction. In the cited Tempco table, the 0.260 in group lists 250 V maximum and 15 A maximum; the 0.315 in group lists 480 V and 30 A. A proposed 480 V circuit therefore fails the 0.260 in voltage screen even if its current is below 15 A. A larger-diameter row that passes these two screens still requires review of actual part ratings, heated length, resistance, surface loading, formation and terminations. The table does not establish that every product of that diameter can use the maximum voltage and current together.',
    table: [
      ['Nominal OD', 'Max. voltage', 'Max. current', 'Sheath length'],
      ['0.260 in (6.6 mm)', '250 V', '15 A', '11–200 in'],
      ['0.315 in (8.0 mm)', '480 V', '30 A', '11–200 in'],
      ['0.375 in (9.5 mm)', '600 V', '30 A', '11–200 in'],
      ['0.430 in (10.9 mm)', '600 V', '40 A', '11–255 in'],
    ],
    tableNote: 'For a proposed 480 V circuit, the 0.260 in row does not meet the voltage requirement. The larger rows are catalog screening examples. Final circuit selection also depends on active length, resistance, surface loading, formation and terminations.',
    links: [
      ['Compare straight lengths and cold ends', '/heating-elements/tubular-heaters/straight/#tempco-straight-tubular-lengths'],
      ['Check the U-bend envelope', '/heating-elements/tubular-heaters/u-shaped/#tempco-u-shaped-bend'],
      ['Select the alloy by medium and sheath temperature', '/heating-elements/tubular-heaters/incoloy/#tempco-incoloy-800-and-840'],
    ],
  },
];

const tempcoStraightTubularLengthsReference = [
  'Tempco Straight Sheath Length, Heated Length and Cold Ends',
  [
    'The ',
    ['Tempco tubular design specifications, p. 10-3, Table 2', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularsSpecsTolrncs.pdf'],
    ' use separate tolerances for the sheath and active length. The minimum unheated section applies at each end.',
  ],
  {
    anchor: 'tempco-straight-tubular-lengths',
    answer: 'A nominal sheath length minus two minimum cold ends is a length balance, not a guaranteed heated span. In the cited Tempco 20–50 in band, sheath tolerance is ±1/8 in, heated-length tolerance is ±1/2 in and the minimum unheated length is 1¼ in at each end. For the existing 24 in nominal example, 24 − 2 × 1.25 = 21.5 in remains between the minimum allowances. Actual cold ends can be longer. Specify the active length and its datum on the approved drawing; do not apply the heated-length tolerance to 21.5 in as though that arithmetic alone established the nominal active length.',
    drawing: {
      src: '/assets/heatthermo-straight-tubular-heater-length-datums.webp', width: 2304, height: 1776,
      alt: 'Straight tubular heater dimensional diagram showing a nominal 24 inch sheath, two minimum 1.25 inch cold ends and a 21.5 inch nominal balance.',
      caption: 'The 24 in example falls in Tempco’s 20–50 in sheath band. At the nominal body length, allowing the minimum 1¼ in per cold end leaves 21.5 in between the two allowances.',
    },
    table: [
      ['Nominal sheath length band', 'Sheath length tolerance', 'Heated length tolerance', 'Minimum unheated length at each end'],
      ['11–20 in', '±3/32 in', '±1/4 in', '1 in'],
      ['20–50 in', '±1/8 in', '±1/2 in', '1¼ in'],
      ['50–80 in', '±5/32 in', '±7/8 in', '1½ in'],
    ],
    tableNote: 'For a straight 24 in nominal sheath in the second band, 24 − 2 × 1.25 = 21.5 in is the nominal length available between two minimum cold lengths. Use the approved drawing and tolerances to check actual active length and terminal clearance.',
  },
];

const tempcoUShapedBendReference = [
  'Tempco FT3 U-Shape and Published Bend Dimensions',
  [
    'The ',
    ['Tempco tubular bend formations drawing, p. 10-9', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularBendFormGuide.pdf'],
    ' labels tube diameter, the radius R and the leg spacing H separately on its FT3 profile. The table publishes different minimum radii for factory and field bends.',
  ],
  {
    anchor: 'tempco-u-shaped-bend',
    answer: 'Keep the radius definition and forming method with the diameter. Tempco’s bend guide describes its table in terms of inside bending radius. For the cited 0.315 in sheath group, minimum R is 1/2 in for factory bending and 1 in for field bending. The existing R = 3/4 in example is 1/4 in above the factory minimum but 1/4 in below the field minimum when using that same inside-radius convention. This screens one dimension only; it does not approve a finished part or a field bend. Confirm the actual profile, pin-to-winding transition, forming instructions and any required recompaction before manufacture.',
    table: [
      ['Sheath diameter', 'Factory minimum R', 'Field minimum R'],
      ['0.260 in', '3/8 in', '3/4 in'],
      ['0.315 in', '1/2 in', '1 in'],
      ['0.375 in', '9/16 in', '2 in'],
    ],
    tableNote: 'A drawing specifying R = 3/4 in for a 0.315 in sheath meets the tabulated factory minimum and falls below the field minimum. Review the finished U shape, pin-to-winding transitions and the supplier’s R dimension convention before releasing a drawing.',
    links: [
      ['Compare formed elements supplied straight for approved field forming', '/heating-elements/tubular-heaters/flexible/#tempco-tubular-field-forming'],
    ],
  },
];

const tempcoTubularFieldFormingReference = [
  'What to Mark Before Forming a Tubular Element',
  [
    'For its conventional metal-sheathed tubular elements, ',
    ['Tempco’s bend formation instructions, p. 10-9', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularBendFormGuide.pdf'],
    ' flag both bend radius and the location of the terminal pin-to-winding junction. Check the instructions for the exact forming-ready product ordered.',
  ],
  {
    anchor: 'tempco-tubular-field-forming',
    answer: 'A developed centerline route does not establish that a heater can be field formed. Tempco’s cited 0.375 in sheath group has a 2 in minimum field-bend R and a separate 5/8 in minimum S on its layout; the guide describes the tabulated radii as inside bending radii. It also locates a restricted bending region within 1/2 in of the terminal pin-to-resistance-wire junction, with a stated exception for a minimum 3 in bend radius. Locate that internal junction on the selected drawing, confirm the applicable forming instructions and any required recompaction, and specify whether the formed heater remains fixed in service. The existing 40 mm centerline route example is geometry, not field-forming approval.',
    table: [
      ['Feature on Tempco’s drawing', 'Catalog instruction'],
      ['Pin-to-resistance-wire junction', 'Avoid bending within 1/2 in of the junction unless the bend radius is at least 3 in.'],
      ['Field forming example, 0.375 in sheath', 'Minimum R of 2 in and minimum S of 5/8 in on the forming layout.'],
      ['Tight factory bends', 'Some bends require recompaction to maintain insulation density and dielectric strength.'],
    ],
    tableNote: 'A centerline route alone leaves the pin-to-winding position unresolved. Mark the no-bend areas between the terminals and heated span, and have the manufacturer confirm the forming process for the selected construction.',
    links: [
      ['Review the fixed U-form and radius table', '/heating-elements/tubular-heaters/u-shaped/#tempco-u-shaped-bend'],
    ],
  },
];

const tempcoIncoloy800And840Reference = [
  'Compare Alloy 800 and 840 by Sheath Specification',
  [
    'The ',
    ['Tempco tubular sheath specifications, p. 10-3', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularsSpecsTolrncs.pdf'],
    ' list Alloy 800 and Alloy 840 separately. The ',
    ['Special Metals Alloy 800 bulletin', 'https://www.specialmetals.com/documents/technical-bulletins/incoloy/incoloy-alloy-800.pdf'],
    ' identifies Alloy 800 as UNS N08800.',
  ],
  {
    anchor: 'tempco-incoloy-800-and-840',
    answer: 'Specify the full alloy designation and material record with the actual heating duty. Tempco lists Alloy 800 at 30–35% nickel and 19–23% chromium, and Alloy 840 at 18–20% nickel and 18–22% chromium. Both carry a listed 1,600°F (871°C) sheath maximum in that catalog; this common ceiling does not establish interchangeability or an allowable process-fluid temperature. The cited Special Metals bulletin identifies Alloy 800 as UNS N08800 and distinguishes it from 800H and 800HT. Confirm the specified grade, product form and applicable material requirements, then review sheath temperature, medium, deposits, active area and loading separately.',
    table: [
      ['Tempco grade', 'Ni (%)', 'Cr (%)', 'Sheath limit'],
      ['Alloy 800', '30–35%', '19–23%', '1,600 °F (871 °C)'],
      ['Alloy 840', '18–20%', '18–22%', '1,600 °F (871 °C)'],
    ],
    tableNote: 'These are Tempco’s sheath specifications. Confirm the material designation on the heater drawing and material record. Evaluate the installed sheath temperature, medium, deposits and watt density separately.',
  },
];

const tempcoTubularStainlessSheathReference = [
  'Tempco Tubular Sheath Grade and Temperature Reference',
  [
    'The ',
    ['Tempco tubular sheath specifications, p. 10-3', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularsSpecsTolrncs.pdf'],
    ' list three stainless sheath grades. Choose the grade with the actual liquid or atmosphere, contaminants and cleaning process in view.',
  ],
  {
    anchor: 'tempco-tubular-stainless-sheath',
    answer: 'The cited Tempco limits of 1,200°F (649°C) apply to the stainless heater sheath, not directly to the liquid, air, lead insulation or controller setpoint. Its 304, 316 and 321 rows share that listed maximum but describe different compositions, including 2–3% molybdenum for 316 and a titanium-modified 321. A common temperature ceiling does not make the grades interchangeable or establish chemical compatibility. Confirm the exact material and actual medium, contaminants and cleaning conditions, then review expected sheath temperature with active area, loading, flow and deposits. The catalog advises consulting the medium supplier for chemical/sheath compatibility.',
    table: [
      ['Listed grade', 'Distinguishing detail in the catalog', 'Listed maximum sheath temperature'],
      ['304 stainless steel', '18–20% chromium and 8–11% nickel', '1,200 °F (649 °C)'],
      ['316 stainless steel', '2–3% molybdenum in the listed composition', '1,200 °F (649 °C)'],
      ['321 stainless steel', 'Titanium-modified composition', '1,200 °F (649 °C)'],
    ],
    tableNote: 'Check chemical compatibility separately. Confirm the exact grade and the maximum expected sheath temperature during operation, including the effects of flow, scale buildup and cleaning.',
  },
];

const bandHeaterConstructionFitReference = [
  'Choose the Band Construction From the Installed Access',
  [
    'A full ring can slide over an accessible barrel end. If the end is blocked, check an approved split or expandable construction and the clamp locations. The catalogs distinguish ',
    ['Tempco mica Duraband', 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsCatalogPages.pdf'],
    ' from ',
    ['Tempco ceramic bands', 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/CeramicBandsCatalogPages.pdf'],
    ' and give separate limits by clamping style.',
  ],
  {
    anchor: 'band-heater-construction-fit',
    answer: 'Start with the installation and removal path, then match the body, clamp and termination. Tempco’s cited Duraband catalog describes a one-piece band that slips over the cylinder end and a two-piece option where that end access is unavailable. Its specific one-piece expandable design should not be opened and closed more than twice; this is a construction-specific installation restriction, not a general flexibility or service-life rating for band heaters. The ceramic catalog separately identifies construction, insulation, clamping and termination choices. Confirm the selected combination’s dimensions, hardware access and instructions. Mechanical sections alone do not establish the electrical circuit or the rating convention.',
    table: [
      ['Installation decision', 'Check next'],
      [['Small barrel or nozzle with a narrow land', '/heating-elements/band-heaters/mica/#tempco-mica-band-clamp-limits'], 'Compare the installed diameter and useful width with the minimum for the actual strap and terminal style.'],
      [['Limited radial space around a band', '/heating-elements/band-heaters/ceramic/#tempco-ceramic-band-radial-build'], 'Compare body build per side with the available radial clearance. Include clamp and terminal projection separately.'],
      [['Barrel end blocked by equipment', '/guides/choose-a-heating-element/#mount-contact-heaters'], 'Confirm the number of sections, the insertion path, clamp access and circuit ratings per section.'],
    ],
    tableNote: 'Show the barrel, heater and machine guard on one drawing. Mark any interruptions in the contact area and the available service path.',
  },
];

const tempcoMicaBandClampLimitsReference = [
  'Tempco Duraband Minimum Fit by Clamping Style',
  [
    'The ',
    ['Tempco Duraband catalog, p. 1-26', 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsCatalogPages.pdf'],
    ' sets different minimum inside diameters and widths for each construction and clamping style. These are three rows from that table.',
  ],
  {
    anchor: 'tempco-mica-band-clamp-limits',
    answer: 'Check both construction minima before selecting the strap and termination. For the existing illustrative 1½ in barrel diameter and 1 in usable width, only SB among the three cited Tempco rows meets both minimum-size screens; NB and NS exceed the available diameter and width. These are construction limits, not the ordered band diameter. Match the actual band fit to the measured barrel and confirm its gap, clamp, termination and installation path. Tempco notes that actual minima depend on the combination of termination and construction or strap style.',
    drawing: {
      src: '/assets/heatthermo-mica-band-heater-clamp-envelope.webp', width: 2304, height: 1776,
      alt: 'Comparison of Tempco Duraband SB, NB and NS minimum bore and width against an illustrative one and a half inch barrel land.',
      caption: 'The example has a 1½ in diameter and 1 in of usable width. Of the three Tempco Duraband rows shown, SB is the only one whose diameter and width minima both fit.',
    },
    table: [
      ['Duraband style', 'Min. ID', 'Min. width'],
      ['SB', '7/8 in', '3/4 in'],
      ['NB', '2 in', '1¼ in'],
      ['NS', '3 in', '1¼ in'],
    ],
    tableNote: 'For an illustrative mounting land of 1½ in diameter and 1 in usable width, SB meets both catalog minimums. NB fails both checks. Confirm the selected strap, termination and clearance before ordering.',
  },
];

const tempcoCeramicBandRadialBuildReference = [
  'Tempco Ceramic Band Radial Build and Guard Clearance',
  [
    'The ',
    ['Tempco ceramic band catalog, p. 1-62', 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/CeramicBandsCatalogPages.pdf'],
    ' lists overall thickness by insulation type and inside diameter. Check the thickness per side, then add any projection for the clamp and terminals.',
  ],
  {
    anchor: 'tempco-ceramic-band-radial-build',
    answer: 'Use the selected radial build on both sides of the barrel, then check hardware separately. In the cited Tempco default thickness column, a standard-insulation 4 in inside-diameter band has 5/8 in build per side: 4 + 2 × 0.625 = 5.25 in nominal body outside diameter. The existing assumed concentric 5.5 in guard opening leaves (5.5 − 5.25)/2 = 0.125 in radial room to the body. This excludes clamps, terminals, tolerances and removal space. Confirm the selected insulation and thickness option on the actual drawing; the body-only calculation does not establish a complete installed envelope.',
    drawing: {
      src: '/assets/heatthermo-ceramic-band-heater-guard-clearance.webp', width: 2304, height: 1776,
      alt: 'Concentric section showing a four inch barrel, five and one-quarter inch ceramic heater body and five and one-half inch guard opening.',
      caption: 'Adding Tempco’s listed 5/8 in standard radial thickness on each side of a nominal 4 in barrel gives 5¼ in body outside diameter. The example 5½ in guard opening leaves 1/8 in radial clearance to that body.',
    },
    table: [
      ['Inside diameter', 'Standard radial build', 'Double radial build'],
      ['Less than 4 in', '1/2 in', '11/16 in'],
      ['4 in or greater, standard column', '5/8 in', '3/4 in'],
    ],
    tableNote: 'A standard 4 in inside diameter band with 5/8 in radial thickness has a nominal body outside diameter of 5¼ in. A concentric 5½ in opening leaves 1/8 in radial body clearance. Check clamp and terminal projection, tolerances and removal space separately.',
  },
];

const tempcoFixedMeltBoltProjectionReference = [
  'Tempco Fixed Melt Bolt Projection Versus Bolt Length',
  [
    'The ',
    ['Tempco melt bolt catalog, Style R', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/MeltBoltTCsCatalogPages.pdf'],
    ' separates the fixed tip projection A from the bolt length L. The two examples below are for the MgO-insulated Style R without extension.',
  ],
  {
    anchor: 'tempco-fixed-melt-bolt-projection',
    drawing: {
      src: '/assets/heatthermo-fixed-melt-bolt-tip-projection.webp', width: 2304, height: 1776,
      alt: 'Functional section comparing flush and half-inch tip projections on Tempco three-inch Style R melt bolts.',
      caption: 'Tempco lists TMB00027 and TMB00029 with the same 3 in bolt length and different tip projections. Locate A from the installed port or tip reference shown on the approved drawing.',
    },
    table: [
      ['Tempco part number', 'Projection A', 'Bolt length L'],
      ['TMB00027', 'Flush', '3 in'],
      ['TMB00029', '1/2 in', '3 in'],
      ['TMB00034', '1/2 in', '6 in'],
    ],
    tableNote: 'At the same bolt length, the two tips reach different points in the melt channel. Confirm the mounted seat, tip location, mating thread and permissible service conditions on the equipment drawing.',
    links: [
      ['Check adjustable tip limits on the retractable melt bolt page', '/thermocouples/melt-bolt/retractable/#tempco-adjustable-melt-bolt-travel'],
    ],
  },
];

const tempcoAdjustableMeltBoltTravelReference = [
  'Tempco Style A Adjustable Travel and the 1/8 in Probe Limit',
  [
    'The ',
    ['Tempco melt bolt catalog, Style A', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/MeltBoltTCsCatalogPages.pdf'],
    ' lists travel from flush to 2 in. Its note for the 1/8 in tip recommends immersion no greater than 1 in because of bending and breakage in melt flow.',
  ],
  {
    anchor: 'tempco-adjustable-melt-bolt-travel',
    drawing: {
      src: '/assets/heatthermo-adjustable-melt-bolt-travel-limit.webp', width: 2304, height: 1776,
      alt: 'Two tip projection scales comparing two inches of Tempco Style A mechanical travel with the one inch recommended boundary for a one-eighth inch tip.',
      caption: 'For the Tempco Style A example, distinguish the 0–2 in mechanism travel from the recommendation for a 1/8 in tip in melt flow.',
    },
    table: [
      ['Tempco Style A item', 'Published dimension'],
      ['Mechanical travel', 'Flush to 2 in'],
      ['1/8 in diameter tip', 'Tempco recommends no more than 1 in immersion'],
      ['TMB00001, without tip insert', '1/8 in tip diameter, 3 in bolt length'],
    ],
    tableNote: 'A proposed 1½ in immersed position is within mechanical travel and exceeds the catalog recommendation for this tip diameter. Use the approved port drawing and service conditions to select the operating position.',
  },
];

const omegaFastThermocoupleTimeConstantReference = [
  'DwyerOmega Exposed-Wire Response Example and Its Test Basis',
  [
    'The ',
    ['DwyerOmega thermocouple response application note', 'https://www.dwyeromega.com/en-us/resources/thermocouples-response-time'],
    ' lists an approximate time constant of 0.003 s for exposed butt-welded 0.001 in wire. Its air comparison is for room temperature and atmospheric pressure with air moving at 65 ft/s.',
  ],
  {
    anchor: 'omega-fast-thermocouple-time-constant',
    table: [
      ['Value in the example', 'Definition or condition'],
      ['0.001 in (25.4 µm)', 'Wire diameter in the exposed butt-welded example'],
      ['0.003 s', 'Approximate time constant to reach 63.2% of the temperature step'],
      ['65 ft/s', 'Air velocity stated for the air comparison'],
    ],
    tableNote: 'The example helps compare construction and test conditions. Record sheath or bead diameter, test temperature step, medium, velocity or contact and the instrument sampling interval for any finished-probe response claim.',
  },
];

const wikaBimetalDialRangeAndErrorReference = [
  'WIKA Model 52 Dial Scale, Measuring Range and Error Limit',
  [
    'The ',
    ['WIKA model 52 data sheet TM 52.01, p. 4', 'https://www.wika.com/media/Data-sheets/Temperature/Dial-thermometers/ds_tm5201_en_co.pdf'],
    ' gives the scale and the accuracy-valid measuring range separately. In the range table the 0–100 °C dial uses 10–90 °C for the measuring range.',
  ],
  {
    anchor: 'wika-bimetal-dial-range-and-error', sizingTool: 'dialInterval',
    table: [
      ['Nominal size for the 0–100 °C scale', 'Measuring range', 'Listed error limit'],
      ['25 or 33 mm', '10–90 °C', '±5 °C'],
      ['40 or 50 mm', '10–90 °C', '±2 °C'],
      ['63 mm or larger', '10–90 °C', '±1 °C'],
    ],
    tableNote: 'If the point of interest is 95 °C, choose a configuration whose measuring range includes that point. Check the actual model, stem fit and stated test conditions.',
  },
];

const wikaF73CapillaryBendReference = [
  'WIKA F73 Capillary Length and Bend Radius',
  [
    'The ',
    ['WIKA model F73 data sheet TM 73.01, p. 2', 'https://www.wika.com/media/Data-sheets/Temperature/Dial-thermometers/ds_tm7301_en_co.pdf'],
    ' lists three capillary constructions with separate maximum lengths and minimum bend radii.',
  ],
  {
    anchor: 'wika-f73-capillary-bend', sizingTool: 'gasCapillaryFit',
    drawing: {
      src: '/assets/heatthermo-gas-actuated-thermometer-capillary-selection.webp', width: 2304, height: 1776,
      alt: 'WIKA F73 capillary routing comparison showing an illustrative 25 metre route and 18 millimetre bend against three catalog options.',
      caption: 'The route is an example. WIKA gives separate length and radius limits for each F73 capillary construction.',
    },
    table: [
      ['F73 capillary option', 'Published maximum length', 'Published minimum bend radius'],
      ['Without spiral protective sleeve', '60 m', '6 mm'],
      ['With spiral protective sleeve', '40 m', '20 mm'],
      ['Spiral protective sleeve and PVC coating', '20 m', '30 mm'],
    ],
    tableNote: 'For a proposed route 25 m long with an 18 mm tightest bend, the unsleeved option meets these two limits. The spiral-only option fails the radius check and the PVC-coated option fails both. For lengths above 15 m, WIKA asks that the feasibility of the minimum insertion length be checked beforehand. Confirm the required physical protection and accuracy separately.',
  },
];

const hakkoHeatingElementPartsReferenceReference = [
  'Hakko Replacement Heater Part Numbers by Iron and Voltage',
  [
    'Hakko lists ',
    ['A1560 for its FX-888DX station and FX-8801 iron', 'https://www.hakko.com/english/products/hakko_fx888dx_parts.html'],
    ' and two supply variants for the ',
    ['FX-600 iron', 'https://www.hakko.com/english/products/hakko_fx600_parts.html'],
    '. Read the iron model and voltage before identifying the part.',
  ],
  {
    anchor: 'hakko-heating-element-parts-reference',
    answer: 'Identify the iron and its voltage version before choosing a replacement core. Hakko lists A1560 at 65 W (26 V) for the FX-8801 iron used with the FX-888DX station. Its FX-600 parts list instead separates A1600 for 100–120 V from A1601 for 220–240 V. These are equipment-specific part matches, not interchangeable generic ceramic heaters. Use the specified heater circuit voltage rather than assuming the station’s mains input is the core voltage; confirm tip engagement, sensor circuit and connector pinout separately.',
    table: [
      ['Hakko equipment', 'Heater part number', 'Listed heater specification'],
      ['FX-888DX with FX-8801 iron', 'A1560', '65 W (26 V)'],
      ['FX-600, 100–120 V version', 'A1600', '100–120 V'],
      ['FX-600, 220–240 V version', 'A1601', '220–240 V'],
    ],
    tableNote: 'For a custom core, verify the heater rating, temperature sensor circuit, connector pinout and installed dimensions separately. The table identifies the listed Hakko parts only.',
  },
];

const tempcoHighTempCartridgeLeadLimitsReference = [
  'Tempco Hi-Density Cartridge Sheath and Lead-End Temperature Limits',
  [
    'The ',
    ['Tempco Hi-Density cartridge heater catalog', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf'],
    ' treats sheath temperature, lead insulation and splice sleeving as separate checks. Apply each limit at the component location.',
  ],
  {
    anchor: 'tempco-high-temp-cartridge-lead-limits',
    answer: 'Verify the selected sheath construction and each termination component at its own location. For the cited Tempco Type N termination, the lead wire is listed at 250°C and the splice sleeve at 200°C. At the existing illustrative 220°C splice position, the sleeve is 20°C above its listed rating, even though 220°C is 30°C below the wire’s separate rating. That local arithmetic does not qualify the assembly. Type N here is the manufacturer’s lead-termination code, not a thermocouple alloy designation; general sheath-temperature guidance cannot replace the actual component and installation limits.',
    drawing: {
      src: '/assets/heatthermo-cartridge-heater-lead-temperature-zones.webp', width: 2304, height: 1776,
      alt: 'Separate Type N cartridge heater thermal limits for the Tempco sheath, lead wires, and splice sleeve, with an illustrative hot splice.',
      caption: 'A Type N splice at an illustrative 220 °C exceeds the Tempco sleeve rating of 200 °C. The Type N lead wire has a separate 250 °C rating.',
    },
    table: [
      ['Catalog component', 'Temperature listed by Tempco'],
      ['Hi-Density heater sheath, application guidance p. 2-7', 'Up to 760 °C (1,400 °F)'],
      ['Type N standard fiberglass leads on HDC/HDM', '250 °C (482 °F)'],
      ['Type N silicone-coated fiberglass splice sleeving', '200 °C (392 °F)'],
      ['Independent check at the illustrative 220°C splice position', '220 − 200 = 20°C above the sleeve rating; 250 − 220 = 30°C below the wire rating at that same comparison temperature. These are local arithmetic differences, not a verified thermal profile, a general operating margin or an approved setpoint.'],
      ['Type F standard lead wires on HDC/HDM', '450 °C (842 °F)'],
    ],
    tableNote: 'For an illustrative Type N splice position at 220 °C, the splice is above the listed 200 °C sleeving rating even though the wire is below its 250 °C rating. Confirm bore fit, duty, sheath temperature, cold-end projection and the temperature at each transition for the approved heater.',
  },
];


const tempcoMiniatureCatalogSizeMatch = [
  'Tempco Miniature Cartridge Part Numbers by Bore Diameter',
  [
    'The ',
    ['Tempco miniature cartridge heater catalog, p. 2-10', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityMiniatureCartridgeCatalogPages.pdf'],
    ' lists both Type M3 parts with a 1¼ in sheath length and a 24 V, 25 W rating. Its actual diameter callouts differ from the nominal inch names.',
  ],
  {
    anchor: 'tempco-miniature-cartridge-part-size-match',
    answer: 'Matching voltage, watts and sheath length does not establish the same bore fit. The cited Type M3 parts HDC35002 and HDC35016 both list 24 V, 25 W and a 1¼ in sheath, but their derived body limits are 0.151–0.155 in and 0.182–0.186 in. In the existing independently assumed exact 0.160 in bore, the first has 0.005–0.009 in total cold diametral clearance; the second exceeds the bore by 0.022–0.026 in. This compares cold dimensions only, without bore tolerance, shape errors or hot-fit acceptance.',
    drawing: {
      src: '/assets/heatthermo-miniature-cartridge-part-size-match.webp', width: 2304, height: 1776,
      alt: 'Miniature Tempco cartridge heaters HDC35002 and HDC35016 showing their diameter limits against an illustrative 0.160 inch bore',
      caption: 'HDC35002 is listed at Ø0.153 ± 0.002 in and HDC35016 at Ø0.184 ± 0.002 in. The limits are compared with an illustrative Ø0.160 in bore.',
    },
    table: [
      ['Tempco model and nominal size', 'Actual diameter on catalog table', 'Diameter limits from the listed tolerance'],
      ['HDC35002, 5/32 in', 'Ø0.153 in', 'Ø0.151–0.155 in'],
      ['HDC35016, 3/16 in', 'Ø0.184 in', 'Ø0.182–0.186 in'],
    ],
    tableNote: 'For an example Ø0.160 in actual bore, HDC35002 has 0.005 in minimum diametral clearance at the largest sheath. Even the smallest HDC35016 is 0.022 in larger than that bore. Check the full clearance range, usable depth, hot fit and allowed watt density against the application.',
    links: [['Calculate fit from measured bore and heater limits', '#miniature-cartridge-heater-bore-fit']],
  },
];


const tempcoTubularCatalogPartMatch = [
  'Tempco Tubular Replacement Elements With the Same Sheath and Heated Lengths',
  [
    'The ',
    ['Tempco tubular heater catalog, p. 10-14', 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/TubularHeaterCatalogPages.pdf'],
    ' lists these Type T termination examples with a 30 in sheath length, a 25 in heated length and an Incoloy 840 sheath. The outside diameter and wattage differ.',
  ],
  {
    anchor: 'tempco-tubular-same-length-part-match',
    answer: 'Matching sheath length and heated length does not establish the same fit or electrical load. The cited Tempco THE04009 and THE04019 both list 30 in sheath length, 25 in heated length and 240 V, but their listed diameters and powers are 0.260 in / 600 W and 0.315 in / 800 W. Against the independently assumed 0.300 in local opening, the nominal diameter differences are +0.040 in and −0.015 in respectively. These local comparisons omit tolerances and the full formed installation path. Confirm the exact part, complete profile, terminals and permitted equipment load before choosing a replacement.',
    drawing: {
      src: '/assets/heatthermo-tubular-same-length-part-match.webp', width: 2304, height: 1776,
      alt: 'Tempco THE04009 and THE04019 tubular elements with the same 30 inch sheath and 25 inch heated length but different diameters and wattages',
      caption: 'The two catalog models share the 30 in sheath length, 25 in heated length and 240 V rating. THE04009 is listed at Ø0.260 in and 600 W. THE04019 is listed at Ø0.315 in and 800 W.',
    },
    table: [
      ['Tempco part', 'Sheath OD', 'Rating', 'Sheath / heated length'],
      ['THE04009', 'Ø0.260 in', '240 V, 600 W', '30 in sheath, 25 in heated'],
      ['THE04019', 'Ø0.315 in', '240 V, 800 W', '30 in sheath, 25 in heated'],
    ],
    tableNote: 'A Ø0.300 in example opening is smaller than the Ø0.315 in listed sheath. For the Ø0.260 in part, the nominal size difference is 0.040 in. Check diameter tolerances, terminal dimensions, supported length, actual formed profile and the equipment power limit.',
    links: [['See how a formed profile changes the required opening', '#low-watt-density']],
  },
];

const wikaTr33Pt1000CurrentAndRangeReference = [
  'WIKA TR33 Direct Pt1000 Measuring Current and Temperature Range',
  [
    'The ',
    ['WIKA TR33 data sheet TE 60.33, pp. 2–3', 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6033_en_co.pdf'],
    ' specifies 0.1–0.3 mA for the direct Pt1000 TR33-Z-Sx version. Check the input current and process connection for the ordered probe.',
  ],
  {
    anchor: 'wika-tr33-pt1000-measuring-current',
    drawing: {
      src: '/assets/heatthermo-pt1000-probe-current-limit.webp', width: 2304, height: 1776,
      alt: 'WIKA TR33 direct Pt1000 measuring current from 0.10 to 0.30 milliamps with an illustrative 0.50 milliamp input outside that interval',
      caption: 'For the direct Pt1000 TR33-Z-Sx, 0.30 mA is the listed upper measuring current. At the nominal 1,000 Ω at 0 °C, 0.30 mA gives 90 µW and an illustrative 0.50 mA gives 250 µW. These values are electrical power in the element.',
    },
    table: [
      ['Check for the direct Pt1000 version', 'WIKA published specification'],
      ['Measuring current', '0.1–0.3 mA'],
      ['Connection methods and tolerance', '2-, 3- or 4-wire. Class B for the 2-wire version. WIKA includes Class A in the direct sensor specifications, subject to configuration and process connection.'],
      ['Class A process range by construction', '−30 to +150 °C without a neck tube. −30 to +250 °C with a neck tube. −20 to +125 °C for the FKM O-ring version.'],
      ['Temperature at the connector', '85 °C maximum for the direct Pt100 or Pt1000 version.'],
    ],
    tableNote: 'Check the exact order code and the input current across the sensor’s operating resistance range. Dissipated power depends on resistance and measuring current. Estimating the resulting temperature error requires thermal data for the installed probe.',
    links: [
      ['Check the taper-thread neck length and clearance', '/temperature-sensors/rtd/miniature/#wika-tr33-tapered-neck-reference'],
      ['Check the TR33 pin groups by wire count', '/temperature-sensors/rtd/connectors/#wika-tr33-direct-rtd-m12-pin-groups'],
      ['Compare the wire modes of specific temperature input modules', '/guides/pt100-vs-pt1000/#pt1000-input-module-wire-modes'],
    ],
  },
];

const wikaTr33DirectM12PinReference = [
  'WIKA TR33 Direct RTD M12 Pin Groups by Wire Count',
  [
    'Page 5 of the ',
    ['WIKA TR33 data sheet TE 60.33', 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6033_en_co.pdf'],
    ' gives the two element ends for the direct Pt100 or Pt1000 output. A four-contact shell is shared by the 2-, 3- and 4-wire variants.',
  ],
  {
    anchor: 'wika-tr33-direct-rtd-m12-pin-groups',
    drawing: {
      src: '/assets/heatthermo-tr33-rtd-m12-pin-groups.webp', width: 2304, height: 1776,
      alt: 'Functional pin-number diagrams for WIKA TR33 direct RTD output with 2-wire pins 1 and 4, 3-wire pins 1 and 3 plus 4, and 4-wire pins 1 plus 2 and 3 plus 4',
      caption: 'For the WIKA TR33 direct resistance output, the 2-wire version uses pins 1 and 4. The 3-wire version adds pin 3 to the same element end as pin 4. The 4-wire version adds pin 2 to the same element end as pin 1.',
    },
    table: [
      ['TR33 direct output wiring', 'Pins at one element end', 'Pins at the other element end'],
      ['2-wire', '1', '4'],
      ['3-wire', '1', '3 and 4'],
      ['4-wire', '1 and 2', '3 and 4'],
    ],
    tableNote: 'Use the exact model and output version. The diagram uses pin numbers and electrical groups. Check the connector drawing for the physical contact positions and which side is shown, then trace the harness to the instrument terminals.',
    links: [
      ['Check the TR33 direct Pt1000 measuring current', '/temperature-sensors/rtd/pt1000/#wika-tr33-pt1000-measuring-current'],
      ['Compare a separate M12 example with a 4–20 mA output', '#wika-tr21a-m12-pin-reference'],
    ],
  },
];

const drumImmersionLowLevelReference = [
  'Drum Heater Catalog Parts and the Lowest Liquid Level',
  [
    'The ',
    ['Tempco Drum Immersion Heaters catalog, page 11-123', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/DrumImmrsnHtrCatalogPages.pdf'],
    ' lists these stainless steel assemblies for insertion through a standard 2 in bung opening in a 55 gallon drum. The installation instructions require the complete heated portion to stay immersed. These are third-party catalog examples for checking a replacement specification.',
  ],
  {
    anchor: 'drum-heater-catalog-and-low-level',
    drawing: {
      src: '/assets/heatthermo-drum-heater-active-height-and-low-level.webp', width: 2304, height: 1776,
      alt: 'Drum heater active-height comparison using the Tempco 8 plus or minus half inch heated dimension, with illustrative 200 mm and 230 mm liquid heights measured from the element bottom',
      caption: 'The catalog drawing marks the heated height as 8 ± ½ in, equivalent to 203.2 ± 12.7 mm. At its 215.9 mm upper bound, an illustrative 200 mm fill would expose 15.9 mm of the vertical active span. A 230 mm fill gives 14.1 mm of geometric cover over that bound. Confirm the actual drawing, operating level margin and low-level protection for the installation.',
    },
    table: [
      ['Tempco part', 'Rated electrical load', 'Catalog sheath loading', 'Catalog dimensions'],
      ['TAT30002', '1,000 W at 120 V', '8 W/in², listed as 1.2 W/cm²', 'A = 36 ± ½ in; B = 19 ± ¼ in'],
      ['TAT30001', '4,000 W at 240 V', '32 W/in², listed as 5.0 W/cm²', 'A = 36 ± ½ in; B = 19 ± ¼ in'],
    ],
    tableNote: 'A and B follow the catalog drawing datums. A nominal 2 in bung designation does not specify a 50.8 mm measured clear opening. Check the folded tube envelope, insertion motion and actual opening together. Tempco specifies metal drums, containers or heat-resistant tanks, and positions the heater away from the wall and above bottom sludge. Confirm sheath compatibility and surface loading for the liquid. The listed thermostat range is not an approval to heat every liquid to that temperature.',
    links: [
      ['Check the active span at minimum operating level', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
      ['Compare an external silicone drum band when the heater cannot contact the liquid', '/heating-elements/flexible-heaters/silicone-rubber/drum-heaters/#briskheat-drum-band-material-reference'],
      ['Calculate low-fill cover at the upper heated-height limit', '#drum-heater-upper-heated-height-and-cover'],
    ],
  },
];

const drumUpperHeatedHeightCheck = [
  'Drum Heater Low-Fill Check: Use the Upper Heated-Height Limit',
  [
    'The heated-height callout in the ',
    ['Tempco drum-heater drawing, p. 11-123, Rev. 1 (8-18)', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/DrumImmrsnHtrCatalogPages.pdf'],
    ', is 8 ± ½ in. The independent checks below expand the 200 mm and 230 mm liquid-height examples already shown on this page. Both liquid heights are measured upward from the element bottom, not the drum floor.',
  ], {
    anchor: 'drum-heater-upper-heated-height-and-cover',
    answer: 'For the cited 8 ± ½ in heated height, use the 215.9 mm upper bound when screening minimum liquid cover. At an assumed liquid height of 200 mm above the element bottom, 15.9 mm of that maximum active span would be exposed. At 230 mm, the geometric cover is 14.1 mm before any required operating margin. Neither illustrative fill height is a universal level setting.',
    table: [
      ['Independent low-fill check', 'Calculation and installation meaning'],
      ['Convert the full heated-height interval', '8 × 25.4 = 203.2 mm nominal; 0.5 × 25.4 = 12.7 mm tolerance. The interval is 190.5–215.9 mm. The 203.2 mm nominal value alone does not cover the full drawing limit.'],
      ['Use the upper limit rather than the shortest allowed height', 'At an assumed 200 mm liquid height, using the 190.5 mm lower bound would show 9.5 mm cover. Using the 215.9 mm upper bound instead gives 200 − 215.9 = −15.9 mm: that active span would not stay fully immersed.'],
      ['Read the 230 mm example as geometry', '230 − 215.9 = 14.1 mm of cover above the upper heated-height bound. Compare this with the selected heater’s required operating margin and normal level changes; positive geometric cover alone does not establish a permitted low-level setting.'],
      ['Keep floor and element-bottom datums separate', 'If liquid level is measured from the drum floor and the element bottom is raised above that floor, subtract the bottom elevation first. Cover above the upper heated-height bound = liquid level from the floor − element-bottom elevation − upper heated height. Include the support and space above sludge on the installed drawing.'],
      ['Request the actual installation record', 'Confirm the ordered part and drawing revision, active-height limit, installed bottom position, lowest energized level, required cover margin and level/temperature protection. Check the complete insertion and removal path separately from this vertical coverage calculation.'],
    ],
    tableNote: 'The source requires the complete heated portion to remain immersed. Its dimensional limits belong to the cited Tempco construction; they are not HeatThermo production tolerances. The 200 mm and 230 mm levels are illustrative assumptions already used in the existing figure. No low-level trip, fluid approval or operating margin is established by these subtractions.',
    links: [
      ['Retain the original catalog ratings and active-height illustration', '#drum-heater-catalog-and-low-level'],
      ['Check full submergence in the installed orientation', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
    ],
  },
];

const thermocoupleShieldConnectionReference = [
  'Separate Cable Shielding From Junction Grounding',
  [
    ['NI’s Field Wiring and Noise Considerations for Analog Signals', 'https://www.ni.com/en/shop/data-acquisition/measurement-fundamentals/field-wiring-and-noise-considerations-for-analog-signals.html'],
    ' explains capacitive pickup, inductive pickup and ground-loop errors as different mechanisms. Its shield-current illustration uses a 1 V difference between grounds and a 0.5 Ω shield path, giving 2 A by Ohm’s law. This is an explanatory example, not a HeatThermo field measurement.',
  ],
  {
    anchor: 'shielded-thermocouple-connections',
    drawing: {
      src: '/assets/heatthermo-thermocouple-shield-and-junction-connections.webp', width: 2304, height: 1776,
      alt: 'Shielded thermocouple concept showing an ungrounded junction inside the probe sheath, separate positive and negative leads, the cable shield and drain, plus the NI illustrative shield-current calculation',
      caption: 'The illustrated measuring junction is insulated from the metal probe sheath. The conductive cable shield surrounds the insulated signal pair and has its own termination. The lower diagram reproduces the arithmetic of NI’s ground-potential example. Neither view specifies a universal field grounding arrangement.',
    },
    table: [
      ['Circuit feature', 'What it controls', 'What to verify before a replacement'],
      ['Thermocouple positive and negative conductors', 'The thermoelectric signal reaching the instrument.', 'Correct alloy or matched extension cable, polarity, connector materials, input type and cold-junction compensation.'],
      ['Cable shield and drain', 'An intended path for coupled interference, separate from the signal pair.', 'Shield construction, end preparation, continuity across junction boxes and the termination specified by the instrument maker.'],
      ['Measuring junction and probe sheath', 'Whether the measuring junction is electrically bonded to the sheath or insulated from it.', 'Grounded or ungrounded junction, process bonding, instrument common-mode limits and any required input isolation.'],
      ['Twisted pair and cable route', 'Signal-loop area and exposure to nearby switching circuits.', 'Pair construction and routing relative to contactors, drives and power cables. A conductive shield alone does not resolve every magnetic pickup problem.'],
    ],
    tableNote: 'NI’s capacitive-coupling example uses a source-end shield connection. Apply the actual instrument manual and the approved equipment grounding drawing to the complete installation, including protective bonding. For a floating sensor input, check the instrument’s specified input reference or bias-return provisions. Averaging can reduce a fluctuating display while leaving a DC offset.',
    links: [
      ['Compare grounded and ungrounded probe junctions', '/guides/grounded-vs-ungrounded-thermocouples/'],
      ['Separate probe, cable and instrument checks', '/guides/temperature-sensor-calibration/#decide-which-part-of-the-measurement-chain-to-check'],
    ],
  },
];

const thermowellLaggingAndExtensionReference = [
  'Thermowell Lagging and Probe Extension in Two Matched Assemblies',
  [
    'Tables 3 and 4 in ',
    ['Ashcroft’s thermowell stem-length guide', 'https://blog.ashcroft.com/how-to-calculate-thermowell-stem-length-for-temperature-sensors'],
    ' distinguish well insertion U, well lagging T, probe insertion L and sensor extension N. The examples below use a 2.25 in flange-side connection dimension and a 0.25 in tip wall. Use the dimensions on the selected drawing rather than applying those allowances to every thermowell.',
  ],
  {
    anchor: 'thermowell-lagging-and-sensor-extension',
    drawing: {
      src: '/assets/heatthermo-thermowell-lagging-and-sensor-extension.webp', width: 2304, height: 1776,
      alt: 'Two Ashcroft thermowell length calculations distinguishing well insertion and lagging from probe insertion L and a separate 120 mm sensor extension, resulting in ordering lengths of 476 and 501 mm',
      caption: 'For the first source example, 2.25 + 12 − 0.25 = 14 in, or 355.6 mm of probe insertion, rounded to 356 mm before adding the 120 mm sensor extension. The second has 3 in of well lagging and 10 in insertion, giving 15 in or 381 mm of probe insertion. The length bars show arithmetic, not construction details.',
    },
    table: [
      ['Ashcroft reference assembly', 'Well insertion U and lagging T', 'Probe insertion L', 'Sensor extension N and order length LN'],
      ['20W1200HF260S-R150 with an S50 Pt100 RTD', 'U = 12 in; T = 0 in', '14 in = 355.6 mm, rounded to 356 mm in the source', 'N = 120 mm; LN = 356 + 120 = 476 mm'],
      ['20W1000LHF260S-R150 with an S50 dual grounded Type K probe', 'U = 10 in; T = 3 in', '15 in = 381 mm', 'N = 120 mm; LN = 381 + 120 = 501 mm'],
    ],
    tableNote: 'Both source wells list a 2 in Class 150 raised-face flange, a tapered 316 stainless steel shank and a 0.260 in bore. These details identify the third-party examples. They do not establish a HeatThermo model, pressure-temperature rating or acceptable flow velocity. Check bore tolerances, probe seating and any spring travel on the actual assembly, and review the process conditions separately.',
    links: [
      ['Check process projection and a fixed-probe tip gap', '#thermowell-projection-and-probe-fit'],
      ['Provide fluid properties and the flow range for mechanical review', '/guides/thermowell-selection-guide/#review-material-and-flow-conditions'],
    ],
  },
];

const convectorHousingAndVoltageReference = [
  'Convector Cabinet Length, Connection Housing and Supply Voltage',
  [
    'Table 14 of the ',
    ['Thermon Ruffneck CX1 catalog', 'https://content.thermon.com/pdf/Ruffneck/Catalog/CX1_Catalog.pdf'],
    ' lists two 1.8 kW single-phase models with a 796 mm cabinet length. Figure 3 on page 5 of the ',
    ['CX1 owner’s manual', 'https://content.thermon.com/pdf/Ruffneck/Owners_Manuals/CX1_Owners_Manual.pdf'],
    ' shows why the complete connection housing must also be included in the available width. These are third-party reference configurations.',
  ],
  {
    anchor: 'convector-housing-and-voltage-reference',
    drawing: {
      src: '/assets/heatthermo-convector-cabinet-and-connection-width.webp', width: 2304, height: 1776,
      alt: 'Ruffneck CX1 cabinet length of 796 mm plus connection housing dimensions of 142 or 195 mm, giving overall widths of 938 or 991 mm, alongside two 1.8 kW model voltage and current ratings',
      caption: 'For the cited size group with Defender housing, the manual lists overall dimension A as 938 mm without an extension and 991 mm with an extension. Cabinet dimension B stays 796 mm. The length bars follow the listed millimetre dimensions, including the 53 mm change. Mounting and service clearances are additional.',
    },
    table: [
      ['Thermon catalog model', 'Single-phase supply', 'Listed unit current'],
      ['CX1-120160-018-T3', '120 V', '15.0 A'],
      ['CX1-240160-018-T3', '240 V', '7.5 A'],
    ],
    tableNote: 'The cited Defender dimensional table covers the 0.75–2.69 kW size group and separately identifies housing and extension configurations. The manual states that single-phase thermostat units require an extension. It requires level mounting on a vertical surface with unobstructed inlet and discharge, and gives installation clearances in Figure 5. Confirm the complete vendor configuration and current documentation. The catalog’s hazardous-location approvals belong to its specified models and do not establish a HeatThermo approval.',
    links: [
      ['Mark the complete installed envelope and removal access', '/guides/choose-a-heating-element/#fit-the-available-space'],
      ['Review an enclosure heater for cabinet condensation control', '/heating-elements/enclosure-heaters/'],
    ],
  },
];

const finnedDuctAirflowReference = [
  'Finned Duct Heater Ratings Depend on Surface Loading and Airflow',
  [
    'Page 11-113B of the ',
    ['Tempco Duct Heaters catalog', 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/DuctHtrCatalogPages.pdf'],
    ' lists these three-element, 240 V three-phase assemblies under the same dimension reference 1. The two surface-loading groups have different minimum standard inlet velocities and maximum outlet limits. Those limits describe the cited construction rather than a predicted outlet temperature for a particular installation.',
  ],
  {
    anchor: 'finned-duct-heater-airflow-reference',
    drawing: {
      src: '/assets/heatthermo-finned-duct-heater-airflow-by-loading.webp', width: 2304, height: 1776,
      alt: 'Tempco finned duct heater comparison with 1000 SFPM minimum for the 42 W per square inch group and 1750 SFPM for the 62 W per square inch group, identifying 6 and 9 kW reference models',
      caption: 'Tempco lists a 1,000 SFPM minimum inlet velocity with a 475 °F maximum outlet for the 42 W/in² group, and 1,750 SFPM with a 500 °F maximum outlet for the 62 W/in² group. The bars compare standard inlet velocities. Use the actual heating duty and mass flow to calculate the outlet temperature separately.',
    },
    table: [
      ['Tempco part and rated load', 'Catalog surface loading', 'Source family operating limits'],
      ['FDH01003 — 6 kW, 240 V, three-phase', '42 W/in², listed as 6.5 W/cm²', 'At least 1,000 SFPM inlet velocity; outlet limit 475 °F, about 246 °C'],
      ['FDH01042 — 9 kW, 240 V, three-phase', '62 W/in², listed as 9.6 W/cm²', 'At least 1,750 SFPM inlet velocity; outlet limit 500 °F, 260 °C'],
    ],
    tableNote: 'The source specifies nominal inlet air of 60–100 °F and says inlet temperature should not exceed 300 °F. Confirm its standard-flow reference and convert operating flow using the actual inlet conditions. Check flow distribution across the elements as well as total flow. Matching the dimension reference does not make the two electrical loads or airflow requirements interchangeable.',
    links: [
      ['Read Tempco’s installation recommendations, including flow proving and limit controls', 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/DuctHtrInstall.pdf'],
      ['Calculate the heating duty and review power stages', '#duct-heater-power-and-staging'],
      ['Match an inline duct heater to the installed air path', '/heating-elements/duct-heaters/inline/#inline-duct-heater-sizing-and-fit'],
    ],
  },
];

const infraredPanelLoadingReference = [
  'Two Infrared Panel Ratings With the Same Catalog Dimensions',
  [
    'Page 7-90 of the ',
    ['Tempco Radiant Panel Heaters catalog', 'https://www.tempco.com/wp-content/uploads/Resources/07-Infrared-Resources/RadiantPanelCatalogPages.pdf'],
    ' lists two 6 × 12 in RPB panel entries at different electrical loadings. The source leaves the sensor-option suffix open in each part-number stem. Match the face construction, complete option code and electrical configuration when reviewing a replacement.',
  ],
  {
    anchor: 'infrared-panel-catalog-loading-reference',
    drawing: {
      src: '/assets/heatthermo-infrared-panel-size-and-rated-loading.webp', width: 2304, height: 1776,
      alt: 'Two 6 by 12 inch Tempco RPB infrared panel catalog entries compared at 1080 W and 15 W per square inch versus 1800 W and 25 W per square inch, retaining the incomplete option suffixes',
      caption: 'Using the listed 72 in² panel area, 15 W/in² gives 1,080 W and 25 W/in² gives 1,800 W. These are electrical input ratings. The outlines do not establish the uniformly heated workpiece area or the heat absorbed by the material.',
    },
    table: [
      ['Catalog part-number stem', 'Rated input and supply', 'Catalog electrical loading'],
      ['RPB0101__', '1,080 W, 120 V, single-phase', '15 W/in²'],
      ['RPB0201__', '1,800 W, 240/480 V, single-phase', '25 W/in²'],
    ],
    tableNote: 'Both 6 × 12 in entries are listed as 152 × 305 mm. The source suffix options are 0 for plain, 1 for thermowell only, 2 for thermowell with Type K and 3 for thermowell with Type J. Confirm the completed part number and the specified dual-voltage wiring. The RPB specification lists a maximum face temperature of 900 °C, which is not a workpiece temperature or an operating setpoint for every application. The catalog excludes applications with flammable vapors, gases or combustible materials under its cited NEC definition. Review ventilation, working distance and surrounding-material limits for the actual process.',
    links: [
      ['Lay out the panel and workpiece path', '/guides/choose-a-heating-element/#review-surface-and-radiant-heating-layouts'],
      ['Check the spot size when monitoring the workpiece with a pyrometer', '/temperature-sensors/handheld-infrared-pyrometers/#pyrometer-spot-size-by-distance'],
    ],
  },
];

const heatTraceExposureAndVoltageReference = [
  'Heat Trace Maintenance, Exposure Duration and Supply Voltage',
  [
    'Pages 1–3 of ',
    ['Raychem BTV data sheet H51086, issue 2504', 'https://cdn.chemelex.com/Product%20Documents/Data%20Sheets/RAYCHEM-DS-H51086-BTV-EN.pdf'],
    ' separate maximum maintenance or continuous exposure from intermittent exposure. The sheet lists 5BTV1-CR, part 208489-000, for 100–130 V AC and 5BTV2-CR, part 414809-000, for 200–277 V AC. The adjustment factors below apply to 5BTV2-CR/CT relative to its 240 V data.',
  ],
  {
    anchor: 'heat-trace-exposure-and-voltage-reference',
    drawing: {
      src: '/assets/heatthermo-heat-trace-continuous-and-intermittent-limits.webp', width: 2304, height: 1776,
      alt: 'Raychem BTV temperature conditions showing 65 degrees Celsius maximum maintenance or continuous exposure and 85 degrees intermittent exposure for 1000 cumulative hours, with separate output and circuit-length factors',
      caption: 'The cited BTV sheet gives 65 °C for maximum maintenance or continuous exposure, and 85 °C for intermittent exposure up to 1,000 cumulative hours, both with power on or off. An illustrative 75 °C continuous maintenance duty exceeds the 65 °C limit. The 240 V factors shown below are the reference baseline.',
    },
    table: [
      ['5BTV2-CR/CT supply', 'Power output multiplier', 'Circuit length multiplier'],
      ['208 V', '0.91', '0.94'],
      ['240 V reference', '1.00', '1.00'],
      ['277 V', '1.08', '1.09'],
    ],
    tableNote: 'Apply each factor to the corresponding manufacturer output or circuit-length data for the exact cable. Check the nominal output curve at the required metal-pipe temperature and the actual voltage. Maximum exposure temperature alone does not establish available heat or permitted continuous duty. Include cleaning and shutdown temperatures, their duration, minimum startup temperature, circuit protection and the specified connection system in the design review.',
    links: [
      ['Check self-regulating cable circuit length at cold startup', '/heating-elements/heating-cables/self-regulating/#self-regulating-cable-raychem-btv-reference'],
      ['Check zone and circuit lengths for a constant-wattage cable', '/heating-elements/heating-cables/constant-wattage/#thermon-fp-circuit-length-reference'],
      ['Mark the full pipe route, insulation and controls', '/guides/choose-a-heating-element/#heat-trace-installation'],
    ],
  },
];

const pelletIgniterMountingAndResistanceReference = [
  'Pellet Igniter Mounting Diameters and Specified Cold Resistance',
  [
    'The ',
    ['FKK PSx-1-240-B drawing', 'https://plug.fkk-corporation.com/images/2_Plugs/07_Pellet_Igniter/Pellet_system_heater_PSx-1-240-B_drawing.pdf'],
    ' and ',
    ['PSx-2-240-B drawing', 'https://plug.fkk-corporation.com/images/2_Plugs/07_Pellet_Igniter/Pellet_system_heater_PSx-2-240-B_drawing.pdf'],
    ' identify different mounting features. Their respective ',
    ['PSx-1 specification data', 'https://plug.fkk-corporation.com/images/2_Plugs/07_Pellet_Igniter/Pellet_system_heater_PSx-1-240-B_data-sheet.pdf'],
    ' and ',
    ['PSx-2 specification data', 'https://plug.fkk-corporation.com/images/2_Plugs/07_Pellet_Igniter/Pellet_system_heater_PSx-2-240-B_data-sheet.pdf'],
    ' both specify cold resistance at 23 ±1 °C. Use these third-party examples to distinguish mounting fit, cold acceptance and operating power.',
  ],
  {
    anchor: 'pellet-igniter-mounting-and-resistance',
    drawing: {
      src: '/assets/heatthermo-pellet-igniter-mounting-and-cold-resistance.webp', width: 2304, height: 1776,
      alt: 'FKK PSx pellet igniter mounting-diameter comparison of a 26 mm ceramic flange and a 17.7 mm ceramic bushing, with tolerances and a separate cold-resistance test range at 23 plus or minus 1 degree Celsius',
      caption: 'The bars compare mounting diameters rather than full assembly outlines. Both specification sheets list 40.15–49.13 Ω at 23 ±1 °C and a 310 W free-air power entry at 230 V. The calculated operating-equivalent resistance, 230² ÷ 310 ≈ 170.6 Ω, is not the cold-meter acceptance range.',
    },
    table: [
      ['FKK reference model', 'Mounting feature from its drawing', 'Specified cold resistance'],
      ['PSx-1-240-B', 'Ceramic flange, Ø26 ±0.5 mm', '40.15–49.13 Ω at 23 ±1 °C'],
      ['PSx-2-240-B', 'Ceramic bushing, Ø17.7 +0.1/−0.4 mm', '40.15–49.13 Ω at 23 ±1 °C'],
    ],
    tableNote: 'Match the mounting seat, installed tip and ignition air path to the approved appliance drawing. FKK distinguishes external-air heating and through-hole structures in this family. The specification sheets list 180 °C heat resistance for the lead wires and shrink tubing, so review temperature at the lead transition separately from the ceramic body. For a disconnected cold-resistance check, use the specified measurement temperature, model and revision. These source values do not define acceptance limits for a HeatThermo igniter.',
    links: [
      ['Compare rated-load resistance with the specified cold test', '/guides/heating-element-resistance/#cold-and-insulation-resistance'],
      ['Provide the complete heater installation envelope', '/guides/choose-a-heating-element/#fit-the-available-space'],
    ],
  },
];

const spaHeaterPlatformReference = [
  'Spa Heater Assemblies With Similar Power and Different Control Platforms',
  'The Gecko Depot heat.wav catalog lists these assemblies with a nominal 2 in heater designation, a flow sensor and a temperature probe. Match the full part number in the Spa Heaters section to the control platform. For a bare element, request a separate dimensioned drawing.',
  {
    anchor: 'spa-heater-part-and-control-platform',
    answer: 'The cited Gecko listings identify complete heat.wav assemblies, not bare heating elements. Codes 0613-421009 and 9920-102283 are both listed at 4 kW with a nominal 2 in designation, but the first names in.yj and the second names in.xe, in.ye and in.yt. Match the exact original part, control-pack generation, connectors, sensors and seals; equal power and the nominal connection description alone do not establish interchangeability.',
    drawing: {
      src: '/assets/heatthermo-spa-heater-part-and-control-platform.webp', width: 2304, height: 1776,
      alt: 'Gecko heat.wav catalog comparison showing two 4 kW assemblies for different controller platforms and a separate 5.5 kW assembly, with original part codes and nominal 2 inch designation',
      caption: 'The source lists 0613-421009 for in.yj at 4 kW and 9920-102283 for in.xe, in.ye and in.yt at 4 kW. Its 9920-102282 description lists in.xe-V2 and in.ye at 5.5 kW. Match the precise generation and OEM replacement information before using the assembly references.',
    },
    table: [
      ['Gecko reference code', 'Listed power and designation', 'Source control platform'],
      ['0613-421009', '4 kW, nominal 2 in; 4 ft cables listed', 'in.yj'],
      ['9920-102283', '4 kW, nominal 2 in', 'in.xe, in.ye, in.yt'],
      ['9920-102282', '5.5 kW, nominal 2 in', 'in.xe-V2 and in.ye in the source description'],
    ],
    tableNote: 'A common product-family name, power or nominal connection size does not establish interchangeability. Confirm the original part, rated voltage, control-pack generation, sensor and power connectors, cable lengths, seals and specified flow and temperature protection. Use the actual chamber and fitting drawings for dimensions. For a custom element inquiry, also provide tube geometry, terminal centers and seal seats so the element can be reviewed separately from the complete OEM assembly.',
    links: [
      ['Review minimum flow and the flow-through heating duty', '/guides/immersion-heater-sizing/#distinguish-warm-up-holding-and-flow-through-loads'],
      ['Specify the liquid and terminal fit for a custom immersion element', '/heating-elements/immersion-heaters/'],
    ],
  },
];

const digitalThermometerResolutionReference = [
  'Digital Thermometer Range Codes, Resolution and Accuracy',
  [
    'Pages 68–69 of the ',
    ['Reotemp DT Digital Thermometer/Transmitter data sheet, TRC-0420', 'https://reotemp.com/wp-content/uploads/2020/04/RTD-Digital-Thermometer-TRC-0420.pdf'],
    ' distinguish the Celsius range codes and their display increments. The specified accuracy is ±(0.40 + 0.002 × |t|) °C, where t is the measured temperature in °C. These are third-party instrument specifications rather than a HeatThermo accuracy claim.',
  ],
  {
    anchor: 'digital-thermometer-resolution-and-accuracy', sizingTool: 'dtBand',
    drawing: {
      src: '/assets/heatthermo-digital-thermometer-resolution-and-accuracy.webp', width: 2304, height: 1776,
      alt: 'Digital thermometer comparison: Reotemp DT display resolution versus accuracy at 100 and 400 °C, with a separate 0–50 °C display ambient range',
      caption: 'Applying the source formula gives ±0.6 °C at 100 °C and ±1.2 °C at 400 °C. The 400 °C point belongs to the extended range. Its process range reaches 600 °C, while the specified display ambient range remains 0–50 °C. Verify the installed housing temperature separately.',
    },
    table: [
      ['Reotemp DT Celsius option', 'Display increment', 'Example from the accuracy formula'],
      ['Range code 2: −50 to 200 °C', '0.1 °C', 'At 100 °C: ±(0.40 + 0.002 × 100) = ±0.6 °C'],
      ['Range code 4: −200 to 600 °C', '1 °C', 'At 400 °C: ±(0.40 + 0.002 × 400) = ±1.2 °C'],
    ],
    tableNote: 'The source lists a Class A Pt1000 sensing element and a three-second display refresh. Element tolerance, complete instrument accuracy, display increment and response in the installed stem or thermowell describe different characteristics. Include the medium, immersion, housing environment and required verification when reviewing a complete measurement. The range codes identify options in the cited DT family rather than complete order numbers.',
    links: [
      ['Check a remote display when the reading point is away from the process', '/temperature-sensors/digital-thermometers/remote-reading/#remote-digital-thermometer-length-codes'],
      ['Separate the probe, readout and complete-assembly checks', '/guides/temperature-sensor-calibration/#decide-which-part-of-the-measurement-chain-to-check'],
    ],
  },
];

const remoteDigitalThermometerLengthReference = [
  'Remote Thermometer Connection Length and Probe Insertion Are Separate',
  [
    'Page 73 of the ',
    ['Reotemp DTR Remote Digital Thermometer/Transmitter data sheet, TRC-0420', 'https://reotemp.com/wp-content/uploads/2020/04/RTD-Digital-Remote-TRC-0420.pdf'],
    ' gives DTRBXNA01013A240A-R3 as an example order number. Its connection-length code 010 and stem-length code 240 use different units. Compare them with the protected route and the insertion needed on the equipment drawing.',
  ],
  {
    anchor: 'remote-digital-thermometer-length-codes', sizingTool: 'remoteFit',
    drawing: {
      src: '/assets/heatthermo-remote-thermometer-connection-and-stem-length.webp', width: 2304, height: 1776,
      alt: 'Remote digital thermometer length diagram: Reotemp DTR 10 ft connection and 24 in stem, with separate mounting and connection-style requirements',
      caption: 'The length bars use the same scale to compare 10 ft of protected connection with a 24 in stem. They illustrate order-code values rather than mechanical datum positions. The source example uses a back flange and bottom connection. Its separate front-flange option requires back-connection style A.',
    },
    table: [
      ['Source ordering field', 'Example or constraint', 'What it specifies'],
      ['Connection length B', 'Code 010 = 10 ft = 3,048 mm', 'The protected connection route between the readout and probe.'],
      ['Stem length X', 'Code 240 = 24 in = 609.6 mm', 'Probe stem length under the source drawing’s reference convention.'],
      ['Front flange, option F', 'Requires style A, back connection', 'Mounting and connection style are selected together. If a 4–20 mA option is selected, the source limits front-flange mounting to output location S.'],
    ],
    tableNote: 'The DTR sheet calls the protected connection length B “capillary length” and identifies a Pt1000 RTD sensing element. Keep that field separate from insertion and from the letter B used for the back-flange mounting option. Draw the actual route, bends, entry and service access. Confirm the complete matched assembly before extending or replacing the connection. The source offers metric stem codes separately, including M0100 for a 100 mm stem.',
    links: [
      ['Compare instrument range, display resolution and accuracy', '/temperature-sensors/digital-thermometers/#digital-thermometer-resolution-and-accuracy'],
      ['Check the probe seating position inside a thermowell', '/guides/thermowell-selection-guide/#thermowell-insertion'],
    ],
  },
];

const thermocoupleWelderWireAndEnvelopeReference = [
  'Thermocouple Welder Wire Capacity and Bench Envelope',
  [
    'The ',
    ['Labfacility L60+ data sheet', 'https://www.labfacility.com/media/productattach/d/a/datasheet_-_l60_thermocouple_fine_wire_welder_with_full_accessory_kit_2021_1.pdf'],
    ' lists order XE-6101-001 and a wire capacity up to 1.1 mm diameter. The ',
    ['L60+ operating manual', 'https://www.labfacility.com/media/productattach/0/5/050004_om_i_l60_welder_manual.pdf'],
    ' treats wire preparation, alloy combination and weld inspection as part of setting the process. Its wire diameter is separate from a finished probe’s sheath or bead diameter.',
  ],
  {
    anchor: 'thermocouple-welder-wire-and-envelope',
    drawing: {
      src: '/assets/heatthermo-thermocouple-welder-wire-size-and-bench-space.webp', width: 2304, height: 1776,
      alt: 'Thermocouple welder reference showing 0.30 mm wire, the L60+ 1.1 mm wire capacity, and a 220 × 250 mm body footprint with 120 mm height',
      caption: 'The two 0.30 mm wires are an illustrative size comparison. The larger circle represents the cited maximum conductor diameter. The plan view uses the catalog body width and depth; leads, gas hose, operator access and fixture space require separate allowances.',
    },
    table: [
      ['Labfacility reference field', 'Published value'],
      ['Model and order number', 'L60+ Fine Wire Welder, XE-6101-001'],
      ['Welding capacity', 'Wires up to 1.1 mm diameter'],
      ['Instrument body dimensions', '220 mm wide × 120 mm high × 250 mm deep'],
      ['Listed supply options', '110–120 V AC or 220–250 V AC, 50–60 Hz'],
    ],
    tableNote: 'Confirm the selected unit’s supply configuration before connection. Qualify sample welds using the actual alloy pair, conductor size, preparation and holding method. The manual describes a spherical bead as the intended result and a flattened bead as a sign of excessive energy. Use the applicable operating procedure and acceptance criteria rather than treating the maximum wire size as proof that every junction geometry is suitable.',
    links: [
      ['Specify fine-wire conductors and the required junction', '/thermocouples/fine-wire/'],
      ['Check continuity and response of the finished thermocouple', '/guides/how-to-test-a-thermocouple/#check-millivolt-polarity-and-response'],
    ],
  },
];

const oilGradeViscosityReference = [
  'Oil Grade Reference: Viscosity, Bulk Temperature and Film Temperature',
  [
    'The ',
    ['ExxonMobil Mobiltherm 600 Series product data sheet', 'https://www.mobil.com/en-US/Industrial/pds/GL-XX-Mobiltherm-600-Series'],
    ' gives the following values for Mobiltherm 610 and 611. Their closed-system temperature recommendations are the same, while their published viscosities differ. Use the exact fluid grade and temperature when reviewing heat transfer and circulation at an oil heater.',
  ],
  {
    anchor: 'oil-heater-grade-viscosity-and-film-limit',
    answer: 'Matching oil temperature limits do not establish the same permissible heater loading. The cited Mobiltherm 610 and 611 both have recommended closed-system bulk and oil-film maxima of 315°C and 330°C, but their listed viscosities at 40°C are 113 and 490 mm²/s. ExxonMobil specifies forced circulation for these heat-transfer oils. Use the exact grade’s viscosity at the actual starting temperature and verify local oil movement, deposits and film-temperature limits before selecting active sheath area or enabling heat before circulation starts.',
    drawing: {
      src: '/assets/heatthermo-oil-grade-viscosity-and-temperature-limits.webp', width: 2304, height: 1776,
      alt: 'Oil immersion heater selection chart comparing Mobiltherm 610 and 611 viscosity at 40 °C and their closed-system bulk and film temperature limits',
      caption: 'Both cited grades have a recommended closed-system bulk maximum of 315 °C and film maximum of 330 °C. At 40 °C, their listed kinematic viscosities are 113 and 490 mm²/s. These are fluid data at stated conditions; they do not establish an allowable heater watt density or a cold-start pump flow.',
    },
    table: [
      ['Published fluid property', 'Mobiltherm 610', 'Mobiltherm 611'],
      ['Kinematic viscosity at 40 °C, ASTM D445', '113 mm²/s', '490 mm²/s'],
      ['Kinematic viscosity at 100 °C, ASTM D445', '11.5 mm²/s', '31.5 mm²/s'],
      ['Recommended bulk maximum, closed system', '315 °C', '315 °C'],
      ['Recommended oil-film maximum, closed system', '330 °C', '330 °C'],
    ],
    tableNote: 'ExxonMobil specifies forced circulation for these heat-transfer oils; natural-convection circulation is insufficient under the stated application guidance. Confirm the fluid supplier’s approval if heating a reservoir before circulation starts. The 40 °C viscosity values are not viscosity values at an arbitrary lower starting temperature. Fluid recommendations and limits for the heater, vessel and controls must all be checked for the actual equipment. These third-party grades do not specify a HeatThermo heater rating.',
    links: [
      ['Review oil movement and active sheath area during cold start', '#oil-heater-cold-start'],
      ['Check heat-transfer conditions before choosing surface loading', '/guides/heating-element-watt-density/#sheath-temperature-in-service'],
      ['Specify flow and pressure drop for an in-line oil heater', '/heating-elements/circulation-heaters/inline-oil/'],
    ],
  },
];

const circulationPartAndBoundaryReference = [
  'Circulation Heater Reference: Order Number, Supply and Temperature Boundaries',
  [
    'Page C-25 of the ',
    ['Chromalox GCHI/GCHIB catalog', 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/mod/mod--all-gchi-steam-air-gas-heaters.ashx?rev=9adb0e4caf074b7fb40eaab6487e5c23&hash=AEA95DB37B00A72DA6367ECCA915F364'],
    ' lists different PCNs under model GCHI-03-003P-E1. Match the part number, voltage and phase rather than using the model name and kilowatts alone. The ',
    ['Chromalox PD495 installation manual, September 2026, page 15', 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/im/im-pd495.ashx?rev=18bd86d3dfaf45cd8ce22c2804b958ba&hash=F84DB7E7CB1B6BCBBB116C58AE139B47'],
    ' directs the pressure review to the unit design drawing and applicable nameplate or design documentation.',
  ],
  {
    anchor: 'circulation-heater-order-and-temperature-boundaries',
    drawing: {
      src: '/assets/heatthermo-circulation-heater-order-and-temperature-boundaries.webp', width: 2304, height: 1776,
      alt: 'Circulation heater comparison: Chromalox GCHI 3 kW variants at 240 and 480 V, with line-current calculations and separate vessel and sheath limits',
      caption: 'For a balanced resistive 3 kW load at rated line-to-line voltage and full power, I = 3,000/(√3 × V): about 7.22 A at 240 V and 3.61 A at 480 V. These are calculated load currents rather than cable or protection sizes. The catalog’s vessel and sheath maxima refer to different parts of the GCHI assembly.',
    },
    table: [
      ['Chromalox catalog reference', 'Supply or boundary', 'Selection implication'],
      ['GCHI-03-003P-E1, PCN 103915', '3 kW, 240 V, one circuit, three phase', 'Check the full PCN and unit wiring diagram.'],
      ['GCHI-03-003P-E1, PCN 103958', '3 kW, 480 V, one circuit, three phase', 'The same model name also appears with other voltage and phase options.'],
      ['GCHI series vessel / element sheath', '750 °F / 1,600 °F maximum, respectively', 'About 398.9 °C / 871.1 °C. The sheath maximum does not define the allowable outlet or vessel temperature.'],
    ],
    tableNote: 'The C-25 footnote requires outlet gas temperature below both the maximum sheath and vessel temperatures. Review actual flow, controls and unit limits before selecting a duty. The catalog’s 150 lb construction designation is a class designation, not a universal 150 psi operating limit. PD495 calls for pressure-temperature ratings by material and the specific unit design documentation. The cited PCNs and boundaries are third-party examples, not HeatThermo ratings or a substitute for the equipment nameplate.',
    links: [
      ['Calculate temperature rise across the actual flow range', '#circulation-heater-flow-and-power'],
      ['Distinguish a continuous-flow load from tank warm-up', '/guides/immersion-heater-sizing/#distinguish-warm-up-holding-and-flow-through-loads'],
      ['Check line current assumptions for a balanced heater', '/calculators/heater-amps/'],
    ],
  },
];

const airHeaterFlowAndHeatedLengthReference = [
  'Air Heater Reference: Flow-Dependent Linear Loading and Heated Length',
  [
    'Pages 11-74–11-75 of the ',
    ['Tempco LDA Air Process Heater catalog', 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/AirPrcssHtrCatalogPages.pdf'],
    ' separate heater diameter, air flow, watts per inch of heated length and the catalog A dimension. These LDA values provide an air-heater loading example; obtain the actual unit’s pressure rating before specifying it for a compressed-air line.',
  ],
  {
    anchor: 'compressed-air-heater-flow-and-heated-length',
    answer: 'Check required air-heating duty and flow-dependent loading separately. In the cited 1/2 in Tempco LDA column, 2 SCFM permits up to 80 W per inch of heated length, while 10 SCFM permits up to 250 W per heated inch. The illustrative 600 W load therefore requires at least 7.5 in or 2.4 in of heated length under those respective loading conditions. The catalog A dimension is not a stated active length, and these linear-loading fields do not establish a compressed-air pressure rating or the flow needed for a chosen outlet temperature.',
    drawing: {
      src: '/assets/heatthermo-air-heater-flow-and-minimum-heated-length.webp', width: 2304, height: 1776,
      alt: 'Air heater heated-length calculation for 600 W at 2 and 10 SCFM, giving 7.5 and 2.4 in using Tempco LDA loading limits',
      caption: 'For the catalog’s 1/2 in LDA column, the listed maxima are 80 W per heated inch at 2 SCFM and 250 W per heated inch at 10 SCFM. Dividing an illustrative 600 W by those values gives 7.5 in (190.5 mm) and 2.4 in (60.96 mm) of heated length. This loading check is separate from sizing the required air temperature rise.',
    },
    table: [
      ['Tempco LDA reference', 'Published value or calculated check'],
      ['1/2 in diameter at 2 SCFM', '80 W per inch maximum; 600/80 = 7.5 in heated length'],
      ['1/2 in diameter at 10 SCFM', '250 W per inch maximum; 600/250 = 2.4 in heated length'],
      ['Keep linear loading separate from surface loading', 'The 80 and 250 figures are watts per inch of heated length, not W/in² or W/cm². Converting to surface loading requires the actual active heating-surface geometry and area. The catalog heater diameter and A dimension alone do not identify that internal active surface.'],
      ['LDA00197 / LDA00198', 'Both 600 W, 1/2 in diameter, A = 5.5 in (139.7 mm), three-pin male insert; 120 V / 240 V, respectively'],
    ],
    tableNote: 'The source labels its flow values as standard cubic feet per minute; retain the manufacturer’s reference basis when reviewing an actual line flow. Its A dimension is a catalog drawing span, not a stated active length. Obtain the heated length and unheated sections for the chosen part. Tempco requires air flowing through this family and horizontal operation; the cited inlet limit is 250 °F (121 °C) and outlet limit 1,000 °F (538 °C). Confirm flow, pressure-temperature limits and the complete installation with the selected manufacturer. These LDA examples do not establish interchangeability or a HeatThermo pressure rating.',
    links: [
      ['Convert the flow reference to actual inlet conditions', '#compressed-air-heater-reference-and-line-flow'],
      ['Check the electrical and thermal requirements together', '/guides/choose-a-heating-element/#define-the-electrical-and-thermal-requirements'],
    ],
  },
];

const furnaceElementWireReference = [
  'Furnace Thermocouple Element: Alloy, Wire Diameter and Insulation',
  [
    'Pages 2 and 5 of the ',
    ['WIKA TC80 data sheet TE 65.80, November 2020', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6580_en_co.pdf'],
    ' distinguish the internal thermocouple wire from the protection tube. The cited construction offers different conductor diameters and ceramic insulation forms for base-metal and platinum–rhodium elements. Identify the installed element before ordering a furnace probe replacement.',
  ],
  {
    anchor: 'furnace-thermocouple-wire-and-insulation',
    drawing: {
      src: '/assets/heatthermo-furnace-thermocouple-wire-and-insulation.webp', width: 2304, height: 1776,
      alt: 'High-temperature thermocouple element chart: WIKA TC80 conductor diameters and insulation for Types K, N, J, S, R and B, with calculated wire areas',
      caption: 'The sizes describe each thermocouple conductor, not the ceramic tube or finished probe diameter. A circular 0.35 mm conductor has about 0.0962 mm² area and a 0.50 mm conductor about 0.1963 mm². The calculated area ratio is about 2.04; it does not predict a service-life ratio.',
    },
    table: [
      ['Cited TC80 element', 'Thermo-wire diameter options', 'Internal insulation construction'],
      ['Base-metal Types K, N, J', '1 mm or 3 mm', 'C 610 ceramic insulation tubes'],
      ['Precious-metal Types S, R, B', '0.35 mm or 0.5 mm', 'C 799 ceramic insulation rod'],
    ],
    tableNote: 'WIKA relates increasing precious-metal wire diameter to long-term stability, without giving a universal life multiplier. Match the alloy pair, conductor size, insulation bores, junction and available protection-tube bore as one element assembly. Check atmosphere, contamination and thermal cycle separately from the instrument curve. These options describe the cited TC80 construction and do not define every furnace thermocouple or a HeatThermo production specification.',
    links: [
      ['Check the ceramic and metal support dimensions of the complete assembly', '/thermocouples/high-temperature/ceramic-sheathed/#ceramic-thermocouple-support-and-passage'],
      ['Compare Type R and Type S alloy pairs', '/guides/thermocouple-types/#compare-type-r-and-type-s'],
    ],
  },
];

const ceramicAssemblySupportReference = [
  'Ceramic Thermocouple Assembly: Support Diameter and Passage Check',
  [
    'Pages 3, 7 and 8 of the ',
    ['WIKA TC80 data sheet TE 65.80', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6580_en_co.pdf'],
    ' give ceramic tube and metal support dimensions separately. The AKK reference combines a ceramic outer tube, metal support and inner ceramic tube. Match the complete route and the position of the process connection, not only the exposed ceramic diameter.',
  ],
  {
    anchor: 'ceramic-thermocouple-support-and-passage',
    drawing: {
      src: '/assets/heatthermo-ceramic-thermocouple-support-and-passage.webp', width: 2304, height: 1776,
      alt: 'Ceramic-sheathed thermocouple diagram comparing a 26 mm ceramic tube and 32 mm metal support against an illustrative 30 mm opening',
      caption: 'In the cited 26 mm ceramic-tube configuration, the support is 32 mm outside diameter and N = 200 mm long. An illustrative 30 mm opening gives 2 mm radial geometric clearance around the ceramic tube, while a 32 mm support cannot pass through it. Apply this passage check only to sections that must enter the opening.',
    },
    table: [
      ['TC80 AKK configuration', 'Metal support outside diameter', 'Support length N'],
      ['26 mm outer ceramic tube', '32 mm', '200 mm'],
      ['15 or 16 mm outer ceramic tube', '22 mm', '150 mm'],
    ],
    tableNote: 'The source describes the ceramic tube as cemented into a metal support. Its adjustable process connections act on that support tube. N is a support length; nominal length A and actual insertion from the locked mounting reference are separate dimensions. Show which parts remain outside the furnace, the port bore, the mounting position, support and withdrawal path. The opening example gives geometric clearance, not an installation tolerance or seal specification. Review ceramic thermal shock and horizontal support for the selected construction.',
    links: [
      ['Check ceramic material grades and the inner protection-tube fit', '/temperature-sensors/accessories/ceramic-protection-tubes/#wika-tc80-ceramic-tube-reference'],
      ['Compare installed references for threaded and flanged mounts', '/guides/thermocouple-types/#compare-thermocouple-mounts'],
      ['Identify the internal furnace element and wire diameter', '/thermocouples/high-temperature/#furnace-thermocouple-wire-and-insulation'],
    ],
  },
];

const miBendAndTransitionReference = [
  'MI Thermocouple Reference: Bend Radius and Transition Exclusions',
  [
    'Pages 6, 8 and 13 of the ',
    ['WIKA TC40 data sheet TE 65.40, February 2026', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6540_en_co.pdf'],
    ' describe a bendable MI sheath and separate restrictions at the tip and transition. The cited sheath can be bent to a radius of five cable diameters, with the probe tip and transition sleeve excluded. Confirm the selected unit’s bend zone and radius reference on the part drawing.',
  ],
  {
    anchor: 'mi-thermocouple-bend-and-transition-reference',
    drawing: {
      src: '/assets/heatthermo-mi-thermocouple-bend-and-transition-reference.webp', width: 2304, height: 1776,
      alt: 'Mineral-insulated thermocouple diagram showing TC40 five-diameter bend calculations and the separate tip and lead-transition restrictions',
      caption: 'The five-diameter calculation gives 15 mm for a 3 mm sheath and 30 mm for a 6 mm sheath. The transition remains a restricted section even when its outside diameter matches the sheath. The schematic identifies regions and does not set their production lengths.',
    },
    table: [
      ['TC40 reference detail', 'Published guidance or worked value'],
      ['Bendable sheath between excluded sections', 'Radius of five cable diameters: 3 × 5 = 15 mm; 6 × 5 = 30 mm'],
      ['Probe tip and transition sleeve', 'Excluded from the five-diameter bending statement'],
      ['Same-diameter transition option', 'Listed for 6 mm, 8 mm and 1/4 in probes; transition restrictions still apply'],
    ],
    tableNote: 'The TC40 transition must remain outside the process, must not be bent and must not carry a compression fitting. A smooth, same-diameter transition can be hard to identify by outside diameter alone; locate it on the assembly drawing. For preformed angled probes, WIKA does not recommend a fixed threaded connection because installation would require a wide sweeping movement. Check the mount and available rotation or insertion space. Use this five-diameter guidance for the cited family and verify other constructions against their own requirements.',
    links: [
      ['Dimension each bend and the installed probe route', '#mi-probe-route'],
      ['Locate every part of the complete sensing assembly', '/guides/thermocouple-types/#define-the-complete-assembly'],
    ],
  },
];

const micaStripTerminationReference = [
  'Mica Strip Heater Terminations: Width and Terminal Spacing',
  [
    'Pages 8-21–8-22 of the ',
    ['Tempco Mica Strip Heater catalog', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/MicaStripCatalogPages.pdf'],
    ' distinguish the general strip-width minimum from the width needed by each termination style. Select the terminal layout before checking whether the strip and its wiring fit the equipment.',
  ],
  {
    anchor: 'mica-strip-heater-terminal-layout-and-width',
    answer: 'Select the termination before using a general strip-width minimum. Tempco’s cited family lists 5/8 in as a general minimum that may vary with termination; its T1 and T2 screw-terminal layouts require at least 7/8 in, while T3 requires 2 in. The shown T2/T3 post-terminal spacing A is 3/4 in for 8-32 posts and 7/8 in for 10-32 posts. That is terminal center spacing, not a mounting-slot pattern. Confirm the selected post type, actual terminal coordinates, connector and insulation space, and the mounting and heated-track drawing. The source requires full-length contact and suitable clamping for surface heating; the minimum-width table alone does not establish an installed fit.',
    drawing: {
      src: '/assets/heatthermo-mica-strip-heater-terminal-layout-and-width.webp', width: 2304, height: 1776,
      alt: 'Mica strip heater terminal layouts T1, T2 and T3 with minimum strip widths and separate center-to-center spacing for 8-32 and 10-32 posts',
      caption: 'The cited T1 and T2 layouts require at least 7/8 in (22.225 mm) width, while T3 requires 2 in (50.8 mm). The sketches identify termination arrangements rather than production dimensions. Terminal spacing and mounting-slot centers are separate requirements.',
    },
    table: [
      ['Terminal type', 'Post arrangement', 'Min. strip width'],
      ['T1', 'At opposite ends', '7/8 in = 22.225 mm'],
      ['T2', 'Tandem at one end', '7/8 in = 22.225 mm'],
      ['T3', 'Parallel at one end', '2 in = 50.8 mm'],
    ],
    tableNote: 'The catalog’s general minimum strip width is 5/8 in and may vary with termination; it does not establish that every terminal style fits that width. For the illustrated T2/T3 post terminals, the center spacing A is 3/4 in (19.05 mm) for 8-32 posts or 7/8 in (22.225 mm) for 10-32 posts. Specify the actual terminal locations, mounting pattern, connector and insulation clearance. Tempco calls for full-length contact with a clean, smooth mating surface and suitable clamping; body mounting holes require review of the heating track. These are source-specific options, not HeatThermo stock model numbers.',
    links: [
      ['Check strip contact and mounting', '/guides/choose-a-heating-element/#mount-contact-heaters'],
      ['View the source installation and tolerance sheet', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/MicaStripSpecsTolrncs.pdf'],
    ],
  },
];

const washdownHeaterClearanceReference = [
  'Washdown Unit Heater: Mounting Orientation, Front Clearance and Cleaning',
  [
    'The ',
    ['Chromalox HD3D catalog, pages F-17–F-19', 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/mod/mod-hd3d.ashx?rev=0d189060eac14c72a211a665a9cf60ad&hash=CBE6A73FFF4CEA0763B6C6BF43943AD1'],
    ' lists HD3D-1000, PCN 520321, as a 10 kW, 480 V, three-phase, 60 Hz example. Its mounting-height footnote separates horizontal from vertical airflow. The ',
    ['HD3D PF200 installation manual, August 2019, pages 5 and 10', 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/im/im-pf200.ashx?rev=eedfb562c1894d028b15f0ec8feb3082&hash=DED1640503104E9CEEA61E06A78238EB'],
    ' also specifies front clearance and limits the cleaning method.',
  ],
  {
    anchor: 'washdown-unit-heater-mounting-and-cleaning',
    drawing: {
      src: '/assets/heatthermo-washdown-unit-heater-mounting-and-cleaning.webp', width: 2304, height: 1776,
      alt: 'Washdown unit heater reference comparing horizontal and vertical minimum mounting heights, with 5 ft front clearance separated from a 40 ft catalog air throw',
      caption: 'For the cited HD3D-1000 reference, the catalog lists a 7 ft horizontal mounting height and a 10 ft minimum for vertical mounting. The installation manual requires at least 5 ft clearance in front. The 40 ft horizontal throw is an air-delivery figure, not that front-clearance requirement.',
    },
    table: [
      ['HD3D reference field', 'Published value', 'What to check'],
      ['Example unit', 'HD3D-1000, PCN 520321; 10 kW, 480 V, three phase, 60 Hz', 'Match the complete part, supply and installation instructions.'],
      ['Mounting height', 'Horizontal: 7 ft; vertical: at least 10 ft', 'Use the orientation and mounting references in the manufacturer’s drawing.'],
      ['Front clearance / horizontal throw', 'At least 5 ft / catalog 40 ft', 'Keep installation clearance separate from room air-distribution data.'],
    ],
    tableNote: 'Exact unit conversions are 7 ft = 2.1336 m, 10 ft = 3.048 m and 5 ft = 1.524 m. Other side, rear and ceiling clearances must follow the selected unit’s mounting figures. The manual permits cleaning with water at city pressure after isolation and cooling and explicitly prohibits high-pressure cleaning systems. Obtain approval for the actual cleaning agents and exposure; the washdown description does not specify an unlimited cleaning-pressure rating. These are third-party unit references rather than HeatThermo enclosure or performance ratings.',
    links: [
      ['Select the heater by heat-transfer method and installation', '/guides/choose-a-heating-element/#start-with-heat-transfer'],
      ['Describe the cleaning exposure and available space', '/guides/choose-a-heating-element/#fit-the-available-space'],
    ],
  },
];

const overSideTankClearanceReference = [
  'Over-the-Side Heater: Straight and Circular Tank-Clearance References',
  [
    'Page B-120 of the ',
    ['Chromalox TLS/KTLS catalog', 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/mod/mod-tls-ktls.ashx?rev=eabf13c285d14bd5a2fb2dc3d17e967e&hash=AD8C75EB212ED0441F12B1D3665905EC'],
    ' gives separate minimum tank-clearance dimensions for straight and circular elements at the same electrical rating. The ',
    ['PD411-10 installation manual, January 2025, pages 6–7 and 12', 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/im/im-pd411.ashx?rev=43fe5a3411d24b27945b12bc33e40ede&hash=56206095A6414CC937A47E1942A6EB35'],
    ' treats liquid cover above the effective heated portion separately from riser length.',
  ],
  {
    anchor: 'over-the-side-heater-catalog-tank-clearance',
    drawing: {
      src: '/assets/heatthermo-over-the-side-heater-catalog-tank-clearance.webp', width: 2304, height: 1776,
      alt: 'Over-the-side immersion heater comparison showing TLS and KTLS minimum tank-clearance dimensions of 12.25 and 10.625 in, with separate riser-length and liquid-cover requirements',
      caption: 'The two catalog examples are 3 kW, 240 V, three phase, with A = 36 in risers. Their minimum tank-clearance dimension B is 12-1/4 in (311.15 mm) for TLS-330A-036 and 10-5/8 in (269.875 mm) for KTLS-330A-036. B is the source’s clearance dimension, not a stated coil outside diameter.',
    },
    table: [
      ['Chromalox catalog part', 'Element form and riser A', 'Minimum tank clearance B'],
      ['TLS-330A-036, PCN 277499', 'Straight; 36 in = 914.4 mm', '12-1/4 in = 311.15 mm'],
      ['KTLS-330A-036, PCN 183644', 'Circular; 36 in = 914.4 mm', '10-5/8 in = 269.875 mm'],
    ],
    tableNote: 'The cited parts have stainless steel risers and elements. Check suitability for the actual liquid and deposits. PD411 gives 6–8 in (152.4–203.2 mm) of liquid above the effective heated portion as its guidance; confirm the required cover for the selected unit. Riser A, tank clearance B, active-section boundaries and liquid cover are different quantities. Compare the actual cover in the rim-layout example with the selected installation requirement. The cited construction calls for tank-bottom support and clearance above expected sludge. Mark support, obstruction and withdrawal requirements on the complete tank drawing. These source examples do not establish a universal clearance or HeatThermo rating.',
    links: [
      ['Measure the operating and lift-out positions from the rim', '#over-the-side-rim-and-lift-clearance'],
      ['Check liquid cover above the complete active section', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
    ],
  },
];

const adjustableBayonetLengthReference = [
  'Adjustable Bayonet Probe: Insertion Range, Catalog Length and Termination',
  [
    'Page 14-3 of the ',
    ['Tempco Adjustable Bayonet Thermocouple catalog', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/AdjustableBayonetTCsCatalogPages.pdf'],
    ' separates the Style 1 insertion adjustment from its catalog length L and termination. The stock examples below are ANSI Type J, grounded-junction probes. Use the complete assembly drawing to check the installed sensing position and spring compression.',
  ],
  {
    anchor: 'bayonet-probe-adjustment-and-catalog-length',
    drawing: {
      src: '/assets/heatthermo-bayonet-probe-adjustment-and-catalog-length.webp', width: 2304, height: 1776,
      alt: 'Spring-loaded bayonet thermocouple chart separating the TCP Style 1 insertion adjustment of 1 to 10 in from the 48 in catalog length and termination options',
      caption: 'TCP10001 and TCP10003 share the 48 in catalog L column but use spade lugs and a standard plug, respectively. The Style 1 insertion adjustment is 1–10 in. These describe different quantities; the adjustment span is not a stated working spring stroke.',
    },
    table: [
      ['Tempco Style 1 reference', 'Catalog L', 'Termination'],
      ['TCP10001', '48 in = 1,219.2 mm', 'Spade lugs'],
      ['TCP10003', '48 in = 1,219.2 mm', 'Standard plug'],
    ],
    tableNote: 'The published Style 1 insertion range is 1–10 in (25.4–254 mm). It does not supply a permissible spring-compression range. Style 2 instead adjusts along its armor cable; confirm that construction from its own drawing. Locate the cap seat, adapter engagement, tip contact and actual lead exit before checking installed reach. Verify the selected wire, connector and transition temperatures separately. These Tempco examples do not define a HeatThermo model or guarantee a fit with an existing bayonet adapter.',
    links: [
      ['Calculate installed compression from a common seat reference', '#bayonet-thermocouple-drawing'],
      ['Check adapter thread, length and the source probe-length lookup', '/temperature-sensors/accessories/bayonet-adapters/#bayonet-adapter-length-and-probe-lookup'],
      ['Match the mounting to the sensing point', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const bayonetAdapterLengthReference = [
  'Bayonet Adapter: Same Thread, Different Length and Probe Selection',
  [
    'Page 14-87 of the ',
    ['Tempco Bayonet Adapter catalog', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/Bayonet_PipeClampAdapterCatalogPages.pdf'],
    ' lists adapter lengths and threads in Table 1B and a separate probe-length lookup in Table 1A. That lookup refers to the rigid bayonet probe drawing on page 14-4 and the cited RTD construction. Use the selected probe’s dimension convention when transferring a value to an installation.',
  ],
  {
    anchor: 'bayonet-adapter-length-and-probe-lookup',
    drawing: {
      src: '/assets/heatthermo-bayonet-adapter-length-and-probe-lookup.webp', width: 2304, height: 1776,
      alt: 'Bayonet thermocouple adapter comparison of 7/8 and 1-3/8 in catalog lengths with the same 1/8-27 NPT thread and a separate source probe-length lookup',
      caption: 'TCA-104-101 and TCA-104-103 both use 1/8-27 NPT threads but have 7/8 in and 1-3/8 in catalog lengths. For hole C = 1–1-1/2 in, source Table 1A lists probe A = 2-1/2 in and 3 in for those adapter lengths. These are source lookup values rather than an independent machining or spring-travel calculation.',
    },
    table: [
      ['Tempco adapter', 'Catalog length', 'Thread / cap requirement'],
      ['TCA-104-101', '7/8 in = 22.225 mm', '1/8-27 NPT'],
      ['TCA-104-103', '1-3/8 in = 34.925 mm', '1/8-27 NPT'],
      ['TCA-104-127', '1 in = 25.4 mm', 'M12 × 1; source footnote requires a 12 mm ID bayonet cap'],
    ],
    tableNote: 'At the cited hole-depth row, A = 2-1/2 in converts to 63.5 mm and A = 3 in to 76.2 mm. The hole-depth interval C = 1–1-1/2 in converts to 25.4–38.1 mm. Keep hole depth, adapter length and probe A separate. The M12 thread designation does not define the cap bore by itself; use the part-specific footnote and mating-cap drawing. Confirm probe bore, locking-pin geometry, installed thread engagement and permitted spring compression. The cited dimensions are not a universal bayonet interface or an interchangeable HeatThermo specification.',
    links: [
      ['Compare adjustable probe length and insertion range', '/thermocouples/spring-loaded/#bayonet-probe-adjustment-and-catalog-length'],
      ['View the source rigid-bayonet probe dimension convention', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/RigidBayonetTCsCatalogPages.pdf'],
      ['Check installed references for different mounts', '/guides/thermocouple-types/#compare-thermocouple-mounts'],
    ],
  },
];

const miniatureConnectorPitchReference = [
  'Miniature Thermocouple Connector: Pin Spacing, Wire Capacity and Body Rating',
  [
    'Pages 14-90–14-91 of the ',
    ['Tempco Quick Disconnect Plug and Jack catalog', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/QuickDscnnctPlugJackCatalogPages.pdf'],
    ' distinguish standard and miniature two-pin connectors. The cited miniature Type K plug TCA-101-104 and jack TCA-102-119 use the ANSI yellow body identification. Confirm the type, polarity, housing and mating drawing together.',
  ],
  {
    anchor: 'miniature-thermocouple-connector-pitch-and-wire',
    drawing: {
      src: '/assets/heatthermo-miniature-thermocouple-connector-pitch-and-wire.webp', width: 2304, height: 1776,
      alt: 'Miniature thermocouple connector pin-center comparison showing 5/16 in miniature and 7/16 in standard spacing, with 20 AWG wire capacity and a 200 °C body rating',
      caption: 'The cited miniature spacing is 5/16 in (7.9375 mm), compared with 7/16 in (11.1125 mm) for the standard family. Center markers compare the pitch and do not reproduce pin profiles or a mating part drawing. The miniature family lists wire up to 20 AWG and a 392 °F (200 °C) body rating.',
    },
    table: [
      ['Tempco two-pin reference', 'Contact-center spacing', 'Connection and temperature fields'],
      ['Miniature K: TCA-101-104 plug / TCA-102-119 jack', '5/16 in = 7.9375 mm; solid flat pins', 'Wire up to 20 AWG; 392 °F = 200 °C body rating'],
      ['Standard family comparison', '7/16 in = 11.1125 mm', 'Wire up to 16 AWG; select the actual part and construction'],
    ],
    tableNote: 'Pitch alone does not establish compatibility. Check contact shape, polarity, thermocouple designation and the applicable color-code standard. The wire-capacity field describes the conductor connection, not cable jacket diameter or strain-relief clearance. Review the probe tip, cable and connector at their respective service temperatures. The catalog’s 350 °C high-temperature standard connectors are a separate construction and do not extend this miniature family’s 200 °C rating. These values describe the cited Tempco parts rather than every miniature connector or a HeatThermo rating.',
    links: [
      ['Specify the complete replacement connector and cable', '/guides/thermocouple-wire-color-code/#thermocouple-cable-replacement'],
      ['Check the color-code standard and conductor polarity', '/guides/thermocouple-wire-color-code/#thermocouple-wire-colors'],
    ],
  },
];

const standardConnectorPartReference = [
  'Standard Type K Connector: Match the Plug, Jack and Local Temperature',
  [
    'Page 14-90 of the ',
    ['Tempco Quick Disconnect Plug and Jack catalog', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/QuickDscnnctPlugJackCatalogPages.pdf'],
    ' lists hollow-pin and solid-pin standard Type K plugs with the same mating jack. Identify the complete pair and its temperature construction before checking the installed fit.',
  ],
  {
    anchor: 'standard-type-k-connector-part-and-body-rating', sizingTool: 'connectorHeat',
    selectionCase: 'Suppose both regular bodies have the cited 200 °C limit. The plug reaches 165 °C but the panel socket reaches 198 °C during heat soak. With a 5 K allowance, the plug has 30 K left and the socket falls short by 3 K. Changing only the cable plug leaves the socket exposed. Check the local peak again after a change in shielding or location.',
    drawing: {
      src: '/assets/heatthermo-standard-type-k-connector-part-and-body-rating.webp', width: 2304, height: 1776,
      alt: 'Standard Type K thermocouple connector chart matching TCA-101-102 hollow-pin and TCA-101-112 solid-pin plugs to TCA-102-102 jack, with spacing and body rating',
      caption: 'The cited hollow-pin TCA-101-102 and solid-pin TCA-101-112 both pair with jack TCA-102-102. Standard-family spacing is 7/16 in (11.1125 mm), conductor capacity is up to 16 AWG and the regular body rating is 392 °F (200 °C). This chart is a part-selection reference rather than a mating or manufacturing drawing.',
    },
    table: [
      ['Tempco standard Type K plug', 'Published pin construction', 'Mating jack'],
      ['TCA-101-102', 'Hollow pins; ANSI yellow body', 'TCA-102-102'],
      ['TCA-101-112', 'Solid pins; ANSI yellow body', 'TCA-102-102'],
    ],
    tableNote: 'The 16 AWG field describes the conductor connection; verify the finished cable diameter, cable entry and strain relief separately. The 200 °C field applies to the cited regular connector body at its installed location. The source high-temperature standard family uses brown bodies across multiple thermocouple types and paints the type on the body; color alone does not identify a Type K part. Confirm contact materials, polarity, engagement and housing clearance on the selected pair. These Tempco references do not establish a HeatThermo model rating or universal interchangeability.',
    links: [
      ['Check the mating geometry and recessed housing clearance', '#thermocouple-connector-replacement-checks'],
      ['Compare the miniature family at its own dimensions', '/temperature-sensors/accessories/connectors/miniature/#miniature-thermocouple-connector-pitch-and-wire'],
      ['Specify exposure at a high-temperature connector', '/temperature-sensors/accessories/connectors/high-temperature/#high-temperature-thermocouple-connector-fit-and-exposure'],
      ['Identify the thermocouple type and conductor polarity', '/guides/thermocouple-wire-color-code/#identify-thermocouple-wire-polarity'],
    ],
  },
];

const crimpSpliceAndSheathInsertReference = [
  'Thermocouple Wire Splice or Sheath Crimping Insert?',
  [
    'The ',
    ['Tempco Plug and Jack Accessories catalog, page 14-92', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/PlugJackAccessoryCatalogPages.pdf'],
    ' labels brass crimping inserts by sheath diameter. They retain a sheathed assembly at a connector. This field does not specify a wire-splice barrel for the individual thermocouple conductors. Identify which object is being crimped before transferring a size from a catalog.',
  ],
  {
    anchor: 'thermocouple-wire-splice-versus-sheath-insert',
    drawing: {
      src: '/assets/heatthermo-thermocouple-wire-splice-versus-sheath-insert.webp', width: 2304, height: 1776,
      alt: 'Thermocouple crimp selection diagram separating two insulated conductor splice paths from a mechanical sheath-retaining insert sized by sheath outside diameter',
      caption: 'A wire splice joins the individual circuit legs, with the positive and negative paths insulated from each other. A sheath-retaining insert grips the outer sheathed assembly. The schematic shows functions only; it does not define a sleeve bore, crimp profile, tooling dimension or approved repair procedure.',
    },
    table: [
      ['Tempco mechanical insert reference', 'Source sheath-diameter field', 'What the field does not specify'],
      ['TCA-112-105', '0.125 in; exact unit conversion 3.175 mm', 'Conductor size, splice-barrel bore or crimp height'],
      ['TCA-112-107', '0.250 in = 6.35 mm', 'Conductor size, splice-barrel bore or crimp height'],
    ],
    tableNote: 'These two parts are sheath-retaining examples, not proposed wire-splice replacements. The source prints 3.17 mm beside 0.125 in; 3.175 mm above is the exact inch conversion, not an added manufacturing tolerance. For a conductor splice, obtain the sleeve specification and approved wire range, conductor material, solid or stranded construction, number of wires per barrel, strip length, die/profile and finished-crimp acceptance criteria. Specify joint insulation, support and installed temperature. A sheath outside diameter cannot establish those values; no generic crimp force, height or HeatThermo splice rating is inferred here.',
    links: [
      ['Specify the conductor grade and transition conditions', '/guides/thermocouple-wire-color-code/#extension-wire-and-compensating-cable'],
      ['Check the actual stranded conductor and finished cable', '/temperature-sensors/accessories/extension-wire/stranded/#awg-conductor-dimensions'],
      ['Select a detachable connection when service access requires it', '/temperature-sensors/accessories/connectors/#standard-type-k-connector-part-and-body-rating'],
    ],
  },
];

const pcbConnectorVariantReference = [
  'PCB Thermocouple Connector: Mounting Variant, Hole Callout and Sensor Clip',
  [
    'The ',
    ['Omega PCC-OST-SMP specification sheet', 'https://assets.dwyeromega.com/spec/PCC-OST-SMP_spec.pdf'],
    ' separates horizontal PCC-SMP and vertical PCC-SMP-V constructions. Its page 2 drawings show different mounting layouts, while the ordering table identifies SMPW-series mating connectors. Review the mating interface and PCB pattern as separate drawings.',
  ],
  {
    anchor: 'pcb-thermocouple-connector-mounting-variant-and-hole-callout',
    drawing: {
      src: '/assets/heatthermo-pcb-thermocouple-connector-mounting-variant-and-hole-callout.webp', width: 2304, height: 1776,
      alt: 'PCB thermocouple connector reference comparing PCC-SMP horizontal and PCC-SMP-V vertical mounting, 20.8 and 26.0 mm shown-view dimensions and the optional TO-92 clip',
      caption: 'The source drawings dimension the horizontal connector at 20.8 mm and the vertical version at 26.0 mm in the illustrated views. Each PCB pattern carries a Ø1.77 mm, four-places hole callout. This comparison does not reproduce a PCB footprint or supply hole coordinates, plating allowances or drill tolerances.',
    },
    table: [
      ['Omega miniature PCB construction', 'Page 2 drawing reference', 'Optional cold-junction sensor retainer'],
      ['PCC-SMP: horizontal', '20.8 mm shown-view dimension; separate PCB pattern', 'Optional -R clip accepts a TO-92-style transistor'],
      ['PCC-SMP-V: vertical', '26.0 mm shown-view dimension; separate PCB pattern', 'The source does not offer the -R clip on the vertical version'],
    ],
    tableNote: 'The Ø1.77 mm callout belongs to the board-hole pattern, not the mating contact diameter. Obtain the selected revision’s complete footprint, terminal and support locations, board thickness, finished-hole requirements and assembly process. The cited family has a published -29 to 180 °C range; do not transfer a cable connector’s 200 °C rating to it or infer a soldering profile from the operating range. The retainer holds a sensing component and does not provide a complete cold-junction compensation circuit. Use the source ordering table and supplier confirmation for the full part number: the vertical suffix placement in the picture caption differs from the table. The cited Omega construction is not a HeatThermo production drawing or rating.',
    links: [
      ['Compare the mating-side view with the PCB footprint', '#pcb-thermocouple-connector-footprint'],
      ['Read the manufacturer’s current PCC product description', 'https://www.dwyeromega.com/en-us/circuit-board-mountable-thermocouple-connectors/p/PCC-OST-SMP'],
      ['Locate the circuit reference junction', '/glossary/#reference-junction'],
      ['Specify the enclosure opening for a panel-supported jack', '/temperature-sensors/accessories/connectors/panel-jacks/#thermocouple-panel-jack-cutout-and-pitch'],
    ],
  },
];

const nozzleBandLeadWidthReference = [
  'Nozzle Band Replacement: Lead Position Can Change the Minimum Width',
  [
    'The one-piece termination entries on pages 1-37–1-38 of the ',
    ['Tempco Duraband catalog', 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsCatalogPages.pdf'],
    ' give different width minima for W2 and W4. Both are mica-band reference constructions for nozzle applications. Check the actual termination and clamping style rather than selecting a replacement from the bore alone.',
  ],
  {
    anchor: 'nozzle-band-lead-exit-and-width',
    answer: 'Keep the lead position with the width and construction type. The cited one-piece Tempco W2 and W4 both have a 7/8 in minimum inside diameter, but W2 needs at least 1⅛ in width with its lead exit opposite the gap, while W4 needs at least 1 in with its exit next to the gap. The existing assumed 1 in axial land is 1/8 in short of the W2 minimum and exactly at the W4 minimum. That exact nominal match provides no allowance relative to the stated minimum; it does not confirm an installed fit. Check the actual band width, tolerances, shoulders, clamp and lead envelope. The cited W2 option excludes two-piece and one-piece expandable constructions.',
    drawing: {
      src: '/assets/heatthermo-nozzle-band-lead-exit-and-width.webp', width: 2304, height: 1776,
      alt: 'Nozzle band heater reference showing W2 lead exit 180 degrees from the gap and comparing one-piece W2 and W4 minimum widths of 1-1/8 and 1 in',
      caption: 'In the cited one-piece constructions, W2 exits opposite the gap and requires at least 1-1/8 in width, while W4 exits next to the gap and requires at least 1 in. A 1 in usable axial land meets the W4 width minimum but is 1/8 in short of the W2 minimum. This checks a catalog minimum, not the complete installed fit.',
    },
    table: [
      ['One-piece type', 'Min. ID', 'Min. width / lead exit'],
      ['W2', '7/8 in', '1-1/8 in = 28.575 mm; 180° from the gap, edge of width'],
      ['W4', '7/8 in', '1 in = 25.4 mm; next to the gap, edge of width'],
    ],
    tableNote: 'The millimetre widths above are exact conversions of the nominal inch values; the source rounds W2 to 28.6 mm. Its W2 entry excludes two-piece and one-piece expandable constructions. The W4 minima shown here are only the one-piece row; its other constructions have separate limits. Confirm the nozzle seat, shoulder clearance, clamp and lead projection, tightening access and tolerances. These Duraband examples do not define every nozzle band, a brass-jacket model or a HeatThermo rating.',
    links: [
      ['Check the separate clamping-style minima for mica bands', '/heating-elements/band-heaters/mica/#tempco-mica-band-clamp-limits'],
      ['Keep a hot-runner coil layout separate from a clamped band', '/heating-elements/coil-heaters/#hot-runner-coil-fit-and-pitch'],
      ['Show the contact surface and mounting access', '/guides/choose-a-heating-element/#mount-contact-heaters'],
    ],
  },
];

const ceramicStripVoltageMountReference = [
  'Ceramic Strip Replacement: Match the Voltage, Tabs and Terminal Style',
  [
    'Page 8-8 of the ',
    ['Tempco Channel Strip catalog', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/ChannelStripCatalogPages.pdf'],
    ' lists CSH00024 and CSH00025 in its standard non-stock table for 1 in × 5/16 in ceramic-insulated channel strips with T2 terminals and mounting tabs. The parts share a 12 in catalog length and 400 W rating, but use different supply voltages.',
  ],
  {
    anchor: 'ceramic-strip-catalog-voltage-and-mounting',
    answer: 'Match the voltage and mounting construction as well as the length and watts. Tempco lists CSH00024 at 120 V and CSH00025 at 240 V, both 400 W with a 12 in catalog length, T2 terminals and mounting tabs. Their calculated rated-load resistances are 36 Ω and 144 Ω; these do not define cold-resistance acceptance limits. Check the actual part marking, supply, tab pattern, terminal projection and active span on the selected drawing. A Type L end-exit lead option is not the same tabbed assembly: the cited catalog excludes mounting tabs with that termination. Apply the appropriate tab-supported or surface-clamped installation instructions.',
    drawing: {
      src: '/assets/heatthermo-ceramic-strip-catalog-voltage-and-mounting.webp', width: 2304, height: 1776,
      alt: 'Ceramic channel strip heater comparison of CSH00024 at 120 V and CSH00025 at 240 V, both 400 W with T2 terminals, mounting tabs and 12 in catalog length',
      caption: 'The cited nominal section is 1 in × 5/16 in, and the catalog length is 12 in (304.8 mm). Calculating V²/P gives 36 Ω for CSH00024 and 144 Ω for CSH00025 at their respective rated conditions. These derived values are not a cold-resistance acceptance range, and the outline does not supply tab-hole coordinates or an active length.',
    },
    table: [
      ['Tempco part', 'Listed rating / length', 'Nominal V²/P'],
      ['CSH00024', '120 V; 400 W; 12 in catalog length', '120² / 400 = 36 Ω'],
      ['CSH00025', '240 V; 400 W; 12 in catalog length', '240² / 400 = 144 Ω'],
    ],
    tableNote: 'Pages 8-3–8-5 distinguish the mounting and termination details. With mounting-tab support, secure the terminal end and leave the opposite end free to accommodate thermal expansion. For surface heating, the source calls for secure clamping along the heater length to a smooth metal surface. Type L end-exit leads are not available with mounting tabs; do not treat that option as the same tabbed T2 assembly. Nominal section dimensions convert to 25.4 × 7.9375 mm, with 7.94 mm rounded in the source. Confirm the active span, tab pattern, terminal projection, contact and measurement conditions from the selected drawing. These third-party non-stock references do not claim HeatThermo stock or ratings.',
    links: [
      ['Read the manufacturer’s channel-strip mounting and termination options', 'https://www.tempco.com/Products/Electric-Heaters-and-Elements/Strip-Heaters/Channel-Strip-Heaters.htm'],
      ['Use voltage and watts to calculate nominal heater resistance', '/guides/heating-element-resistance/'],
      ['Compare the different mica-strip termination requirements', '/heating-elements/strip-heaters/mica/#mica-strip-heater-terminal-layout-and-width'],
      ['Check contact mounting and thermal expansion space', '/guides/choose-a-heating-element/#mount-contact-heaters'],
    ],
  },
];

const bandThermocoupleSensingReference = [
  'Band Heater Thermocouple: Identify Heater Sensing or Load Sensing',
  [
    'Pages 1-46 and 1-48 of the ',
    ['Tempco Duraband catalog', 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsCatalogPages.pdf'],
    ' distinguish built-in Type J or K thermocouples used to control heater temperature from an external thermocouple installed through a bayonet adapter or threaded coupling. Mark the intended junction contact on the assembly drawing before choosing the sensor arrangement.',
  ],
  {
    anchor: 'band-heater-thermocouple-sensing-location',
    answer: 'Identify the intended thermal contact before choosing the thermocouple arrangement. Tempco describes built-in Type J or K thermocouples for heater-temperature control. Its external mount without a through hole is specified for heater sensing; the through-hole version is specified for load sensing. The actual probe and contact surface still need to be shown on the assembly drawing: a through-hole mount alone does not establish direct melt measurement, junction depth or accuracy. The source’s standard 90° adapter position locates the mount relative to the gap. For bands less than 1 in wide, its bayonet-adapter instruction calls for separate strap clamping and use of the gap for the thermocouple. Confirm the selected construction and controller input.',
    drawing: {
      src: '/assets/heatthermo-band-heater-thermocouple-sensing-location.webp', width: 2304, height: 1776,
      alt: 'Band heater thermocouple schematic distinguishing built-in heater sensing from external sensing with and without a through hole, with source adapter position and width restriction',
      caption: 'The source describes built-in Type J or K heater sensing. For an external sensor mount, it specifies no through hole for heater sensing and a through hole for load sensing. The sections are functional schematics: they do not define an internal junction depth, an adapter design or a probe insertion dimension.',
    },
    table: [
      ['Arrangement', 'Sensing reference', 'Confirm on drawing'],
      ['Built-in thermocouple, page 1-48', 'Heater temperature; Type J or K', 'Confirm the actual junction location, isolation, leads and controller input'],
      ['External mount without through hole, page 1-46', 'Heater sensing', 'Specify the selected adapter or coupling and sensor contact'],
      ['External mount with through hole, page 1-46', 'Load sensing', 'Show access through the band and the intended load contact; define the full probe assembly'],
    ],
    tableNote: 'The source locates the external bayonet adapter or coupling at 90° from the gap as its standard option. For bands less than 1 in (25.4 mm) wide, its bayonet-adapter instruction calls for separate strap clamping and use of the gap for the thermocouple. These are construction-specific references, not a universal angular position or a substitute for a drawing. Load sensing here does not establish direct melt measurement. Keep heater power and thermocouple signal terminations distinct and confirm type, polarity and junction requirements at the controller. No HeatThermo sensor accuracy, insulation value or allowable junction depth is inferred from this catalog.',
    links: [
      ['Match a separate spring-loaded probe, cap and adapter', '/thermocouples/spring-loaded/#bayonet-probe-adjustment-and-catalog-length'],
      ['Specify a dedicated melt measurement point', '/thermocouples/melt-bolt/#tempco-fixed-melt-bolt-projection'],
      ['Match conductor type and polarity at the signal terminals', '/guides/thermocouple-wire-color-code/#identify-thermocouple-wire-polarity'],
      ['Show the sensor position with the contact heater mount', '/guides/choose-a-heating-element/#mount-contact-heaters'],
    ],
  },
];

const typeCWireErrorBandReference = [
  'Type C Selection: Wire Diameter, Error Band and Furnace Atmosphere',
  [
    'The ',
    ['Omega T5R/T3R specification sheet, page A-20', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/T5R_T3R.pdf'],
    ' identifies the T5R Type C alloy pair and gives diameter-dependent limits-of-error intervals. Use those intervals as the manufacturer labels them; they are different from an instrument span or a continuous operating rating for a complete protected probe.',
  ],
  {
    anchor: 'type-c-wire-diameter-and-error-band', sizingTool: 'typeCPoints',
    selectionCase: 'At 1600 °C all five wire sizes fall within the published ±1% interval. At 2000 °C the 0.003 and 0.005 in entries have run out of range. Request the assembly specification and furnace gas history before choosing among the remaining sizes. The lookup leaves the gap between 425 and 426 °C open exactly as printed.',
    drawing: {
      src: '/assets/heatthermo-type-c-wire-diameter-and-error-band.webp', width: 2304, height: 1776,
      alt: 'Type C thermocouple reference identifying the tungsten 5 percent and 26 percent rhenium alloy pair and the diameter-dependent Omega T5R limits-of-error intervals',
      caption: 'The three cited T5R Type C references use 0.003, 0.005 and 0.010 in nominal wire fields. Their published ±1% intervals end at 1750, 1975 and 2325 °C, respectively. These are limits-of-error table entries, not three continuous assembly temperature ratings.',
    },
    table: [
      ['Omega Type C reference', 'Nominal wire diameter: source inch field', 'Published ±1% interval'],
      ...t5rRows.map(([model,diameter,upper]) => [model, diameter + ' in', '426–' + upper + ' °C']),
    ],
    tableNote: 'The same source lists ±4.5 °C from 0 to 425 °C and qualifies 2760 °C as short-term exposure. It excludes air and oxygen-containing atmospheres for these unsheathed tungsten–rhenium elements, describing rapid deterioration under oxidizing conditions. Specify the atmosphere at the element throughout the cycle, not just the room around the furnace. Confirm the Type C W–5% Re / W–26% Re input curve, protection, insulator grade, support, transitions and continuous/peak duty for the actual assembly. The source Type D W–3% Re / W–25% Re pair has a different emf characteristic. Source wire sizes and nominal lengths use rounded metric equivalents; obtain the selected drawing and tolerances rather than treating the conversions as inspection limits. No HeatThermo assembly accuracy or operating limit is inferred here.',
    links: [
      ['Read the manufacturer’s T5R/T3R product description', 'https://www.dwyeromega.com/en-us/unsheathed-fine-gage-tungsten-rhenium-microtemp-thermocouples/p/T5R-T3R'],
      ['Specify the complete Type C furnace assembly', '#type-c-furnace-assembly'],
      ['Check ceramic insulator geometry separately', '/temperature-sensors/accessories/ceramic-insulators/#ceramic-insulator-bore-length-and-pitch'],
      ['Identify the thermocouple type and installation', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const kilnLengthProjectionReference = [
  'Kiln Thermocouple: Component Length Is Not Chamber Projection',
  [
    'The ',
    ['L&L T-G-E800/00 Type K replacement entry', 'https://hotkilns.com/kiln-parts/type-k-8-ga-thermocouple-standard-25-3-brick'],
    ' describes an exposed 8-gauge Type K assembly with a ceramic terminal block and a listed ceramic tube 4 in long by 1/2 in diameter. Its stated context is selected L&L kilns with 2.5 or 3 in brick. Preserve the component name and measurement reference when using those dimensions.',
  ],
  {
    anchor: 'kiln-thermocouple-length-reference-and-projection',
    drawing: {
      src: '/assets/heatthermo-kiln-thermocouple-length-reference-and-projection.webp', width: 2304, height: 1776,
      alt: 'Kiln thermocouple installation schematic measuring the junction from a common mounting seat and refractory hot face, separate from the OEM listed 4 in ceramic tube length',
      caption: 'For a defined junction position, chamber projection P equals seat-to-junction length L minus seat-to-hot-face distance D. D includes any external stand-off as well as the wall. The separate 4 in (101.6 mm) by 1/2 in (12.7 mm) source ceramic-tube entry does not supply L or P for an installed assembly.',
    },
    table: [
      ['Field in the L&L T-G-E800/00 entry', 'Published detail', 'What still needs the assembly drawing'],
      ['Sensor construction', 'Exposed Type K, 8 gauge, ceramic terminal block', 'Installed junction position, support and compatible controller connection'],
      ['Listed ceramic tube', '4 in = 101.6 mm long; 1/2 in = 12.7 mm diameter', 'Overall assembly length, mounting datum and separate protection-tube fit'],
      ['OEM installation context', 'Selected listed L&L kilns with 2.5 or 3 in brick', 'Actual wall, stand-off, port and load/element clearance'],
    ],
    tableNote: 'The OEM entry normally uses a separate protection tube, with a stated model exception; the listed ceramic component dimensions do not define every outer protection tube. Its maintenance note calls for checking and removing loose metallic oxides from the existing protection tube because deposits can contact the replacement thermocouple and disturb readings. Follow the selected kiln’s service instructions. Confirm the supported thermocouple type, lead grade, polarity, zone assignment and junction placement before accepting a replacement. The example is an attributed OEM reference, not a universal kiln size or a HeatThermo interchangeability claim.',
    links: [
      ['Specify furnace wall and support details', '/thermocouples/high-temperature/#furnace-thermocouple-installation'],
      ['Check a separate ceramic protection tube', '/temperature-sensors/accessories/ceramic-protection-tubes/#wika-tc80-ceramic-tube-reference'],
      ['Match the controller input and sensor type', '/guides/thermocouple-types/#thermocouple-types-chart'],
      ['Show the kiln mounting and sensing point', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const ceramicInsulatorBoreLengthReference = [
  'Ceramic Thermocouple Insulator: Separate Bore, Outside Diameter and Length',
  [
    'Page 14-96 of the ',
    ['Tempco Thermocouple Insulator catalog', 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/TC_InsulatorCatalogPages.pdf'],
    ' lists two round, double-hole alumina parts with the same outside diameter and bore but different lengths. These entries also agree with the manufacturer’s current product table. The bore field describes a passage, not the conductor diameter.',
  ],
  {
    anchor: 'ceramic-insulator-bore-length-and-pitch',
    drawing: {
      src: '/assets/heatthermo-ceramic-insulator-bore-length-and-pitch.webp', width: 2304, height: 1776,
      alt: 'Twin-bore ceramic thermocouple insulator reference showing 0.125 in outside diameter, 0.031 in bores and 1 versus 3 in lengths, with hole-center spacing unspecified',
      caption: 'COR-124-101 and COR-124-103 share a 0.125 in outside diameter and two 0.031 in bores, with 1 in and 3 in lengths. The cross-section shows bore count and diameters only. Hole-center placement is schematic; the source does not give pitch, web thickness or a manufacturing tolerance in these rows.',
    },
    table: [
      ['Tempco double-hole alumina reference', 'Nominal outside diameter / bore', 'Length / source wire-size field'],
      ['COR-124-101', 'OD 0.125 in; each bore 0.031 in', '1 in; listed Max. B&S gauge size 22'],
      ['COR-124-103', 'OD 0.125 in; each bore 0.031 in', '3 in; listed Max. B&S gauge size 22'],
    ],
    tableNote: 'Exact conversions of these nominal inch fields are 3.175 mm outside diameter, 0.7874 mm bore, and 25.4 or 76.2 mm length. They do not add tolerances to the source. Obtain minimum usable bore, pitch, web thickness, straightness, length tolerance and the assembled wire/support layout. Check actual conductor size and movement at the joints, plus clearance inside the outer tube. An alumina label alone does not establish purity, dielectric performance, thermal-shock resistance or the allowed conditions of a complete Type C or other high-temperature probe. Request those properties for the selected material and assembly; no universal ceramic temperature rating is inferred from the dimensional rows.',
    links: [
      ['Compare the manufacturer’s current insulator table', 'https://www.tempco.com/Products/Temperature-Sensors/Sensor-Accessories/Thermocouple-Insulators.htm'],
      ['Check the protection-tube and support stack separately', '/temperature-sensors/accessories/ceramic-protection-tubes/#wika-tc80-ceramic-tube-reference'],
      ['Review wire and atmosphere requirements for a Type C assembly', '/thermocouples/type-c/#type-c-wire-diameter-and-error-band'],
      ['Show supports and conductor separation in the complete probe', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const flexibleConstructionThicknessReference = [
  'Flexible Heater Construction: Insulation, Element and Installed Thickness',
  [
    'Page 9-4 of the ',
    ['Tempco Flexible Heater Design Guide', 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf'],
    ' separates silicone rubber and polyimide insulation from wire-wound and etched-foil element construction. Its SHS and SHK nominal thickness fields provide a comparison of specific manufacturer constructions. They are not HeatThermo model ratings or completed installation dimensions.',
  ],
  {
    anchor: 'flexible-heater-construction-and-thickness',
    drawing: {
      src: '/assets/heatthermo-flexible-heater-construction-and-thickness.webp', width: 2304, height: 1776,
      alt: 'Flexible heater reference comparing silicone rubber wire-wound and etched-foil constructions with polyimide etched foil, nominal thicknesses and separate installed lead-root clearance checks',
      caption: 'Source nominal thicknesses: SHS silicone rubber wire-wound 0.056 in, SHS silicone rubber etched foil 0.030 in and SHK polyimide etched foil 0.008 in. The bars compare those fields on one thickness scale; they do not define a manufacturing section, lead exit or bend radius.',
    },
    table: [
      ['Tempco construction reference', 'Insulation / resistance element', 'Nominal thickness / exact inch-to-mm conversion'],
      ['SHS wire-wound', 'Silicone rubber / wire-wound', '0.056 in / 1.4224 mm'],
      ['SHS etched foil', 'Silicone rubber / etched foil', '0.030 in / 0.762 mm'],
      ['SHK etched foil', 'Polyimide / etched foil', '0.008 in / 0.2032 mm'],
    ],
    tableNote: 'These are nominal fields from p. 9-4, Rev 2 (2-20); the millimetres are exact conversions, not added manufacturing precision or tolerances. “Etched foil” describes the element pattern and does not specify its insulation material. The source describes additional silicone rubber or epoxy insulation at lead attachment, without a local thickness. Obtain a section through the actual heater body, attachment, lead root and sensor. Establish what the selected thickness field already includes before adding a bonding layer. Verify cutouts, unheated margins, the permitted installation bend and any repeated-motion qualification from the selected assembly drawing; no universal flex life or bend radius follows from these three rows.',
    links: [
      ['Check silicone rubber pad contact and mounting', '/heating-elements/flexible-heaters/silicone-rubber/#silicone-rubber-heater-mounting'],
      ['Compare specific polyimide replacement outlines and ratings', '/heating-elements/flexible-heaters/polyimide/#polyimide-heater-replacement-fit'],
      ['Show the contact face, attachment and lead route', '/guides/choose-a-heating-element/#mount-contact-heaters'],
    ],
  },
];

const metalDrumLegacyControlReference = [
  'Legacy Metal Drum Band Reference: Fit and Three-Heat Control',
  [
    'The ',
    ['Tempco Metal-Jacketed Drum Heater catalog', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/MetalJcktd_DollyDrumHtrCatalogPages.pdf'],
    ' marks this product line discontinued. Its DHM00020 row and the TRX-55 manual below are used here as legacy identification examples, not as current availability or HeatThermo inventory. This is a 5 in wide external metal band; its dimensions do not describe a full-height hinged jacket.',
  ],
  {
    anchor: 'metal-drum-heater-legacy-fit-and-three-heat-control',
    drawing: {
      src: '/assets/heatthermo-metal-drum-heater-legacy-fit-and-three-heat-control.webp', width: 2304, height: 1776,
      alt: 'Legacy metal drum heater band reference showing a listed 22.5 in drum diameter, 5 in band width and derived 1920, 960 and 480 W three-heat outputs before thermostat cycling',
      caption: 'Legacy DHM00020 identifies a listed 22.5 in drum diameter, 5 in band width, 120 V / 1920 W rating and 60–250°F thermostat variant. TRX-55 High, Medium and Low correspond to full, half and quarter maximum power; the thermostat cycles the selected output separately.',
    },
    table: [
      ['TRX-55 selector position', 'Source fraction of maximum power', 'Derived full-on power for the 1920 W / 120 V example'],
      ['High', '1', '1920 W'],
      ['Medium', '1/2', '960 W'],
      ['Low', '1/4', '480 W'],
    ],
    tableNote: 'Catalog p. 11-122, Rev 2 (09-2024), lists the 22.5 in drum diameter and 5 in band width: exactly 571.5 mm and 127 mm. Measure the actual heater seat, ribs and seams and check clamp access; “55 gallon” alone does not establish fit. The derived powers are nominal selected full-on values at the cited rating, not heating rates, fixed duty cycles or uniform material temperatures. The TRX-55 thermostat bulb senses away from the active element, and material near the drum wall warms differently from the center. Its manual requires a snug fit and material level above the top edge of the band, and restricts this example to metal drums indoors, excluding flammable materials and flammable-vapor locations. Define the actual contents, minimum fill, wall and bulk limits, sensor and protective controls for a new jacket. Do not transfer legacy plug details, approvals or availability to another assembly.',
    links: [
      ['Read the TRX-55 installation manual D1109', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/D1109.TRX-55DrumHeaterInstallRecs.pdf'],
      ['Check the manufacturer’s discontinued-line notice', 'https://www.tempco.com/Products/Electric-Heaters-and-Elements/Drum-Heaters/Metal-Jacketed-Drum-Heaters.htm'],
      ['Compare a silicone drum band as a different construction', '/heating-elements/flexible-heaters/silicone-rubber/drum-heaters/#briskheat-drum-band-material-reference'],
      ['Review contact, restraint and access at the drum wall', '/guides/choose-a-heating-element/#mount-contact-heaters'],
    ],
  },
];

const inlineOilInterfaceControlReference = [
  'In-Line Oil Heater Reference: Process Ports, Heater Plug and Control Range',
  [
    'The ',
    ['Omega NWHMTO oil circulation heater datasheet', 'https://assets.dwyeromega.com/pdf/process-heaters-and-coolers/circulation-heaters/NWHMTO_HEATER.pdf'],
    ' separates the 1 in pipe inlet and outlet from the 2½ NPT steel heater screw plug. Page G-17 lists NWHMTO-03-003P-E1/240 as 3 kW, 240 V, with Ckt & Phase 1-1. This manufacturer example helps interpret interface and control fields; it does not qualify another oil heater or oil grade.',
  ],
  {
    anchor: 'inline-oil-heater-process-ports-and-control-range',
    answer: 'Identify the process connections, removable heater interface and control scale separately. The cited Omega NWHMTO has 1 in pipe inlet/outlet labels and a 2½ NPT heater screw plug. Its 200–550°F integral thermostat scale converts to about 93.3–287.8°C; that is not an allowable oil inlet-temperature range or a fluid bulk/film-temperature rating. The listed 23 W/in² element loading also gives no numerical minimum cold-oil flow: review the exact oil, cold-start viscosity, available flow, pressure drop and protective controls for the selected assembly.',
    drawing: {
      src: '/assets/heatthermo-inline-oil-heater-process-ports-and-control-range.webp', width: 2304, height: 1776,
      alt: 'In-line oil circulation heater functional map separating 1 in process inlet and outlet from the 2.5 NPT heater screw plug, with thermostat scale and cold-start flow checks',
      caption: 'NWHMTO functional interface map, not a dimensional installation drawing. The 1 in pipe inlet/outlet and 2½ NPT heater plug serve different functions. The source’s 200–550°F integral thermostat scale and 23 W/in² element loading do not supply oil bulk/film limits or a minimum-flow value.',
    },
    table: [
      ['NWHMTO source field', 'Published value', 'What must be checked separately'],
      ['Process inlet and outlet', '1 in pipe inlet; 1 in pipe outlet', 'Mating connection standard, pressure-temperature documentation and actual pipe layout'],
      ['Removable heater connection', '2½ NPT steel screw plug', 'Heater extraction envelope, seat and installed assembly drawing'],
      ['Integral thermostat', '200–550°F', 'Sensing point, oil bulk and film limits, independent limit and control sequence'],
      ['Independent thermostat-scale conversion', '(200 − 32) × 5/9 ≈ 93.3°C; (550 − 32) × 5/9 ≈ 287.8°C', 'Scale conversion only. Oil operating limits, inlet minimum, chosen setpoint and independent trip require separate confirmation.'],
      ['Element surface loading', '23 W/in²', 'Oil viscosity at cold startup, available flow, heat transfer and permitted pressure drop'],
    ],
    tableNote: 'Nominal pipe/thread designations are not measured flow-bore diameters. The thermostat range is a control field, not a statement that the fluid must enter at 200°F or is permitted to operate at 550°F. Likewise, “150 Lb Construction” does not establish a universal 150 psi operating rating; obtain pressure-temperature qualification for the complete selected unit. The sheet gives no numerical minimum cold-oil flow. Provide the exact oil grade, viscosity versus temperature, supplier bulk/film limits, minimum inlet temperature, pump flow at that condition, allowable pressure drop, enabled heating stages, flow proving and independent temperature limits. A bulk energy balance using mass flow, specific heat and temperature rise supports duty sizing but does not establish a safe element film temperature or minimum flow. The cited light/medium oil example is not approval for every hydraulic or heat-transfer fluid, enclosure or pressure service.',
    links: [
      ['Separate flow-through duty from tank warm-up', '/guides/immersion-heater-sizing/#distinguish-warm-up-holding-and-flow-through-loads'],
      ['Compare oil viscosity, bulk and film temperature fields', '/heating-elements/immersion-heaters/oil/#oil-heater-grade-viscosity-and-film-limit'],
      ['Identify the parent circulation-heater assembly and its separate ratings', '/heating-elements/circulation-heaters/#circulation-heater-order-and-temperature-boundaries'],
    ],
  },
];

const miniatureSheathEnvelopeReference = [
  'Miniature Sheathed Probe Reference: Diameter, Connector and Response Test',
  [
    'The Standard Dimension / Miniature Size table on page 1 of the ',
    ['Omega SICSS-SHX datasheet', 'https://assets.dwyeromega.com/spec/SICSS-SHX.pdf'],
    ' lists the following Type K, 304 stainless steel sheath entries in its grounded-junction column. The diameter field describes the metal sheath, not the thermocouple wire, bead or connector. These manufacturer examples support a drawing review; they are not HeatThermo model ratings.',
  ],
  {
    anchor: 'miniature-sheath-diameter-and-connector-envelope',
    drawing: {
      src: '/assets/heatthermo-miniature-sheath-diameter-and-connector-envelope.webp', width: 2304, height: 1776,
      alt: 'Miniature sheathed thermocouple reference comparing 0.010, 0.020 and 0.032 in sheath diameters on one scale, with separate connector envelope and installed response-test checks',
      caption: 'SCASS-010G-6-SHX, SCASS-020G-6-SHX and SCASS-032G-6-SHX have source nominal sheath diameters of 0.010, 0.020 and 0.032 in. Circles compare outside diameters only. The assembly sketch is schematic; the connector, mounting and insertion envelope require a selected drawing.',
    },
    table: [
      ['Omega Type K grounded-junction reference', 'Nominal sheath outside diameter', 'Exact conversion of the inch field'],
      ['SCASS-010G-6-SHX', '0.010 in', '0.254 mm'],
      ['SCASS-020G-6-SHX', '0.020 in', '0.508 mm'],
      ['SCASS-032G-6-SHX', '0.032 in', '0.8128 mm'],
    ],
    tableNote: 'The conversions add no manufacturing tolerances. Confirm the actual sheath diameter range, straightness, support and mounting fit; an outside diameter alone does not specify a clearance hole. The source footnote states that 0.010 in OD probes are assembled with a cable clamp, which also needs space. Its 650°C field rates the SHX/NHX ceramic connector and does not establish the complete probe’s process-temperature limit. Check the sensing sheath, junction, transition, mating connector and environment separately. Specify an installed response test with a defined step, medium, flow or contact, insertion, junction construction, and criterion such as 63.2% or 90% of the change. Include sampling and filtering. The listed diameters do not establish a universal response time, bend radius or flex life.',
    links: [
      ['Read the manufacturer’s family overview', 'https://www.dwyeromega.com/en-us/thermocouple-probes-with-miniature-ceramic-connectors/p/SICSS-SHX'],
      ['Define the junction and response-test conditions', '/guides/grounded-vs-ungrounded-thermocouples/#compare-junction-response-time'],
      ['Review the mineral-insulated route and transition separately', '/thermocouples/mineral-insulated/#mi-probe-route'],
      ['Show the mounting and sensing point on the assembly drawing', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const magneticContactRetentionReference = [
  'Magnetic Thermocouple Reference: Magnet Pull Is Separate from Sensing Contact',
  [
    'The ',
    ['Omega MP Series datasheet', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/MP1_MP2.pdf'],
    ' describes a spring-mounted thermocouple for ferrous surfaces and gives the MP1 magnet dimensions and pull fields below. They refer to the source magnet and construction. They do not establish holding or temperature performance for another assembly.',
  ],
  {
    anchor: 'magnetic-thermocouple-contact-and-retention',
    drawing: {
      src: '/assets/heatthermo-magnetic-thermocouple-contact-and-retention.webp', width: 2304, height: 1776,
      alt: 'Magnetic thermocouple reference separating MP1 magnet dimensions and nominal 53 N pull from spring sensing contact, normal pull-off, sliding and local temperature qualification',
      caption: 'The MP1 source fields give a 25 H × 38 W × 25 D mm magnet and nominal 53 N pull. The source’s 90% pull-retention statement at 370°C concerns the magnet. The lower sketch identifies qualification directions; it is not an MP1 dimensional or spring-contact drawing.',
    },
    table: [
      ['MP1 source field', 'Published reference', 'Installed check'],
      ['Magnet dimensions', '25 H × 38 W × 25 D mm', 'Obtain the complete probe, sensing contact, cable and mating-surface envelopes'],
      ['Nominal magnet pull', '53 N; source rounded equivalent 12 lbf', 'Define substrate, coating, curvature, temperature and acceptance direction'],
      ['Magnet retention statement', '90% of pull retained at 370°C', 'Confirm the complete selected probe and lead temperature limits separately'],
      ['Sensing contact', 'Spring-mounted thermocouple', 'Obtain contact geometry, travel, contact force and installed measurement verification'],
    ],
    tableNote: 'Page A-112 does not give the substrate thickness, coating, pull-test method or a temperature-dependent allowable sliding load for the published pull figures. A normal pull-off field cannot be used directly as a tangential load rating, cable-load allowance or force at the sensing tip. Qualify retention in the installed orientation and provide cable support. Check the spring contact, surface condition, heat transfer and measurement comparison independently. The 370°C statement is about magnet pull retention; it is not a rating for every lead, connector or complete assembly. The metric dimensions above are the source MP1 magnet fields, not exact conversions or full probe dimensions. Confirm selected drawings and tolerances before defining an installation opening.',
    links: [
      ['Read the manufacturer’s MP1/MP2 overview', 'https://www.dwyeromega.com/en-us/heavy-duty-magnetic-mount-thermocouples-for-ferrous-metal-surfaces/p/MP1-MP2'],
      ['Compare the sensing point and contact on a surface-mount probe', '/thermocouples/surface-mount/#surface-contact-and-service'],
      ['Consider a fixed fastener mount when repositioning is unnecessary', '/thermocouples/surface-mount/bolt-on/'],
      ['Specify the installed contact and retention in the probe drawing', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const rollerSurfaceSpeedReference = [
  'Roller Thermocouple Reference: Convert Workpiece RPM to Surface Speed',
  [
    'Page 1 of the ',
    ['Omega 88000 roller-probe datasheet', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/88000_roller.pdf'],
    ' gives different surface-speed and contact-geometry fields for different heads. Use the specific head and workpiece conditions. A motor RPM value alone does not establish contact speed, and a swivel option does not increase the matching head’s listed speed limit.',
  ],
  {
    anchor: 'roller-probe-surface-speed-and-rpm',
    drawing: {
      src: '/assets/heatthermo-roller-probe-surface-speed-and-rpm.webp', width: 2304, height: 1776,
      alt: 'Roller thermocouple speed calculation for a 600 mm rotating workpiece showing 56.55 m/min at 30 rpm and 113.10 m/min at 60 rpm, with model-specific contact checks',
      caption: 'Calculation example: v = π × D × n, with D in metres and n in revolutions per minute. At a 600 mm workpiece diameter, 30 rpm gives about 56.55 m/min and 60 rpm about 113.10 m/min. These are workpiece surface speeds, not probe response results or an installation approval.',
    },
    table: [
      ['Omega head reference (* = K or E)', 'Source surface and diameter field', 'Maximum surface speed / surface temperature'],
      ['88201(*) fixed / 98201(*) swivel', 'Moving or rotating smooth surfaces; confirm the actual curvature with the selected drawing', '61 m/min / 205°C'],
      ['88202(*) fixed / 98202(*) swivel', 'Outer wall of smooth plastic or steel piping; listed diameter 559–1524 mm', '90 m/min / 205°C'],
    ],
    tableNote: 'The values are the cited PDF’s manufacturer fields, not HeatThermo ratings or exact inch-to-millimetre conversions of a tolerance. At the illustrated 600 mm diameter, 30 rpm gives a speed below both listed maxima and lies within the cited 88202/98202 diameter interval; this checks only those fields. Confirm the actual contact profile, surface finish, direction, runout, contact force, measurement duration, head access and surface temperature before selection. At 60 rpm the calculated 113.10 m/min exceeds both cited maxima. The 205°C field is a maximum surface-temperature entry, not a guarantee of installed accuracy or a rating for every part of the lead and instrument. Thermocouple Standard Limits of Error do not include all errors from contact, heat loss or a moving surface. Reproduce the installed contact conditions in the measurement check; a fixed or swivel head does not by itself set response time.',
    links: [
      ['Read the manufacturer’s roller-probe overview', 'https://www.dwyeromega.com/en-us/roller-thermocouple-handle-probes-for-moving-or-rotating-surfaces/p/88000-roller'],
      ['Compare a stationary surface-mount measurement', '/thermocouples/surface-mount/#surface-contact-and-service'],
      ['Define the moving contact point, access and lead route', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const foodTipThreadDepthReference = [
  'Food Probe Reference: Penetration Tip, Threaded Tip and Measuring Depth',
  [
    'The Tee-Style section on page A-87 of the ',
    ['Omega Specialty Thermocouple Probes datasheet', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/88312_SPECIAL_TC_PROBE.pdf'],
    ' distinguishes 88311(*) penetration tips from 88312(*) threaded tips for industrial and frozen-food inquiries. Both entries use grounded junctions and offer Type K or E calibration. These are manufacturer reference configurations, not HeatThermo stock or food-contact approvals.',
  ],
  {
    anchor: 'food-probe-tip-thread-and-sensing-depth',
    drawing: {
      src: '/assets/heatthermo-food-probe-tip-thread-and-sensing-depth.webp', width: 2304, height: 1776,
      alt: 'Food thermocouple tip reference comparing Omega 88311 penetration and 88312 threaded tips, with 1/4-20 pitch calculation and separate sensing-depth and cleaning-boundary checks',
      caption: '88311(*) and 88312(*) are different sensing-tip configurations; * selects Type K or E. The 88312 source tip callout is 1/4-20, giving a derived pitch of 25.4 ÷ 20 = 1.27 mm. Tip profiles and thread marks are schematic; no cone dimensions, thread class or junction setback is supplied by this illustration.',
    },
    table: [
      ['Omega Tee-style reference', 'Sensing-tip field', 'Source construction / input choice'],
      ['88311(*)', 'Penetration tip', '304 stainless steel; grounded junction; Type K or E'],
      ['88312(*)', 'Threaded tip, 1/4-20', '304 stainless steel; grounded junction; Type K or E'],
    ],
    tableNote: 'The 1/4-20 callout identifies the sensing-tip thread; it does not establish a pressure-sealed mounting fitting, thread class, seal face or tightening torque. Its 20 threads per inch give a derived pitch of 1.27 mm. Obtain the selected tip drawing, junction position and product-contact profile. Locate the measuring junction at the required point in the food: catalog stem length is not a prescribed insertion depth, and the tip end need not be the junction reference. State product thickness, permitted insertion force, actual response-test conditions and how placement is repeated. A 304 stainless steel field does not establish the complete assembly’s hygienic finish, food-contact compliance or resistance to the specified cleaning process. Mark the wet exposure at the stem, handle, transition, cable and plug and request the relevant material and cleaning evidence.',
    links: [
      ['Read the manufacturer’s Tee-handle family overview', 'https://www.dwyeromega.com/en-us/heavy-duty-t-handle-penetration-thermocouple-probe/p/88312-SPECIAL-TC-PROBE'],
      ['Review the broader needle-probe geometry', '/thermocouples/needle-probes/'],
      ['Define a response test with the actual medium and insertion', '/guides/grounded-vs-ungrounded-thermocouples/#compare-junction-response-time'],
      ['Specify wet exposure for each probe section', '/thermocouples/waterproof/#waterproof-probe-m12-and-wet-boundary'],
    ],
  },
];

const waterproofM12BoundaryReference = [
  'Waterproof Probe Reference: Connector Rating and Whole-Assembly Wet Exposure',
  [
    'Page A-153 of the ',
    ['Omega M12M molded-connector datasheet', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/M12molded.pdf'],
    ' labels the molded M12 connector IP67 and gives a connector temperature range of −50 to 90°C. It separately lists probe diameters, lengths, thermocouple type and sheath material. Keep those fields separate when specifying the wetted parts of an assembly. These are manufacturer examples, not ingress or temperature ratings for HeatThermo probes.',
  ],
  {
    anchor: 'waterproof-probe-m12-and-wet-boundary',
    drawing: {
      src: '/assets/heatthermo-waterproof-probe-m12-and-wet-boundary.webp', width: 2304, height: 1776,
      alt: 'Waterproof thermocouple reference comparing M12M imperial and metric probe dimensions and separating the sheath, IP67 molded connector and mating-cable wet-exposure requirements',
      caption: 'M12MJSS-18-U-6 lists a 1/8 in diameter and 6 in probe length; M12MJSS-M3-U-250 lists 3 mm and 250 mm. Both are Type J, 304 stainless steel, ungrounded examples. The functional map separates the source connector’s IP67 and −50 to 90°C fields from the exposure qualification of the sheath, joint and mating cable.',
    },
    table: [
      ['Omega source order example', 'Nominal sheath diameter / probe length', 'Source type, material and junction'],
      ['M12MJSS-18-U-6', '1/8 in / 6 in; exact conversions 3.175 mm / 152.4 mm', 'Type J; 304 stainless steel; ungrounded'],
      ['M12MJSS-M3-U-250', '3 mm / 250 mm', 'Type J; 304 stainless steel; ungrounded'],
    ],
    tableNote: 'M12 identifies the connector format and does not specify a 12 mm sensing sheath. The imperial and metric entries are different geometries; the conversions add no tolerances and do not prove interchangeability. In this sheet, IP67 applies to the molded M12 connector, and −50 to 90°C is the connector temperature range. Neither field supplies the complete assembly’s continuous-immersion depth and duration, hot-washdown conditions, fluid compatibility or pressure qualification. Mark the highest liquid line and splash or cleaning zones. Obtain requirements and evidence for each exposed joint, the selected mating plug/cable, connection state and sealing arrangement. Include fluid, depth, duration, local temperatures, pressure, movement and cleaning chemicals. The datasheet fields alone do not qualify an uncapped connector or another assembly for the intended wet service.',
    links: [
      ['Read the manufacturer’s M12M overview', 'https://www.dwyeromega.com/en-us/thermocouple-probes-with-molded-m12-connector/p/M12molded'],
      ['Check how the probe mounts and where its sensing point lies', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
      ['Match thermocouple input and wiring convention', '/guides/thermocouple-wire-color-code/'],
      ['Compare food-probe tip and cleaning boundaries', '/thermocouples/needle-probes/food/#food-probe-tip-thread-and-sensing-depth'],
    ],
  },
];

const exposedJunctionCodeTransitionReference = [
  'Exposed Junction Reference: Calibration Code, Junction Suffix and Transition Temperature',
  [
    'The Standard Dimensions table and junction drawings on page 1 of the ',
    ['Omega JMTSS datasheet', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/JMTSS.pdf'],
    ' distinguish E exposed, G grounded and U ungrounded junctions independently of thermocouple calibration. The entries below use the Type K KMTSS-040(*)-6 row and its explicitly listed suffix options. They are reference configurations, not HeatThermo model or response-time ratings.',
  ],
  {
    anchor: 'exposed-junction-type-code-and-transition',
    drawing: {
      src: '/assets/heatthermo-exposed-junction-type-code-and-transition.webp', width: 2304, height: 1776,
      alt: 'Rigid exposed-junction thermocouple reference showing E, G and U junction schematics, Type K KMTSS model-code fields and a separate molded-transition temperature check',
      caption: 'Functional junction schematics show an exposed bead, a junction connected to the sheath, and an isolated junction inside a closed tip. KMTSS-040E-6 uses Type K calibration and an E exposed-junction suffix. The two line colors distinguish conductor legs only; they are not a wiring-color convention. Bead, wire, sheath-wall and projection dimensions remain unspecified.',
    },
    table: [
      ['Configuration from Omega’s Type K row', 'Junction suffix', 'Shared nominal sheath fields'],
      ['KMTSS-040E-6', 'E = exposed', '304 stainless steel; 0.040 in OD; 6 in source probe length'],
      ['KMTSS-040G-6', 'G = grounded', '304 stainless steel; 0.040 in OD; 6 in source probe length'],
      ['KMTSS-040U-6', 'U = ungrounded', '304 stainless steel; 0.040 in OD; 6 in source probe length'],
    ],
    tableNote: 'For these rows, 0.040 in converts exactly to 1.016 mm and 6 in to 152.4 mm, without adding tolerances or defining installed insertion. The E suffix identifies an exposed junction; it does not change the instrument input from Type K to Type E. The source rates the molded transition to 260°C, which does not establish the allowed temperature at every part of the exposed bead, sheath, lead and complete installation. A molded transition does not enclose the exposed bead or supply an ingress or process-pressure rating. For a rigid mounted air or gas probe, obtain bead and wire dimensions, unsupported length, mounting reference and sensing location. Define composition, flow, contamination, vibration, abrasion, electrical contact and thermal-radiation conditions. Check the response under the intended step and flow/contact conditions; these source rows supply no universal response time or pressure-sealed mounting geometry.',
    links: [
      ['Read the manufacturer’s transition-probe overview', 'https://www.dwyeromega.com/en-us/thermocouple-probes-with-lead-wire-molded-mini-transition/p/JMTSS'],
      ['Compare junction construction and response-test conditions', '/guides/grounded-vs-ungrounded-thermocouples/#compare-junction-response-time'],
      ['Separate a fine-wire test assembly from a rigid probe mount', '/thermocouples/fine-wire/#fine-wire-thermocouple-conductor-clearance'],
      ['Specify the actual sensing and mounting references', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const copperWaterWettedMaterialReference = [
  'Copper Water Heater Reference: Sheath, Plug and Water Service Are Separate Fields',
  [
    'Pages 11-15 and 11-16 of the ',
    ['Tempco Screw Plug Immersion Heaters catalog', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/ScrewPlugHtrCatalogPages.pdf'],
    ' list the following 3 kW, 240 V, three-phase examples. The clean-water entry has a copper sheath and brass plug; the deionized/demineralized-water entry uses 316 stainless steel for both. They also have different screw plug sizes. These are manufacturer reference assemblies, not HeatThermo stock, fluid approvals or interchangeable replacements.',
  ],
  {
    anchor: 'copper-water-heater-wetted-materials',
    drawing: {
      src: '/assets/heatthermo-copper-water-heater-wetted-materials.webp', width: 2304, height: 1776,
      alt: 'Copper immersion water heater reference comparing TSP01881 copper sheath and brass plug with a 316 stainless steel water-service assembly, plus complete wetted-material and chemistry checks',
      caption: 'TSP01881 is listed for clean water with a copper sheath and brass 2 in NPT plug. TSP01823 is listed for deionized/demineralized water with a 316 stainless steel sheath and 316 stainless 2½ in NPT plug. Both source families list 60 W/in²; equal nominal loading does not establish material compatibility.',
    },
    table: [
      ['Tempco 3 kW / 240 V / three-phase example', 'Source service label', 'Sheath / screw plug'],
      ['TSP01881', 'Clean water', 'Copper / brass, 2 in NPT'],
      ['TSP01823', 'Deionized or demineralized water', '316 stainless steel / 316 stainless steel, 2½ in NPT'],
    ],
    tableNote: '“Copper-sheathed” does not mean that the plug, seal and every wetted component are copper. The service labels above are catalog application fields, not purity thresholds, potable-water certification or a universal rule approving or rejecting copper for every water condition. Page 11-3 discusses chemistry, temperature, aeration and velocity as material-selection factors. Identify the actual water source, treatment, additives, cleaning chemicals, temperature, flow and deposits. Review the sheath, fitting, seal and nearby wetted metals as an assembly, then obtain a fluid-specific material and operating review. Match the port, sealing arrangement, heated span, minimum water level and removal clearance separately; equal kW or nominal loading does not establish fit or qualified service.',
    links: [
      ['Specify sheath material against the actual working medium', '/guides/choose-a-heating-element/#specify-the-sheath-material-for-the-working-medium'],
      ['Separate surface-loading calculations from water compatibility', '/heating-elements/immersion-heaters/low-watt-density-water/#low-watt-density-water-heater-active-area'],
      ['Check screw plug installation dimensions and records', '/heating-elements/immersion-heaters/screw-plug/#model-verification'],
      ['Compare equal electrical ratings with different replacement interfaces', '#copper-heater-equal-load-and-replacement-fit'],
    ],
  },
];

const copperEqualLoadReplacementCheck = [
  'Copper Heater Replacement: Equal Electrical Ratings Do Not Establish Fit',
  [
    'Pages 11-15 and 11-16 of the ',
    ['Tempco screw plug catalog', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/ScrewPlugHtrCatalogPages.pdf'],
    ', list TSP01881 and TSP01823 at 3 kW, 240 V, three phase. The immersed-length fields, screw plugs and wetted materials differ. The calculation below separates a nominal electrical comparison from the mechanical and fluid-service review.',
  ], {
    anchor: 'copper-heater-equal-load-and-replacement-fit',
    answer: 'The two cited assemblies have the same 3 kW / 240 V / three-phase fields, but TSP01881 uses a 2 in NPT brass plug and copper sheath, while TSP01823 uses a 2½ in NPT screw plug and sheath both made from 316 stainless steel. Their catalog immersed lengths are 8⅛ and 7⅝ in. Equal electrical ratings therefore do not identify an interchangeable replacement.',
    table: [
      ['Replacement check', 'Source field or independent calculation'],
      ['Nominal electrical comparison', 'Assume a balanced 3 kW resistive load at 240 V line-to-line with power factor 1. Calculated line current is 3,000 / (√3 × 240) ≈ 7.22 A for either nominal load. This is not a measured cold or operating current, a cable-size selection or proof of mechanical interchangeability.'],
      ['TSP01881 catalog assembly', 'Clean-water label; copper sheath and brass 2 in NPT screw plug; immersed length 8⅛ in, printed as 206 mm. Confirm actual water chemistry, mounting position and the selected drawing.'],
      ['TSP01823 catalog assembly', 'Deionized/demineralized-water label; 316 stainless steel sheath and 316 stainless steel 2½ in NPT screw plug; immersed length 7⅝ in, printed as 194 mm. This is a different nominal port, not an interchangeable 2 in connection.'],
      ['Compare catalog lengths without inventing a tolerance', '8⅛ − 7⅝ = ½ in = 12.7 mm. The printed metric-column difference is 206 − 194 = 12 mm because those individual labels are rounded. Neither subtraction establishes the actual installed tip clearance or a manufacturing tolerance; the catalog dimension sketch has a separate immersed-length tolerance note. Obtain the selected assembly drawing and its limits.'],
      ['Check the seated assembly and fluid conditions', 'Match the complete thread and seal, installed reference face, actual immersed reach, first heated point, minimum liquid level and removal path. Verify the sheath, plug, seals and other wetted parts against operating and cleaning chemistry. A water-service label supplies no universal purity threshold or potable-water certification.'],
    ],
    tableNote: 'The manufacturer part numbers and dimensional fields remain third-party reference data, not HeatThermo stock or manufacturing dimensions. The current calculation is an explicitly assumed balanced resistive case. Compare actual nameplate, wiring and supply conditions separately. Do not use equal kW, calculated current, catalog loading or a rounded length difference as evidence that the tank connection, active span or fluid approval matches.',
    links: [
      ['Retain the original wetted-material and water-service comparison', '#copper-water-heater-wetted-materials'],
      ['Measure the installed port datum and first heated point', '/heating-elements/immersion-heaters/screw-plug/#screw-plug-heater-insertion'],
    ],
  },
];

const waterLoadingActiveAreaReference = [
  'Water Heater Surface Loading: Compare Active Area at the Same Power',
  [
    'The ',
    ['Tempco Screw Plug Immersion Heaters catalog', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/ScrewPlugHtrCatalogPages.pdf'],
    ' lists TSP01881 in a 60 W/in² clean-water family on p. 11-15 and TSP01787 in a 48 W/in² process-water family on p. 11-14. Both selected entries are 3 kW, 240 V, three phase. They use different sheath and plug materials. The comparison below calculates area from the nominal power and loading fields; it is not a controlled test of scaling or life.',
  ],
  {
    anchor: 'low-watt-density-water-heater-active-area',
    drawing: {
      src: '/assets/heatthermo-low-watt-density-water-heater-active-area.webp', width: 2304, height: 1776,
      alt: 'Low watt density water heater calculation comparing 3000 W at 60 and 48 W/in2, giving 50 and 62.5 in2 of active area and a 25 percent increase in required heated surface',
      caption: 'Area = power ÷ nominal surface loading. The displayed 3000 W fields imply 50 in² at 60 W/in² and 62.5 in² at 48 W/in². The latter is 25% more active surface. Bar lengths compare these calculated areas, not tube shapes, installation lengths or manufacturing dimensions.',
    },
    table: [
      ['Tempco source reference', 'Rated total power / nominal source loading', 'Calculated area implied by those fields'],
      ['TSP01881, clean-water family', '3000 W / 60 W/in²', '3000 ÷ 60 = 50 in²'],
      ['TSP01787, process-water family', '3000 W / 48 W/in²', '3000 ÷ 48 = 62.5 in²'],
    ],
    tableNote: '62.5 ÷ 50 = 1.25, so the lower-loading case needs 25% more active area at this power. These results are calculated from displayed nominal fields, not measured areas or tolerances. For round tubing, use the actual outside circumference and active centerline length, including active bends and excluding cold ends. Sum the active surfaces of the assembly and check independently powered zones. Axial insertion length, fold count and tank volume do not supply active area by themselves. TSP01881 uses a copper sheath/brass plug; TSP01787 uses an Incoloy 800 sheath/304 stainless steel plug. Their different constructions and service labels prevent treating the pair as evidence of a fixed life improvement, scale reduction, heat-up-time or energy saving. Neither 48 nor 60 W/in² is a universal allowable value for every water heater. Review chemistry, temperature, flow, deposits, minimum coverage and qualified sheath limits for the selected design.',
    links: [
      ['Calculate tubular loading from diameter and active centerline length', '/guides/heating-element-watt-density/#tubular-watt-density-examples'],
      ['Check water-service and wetted-material fields separately', '/heating-elements/immersion-heaters/copper/#copper-water-heater-wetted-materials'],
      ['Check the active span at the lowest liquid level', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
      ['Compare loading reduction with the active-area increase', '#water-heater-loading-percent-and-active-area'],
    ],
  },
];

const waterLoadingPercentageCheck = [
  'Water Heater Loading: A 20% Reduction Requires 25% More Active Area at the Same Power',
  [
    'The 3 kW / 60 W/in² and 3 kW / 48 W/in² fields in the ',
    ['Tempco screw plug catalog, pp. 11-15 and 11-14', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/ScrewPlugHtrCatalogPages.pdf'],
    ', are the source inputs already compared on this page. The percentages below use different denominators: loading changes relative to the original 60 W/in², while required area changes relative to the original 50 in². Keep the original power fixed for this arithmetic.',
  ], {
    anchor: 'water-heater-loading-percent-and-active-area',
    answer: 'At the same 3,000 W, reducing nominal loading from 60 to 48 W/in² is a 20% loading reduction. Required active area changes from 50 to 62.5 in², which is a 25% increase. These are reciprocal comparisons, not conflicting percentages, and they do not establish an energy saving or an allowable loading for every water condition.',
    table: [
      ['Independent comparison', 'Calculation and interpretation'],
      ['Change in nominal surface loading', '(60 − 48) / 60 = 0.20, or a 20% reduction relative to the original loading. The new value is 0.80 times the original; the total power in this comparison stays 3,000 W.'],
      ['Area at each displayed loading', 'Area = power / loading. At 60 W/in²: 3,000 / 60 = 50 in². At 48 W/in²: 3,000 / 48 = 62.5 in². These are areas implied by nominal catalog fields, not measured manufacturing areas.'],
      ['Change in required active area', '(62.5 − 50) / 50 = 0.25, or 25% more area. Equivalently, at fixed power, 1 / 0.80 = 1.25 times the original area. A 20% loading reduction therefore does not mean only 20% more active area.'],
      ['Keep area separate from installed length', 'Using 1 in² = 6.4516 cm², the calculated areas are 322.58 and 403.225 cm². Obtain actual tube outside diameters and active centerline lengths, including active bends and excluding cold ends. These areas do not determine the axial insertion length or folded bundle envelope by themselves.'],
      ['What this comparison cannot establish', 'Both nominal power fields remain 3 kW. The source examples also differ in materials and water-service labels. These calculations alone do not demonstrate a fixed energy saving, heat-up-time change, scale reduction or longer life. Review chemistry, temperature, circulation, deposits, actual surface loading, tank fit and minimum liquid cover for the selected heater.'],
    ],
    tableNote: 'The source examples are TSP01881 in the clean-water family and TSP01787 in the process-water family. Their nominal fields support the stated arithmetic, not a controlled performance test or HeatThermo manufacturing specification. Neither 48 nor 60 W/in² is adopted here as a universal allowable value. Confirm the actual assembly drawing, material and operating conditions before selecting the design.',
    links: [
      ['Retain the source models and original 50 / 62.5 in² comparison', '#low-watt-density-water-heater-active-area'],
      ['Calculate actual tubular surface area from the active centerline', '/guides/heating-element-watt-density/#tubular-watt-density-examples'],
    ],
  },
];

const immersionThermostatContactLoadReference = [
  'Immersion Thermostat Reference: Contact Rating Depends on Voltage',
  [
    'The electrical table on page 11-6 of the ',
    ['Tempco Screw Plug Immersion Heaters catalog', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/ScrewPlugHtrCatalogPages.pdf'],
    ' lists TST-110-102 as Style B DPST, with a 60–250°F adjustment range and different AC current fields by voltage. The source describes normally closed contacts that open on temperature rise. These thermostat fields do not qualify a complete heater, control panel or protective shutdown function.',
  ],
  {
    anchor: 'immersion-thermostat-contact-rating-and-load',
    answer: 'Use the contact-rating column for the actual supply voltage. For two separate 6,000 W single-phase resistive heaters, each rated at its stated voltage, current is 25 A at 240 V and 12.5 A at 480 V. Against the cited TST-110-102 fields, the first is within the 30 A current field only; the second exceeds the 10 A field. This is not one heater moved between supplies, and the current comparison does not qualify the complete control or protective system.',
    drawing: {
      src: '/assets/heatthermo-immersion-thermostat-contact-rating-and-load.webp', width: 2304, height: 1776,
      alt: 'Immersion heater thermostat comparison showing TST-110-102 contact fields of 30 A at 240 Vac and 10 A at 480 Vac against two separately rated 6 kW single-phase load examples',
      caption: 'Two separate planning examples use heaters each rated 6000 W at its own stated single-phase voltage. Their rated currents are 25 A at 240 V and 12.5 A at 480 V. Compare with the source’s 30 A and 10 A contact fields respectively. This is not one heater transferred between supplies. The lower map is functional and supplies no terminal wiring or protective-circuit qualification.',
    },
    table: [
      ['TST-110-102 source AC voltage column', 'Published contact current field', 'Separate 6000 W single-phase resistive-load example'],
      ['240 Vac', '30 A', '6000 ÷ 240 = 25 A; within this current field only'],
      ['480 Vac', '10 A', '6000 ÷ 480 = 12.5 A; exceeds the listed current field'],
    ],
    tableNote: 'I = P ÷ V here applies to separately rated single-phase resistive loads; use the actual phase, circuit arrangement, voltage and nameplate for another heater. A lower calculated current at a higher voltage does not justify carrying a different voltage column’s contact rating across. Do not add two DPST poles to claim twice the current capacity or assume an AC field provides a DC rating. Page 11-7 shows separate power switching when voltage or line current exceeds thermostat ratings. Review the complete load category, contacts, switching device, wiring and cabinet conditions; a comparison within one current field is not complete circuit approval. Locate the bulb or thermowell and specify operating differential. The operating thermostat and its adjustment range do not establish low-level shutdown or an independent manual-reset high limit: the catalog describes a separate Style C high-limit arrangement on p. 11-8. Obtain the selected complete shutdown and reset design rather than assuming it is included.',
    links: [
      ['Locate the heater active span and control sensor at minimum liquid level', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
      ['Review bulb, thermowell and capillary fit separately', '/temperature-controls/capillary-thermostats/#capillary-thermostat-bulb-pocket-fit'],
      ['Specify the complete temperature-limit trip and reset function', '/temperature-controls/temperature-limit-controllers/#temperature-limit-trip-and-reset'],
    ],
  },
];

const formedThermocoupleLengthReference = [
  'Formed Thermocouple Route: Centerline Length Is Different from Endpoint Offsets',
  [
    'Pages 6, 8 and 13 of the ',
    ['WIKA TC40 data sheet TE 65.40, February 2026', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6540_en_co.pdf'],
    ' distinguish the bendable MI sheath from restricted tip and transition sections and discuss the installation sweep of angled probes. The numeric route below is an independent geometry example for a drawing review, not a WIKA part dimension or a HeatThermo forming capability.',
  ],
  {
    anchor: 'formed-thermocouple-centerline-and-developed-length',
    drawing: {
      src: '/assets/heatthermo-formed-thermocouple-centerline-and-developed-length.webp', width: 2304, height: 1776,
      alt: 'Formed sheathed thermocouple centerline example with 40 and 30 mm straight sections, a 90 degree R20 arc, 101.42 mm developed length and separate 60 by 50 mm endpoint offsets',
      caption: 'Illustrative centerline geometry: 40 mm straight, a 90° arc at R = 20 mm, and 30 mm straight. Arc length is π × 20 ÷ 2 ≈ 31.42 mm, giving about 101.42 mm developed route length. The 60 × 50 mm values are centerline endpoint offsets, not outside-envelope or manufacturing dimensions. No sheath diameter or approved forming radius is assigned.',
    },
    table: [
      ['Illustrative route field', 'Definition', 'Worked value'],
      ['Straight sections', 'Lengths between the chosen endpoint and arc tangencies', '40 + 30 = 70 mm'],
      ['90° arc', 'Centerline radius × angle in radians', '20 × π/2 ≈ 31.42 mm'],
      ['Developed route length', 'Both straight sections plus the centerline arc', '40 + 31.42 + 30 ≈ 101.42 mm'],
      ['Centerline endpoint offsets', 'Horizontal 40 + 20; vertical 20 + 30', '60 × 50 mm'],
    ],
    tableNote: 'Define whether a bend radius is measured to the centerline, inside or outside of the sheath; confirm the selected manufacturer’s convention and permitted bend zone. This example explicitly uses a centerline radius. Endpoint offsets alone do not determine developed length, and they do not define the outside envelope. Include actual sheath diameter, tip and transition sections, fitting projections, tolerances, supports and insertion/removal movement. The TC40 guidance excludes its probe tip and transition sleeve from the bend statement; the transition must remain outside the process, must not be bent and must not carry a compression fitting. Page 8 does not recommend a fixed threaded connection for angled probes because screwing one in requires a wide sweeping movement. Resolve the mount and installation sequence on the actual drawing. Neither R20 nor this length calculation establishes an approved forming limit or repeated-flex life.',
    links: [
      ['Review the parent MI probe’s source-specific bend and transition restrictions', '/thermocouples/mineral-insulated/#mi-thermocouple-bend-and-transition-reference'],
      ['Specify the mounting and actual sensing point together', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
      ['Check the straight sheath and insertion required at a compression fitting', '/thermocouples/threaded-probes/compression-fitting/'],
    ],
  },
];

const highWireModelInsulationReference = [
  'High-Temperature Thermocouple Wire: Material Headline and Model Limit Are Different',
  [
    'The ',
    ['Omega high-temperature wire datasheet DS-XC-XS-XT-XL-WIRE v1 1125', 'https://assets.dwyeromega.com/spec/OE_DS-XC-XS-XT-XL-WIRE.pdf'],
    ' lists Nextel 312 insulation material up to 1200°C, while its Type K order table gives lower, gauge-specific Max Temp fields. XC is standard braid and XT tight braid. Use the selected order row rather than transferring the insulation-material headline to every conductor and cable construction. These are manufacturer references, not HeatThermo wire ratings.',
  ],
  {
    anchor: 'high-temperature-wire-model-and-insulation-limit',
    drawing: {
      src: '/assets/heatthermo-high-temperature-wire-model-and-insulation-limit.webp', width: 2304, height: 1776,
      alt: 'High temperature Type K thermocouple wire reference comparing XC 14, 20 and 24 AWG model temperature fields and separating the Nextel 312 material headline from XC and XT wire limits',
      caption: 'Nextel 312 Type K entries list XC-K-14-(*) at 1090°C, XC-K-20-(*) at 980°C and XC-K-24-(*) at 870°C. XT-K-20-(*) also lists 980°C. The source’s 1200°C insulation-material headline is a separate field. * selects spool length under the source ordering convention.',
    },
    table: [
      ['Omega Type K order pattern', 'Nextel 312 construction / gauge', 'Source model-table Max Temp'],
      ['XC-K-14-(*)', 'Standard braid / 14 AWG', '1090°C'],
      ['XC-K-20-(*)', 'Standard braid / 20 AWG', '980°C'],
      ['XT-K-20-(*)', 'Tight braid / 20 AWG', '980°C'],
      ['XC-K-24-(*)', 'Standard braid / 24 AWG', '870°C'],
    ],
    tableNote: 'These are the source’s Max Temp fields, not a universal continuous-life qualification for every atmosphere and installation. The table shows that the tight 20 AWG braid does not raise the listed temperature above the corresponding standard braid. Specify thermocouple calibration, sensing or extension role, conductor construction and gauge, insulation layers and any protective overbraid. Give sustained and peak temperatures, peak duration, motion, abrasion, moisture and chemical exposure along the route. The source does not recommend unprotected use in abrasive environments and identifies Inconel overbraid or a thermowell as protective options. Verify each selected termination’s local limits separately. Material temperature alone does not establish extension-grade tolerance, waterproofing, terminal capability, complete probe range or response performance.',
    links: [
      ['Read the manufacturer’s high-temperature wire overview', 'https://www.dwyeromega.com/en-us/nextel-or-silica-insulated-thermocouple-duplex-wire/p/XC-XS-XT-XL-WIRE'],
      ['Review insulation along the actual wire route', '/guides/thermocouple-wire-color-code/#thermocouple-wire-insulation-types'],
      ['Separate sensing wire, extension-grade wire and compensating cable', '/guides/thermocouple-wire-color-code/#extension-wire-and-compensating-cable'],
      ['Specify bare sensing-wire geometry when insulation is absent', '/thermocouples/fine-wire/bare-wire/#bare-wire-thermocouple-diameter-and-loop-length'],
    ],
  },
];

const bareWireDiameterLoopReference = [
  'Bare-Wire Thermocouple Reference: Wire Diameter, Bead and Loop Length',
  [
    'Page A-17 of the ',
    ['Omega Unsheathed Fine Gage Thermocouples datasheet', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/IRCO_CHAL_P13R_P10R.pdf'],
    ' lists CHAL Type K bare-wire elements by conductor diameter. Its base-metal ordering notes describe a 300 mm nominal length as a 600 mm nominal loop. This convention must be distinguished from the total wire in both legs and from the finished junction/support geometry. The entries are manufacturer examples, not HeatThermo stocked elements or manufacturing tolerances.',
  ],
  {
    anchor: 'bare-wire-thermocouple-diameter-and-loop-length',
    drawing: {
      src: '/assets/heatthermo-bare-wire-thermocouple-diameter-and-loop-length.webp', width: 2304, height: 1776,
      alt: 'Bare wire Type K thermocouple reference comparing CHAL 0.005, 0.010 and 0.020 in conductor diameters with separate bead dimensions and nominal per-leg versus total-loop length',
      caption: 'CHAL-005, CHAL-010 and CHAL-020 identify source nominal wire diameters of 0.005, 0.010 and 0.020 in. Circles compare conductor diameters, not weld beads. The lower sketch illustrates the source’s nominal length convention: two 300 mm legs make a 600 mm wire loop. It does not define a bead diameter, unsupported span or installed clearance; line color is not a wiring-color instruction.',
    },
    table: [
      ['Omega CHAL Type K element', 'Source nominal conductor diameter'],
      ['CHAL-005', '0.005 in'],
      ['CHAL-010', '0.010 in'],
      ['CHAL-020', '0.020 in'],
    ],
    tableNote: 'Retain the order’s specified units and tolerances. The original metric and inch labels are nominal, not exact dimensional equivalents for a fit acceptance. The base-metal order convention above must also be confirmed on the selected drawing; do not substitute the combined loop length for one leg or mix it with another calibration family’s convention. Dimension each conductor, the finished welded bead, junction-to-first-support span, spacing and tail lengths separately. Give insulating support material and geometry, atmosphere, cycling, vibration, contamination and nearby conductive surfaces. The source notes Special Limits of Error wire for its base-metal elements at the stated size threshold; wire grade does not establish the finished bead’s response or the installed system’s accuracy. Obtain alloy/grade evidence and the required inspection or calibration, and verify the actual assembled measurement conditions.',
    links: [
      ['Read the manufacturer’s unsheathed-element overview', 'https://www.dwyeromega.com/en-us/fine-gage-bare-wire-thermocouple-elements-j-k-t-e-n-r-s/p/IRCO-CHAL-P13R-P10R'],
      ['Compare fine-wire assemblies with insulated leads', '/thermocouples/fine-wire/#fine-wire-thermocouple-conductor-clearance'],
      ['Define the sensing point and supports in the probe drawing', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
      ['Decide which part of the measurement chain to check', '/guides/temperature-sensor-calibration/#decide-which-part-of-the-measurement-chain-to-check'],
    ],
  },
];

const infraredCalibrationTargetReference = [
  'Infrared Thermocouple Selection: Calibrated Band, Target and Working Distance',
  [
    'The ',
    ['Omega OS36 datasheet, pages J-47 and J-48', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/OS36.pdf'],
    ' separates the base OS36 sensor’s range-code calibration bands from the receiving instrument’s thermocouple input range. It also qualifies accuracy by target emissivity and distance. These manufacturer examples help review a noncontact measurement; they are not HeatThermo sensor ratings or evidence of accuracy on an untested process surface.',
  ],
  {
    anchor: 'infrared-thermocouple-calibration-band-and-target',
    answer: 'Select an infrared thermocouple by its calibrated temperature band and installed optical conditions, not only the receiving instrument’s Type K range. Omega’s cited OS36 chart gives 10–49 °C for OS36-K-80F and 25–80 °C for OS36-K-140F in the 2% accuracy band. An independent 60 °C test point is outside the 80F band and inside the 140F band; band inclusion alone does not approve the measurement. For the base OS36, the source qualifies accuracy for target emissivity 0.8–1.0 and distances up to 12.7 mm, with a 60° field of view. It states accuracy as ±2% of nominal range using a blackbody source, separately from ±1% of reading repeatability. Retain those definitions, verify the output curve and reference compensation, and compare the actual target against an appropriate reference.',
    drawing: {
      src: '/assets/heatthermo-infrared-thermocouple-calibration-band-and-target.webp', width: 2304, height: 1776,
      alt: 'Infrared thermocouple OS36 Type K calibration bands for 80F and 140F range codes, with separate 60 degree field of view, 12.7 mm qualified distance and target emissivity conditions',
      caption: 'The source OS36-K-(*) ordering pattern selects a range code: OS36-K-80F corresponds to 10–49°C and OS36-K-140F to 25–80°C in its 2% accuracy range chart. For the cited base OS36, the source specifies 60° field of view, accuracy conditions for target distances up to 12.7 mm and target emissivity 0.8–1.0. The band plot uses one temperature scale; it is not a spot-size or mechanical drawing.',
    },
    table: [
      ['Omega configuration', 'Output / range code', 'Published 2% band'],
      ['OS36-K-80F', 'Type K-compatible output / 80F code', '10–49°C (50–120°F)'],
      ['OS36-K-140F', 'Type K-compatible output / 140F code', '25–80°C (80–180°F)'],
    ],
    tableNote: 'The accuracy statement is ±2% of nominal range with a blackbody source; repeatability is separately ±1% of reading. Do not substitute one denominator for the other or infer an absolute temperature error without the applicable definition. The range code does not mean a fixed target temperature, and the readout’s full Type K range does not extend the sensor’s calibrated band. A 60° field of view alone does not establish a precise spot diameter or accuracy at a longer distance. Retain the selected optic’s target-size and distance specification, surface emissivity, alignment and background reflection. The stated emissivity range does not by itself establish a user-adjustable emissivity function. Include any window, dust or steam in the optical review. The same datasheet separates operating body ambient of −18–85°C from a 27–93°C temperature-compensation statement; do not treat those as the same field. Confirm the actual output curve, polarity and reference compensation with the receiving instrument, then compare the installed target against an appropriate reference. Conditions for the base OS36 must not be transferred to OS36-2, -5 or -10 variants.',
    links: [
      ['Compare a handheld optical spot chart', '/temperature-sensors/handheld-infrared-pyrometers/#fluke-62-max-spot-chart-reference'],
      ['Read the manufacturer’s base OS36 product overview', 'https://www.dwyeromega.com/en-us/stainless-steel-housing-ir-sensor-with-thermocouple-outputs/p/OS36'],
      ['Define repeatable targets and comparison conditions', '/guides/temperature-sensor-calibration/#compare-readings-at-stable-test-points'],
      ['Review spot size and the target at the installed distance', '/glossary/#infrared-spot-size'],
    ],
  },
];

const referenceReadoutProbeAccuracyReference = [
  'Reference Thermometer Accuracy: Readout Only, Probe Pair and Actual Comparison',
  [
    'The ',
    ['Fluke 1524 product specifications', 'https://www.fluke.com/en-us/product/calibration-tools/temperature-calibrators/fluke-calibration-1524'],
    ' label PRT equivalent temperature accuracy as “Readout only.” The ',
    ['1524 brochure 260112a-en, pages 3–4', 'https://media.fluke.com/8ecd1e55-2824-4780-966a-b3fb0179b018_original%20file.pdf'],
    ' separately lists selected readout/probe combinations. Comparing the PRT fields at the same temperatures shows why the readout specification must not be used as the complete reference-system specification. These are published manufacturer accuracy examples, not HeatThermo ratings or accreditation.',
  ],
  {
    anchor: 'reference-thermometer-readout-and-probe-accuracy',
    answer: 'Specify the reference probe and readout as an identified combination at the required test points. For Fluke 1524 PRT operation, the published readout-only accuracy is ±0.015 °C at 0 °C and ±0.019 °C at 100 °C. The cited 1524 with 5615-6 PRT combination instead lists ±0.021 °C and ±0.028 °C at those points, including readout accuracy, probe calibration and probe drift. Retain the brochure’s 13–33 °C ambient condition for best accuracy. Neither the readout-only figure nor the named combination figure is the uncertainty of a particular bath comparison. Review the actual identifiers, calibration results and corrections, drift, immersion, source stability and uniformity, and the procedure’s acceptance requirements. Do not subtract the published accuracy bounds to invent a probe uncertainty.',
    drawing: {
      src: '/assets/heatthermo-reference-thermometer-readout-and-probe-accuracy.webp', width: 2304, height: 1776,
      alt: 'Reference thermometer accuracy comparison at 0 and 100 degrees Celsius showing Fluke 1524 PRT readout-only specifications versus the 1524 and 5615-6 probe combination and separate calibration setup effects',
      caption: 'At 0°C the published 1524 PRT readout-only field is ±0.015°C, while the 1524 + 5615-6 PRT combination is ±0.021°C. At 100°C they are ±0.019°C and ±0.028°C respectively. The combination footnote includes readout accuracy, probe calibration and probe drift. The brochure states 13–33°C ambient for best accuracy. These are accuracy specifications, not the uncertainty of a particular calibration comparison.',
    },
    table: [
      ['Fluke configuration', 'At 0 °C', 'At 100 °C'],
      ['1524 PRT equivalent temperature accuracy, readout only', '±0.015°C', '±0.019°C'],
      ['1524 with 5615-6 PRT, selected readout/probe combination', '±0.021°C', '±0.028°C'],
    ],
    tableNote: 'Keep the probe type and curve, point, readout configuration and environmental conditions with each field. The separate ±0.002°C thermistor readout-only value at 0°C is not the PRT combination accuracy. A published combination specification is also not a standard uncertainty, expanded certificate uncertainty or the uncertainty of the complete comparison. Do not subtract the readout-only bound from the combination bound, or apply root-sum-square to those bounds, to invent a probe uncertainty. Review the actual probe/readout identifiers, applicable calibration data and corrections, drift, immersion and ambient conditions. Include source stability, working-zone uniformity, loading and the test arrangement in the comparison’s uncertainty evaluation. Apply the selected manufacturer’s full conditions outside the best-accuracy ambient band. Obtain the required documentation for the actual configuration rather than assigning a manufacturer’s best-case headline or certificate scope to every probe.',
    links: [
      ['Check bath access before choosing a probe holder', '/temperature-controls/calibration-baths/#calibration-bath-opening-and-holder-passage'],
      ['Specify the reference, source and uncertainty required by the comparison', '/guides/temperature-sensor-calibration/#calibration-reference-and-source'],
      ['Review dry-block working depth and insert fit', '/temperature-controls/dry-block-calibrators/#dry-block-calibrator-model-comparison'],
      ['Review a liquid bath’s working zone and probe support', '/temperature-controls/calibration-baths/#calibration-bath-model-comparison'],
    ],
  },
];

const limitRelayResetTimerReference = [
  'Temperature Limit Controller: Relay Contacts, Reset Mode and Input Fault Timer',
  [
    'The ',
    ['Omega CN7400 datasheet', 'https://assets.dwyeromega.com/pdf/process-control-and-monitoring-devices/controllers/pid-controllers/CN7400.pdf'],
    ' distinguishes the CN7430 and CN7434 relay configurations. The ',
    ['M4442 manual, version 11/14/07, internal pages 16–18', 'https://assets.dwyeromega.com/manuals/process-control-and-monitoring-devices/controllers/pid-controllers/M4442.pdf'],
    ' separately defines output action, reset and input-fault timing. Use this example to specify the events the complete heater shutdown circuit must handle. It does not establish HeatThermo controller ratings, equipment approval or the suitability of a particular safety function.',
  ],
  {
    anchor: 'temperature-limit-relay-reset-and-fault-timer',
    answer: 'Specify the complete heater shutdown and restart sequence, not only a normally open or normally closed contact. Omega CN7430 and CN7434 have different relay arrangements, while the manual separately configures output state, reset and power-restoration behavior. Its InPt input-fault timer is OFF or 0.1–540.0 minutes. Independently converting 0.1 minute gives 6 seconds; this is neither a recommended delay nor the total time to remove heater power. The timer acts on a fault recognized by the controller. Verify detection, output action, the external cutoff device and the actual heater state through trip, power return, reset and restart.',
    drawing: {
      src: '/assets/heatthermo-temperature-limit-relay-reset-and-fault-timer.webp', width: 2304, height: 1776,
      alt: 'Temperature limit controller reference comparing CN7430 NO and CN7434 NO plus NC relays, separate automatic and manual reset settings and input fault timing in minutes before verified heater cutoff',
      caption: 'CN7430 lists a single normally open relay; CN7434 lists normally open and normally closed relays. The source rates SPST contacts at 3 A resistive or 1.5 A inductive at 240 Vac. S1St, S1rE and S1Pi are separate settings for output state, reset and power interruption. InPt is OFF or 0.1–540.0 minutes; 0.1 minute equals 6 seconds. That conversion is neither a recommended delay nor the total time to remove heater power. The graphic is a functional review, not a terminal wiring diagram.',
    },
    table: [
      ['Source field', 'Published example', 'What the equipment review must establish'],
      ['CN7430 / CN7434 hardware', 'Single NO / NO + NC relays; 3 A resistive or 1.5 A inductive at 240 Vac', 'The selected output, receiving cutoff device and actual load rating'],
      ['S1St output state', 'Eng energizes at setpoint; dEng de-energizes at setpoint', 'Required NO/NC state under the selected high/low limit logic'],
      ['S1rE and S1Pi', 'OnOf automatic reset through SP1d / HoLd manual acknowledgement; power-restoration behavior set separately', 'Reset conditions, power return and whether a separate restart is required'],
      ['InPt input fault timer', 'OFF or 0.1–540.0 minutes; outputs forced de-energized after the timer started by a recognized input fault', 'Detected fault types, configured delay, output state and measured heater cutoff response'],
    ],
    tableNote: 'Normally open or normally closed describes the relay contact hardware, not the complete trip function. With S1St Eng, the manual says NO closes and NC opens at setpoint; with dEng, NO opens and NC closes. Review that setting together with high/low action and the approved equipment circuit. S1rE OnOf resets automatically when the process returns through SP1d; HoLd requires manual acknowledgement. The selected S1Pi setting separately controls power-restoration behavior, so reset mode alone does not define what happens after a supply interruption. InPt starts for an input fault recognized by this controller and forces outputs de-energized after the selected time. OFF disables this timer’s action, not necessarily every other protection function. A physical thermocouple short can still produce a plausible temperature and may not be recognized as a fault. Verify the applicable open, short and out-of-range detection cases on the selected model. The 0.1 × 60 = 6 seconds example excludes detection and external cutoff response. Neither a controller output indication nor reset acknowledgement proves the actual heater power state; verify the complete shutdown, power-restoration, reset and restart sequence against the equipment requirements.',
    links: [
      ['Define which sensor, input and cutoff function the test covers', '/guides/temperature-sensor-calibration/#decide-which-part-of-the-measurement-chain-to-check'],
      ['Provide the heater control-panel drawing and event requirements', '/temperature-controls/heater-control-panels/'],
      ['Separate routine PID control from the specified limit function', '/temperature-controls/pid/'],
    ],
  },
];

const rtdLowSupplyLoopBudgetReference = [
  'RTD Transmitter Loop Budget: Why a 20 mA Check Can Miss the Higher-Current Condition',
  [
    'Page 4 of ',
    ['WIKA TE 15.01, March 2025', 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-transmitters/ds_te1501_en_co.pdf'],
    ' uses R_A ≤ (U_B − 8 V) / 0.0215 A for the T15 load budget. Page 7 of ',
    ['WIKA TE 38.01, January 2025', 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-transmitters/ds_te3801_en_co.pdf'],
    ' gives R_A ≤ (U_B − 10.5 V) / 0.022 A for the T38 with-HART load budget. These model-specific formulas show why supply voltage, load and the higher output-current condition must be reviewed together. The following is a calculation example, not a HeatThermo transmitter rating or a tested installation.',
  ],
  {
    anchor: 'rtd-transmitter-low-supply-loop-budget',
    answer: 'Check the RTD transmitter loop at the lowest supply voltage and the higher output-current condition in the selected model’s load formula. WIKA’s cited T15 formula uses 21.5 mA and an 8 V requirement; its T38 with-HART formula uses 22 mA and 10.5 V. In the independent 18 V, 350 Ω example with no other voltage drops, 20 mA leaves 11.000 V at the transmitter, but 22 mA leaves only 10.300 V, below the T38 formula’s requirement. A normal span-end check therefore misses that shortfall. These are loop currents, not RTD sensor excitation currents; verify the actual variant, fault setting and complete circuit.',
    drawing: {
      src: '/assets/heatthermo-rtd-transmitter-low-supply-loop-budget.webp', width: 2304, height: 1776,
      alt: 'RTD transmitter loop budget at 18 V and 350 ohms comparing WIKA T15 and T38 load-formula currents and showing why the T38 20 mA voltage check does not cover its 22 mA condition',
      caption: 'With 18 V supply, 350 Ω total series resistance and no other fixed voltage drops, 21.5 mA leaves 10.475 V at the transmitter and 22 mA leaves 10.300 V. Compare those values with the respective source-formula requirements of 8 V for T15 and 10.5 V for T38. At 20 mA the same loop leaves 11.000 V, so that check alone would miss the T38’s 22 mA load-budget shortfall. These are loop-current values, not RTD sensor excitation currents.',
    },
    table: [
      ['Example current', 'Voltage left', 'Formula check'],
      ['T15 at 21.5 mA', '18 − 0.0215 × 350 = 10.475 V', 'Above the formula’s 8 V requirement'],
      ['T38 at 22 mA', '18 − 0.022 × 350 = 10.300 V', 'Below the formula’s 10.5 V requirement'],
      ['T38 checked only at 20 mA', '18 − 0.020 × 350 = 11.000 V', 'Above 10.5 V here; does not establish the 22 mA condition'],
    ],
    tableNote: 'Use the lowest available loop-supply voltage and all series loads, including receiver resistance and wiring. Account separately for fixed or current-dependent voltage drops in barriers, isolators and other devices; the illustration assumes none beyond the stated resistance. The T38 source allows an upscale setting from 21 to 22 mA, while its load formula uses 22 mA. Confirm the selected unit’s configured fault output, permitted simulation current and communication conditions rather than designing only at the normal 20 mA endpoint. Do not transfer a supply/load allowance between models or between standard and hazardous-area variants. Meeting one voltage inequality does not establish accuracy, communication, protection or the complete loop’s operation. Verify the installed sensor input and the transmitter/receiver output at the relevant span and fault conditions.',
    links: [
      ['Compare source RTD input wiring, excitation and loop-load fields', '#rtd-transmitter-wiring-and-loop-load'],
      ['Use the existing five-point RTD and loop-current check', '#rtd-loop-test-points'],
      ['Record the transmitter and receiving-instrument checks separately', '/guides/temperature-sensor-calibration/#verify-a-transmitter-or-controller-input'],
      ['Check resistance-source excitation across the test span', '/temperature-controls/rtd-calibrators/#rtd-calibrator-span-and-excitation-current'],
    ],
  },
];

const typeSInputOutputReference = [
  'Type S and Type R: Similar Alloy Families, Different Instrument Inputs',
  [
    ['NIST Monograph 175', 'https://doi.org/10.6028/NIST.MONO.175'],
    ' identifies the nominal Type S positive leg as platinum–10% rhodium and the Type R positive leg as platinum–13% rhodium, with high-purity platinum negative legs. Its separate ITS-90 tables give different nominal voltages at the same temperature. Keep the thermocouple type, instrument input and reference-junction treatment together when specifying or replacing a Type S furnace probe.',
  ],
  {
    anchor: 'type-s-type-r-input-and-output-reference',
    drawing: {
      src: '/assets/heatthermo-type-s-type-r-input-and-output-reference.webp', width: 2304, height: 1776,
      alt: 'Type S versus Type R thermocouple input reference showing nominal 10 and 13 percent rhodium positive-leg alloys and different 9.587 and 10.506 mV outputs at 1000 C with a 0 C reference',
      caption: 'At a 1000°C sensing junction and 0°C reference junction, NIST’s nominal Type S table gives 9.587 mV and Type R gives 10.506 mV. The difference between these rounded table values is 0.919 mV. The bars share one voltage scale. Alloy descriptions are nominal mass-percentage labels, not batch assay results; the figure is not a probe assembly or protection-tube drawing.',
    },
    table: [
      ['Thermocouple type', 'Nominal positive / negative leg', 'Nominal output at 1000°C / 0°C reference'],
      ['Type S', 'Platinum–10% rhodium / high-purity platinum', '9.587 mV'],
      ['Type R', 'Platinum–13% rhodium / high-purity platinum', '10.506 mV'],
    ],
    tableNote: 'The values are reference-function outputs under stated junction temperatures, not measurements of a production probe. Their 0.919 mV difference is neither an allowable error nor a temperature error. A receiving instrument must use the correct type-specific conversion and reference-junction treatment. Do not identify the type from appearance or an ordinary continuity/resistance check alone. Obtain the wire designation, polarity and applicable thermoelectric-grade or calibration documentation, then use the specified method to verify the input. Nominal alloy labels do not substitute for thermoelectric conformity. The NIST reference-function interval also does not define the service limit of the complete furnace assembly. Review the actual wire, protection tube, atmosphere and contamination exposure, unsupported length and orientation, peak-temperature duration, connection head and approved extension or compensating cable.',
    links: [
      ['Read the original NIST monograph: Table 1.1.1, B3.1.1 and B4.1.1', 'https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf'],
      ['Keep the existing Type S nominal output points with their reference condition', '#reference-output'],
      ['Compare the Type R and Type S application and wiring requirements', '/guides/thermocouple-types/#compare-type-r-and-type-s'],
    ],
  },
];

const extensionCopperTransitionReference = [
  'Thermocouple Extension-Wire Check: Record the Temperature at the Copper Transitions',
  [
    'The Type K reference table in ',
    ['NIST Monograph 175, Table B7.1.1, page B148', 'https://doi.org/10.6028/NIST.MONO.175'],
    ' gives nominal output relative to a 0°C reference junction. An uncompensated DC millivolt meter instead reads the difference between the sensing-junction and actual reference-end contributions. The ideal circuit below uses a Type K sensing-grade junction and approved matching wiring, with both transitions to the meter’s copper leads at the same known temperature. It is not a cable-grade acceptance test.',
  ],
  {
    anchor: 'extension-wire-copper-transition-reference',
    drawing: {
      src: '/assets/heatthermo-extension-wire-copper-transition-reference.webp', width: 2304, height: 1776,
      alt: 'Thermocouple extension wiring reference showing a 100 C Type K sensing junction, isothermal copper transitions and uncompensated millivolt outputs for 0, 25 and 50 C terminal temperatures',
      caption: 'For an ideal matching Type K circuit, V_meter = E_K(100°C) − E_K(T_ref). The nominal 100°C contribution is 4.096 mV; E_K(25°C) is 1.000 mV and E_K(50°C) is 2.023 mV. The expected uncompensated readings are therefore 4.096 mV, 3.096 mV and 2.073 mV at the three stated reference-end temperatures. Values use the table’s 0.001 mV precision. Lines are functional paths, not a cable color-code or dimensional specification.',
    },
    table: [
      ['Both copper transitions at', 'Reference-end contribution E_K(T_ref)', 'DC millivolt meter, no CJC applied'],
      ['0°C', '0.000 mV', '4.096 − 0.000 = 4.096 mV'],
      ['25°C', '1.000 mV', '4.096 − 1.000 = 3.096 mV'],
      ['50°C', '2.023 mV', '4.096 − 2.023 = 2.073 mV'],
    ],
    tableNote: 'Record the actual temperature at the electrical transitions, not just a general room-temperature estimate. Both polarity transitions to copper must be at the same known temperature for this simplified calculation. Keep the Type K sensing junction and the approved extension or compensating cable roles separate; an extension designation alone does not qualify a wire to form the sensing junction. The ideal matching-circuit calculation omits cable-grade tolerances, mismatched metals, non-isothermal junctions, leakage and noise. For a thermometer or transmitter that applies cold-junction compensation, follow its specified input and simulation method and avoid adding compensation twice. A nominal millivolt bench check can help investigate polarity and reference-end effects; it does not certify cable grade, insulation, moisture resistance or installed system accuracy. Verify the selected cable’s thermoelectric interval and the separate insulation and termination limits.',
    links: [
      ['Read the original NIST Type K reference table', 'https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf'],
      ['Compare the existing Type K, J, T, E and N bench-check values', '#wire-millivolt-check'],
      ['Match extension and compensating grades to the circuit', '/guides/thermocouple-wire-color-code/#extension-wire-and-compensating-cable'],
    ],
  },
];

const typeEIntervalSensitivityReference = [
  'Type E Thermocouple Sensitivity: State the Temperature Interval',
  [
    'The Type E table in ',
    ['NIST Monograph 175, Table B5.1.1, page B62', 'https://doi.org/10.6028/NIST.MONO.175'],
    ' gives nominal output relative to a 0°C reference junction. The selected points below show that the average voltage change per degree differs between temperature intervals. Use the Type E reference function for conversion and evaluate the ordered tolerance and installed measurement separately.',
  ],
  {
    anchor: 'type-e-output-and-interval-sensitivity',
    drawing: {
      src: '/assets/heatthermo-type-e-output-and-interval-sensitivity.webp', width: 2304, height: 1776,
      alt: 'Type E thermocouple nominal outputs at 0, 100 and 200 C with a 0 C reference, comparing finite-interval mean sensitivities of 63.19 and 71.02 microvolts per degree',
      caption: 'At a 0°C reference junction, the NIST table lists E(0°C) = 0.000 mV, E(100°C) = 6.319 mV and E(200°C) = 13.421 mV. From these rounded table values, the mean voltage change is 63.19 µV/°C over 0–100°C and 71.02 µV/°C over 100–200°C. These finite-interval averages do not specify the local derivative at an arbitrary temperature or the accuracy of a finished probe.',
    },
    table: [
      ['Nominal Type E field', 'Value or calculation', 'Required condition or scope'],
      ['Output at 100°C', '6.319 mV', '0°C reference junction'],
      ['Output at 200°C', '13.421 mV', '0°C reference junction'],
      ['Mean change over 0–100°C', '(6.319 − 0.000) / 100 × 1000 = 63.19 µV/°C', 'Finite-interval mean from table values'],
      ['Mean change over 100–200°C', '(13.421 − 6.319) / 100 × 1000 = 71.02 µV/°C', 'Finite-interval mean from table values'],
    ],
    tableNote: 'Keep the temperature interval and reference-junction conditions with a sensitivity figure. A finite difference between two tabulated points is not the pointwise Seebeck coefficient dE/dT, and neither interval average is a universal conversion factor for the full Type E span. Use the applicable reference function and the instrument’s specified reference-junction treatment. A relatively large nominal voltage change does not by itself establish probe tolerance, instrument accuracy, usable resolution or installed uncertainty. Review the ordered class and its temperature interval, calibration data where required, extension wiring, reference-junction effects, drift and installation. The NIST values describe a nominal reference relationship; they are not HeatThermo production-test results or an assembled probe service rating.',
    links: [
      ['Read the original NIST Type E reference table', 'https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf'],
      ['Keep the existing Type E output points with their reference condition', '#reference-output'],
      ['Review the ordered Type E tolerance class and interval', '#iec-thermocouple-tolerance'],
      ['Compare reference functions and probe service requirements', '/guides/thermocouple-types/#thermocouple-reference-intervals'],
    ],
  },
];

const calibratorReferenceJunctionAccuracyReference = [
  'Thermocouple Calibrator Source Accuracy: Include the Reference-Junction Condition',
  [
    'The ',
    ['Fluke 714B Users Manual, January 2014, internal pages 27–30', 'https://media.fluke.com/beab1716-14dd-40d8-977b-b10800c246d2_original%20file.pdf'],
    ' separates measurement and source accuracy columns, calibration periods and reference-junction conditions. For its Type K −100–400°C row, the one-year source limit is ±0.3°C with an external cold junction; the footnote says to add 0.2°C for the internal junction. Retain the complete condition when comparing instruments or writing a test plan.',
  ],
  {
    anchor: 'thermocouple-calibrator-reference-junction-accuracy',
    drawing: {
      src: '/assets/heatthermo-thermocouple-calibrator-reference-junction-accuracy.webp', width: 2304, height: 1776,
      alt: 'Fluke 714B Type K source accuracy reference showing the external-junction 0.3 C limit, internal-junction addition to 0.5 C and separate ambient, warm-up and one-year conditions',
      caption: 'For the cited 714B Type K source row at −100–400°C, the one-year external-reference-junction limit is ±0.3°C. Applying the manual’s 0.2°C internal-junction addition gives ±0.5°C. The specifications assume 18–28°C ambient and 5 minutes warm-up. This is the stated accuracy-limit addition, not an uncertainty combination or a probe-accuracy claim.',
    },
    table: [
      ['Cited 714B source condition', 'Type K −100–400°C, one-year column', 'How to retain the scope'],
      ['External reference-junction condition', '±0.3°C', 'Use the specified external-reference test arrangement'],
      ['With the stated internal-junction addition', '±(0.3 + 0.2) = ±0.5°C', 'Apply the manual’s addition rule'],
      ['Ambient and warm-up assumptions', '18–28°C; 5 minutes', 'Review additional terms outside the specified conditions'],
    ],
    tableNote: 'Use the accuracy row and function that match the intended source setpoint. The manual explicitly instructs an addition for the internal junction; root-sum-square would not implement that specification. Its footnote also excludes sensor inaccuracies. Do not present the source limit as the complete probe accuracy, the uncertainty on a calibration certificate, or a universal pass criterion for the device under test. Define whether the procedure sources thermocouple temperature or raw millivolts, how the receiving instrument treats its reference junction, and which leads, connectors and terminal temperatures are included. Follow the selected model’s specified arrangement; the reference footnote alone is not evidence of a user-selectable external-CJC menu. Evaluate the actual test uncertainty and apply the required acceptance limits and decision rule.',
    links: [
      ['Retain the existing 714B and 725 source/loop comparison', '#thermocouple-calibrator-type-k-comparison'],
      ['Define the transmitter or receiving-instrument test scope', '/guides/temperature-sensor-calibration/#verify-a-transmitter-or-controller-input'],
      ['Separate readout-only and probe-pair accuracy', '/temperature-sensors/digital-thermometers/reference/#reference-thermometer-readout-and-probe-accuracy'],
    ],
  },
];

const tanklessVoltageActivationReference = [
  'Tankless Water Heater Element Review: Voltage, Power Configuration and Activation Flow',
  [
    'The ',
    ['Stiebel Eltron DHC-E Trend & Plus technical specifications, revision 6.2025', 'https://www.stiebel-eltron-usa.com/sites/default/files/pdf/tech-specs-dhc-e-trend-plus.pdf'],
    ' list different complete-heater power fields for voltage and low/high configuration. The DHC-E 8/10-2 Plus example below helps identify what must accompany a replacement inquiry. These are ratings of the named complete appliance; they do not identify an interchangeable loose element, its internal circuits or HeatThermo ratings.',
  ],
  {
    anchor: 'tankless-heater-voltage-stage-and-activation-flow',
    drawing: {
      src: '/assets/heatthermo-tankless-heater-voltage-stage-and-activation-flow.webp', width: 2304, height: 1776,
      alt: 'Tankless water heater reference comparing DHC-E 8/10-2 Plus low and high power at 240 and 208 V, separating the family activation-flow threshold from outlet-temperature capacity and spare-element identification',
      caption: 'For DHC-E 8/10-2 Plus, the source lists low/high power of 7.2/9.6 kW at 240 V and 5.4/7.2 kW at 208 V. The cited family table separately states 1.0 L/min minimum water flow to activate the unit. Activation alone does not establish the flow that will meet a required outlet temperature, or a bare element’s allowable cooling flow.',
    },
    table: [
      ['DHC-E 8/10-2 Plus supply', 'Source low configuration', 'Source high configuration'],
      ['240 V', '7.2 kW', '9.6 kW'],
      ['208 V', '5.4 kW', '7.2 kW'],
    ],
    tableNote: 'Identify the actual equipment model, supply under load and approved power configuration. The family’s 1.0 L/min activation field is a complete-unit operating condition, not a guarantee of target outlet temperature or a general dry-fire/cooling limit for a loose element. The source sizing guide states that flow values shown for 240 V models apply with 240 V service. Review the appropriate voltage data, inlet-temperature range, required outlet temperature, flow and control/protection behavior together. For a spare element, obtain the original part identification, chamber and seal dimensions, active and cold lengths, terminals and internal circuit ratings. Do not infer a single element’s resistance, circuit allocation or interchangeability from the complete-heater series name or low/high power fields.',
    links: [
      ['Read the manufacturer’s DHC-E Plus product overview', 'https://www.stiebel-eltron-usa.com/products/dhc-e-plus-point-of-use-electric-tankless-water-heaters'],
      ['Retain the source sizing guide’s voltage and inlet-temperature conditions', 'https://www.stiebel-eltron-usa.com/sites/default/files/pdf/sizing-guide-dhc-e-trend-plus.pdf'],
      ['Distinguish flow-through duty from warm-up and holding loads', '/guides/immersion-heater-sizing/#distinguish-warm-up-holding-and-flow-through-loads'],
      ['Identify the rated circuit before evaluating element resistance', '/guides/heating-element-resistance/'],
      ['Compare the two configurations that both list 7.2 kW', '#tankless-heater-same-power-voltage-and-configuration'],
    ],
  },
];

const tanklessSamePowerConfigurationReference = [
  'Tankless Element Replacement: The Same kW Can Mean a Different Voltage and Configuration',
  [
    'Page 1 of the ',
    ['Stiebel Eltron DHC-E Trend & Plus technical specifications, revision 6.2025', 'https://www.stiebel-eltron-usa.com/sites/default/files/pdf/tech-specs-dhc-e-trend-plus.pdf'],
    ' lists 7.2 kW twice for the DHC-E 8/10-2 Plus: at 240 V in low configuration and at 208 V in high configuration. Retain the voltage, jumper position and current from the same complete-appliance column when reviewing a replacement request.',
  ],
  {
    anchor: 'tankless-heater-same-power-voltage-and-configuration',
    answer: 'A 7.2 kW label alone does not identify the replacement element. For the cited DHC-E 8/10-2 Plus complete appliance, 7.2 kW corresponds to 240 V with jumper position 1 (low), listed at 30 A, or 208 V with jumper position 2 (high), listed at 34.6 A. Obtain the original part number and the approved circuit and chamber drawings. These complete-unit fields do not specify a loose element’s resistance, internal connections or interchangeability.',
    table: [
      ['Same-power field or replacement check', 'Keep the complete configuration attached'],
      ['7.2 kW at 240 V', 'DHC-E 8/10-2 Plus, jumper position 1 (low); the source lists 30 A. The 240 V high configuration is separately listed at 9.6 kW.'],
      ['7.2 kW at 208 V', 'The same named appliance, jumper position 2 (high); the source lists 34.6 A. The 208 V low configuration is separately listed at 5.4 kW.'],
      ['Use the matching current column', 'The appliance table identifies single-phase service. Its 30 A and 34.6 A fields belong to different voltage/configuration combinations even though both list 7.2 kW. They are not a cable size, protective-device selection or permission to change an installed unit’s configuration.'],
      ['Keep activation separate from delivered temperature', 'The family table lists 1.0 L/min minimum flow to activate the unit. This is not the flow that will necessarily reach a chosen outlet temperature and is not a cooling or dry-fire limit for a loose replacement element. Review inlet temperature, required outlet temperature, actual flow and the correct voltage data together.'],
      ['Identify the actual spare element', 'Record the equipment model, original part number, drawing revision, supply and approved power configuration. Match chamber and seal dimensions, immersed and active lengths, terminals and voltage/watts per internal circuit using the original element documentation. Complete-appliance kW and current alone do not identify those fields.'],
    ],
    tableNote: 'All listed voltage, power, jumper-position and current fields are attributed complete-appliance data from the named source, not HeatThermo element ratings or measurements. No single element resistance or circuit allocation is inferred from them. Installation, switching, conductor and protective-device requirements must follow the selected equipment’s documentation and applicable requirements; this comparison does not authorize a voltage or configuration change.',
    links: [
      ['Retain the original voltage, low/high power and activation table', '#tankless-heater-voltage-stage-and-activation-flow'],
      ['Match the heat load to the required flow and temperature rise', '/guides/immersion-heater-sizing/#distinguish-warm-up-holding-and-flow-through-loads'],
    ],
  },
];

const dryBlockLengthClearanceReference = [
  'Dry-Block Insert Fit: Overall Length, Drilling Depth and Thermometer Diameter',
  [
    'Page 8 of ',
    ['WIKA CT 41.28, January 2026', 'https://www.wika.com/media/Data-sheets/Calibration/Portable-temperature-calibrators/ds_ct4128_en_co.pdf'],
    ' lists CTA9I-K inserts for CTD9100-COOL and CTD9100-165. It separates the insert’s external dimensions, drilling depth, thermometer-size field and bore diameter. Use these manufacturer fields to review the selected insert and probe geometry; they are not HeatThermo insert specifications or a complete immersion assessment.',
  ],
  {
    anchor: 'dry-block-insert-length-and-bore-clearance',
    drawing: {
      src: '/assets/heatthermo-dry-block-insert-length-and-bore-clearance.webp', width: 2304, height: 1776,
      alt: 'Dry-block CTA9I-K insert reference distinguishing 28 mm outside diameter, 150 mm insert length and 145 mm drilling depth, with nominal 6.5 mm bore versus 6.3 mm thermometer differences',
      caption: 'The cited drilled CTA9I-K insert has Ø28 mm outside diameter, 150 mm overall length and 145 mm drilling depth. Single-bore option –6– lists thermometers up to Ø6.3 mm and one Ø6.5 mm bore. At the stated 6.3 mm thermometer-size limit, the nominal diametral difference is 0.2 mm; an ideal concentric radial difference is 0.1 mm. These are arithmetic differences between nominal fields, not manufacturing tolerances or thermal-fit qualifications.',
    },
    table: [
      ['CTA9I-K source field', 'Published value', 'What to keep separate'],
      ['Insert outside dimensions', 'Ø28 mm × 150 mm', 'Bore diameter, drilling depth and usable sensing position'],
      ['Drilling depth', '145 mm', 'Overall insert length and the verified working zone'],
      ['Single-bore option –6–', 'Thermometers up to Ø6.3 mm; one Ø6.5 mm bore', 'Thermometer size and actual bore specification'],
      ['Nominal difference at Ø6.3 mm', '6.5 − 6.3 = 0.2 mm diametral; 0.1 mm ideal radial', 'Actual tolerances, alignment and temperature-dependent fit'],
    ],
    tableNote: 'Do not treat the overall 150 mm insert length as a guaranteed 150 mm probe immersion. The 145 mm drilling-depth field also does not locate the reference and test sensing regions or establish the loaded calibration working zone. The external length and drilling depth alone do not define bottom-wall thickness or drill-tip geometry. Confirm the actual order drawing, bore and probe tolerances, insertion obstructions, supports and thermal expansion. Check where each probe’s sensing region lies relative to its tip and whether both sensing regions can reach the verified zone. Neither the nominal 0.2 mm difference nor the 0.1 mm ideal radial value is a universal recommended gap or proof of heat-transfer performance.',
    links: [
      ['Retain the existing dry-block range and insert comparison', '#dry-block-calibrator-model-comparison'],
      ['Specify the reference, source and intended comparison conditions', '/guides/temperature-sensor-calibration/#calibration-reference-and-source'],
      ['Review reference-thermometer probe and readout scope', '/temperature-sensors/digital-thermometers/reference/#reference-thermometer-readout-and-probe-accuracy'],
    ],
  },
];

const bathOpeningHolderPassageReference = [
  'Calibration Bath Probe Holder: Check the Access Opening Before the Internal Well',
  [
    'Table 1 on internal page 4 of the ',
    ['Fluke 7102 Users Guide', 'https://media.fluke.com/710d4a5d-e77f-4568-8148-b10800c24057_original%20file.pdf'],
    ' lists a 64 mm diameter well, 139 mm well depth and a separate 48 mm diameter access opening. The entrance can therefore constrain a holder even when the internal well is large enough. The following Ø50 mm holder is an independent passage example, not a Fluke accessory or a HeatThermo fixture design.',
  ],
  {
    anchor: 'calibration-bath-opening-and-holder-passage',
    drawing: {
      src: '/assets/heatthermo-calibration-bath-opening-and-holder-passage.webp', width: 2304, height: 1776,
      alt: 'Calibration bath passage comparison showing the Fluke 7102 48 mm access opening and 64 mm internal well against an illustrative 50 mm rigid round holder that exceeds the opening',
      caption: 'A rigid Ø50 mm round holder has a nominal diameter 14 mm smaller than the Ø64 mm well but 2 mm larger than the Ø48 mm access opening. It therefore cannot pass straight through the stated opening as a complete rigid holder. The bars compare diameters on one scale; they do not depict a bath cross-section, shoulder depth, fixture thickness or fluid level.',
    },
    table: [
      ['Source field or example', 'Nominal dimension', 'Implication for the holder review'],
      ['7102 access opening', 'Ø48 mm', 'Check the complete insertion and withdrawal envelope here'],
      ['7102 internal well', 'Ø64 mm; 139 mm mechanical depth', 'Internal room does not establish entrance clearance or useful immersion'],
      ['Illustrative rigid round holder', 'Ø50 mm', '14 mm smaller than the well diameter; 2 mm larger than the opening'],
    ],
    tableNote: 'Check the actual access path, neck, fitted accessories, holder supports and tolerances, not only the internal well diameter. Confirm an approved installation arrangement rather than assuming the fixture can be forced through or the bath modified. The listed 139 mm mechanical depth does not by itself specify fluid height, available probe immersion or the working zone. Review the selected fluid and operating fill level, thermal expansion, probe displacement, holder thickness, sensing positions and space for circulation. Verify uniformity and stabilization with the intended holder and probe loading. A mechanical fit calculation does not establish bath performance or the uncertainty of the resulting comparison.',
    links: [
      ['Retain the existing calibration-bath range and probe-fit comparison', '#calibration-bath-model-comparison'],
      ['Compare the sensing regions under stable, repeatable conditions', '/guides/temperature-sensor-calibration/#compare-readings-at-stable-test-points'],
      ['Review dry-block insert length and bore fit as a separate fixture option', '/temperature-controls/dry-block-calibrators/#dry-block-insert-length-and-bore-clearance'],
    ],
  },
];

const rtdSpanExcitationReference = [
  'RTD Calibrator Compatibility: Check Excitation at Every Resistance Point',
  [
    'The Ohms Source table on internal page 29 of the ',
    ['Fluke 712B Users Manual, January 2014', 'https://media.fluke.com/b48e6a74-19c1-4faf-addf-b10800c24414_original%20file.pdf'],
    ' gives different excitation-current limits for different simulated resistance bands. A resistance-range or Pt1000 label alone does not establish compatibility across the complete test span. The example below uses nominal Pt1000 (385) points and an assumed continuous 0.60 mA from the instrument under test.',
  ],
  {
    anchor: 'rtd-calibrator-span-and-excitation-current',
    answer: 'Check the RTD calibrator’s source-current limits at every required resistance, using the excitation supplied by the instrument under test. The cited Fluke 712B Ohms Source table permits 0.05–0.8 mA at 400–1500 Ω and 0.05–0.4 mA at 1500–4000 Ω. In the independent nominal Pt1000 example, 100 °C is about 1385.1 Ω and 200 °C about 1758.6 Ω. An assumed continuous 0.60 mA is within the first point’s current band but exceeds the second point’s 0.4 mA maximum. This checks the stated excitation envelope only; verify the actual curve, mode, wiring, waveform and accuracy conditions separately.',
    drawing: {
      src: '/assets/heatthermo-rtd-calibrator-span-and-excitation-current.webp', width: 2304, height: 1776,
      alt: 'RTD calibrator span example comparing nominal Pt1000 1385.1 and 1758.6 ohm points with Fluke 712B resistance-source excitation bands, showing different compatibility at continuous 0.60 mA',
      caption: 'For the nominal IEC 60751 Pt1000 (385) example, 100°C corresponds to about 1385.1 Ω and 200°C to about 1758.6 Ω, rounded to 0.1 Ω. The cited 712B Ohms Source table permits 0.05–0.8 mA in the 400–1500 Ω band and 0.05–0.4 mA in the 1500–4000 Ω band. The same assumed 0.60 mA is within the first point’s current band and above the second point’s listed maximum. This evaluates the stated current envelope only.',
    },
    table: [
      ['Nominal Pt1000', 'Source current band', 'At 0.60 mA'],
      ['100°C → 1385.1 Ω', '400–1500 Ω: 0.05–0.8 mA', 'Within this listed current band'],
      ['200°C → 1758.6 Ω', '1500–4000 Ω: 0.05–0.4 mA', 'Exceeds the 0.4 mA maximum'],
    ],
    tableNote: 'The nominal positive-temperature values use R(t) = 1000 × [1 + 3.9083 × 10⁻³t − 5.775 × 10⁻⁷t²] Ω and are rounded to 0.1 Ω; t is in °C. Select the actual sensor curve and source mode at the receiving instrument. These are resistance-source compatibility checks, not a temperature-source accuracy specification or a complete probe calibration. Verify excitation at every required point, including switching or diagnostic behavior. The manual separately lists support for excitation pulses as short as 5 ms; that statement does not remove the current limits or qualify every PLC waveform. Confirm pulse shape, settling and connection requirements for the selected devices. Use the correct accuracy table, calibration documentation, test uncertainty and acceptance rule for the actual setup.',
    links: [
      ['Review the existing calibrator excitation comparison and five-point test', '#rtd-calibrator-excitation-comparison'],
      ['Retain the nominal RTD and loop-current points', '#rtd-loop-test-points'],
      ['Review the nominal IEC platinum resistance curve', '/guides/pt100-resistance-chart/'],
      ['Define and verify the receiving-instrument input', '/guides/temperature-sensor-calibration/#verify-a-transmitter-or-controller-input'],
      ['Keep the transmitter loop-current budget separate', '/temperature-controls/rtd-transmitters/#rtd-transmitter-low-supply-loop-budget'],
    ],
  },
];

const typeNCurveMismatchReference = [
  'Type N Replacement: Match the Input Curve Instead of Adding a Fixed Millivolt Shift',
  [
    ['NIST Monograph 175', 'https://doi.org/10.6028/NIST.MONO.175'],
    ' gives separate Type N and Type K reference functions. Their nominal outputs differ by different amounts at different temperatures, even when the reference junction is held at 0°C. Use the correct Type N conversion, approved wiring and reference-junction method when changing the probe type.',
  ],
  {
    anchor: 'type-n-type-k-millivolt-curve-mismatch',
    drawing: {
      src: '/assets/heatthermo-type-n-type-k-millivolt-curve-mismatch.webp', width: 2304, height: 1776,
      alt: 'Type N versus Type K nominal millivolt outputs at 0, 500 and 1000 C with a 0 C reference, showing why the changing voltage difference cannot be corrected by one constant millivolt shift',
      caption: 'At a 0°C reference junction, Type N gives 16.748 mV at 500°C and 36.256 mV at 1000°C; Type K gives 20.644 mV and 41.276 mV respectively. The K-minus-N differences are 3.896 mV and 5.020 mV. These are nominal millivolt differences, not temperature-error values, suggested controller trim settings or production-probe acceptance limits.',
    },
    table: [
      ['Sensing junction, 0°C reference', 'Nominal Type N / Type K output', 'K minus N'],
      ['0°C', '0.000 / 0.000 mV', '0.000 mV'],
      ['500°C', '16.748 / 20.644 mV', '3.896 mV'],
      ['1000°C', '36.256 / 41.276 mV', '5.020 mV'],
    ],
    tableNote: 'A constant millivolt correction cannot align both the 500°C and 1000°C nominal points because the required differences are unequal. Likewise, observing zero nominal output when both sensing and reference junctions are at 0°C does not identify the correct type-specific conversion. Confirm the receiving instrument’s Type N input, polarity and reference-junction treatment, along with the approved cable and connectors. Then verify more than one point over the intended span. The table alone does not calculate the temperature a misconfigured instrument would display, qualify a complete replacement assembly, or demonstrate a service-life or accuracy advantage. Review the sheath, junction, atmosphere, exposure duration, supports and transition temperatures separately.',
    links: [
      ['Read the original Type N and Type K NIST tables', 'https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf'],
      ['Retain the existing Type N nominal output points', '#reference-output'],
      ['Review Type N and Type K selection together', '/guides/thermocouple-types/#compare-type-n-and-type-k'],
      ['Specify the Type N sensing or extension-wire role', '/temperature-sensors/accessories/extension-wire/type-n/'],
    ],
  },
];

const adhesiveComponentLimitsReference = [
  'Self-Adhesive Thermocouple Limits: Keep the Bond, Sensor and Lead Ratings Separate',
  [
    'Page A-27 of the ',
    ['Omega SA1XL Surface Thermocouple datasheet', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/SA1XL.pdf'],
    ' assigns different temperature fields to the self-adhesive backing, cement-on sensor configuration and specified fiberglass lead wire. These manufacturer examples show why the highest component number must not be used as a complete self-adhesive assembly rating. They do not establish HeatThermo sensor ratings or the suitability of an unreviewed bond.',
  ],
  {
    anchor: 'self-adhesive-thermocouple-component-temperature-limits',
    drawing: {
      src: '/assets/heatthermo-self-adhesive-thermocouple-component-temperature-limits.webp', width: 2304, height: 1776,
      alt: 'SA1XL surface thermocouple reference separating 260 C self-adhesive backing, 315 C cement-on sensor conditions and 482 C specified fiberglass leads, with a separate mounting and local-temperature review',
      caption: 'The cited SA1XL sheet lists self-adhesive silicone-based backing rated to 260°C, the sensor rated to 315°C when used as a cement-on installation, and its specified 30 AWG fiberglass lead wire rated to 482°C. These fields apply to different components or configurations. They do not rate the adhesive patch assembly, connector or every bonding material to 482°C.',
    },
    table: [
      ['SA1XL source field', 'Published temperature field', 'Condition to retain'],
      ['Silicone-based self-adhesive backing', '260°C', 'Selected self-adhesive mounting configuration'],
      ['Sensor used as a cement-on installation', '315°C', 'Specified compatible cement and installation arrangement'],
      ['Specified 30 AWG fiberglass lead wire', '482°C', 'Lead-wire component field; check other local components separately'],
    ],
    tableNote: 'A lead-insulation rating does not raise the adhesive or finished assembly limit. The cement-on field also does not qualify arbitrary cement, substrate preparation or connectors. Identify the exact bonding material and approved procedure, local temperature at the patch and lead exit, and each connector or terminal limit. Include surface material, roughness and curvature, contamination, duration, thermal cycling and lead support. Verify contact retention, required response and calibration under the intended installation conditions. The source’s component fields alone do not establish continuous service life, a universal response time or complete-circuit performance.',
    links: [
      ['Read the manufacturer’s SA1XL overview', 'https://www.dwyeromega.com/en-us/self-adhesive-polyimide-fast-response-surface-thermocouples-highest-temp/p/SA1XL'],
      ['Locate the mounting and actual sensing point together', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
      ['Review alternative surface-contact retention methods', '/thermocouples/surface-mount/'],
    ],
  },
];

const infraredVoltagePowerReference = [
  'Infrared Heater Input Power: Keep the Rated Voltage with the Wattage',
  [
    'The ',
    ['Ceramicx FTE datasheet 26W30, page 1', 'https://www.ceramicx.com/download/18.3ba5bcad19ed4683e731b89/1784718340829/data_sheet_fte_26w30.pdf'],
    ' lists 230 V as standard and includes a 1000 W option. The calculation below uses that nominal configuration to illustrate a lower voltage across a fully powered resistive element. It is an independent constant-resistance example, not a measured I–V characteristic, a voltage-compatibility approval or HeatThermo heater performance.',
  ],
  {
    anchor: 'infrared-heater-rated-voltage-and-input-power',
    drawing: {
      src: '/assets/heatthermo-infrared-heater-rated-voltage-and-input-power.webp', width: 2304, height: 1776,
      alt: 'Infrared heater voltage example using a Ceramicx FTE 1000 W option at 230 V, calculating 52.9 ohms nominal operating-point resistance and about 818 W at 208 V under a constant-resistance assumption',
      caption: 'From 230 V and 1000 W, nominal operating-point resistance is R_nom = 230² / 1000 = 52.9 Ω. If the same effective resistance is assumed at 208 V rms across the fully powered element, input is 208² / 52.9 ≈ 817.84 W, or about 818 W. Actual temperature-dependent resistance and control behavior must be evaluated separately. The calculated 52.9 Ω is not a cold-resistance acceptance specification.',
    },
    table: [
      ['Source field or calculation', 'Value', 'Scope'],
      ['FTE standard voltage / selected power option', '230 V / 1000 W', 'Published manufacturer configuration fields'],
      ['Nominal operating-point resistance', '230² / 1000 = 52.9 Ω', 'Derived from rated voltage and power'],
      ['Illustrative 208 V input at the same resistance', '208² / 52.9 ≈ 818 W', 'Constant effective resistance; full-power resistive example'],
    ],
    tableNote: 'Use the voltage across the actual element circuit, not an unrelated line-to-line or upstream supply label. Review transformers, series/parallel connections and the power controller. The element’s effective resistance can change with temperature, so this example does not establish its actual lower-voltage current or power. Obtain the supplier’s cold-resistance tolerance and measurement temperature for acceptance, and measure the operating voltage, current and real power with suitable methods for the control waveform. Electrical input power also does not specify the heat absorbed by the workpiece. Review emitter and reflector geometry, working distance, material absorption, area, line speed or dwell time, and temperature distribution at the installed conditions.',
    links: [
      ['Read the manufacturer’s FTE overview', 'https://www.ceramicx.com/infrared-products/infrared-element/ceramic-element/ceramic-trough-element/full-trough-element-fte'],
      ['Calculate resistance for the specific rated heater circuit', '/guides/heating-element-resistance/#calculate-resistance-for-the-circuit-across-the-terminals'],
      ['Keep nominal and cold acceptance resistance separate', '/guides/heating-element-resistance/#cold-and-insulation-resistance'],
      ['Review emitter placement and the actual workpiece layout', '/guides/choose-a-heating-element/#review-surface-and-radiant-heating-layouts'],
    ],
  },
];

const surfaceMountEnvelopeReference = [
  'Surface-Mount Thermocouple Fit: Separate the Mounting Envelope, Bore and Probe Length',
  [
    'The ',
    ['WIKA TC50 data sheet TE 65.50, 02/2026, page 7', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6550_en_co.pdf'],
    ' lists different dimensions for the contact block and weld-on sheet. These mounting examples help identify what to measure on the equipment before ordering a surface probe. They are third-party reference configurations; the selected HeatThermo assembly requires its own approved drawing.',
  ],
  {
    anchor: 'surface-thermocouple-mount-envelope-and-bore',
    drawing: {
      src: '/assets/heatthermo-surface-thermocouple-mount-envelope-and-bore.webp', width: 2304, height: 1776,
      alt: 'Surface thermocouple mounting-envelope comparison based on WIKA TC50 dimensions, separating a 30 by 40 by 8 mm contact block and 6.5 mm bore from a 25 by 25 by 3 mm weld-on sheet and complete probe length',
      caption: 'TC50 source dimensions are B × L × H: the metal contact block is 30 × 40 × 8 mm with a 6.5 mm bore, and the weld-on sheet is 25 × 25 × 3.0 mm. The plan-view bounding rectangles use the same scale, with L horizontal and B vertical. No hole coordinates, sensing-junction position, lead exit or full assembly geometry is inferred.',
    },
    table: [
      ['Source mounting configuration', 'Published mounting fields', 'Separate drawing check'],
      ['Metal contact block with bore', 'B × L × H = 30 × 40 × 8 mm; bore d = 6.5 mm', 'Verify hole type and coordinates, seating face and available fastener access'],
      ['Weld-on sheet', 'B × L × H = 25 × 25 × 3.0 mm', 'Verify the approved attachment and actual contact and sensing positions'],
      ['Complete probe length A', 'Source directs the reader to the drawings on pages 8–9', 'Use the selected cable-end and formed-probe arrangement; the mount outline alone does not define A'],
    ],
    tableNote: 'A mounting-block size is not the sensing probe’s outside diameter. Likewise, a 6.5 mm bore field does not establish an M6 thread or locate a hole center. Give the available surface area and height, contact-face profile, fastener or attachment details, lead exit and space for replacement. Mark the real sensing point and the dimension references for complete length A on the approved assembly drawing. Confirm surface curvature, contact retention, local temperature, airflow and insulation for the installed measurement. The source mounting dimensions alone do not establish contact quality, measurement accuracy or HeatThermo production tolerances.',
    links: [
      ['Check surface contact, refitting and service access', '#surface-contact-and-service'],
      ['Match the mounting method to the intended sensing point', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
      ['Dimension an under-fastener washer thermocouple', '/thermocouples/surface-mount/bolt-on/washer/'],
    ],
  },
];

const lowDensityActualDiameterReference = [
  'Low Density Cartridge Heater Fit: Use Actual Diameter Limits, Not the Nominal Size Label',
  [
    'The ',
    ['Tempco Low-Density Cartridge Heaters catalog, pages 2-35 and 2-36', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/LowDensityCartridgeCatalogPages.pdf'],
    ' identifies its nominal 1/2 in group with a listed actual diameter of 0.496 in. The dimensional table on page 2-35, Rev. 4 (02-2022), assigns ±0.002 in diameter tolerance to this group. Model LDC00097 is one catalog example: 3 in sheath length, 150 W and 120 V. This identifies a source configuration, not a HeatThermo stock model or an approved replacement fit.',
  ],
  {
    anchor: 'low-density-cartridge-nominal-and-actual-diameter',
    answer: 'The nominal 1/2 in label is not a 0.500 in actual heater body. The cited Tempco group lists 0.496 in ±0.002 in, giving body limits of 0.494–0.498 in. With the existing independently assumed exact 0.500 in bore, the total diametral clearance is 0.002–0.006 in, or 0.0508–0.1524 mm by exact conversion. These are cold arithmetic limits without bore tolerance or shape errors, not a per-side gap, recommended bore or verified hot fit.',
    drawing: {
      src: '/assets/heatthermo-low-density-cartridge-nominal-and-actual-diameter.webp', width: 2304, height: 1776,
      alt: 'Low density cartridge heater diameter reference separating nominal half-inch size from a listed 0.496 inch body and plus-or-minus 0.002 inch tolerance, with calculated diametral clearance bounds for an assumed exact 0.500 inch bore',
      caption: 'Source diameter 0.496 in ±0.002 in gives derived body limits of 0.494–0.498 in. With an independently assumed exact 0.500 in bore, minimum, nominal and maximum diametral clearances are 0.002, 0.004 and 0.006 in respectively. The bore is an illustration, not a universal recommended hole size. All tolerance calculations retain inches instead of mixing rounded metric labels.',
    },
    table: [
      ['Source field or independent calculation', 'Value', 'Meaning for replacement fit'],
      ['Nominal diameter designation', '1/2 in', 'Size label; do not substitute 0.500 in as the actual body diameter'],
      ['Listed actual diameter and tolerance', '0.496 in ±0.002 in', 'Derived heater body range: 0.494–0.498 in'],
      ['Source part example LDC00097', '3 in sheath length; 150 W; 120 V', 'Sheath length is not a statement of active heated length'],
      ['Assumed exact bore / calculated diametral clearance', '0.500 in / 0.002–0.006 in', 'Bore minus heater diameter; nominal difference 0.004 in'],
      ['Independent conversion of the inch-limit example', 'Body: 0.494–0.498 in = 12.5476–12.6492 mm; diametral clearance: 0.002–0.006 in = 0.0508–0.1524 mm', 'Exact conversions of the stated inch limits, not extra manufacturing precision or new tolerances. The assumed bore remains exact 0.500 in (12.7000 mm); an actual bore requires its own limits and measurement conditions.'],
    ],
    tableNote: 'The smallest diametral clearance uses the largest heater: 0.500 − 0.498 = 0.002 in. The largest uses the smallest heater: 0.500 − 0.494 = 0.006 in. This example excludes bore tolerance and shape errors and does not specify hot clearance. For an actual bore range, minimum diametral clearance uses the smallest bore minus the largest heater; maximum uses the largest bore minus the smallest heater. Measure clean components at a common stated temperature and review roundness, straightness, finish, tool material and thermal expansion. Confirm active-length and cold-end locations, operating loading, retention and removal space on the approved heater and tool drawings before selecting a fit.',
    links: [
      ['Keep the existing active-surface loading calculation', '#low-density-cartridge-heater-loading'],
      ['Check cartridge installation and bore fit', '/guides/choose-a-heating-element/#cartridge-heater-installation'],
      ['Measure a stuck cartridge replacement and withdrawal path', '/guides/choose-a-heating-element/#stuck-cartridge-heater-replacement'],
    ],
  },
];

const platingProtectorServiceReference = [
  'Plating Tank Heater Protection: Separate Solution Service Limits, Trip Data and Liquid Level',
  [
    'The Type of Protector table in the ',
    ['Process Technology 3HX data sheet DS_3HX_05212021, page 2', 'https://www.processtechnology.com/wp-content/uploads/2024/05/3hx-datasheet-2022-0521.pdf'],
    ' groups P1 under replaceable fuse and P8 and P3 under resettable fuse. Each temperature field says “solutions up to.” Those fields describe solution-service selections; they are not stated trip or reset temperatures. Keep the exact device behavior and the installed liquid-level requirements as separate verification items.',
  ],
  {
    anchor: 'plating-heater-protector-service-limit-and-liquid-level',
    answer: 'The cited 3HX table lists P1 for solutions up to 190°F, P8 up to 210°F and P3 up to 250°F. These are solution-service fields, not stated trip or reset temperatures. The option codes also supply no minimum liquid-level dimension. Obtain the selected device’s operating data and the actual heated-span, liquid-level and power-cutoff requirements separately.',
    drawing: {
      src: '/assets/heatthermo-plating-heater-protector-service-limit-and-liquid-level.webp', width: 2304, height: 1776,
      alt: 'Plating tank heater protector reference distinguishing the 3HX P1 190 F, P8 210 F and P3 250 F solution-service fields from separately required trip and reset data, approved minimum liquid level and power-cutoff verification',
      caption: 'The 3HX table lists P1 (standard) for solutions up to 190°F, P8 up to 210°F and P3 up to 250°F. These source service fields do not specify operating trip thresholds. The reference sheet supplies no numeric minimum liquid level or hot/cold-zone lengths; obtain the selected assembly’s approved installation and protection data.',
    },
    table: [
      ['3HX source protector option', 'Source wording / group', 'What still requires confirmation'],
      ['P1 (standard)', 'Solutions up to 190°F; replaceable fuse', 'Actual protector operating conditions and replacement procedure'],
      ['P8', 'Solutions up to 210°F; resettable fuse', 'Actual trip, reset and restart behavior for the selected device'],
      ['P3', 'Solutions up to 250°F; resettable fuse', 'Actual trip, reset and restart behavior for the selected device'],
      ['Installed minimum liquid level', 'No numeric level is established by these option fields', 'Approved heated-span and liquid-level drawing, detector arrangement and power-cutoff test'],
    ],
    tableNote: 'A bath-temperature service field is not a measurement of the protector’s trip point. Obtain the actual protector identification, sensing location, operating and reset conditions, permitted restart procedure and functional-test requirements. Separately mark the entire energized heated section, cold sections and lowest allowed liquid level in the installed orientation. Include normal level changes, agitation, rack movement, tank lining and deposit buildup. Review the low-level detection and power-cutoff path and the required over-temperature protection, then test them using the approved procedure. A protector code alone does not prove adequate liquid cover or protection against dry operation. Review chemical compatibility for the full bath and cleaning formulation. The cited third-party options do not establish HeatThermo heater ratings or protective-device performance.',
    links: [
      ['Read the manufacturer’s 3HX overview', 'https://www.processtechnology.com/products/electric-immersion-heaters/3hx-ptfe-heater/'],
      ['Verify active surface loading and minimum submergence', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
      ['Review the PTFE heater’s chemistry and installation information', '/heating-elements/immersion-heaters/ptfe/'],
      ['Plan the heater control and protective functions', '/temperature-controls/heater-control-panels/'],
    ],
  },
];
const heaterPanelContactorCategoryReference = [
  'Heater Panel Load Schedule: Distinguish Contactor Load Ratings from Coil Voltage',
  [
    'Page 1 of the ',
    ['Schneider Electric LC1D09BD product data sheet', 'https://www.se.com/us/en/product/download-pdf/LC1D09BD/'],
    ' lists 9 A for AC-3 motor duty and 25 A for AC-1 duty, each at power-circuit voltages up to 440 V AC and the stated temperature condition below 60°C. Its separate control-circuit field is 24 V DC. This third-party example shows why a heater panel inquiry needs the load category, circuit conditions and coil supply rather than one headline current number.',
  ],
  {
    anchor: 'heater-panel-contactor-load-category-and-coil',
    answer: 'Read the contactor’s utilization category, operating conditions and coil supply separately when specifying a heater panel. Schneider Electric lists LC1D09BD at 9 A for AC-3 and 25 A for AC-1, with both cited rows applying up to 440 V AC and below 60 °C; the coil is 24 V DC. An independent ideal 4,000 W, 230 V single-phase resistive load draws about 17.39 A. That calculation does not approve a contactor or panel. Review the applicable duty, current through each pole and supply path, simultaneous loads and cabinet conditions. Three 25 A poles do not establish a 75 A panel rating.',
    drawing: {
      src: '/assets/heatthermo-heater-panel-contactor-load-category-and-coil.webp', width: 2304, height: 1776,
      alt: 'Heater control panel reference separating LC1D09BD 9 A AC-3 and 25 A AC-1 power-circuit ratings from the 24 V DC coil, with an independent 4000 W at 230 V single-phase resistive-load current calculation',
      caption: 'The LC1D09BD source sheet lists different operational currents by utilization category: AC-3 at 9 A and AC-1 at 25 A, with both cited rows stating ≤440 V AC and temperature below 60°C. The coil field is 24 V DC. Independently, an ideal single-phase resistive 4000 W load fully energized at 230 V draws 4000 / 230 ≈ 17.39 A. This is a load calculation, not an approved contactor wiring arrangement or panel rating.',
    },
    table: [
      ['Source field or independent calculation', 'Value', 'Retain this condition'],
      ['LC1D09BD AC-3 operational current', '9 A', 'Power circuit ≤440 V AC; source temperature condition below 60°C'],
      ['LC1D09BD AC-1 operational current', '25 A', 'Power circuit ≤440 V AC; source temperature condition below 60°C'],
      ['LC1D09BD control-circuit voltage Uc', '24 V DC', 'Coil supply; separate from the heater power circuit'],
      ['Ideal single-phase resistive-load example', '4000 W / 230 V ≈ 17.39 A', 'Full-power calculation for the stated load and voltage'],
    ],
    tableNote: 'Use the manufacturer’s applicable utilization category and operating conditions for the actual heater and switching duty. Check cold-start behavior, switching frequency, electrical endurance and the ambient temperature at the device inside the cabinet, including required derating. The 24 V DC coil does not specify heater supply voltage. Likewise, three 25 A poles do not create a 75 A panel rating: follow the approved circuit and review current through each pole, zone and supply path. Do not parallel poles or adopt the source motor-kW table as a heater rating without an approved design. The complete panel also needs review of conductors, terminals, heat dissipation, simultaneous loads, protective-device coordination, interlocks and required tests. These component fields do not establish HeatThermo panel current, heater power, short-circuit rating or certification.',
    links: [
      ['Read the manufacturer’s LC1D09BD overview', 'https://www.se.com/us/en/product/LC1D09BD/'],
      ['Distinguish control input and load output in the heater circuit', '/guides/solid-state-relay-heater-guide/#match-ssr-to-heater'],
      ['Calculate current for the specified heater circuit', '/calculators/heater-amps/'],
      ['Check terminal current and temperature conditions', '/temperature-controls/ceramic-terminal-blocks/#ceramic-terminal-current-and-ambient'],
    ],
  },
];

const flangedWellNominalAndStemReference = [
  'Flanged Thermowell Replacement: Nominal Flange Size Is Separate from Stem and Bore Dimensions',
  [
    'The ASME-flange tapered-form table on page 6 of the ',
    ['WIKA TW10 data sheet TW 95.10, 08/2026', 'https://www.wika.com/media/Data-sheets/Temperature/Thermowells/ds_tw9510_en_co.pdf'],
    ' lists a nominal 1 in Class 150 interface with a 22 mm root diameter Q and 16 mm tip diameter V. Its 1½ in Class 150 row lists Q = 25 mm and V = 19 mm. Those are specific source configurations, not universal dimensions for every flanged thermowell or HeatThermo production specifications.',
  ],
  {
    anchor: 'flanged-thermowell-nominal-size-and-stem-diameters',
    drawing: {
      src: '/assets/heatthermo-flanged-thermowell-nominal-size-and-stem-diameters.webp', width: 2304, height: 1776,
      alt: 'Flanged thermowell outside-diameter envelopes comparing TW10 nominal 1 inch Class 150 with 22 mm root and 16 mm tip against 1.5 inch Class 150 with 25 mm root and 19 mm tip, separating flange label and internal bore',
      caption: 'The same-scale circles show only the published outside-diameter envelopes at the root and tip for two TW10 table rows. They do not depict a full flange, bolt pattern, bore, taper length or sensing position. Millimetre dimensions are retained as published; the source’s approximate inch labels are not reverse-converted to replace those values.',
    },
    table: [
      ['TW10 source interface row', 'Root diameter Q', 'Tip diameter V'],
      ['ASME nominal 1 in, Class 150', '22 mm', '16 mm'],
      ['ASME nominal 1½ in, Class 150', '25 mm', '19 mm'],
      ['ASME nominal 1 in, Class 300', '22 mm', '16 mm'],
    ],
    tableNote: 'The nominal flange size is an interface designation; it is not the stem outside diameter or the internal sensor bore B. Page 3 lists bore B separately. Check the selected bore, usable depth, sensor seat, tip thickness, insertion U and connection length H on the approved assembly drawing. Equal Q and V values in the 1 in Class 150 and Class 300 rows do not make their flanges interchangeable. Verify the exact standard, size, class, facing, bolt pattern, gasket and mating nozzle. A Class 150 designation alone also does not mean a universal 150 psi working limit: the source lists process suitability as dependent on design, dimensions, materials, coating, flange rating and operating conditions. Evaluate the actual installed stem, unsupported length and flow conditions under the specified mechanical and wake-frequency criteria.',
    links: [
      ['Prepare material, pressure and flow data for thermowell evaluation', '/guides/thermowell-selection-guide/#review-material-and-flow-conditions'],
      ['Keep well lagging and matched probe extension separate', '/temperature-sensors/accessories/thermowells/#thermowell-lagging-and-sensor-extension'],
      ['Review insertion from the installed reference', '/guides/thermowell-selection-guide/#thermowell-insertion'],
    ],
  },
];

const handheldShaftTipDimensionsReference = [
  'Handheld Probe Access: Check the Full Shaft, Reduced Tip and Approved Insertion Depth',
  [
    'The General technical data for the ',
    ['Testo 0602 2693 Type K immersion/penetration probe', 'https://www.testo.com/en-US/fast-action-immersion/penetration-probe/p/0602-2693'],
    ' lists a 5 mm shaft diameter and 1.5 mm shaft-tip diameter, with separate shaft-length and shaft-tip-length fields of 60 mm and 14 mm. Use these third-party fields to distinguish access dimensions. A narrow entry may admit the reduced tip while blocking the larger shaft; the selected probe and installation require a complete dimensional drawing.',
  ],
  {
    anchor: 'handheld-probe-shaft-tip-and-insertion-dimensions',
    drawing: {
      src: '/assets/heatthermo-handheld-probe-shaft-tip-and-insertion-dimensions.webp', width: 2304, height: 1776,
      alt: 'Handheld thermocouple probe access reference comparing a Testo 0602 2693 5 mm shaft with a 1.5 mm reduced tip at the same diameter scale, keeping the 60 mm shaft and 14 mm tip length fields separate from permitted insertion',
      caption: 'Source fields: probe shaft diameter 5 mm; shaft-tip diameter 1.5 mm; shaft length 60 mm; shaft-tip length 14 mm. The circles compare outside-diameter envelopes only. No internal junction, axial transition geometry, combined overall length or permitted immersion depth is inferred from the four fields.',
    },
    table: [
      ['0602 2693 source field', 'Published value', 'Check on the actual installation'],
      ['Diameter, probe shaft', '5 mm', 'Access clearance wherever the larger shaft must pass'],
      ['Diameter, probe shaft tip', '1.5 mm', 'Tip-entry clearance; not the diameter of the entire probe'],
      ['Length, probe shaft', '60 mm', 'Selected drawing’s endpoints, stops and handle clearance'],
      ['Length, probe shaft tip', '14 mm', 'Reduced-tip geometry and sensing-point position on the selected drawing'],
    ],
    tableNote: 'Do not add or subtract the two catalog length fields to invent an overall or transition length. Obtain the approved drawing and locate each dimension’s endpoints, the diameter transition, actual sensing junction and permitted insertion or immersion boundary. Measure the entry diameter and path at the depth needed to reach the target, including the handle approach and room to withdraw the probe. Confirm compatibility with the medium, local temperatures at the tip, grip and cable, and the cleaning method. A shaft-length field alone does not authorize immersion of the grip or cable. For a repeatable measurement, record the same insertion depth, medium, stabilization criterion and instrument connection. A catalog fast-response headline without the complete test definition and conditions does not establish the response in another medium or installation. These dimensions are source examples, not HeatThermo model specifications.',
    links: [
      ['Match surface contact or insertion to the real sensing point', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
      ['Define a consistent thermocouple comparison method', '/guides/how-to-test-a-thermocouple/#check-millivolt-polarity-and-response'],
      ['Check the meter input and Type K connection', '/temperature-controls/handheld-thermocouple-readers/#handheld-type-k-reader-comparison'],
    ],
  },
];
const extruderBandClampWidthReference = [
  'Extruder Band Replacement: Check Axial Width When Changing the Clamp Style',
  [
    'Page 1-67, Rev. 1 (10-2020), of the ',
    ['Tempco Ceramic Band Heaters catalog', 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/CeramicBandsCatalogPages.pdf'],
    ' lists different minimum widths for two-piece Type B built-in-bracket and Type F bent-up-flange constructions. Both list a 4 in minimum inside diameter, but their minimum widths are 1 in and 2.5 in respectively. These are source option limits, not universal dimensions or HeatThermo manufacturing specifications.',
  ],
  {
    anchor: 'extruder-band-clamp-style-and-zone-width',
    answer: 'Check the minimum axial width again when the clamp style changes. The cited Tempco two-piece ceramic Type B bracket and Type F flange options both have a 4 in minimum inside diameter, but their minimum widths are 1 in and 2.5 in respectively. The existing independent 2 in usable-zone example is 1 in above the Type B minimum and 0.5 in below the Type F minimum. These differences compare construction minima; the first is not spare installed clearance or proof that a selected band fits. Confirm its ordered width, diameter and tolerances, then show clamp and terminal projections, tool access, adjacent zones and the removal path.',
    drawing: {
      src: '/assets/heatthermo-extruder-band-clamp-style-and-zone-width.webp', width: 2304, height: 1776,
      alt: 'Extruder barrel ceramic band reference comparing two-piece Type B bracket and Type F flange clamp minimum widths of 25.4 and 63.5 mm at a common 101.6 mm minimum inside diameter, with a 50.8 mm zone-width example',
      caption: 'Source two-piece options: Type B has a minimum ID of 4 in (101.6 mm) and minimum width of 1 in (25.4 mm); Type F has the same minimum ID but a minimum width of 2.5 in (63.5 mm). The bars compare only axial minimum widths. No clamp projection, screw position, terminal envelope, gap or complete heater dimensions are inferred.',
    },
    table: [
      ['Two-piece type', 'Min. ID', 'Min. axial width'],
      ['Type B — built-in bracket, standard', '4 in / 101.6 mm', '1 in / 25.4 mm'],
      ['Type F — bent-up flange, ears', '4 in / 101.6 mm', '2.5 in / 63.5 mm'],
      ['Independent available-zone example', 'Confirm the actual barrel fit separately', '2 in / 50.8 mm usable axial width'],
    ],
    tableNote: 'In the independent 2 in available-width example, Type F is short of its source minimum by 2.5 − 2 = 0.5 in, or 12.7 mm. Type B passes that minimum-width check only; it is not thereby a confirmed installation. Dimension the actual barrel outside diameter and tolerance, usable width between shoulders, adjacent zones and cooling hardware. Separately show the clamp’s radial and axial envelope, screw travel, wrench access, thermocouple openings, terminals and removal path. Check the complete selected construction rather than mixing limits from another clamp, insulation or termination option. Record voltage, watts and the approved connection for every heater section and zone. The dimensional comparison does not establish heat-transfer performance, energy savings or an interchangeable replacement.',
    links: [
      ['Read the manufacturer’s ceramic-band construction options', 'https://www.tempco.com/Products/Electric-Heaters-and-Elements/Band-Heaters/Ceramic-Band-Heaters.htm'],
      ['Plan contact-heater mounting and service clearance', '/guides/choose-a-heating-element/#mount-contact-heaters'],
      ['Map the barrel zones, heater loads and sensors', '/guides/choose-a-heating-element/#pid-controller-setup'],
    ],
  },
];

const thermocoupleFeedthroughContactCountReference = [
  'Vacuum Feedthrough Selection: Count Thermocouple Pairs Separately from Power Contacts',
  [
    'The ',
    ['Accu-Glass Type-K CF feedthrough description', 'https://www.accuglassproducts.com/thermocouple/cf-feedthroughs'],
    ' distinguishes Thermo-D, with 4 thermocouple pairs, from TC Power-D, with 2 thermocouple pairs and 2 separate power contacts. A thermocouple channel uses a positive and negative signal path. Count those pairs rather than dividing every connector contact into temperature channels.',
  ],
  {
    anchor: 'thermocouple-feedthrough-pairs-and-power-contacts',
    drawing: {
      src: '/assets/heatthermo-thermocouple-feedthrough-pairs-and-power-contacts.webp', width: 2304, height: 1776,
      alt: 'Thermocouple vacuum feedthrough logical contact grouping comparing four Thermo-D thermocouple pairs with two TC Power-D pairs and two separate power contacts, showing four versus two temperature channels without assigning physical pin positions',
      caption: 'Derived counts from the source family descriptions: 4 pairs use 8 thermocouple contacts and provide 4 TC channels. A mixed arrangement with 2 pairs uses 4 TC contacts plus 2 power contacts, or 6 used contacts, and provides 2 TC channels. This is a functional grouping, not a physical connector-face view, pin-number map or flange drawing.',
    },
    table: [
      ['Source family or contact role', 'Published configuration or material', 'Channel-count implication'],
      ['Thermo-D', '4 pairs of Type-K thermocouple contacts', '4 × 2 = 8 TC contacts; 4 thermocouple channels'],
      ['TC Power-D', '2 pairs of Type-K contacts plus 2 power contacts', '4 TC + 2 power = 6 used contacts; 2 thermocouple channels'],
      ['Thermocouple positive / negative', 'Chromel / Alumel', 'Retain the correct alloy and polarity for each pair'],
      ['Separate power contacts', 'Gold-plated Ni-Fe', 'Not an additional Type-K pair'],
    ],
    tableNote: 'Request actual pin identifiers and mating connector drawings for both the vacuum and atmospheric sides, with the viewing direction stated. A logical grouping does not determine physical pin positions or whether a connector-face drawing has been mirrored. Match the Type-K positive and negative alloy paths through the intended cable and instrument, and keep power contacts assigned to their approved use. Two power contacts do not become a third thermocouple channel merely because they form a pair of conductors. The feedthrough carries a signal across the chamber wall; locate the actual sensing junction separately. Confirm complete-assembly flange, seal, temperature, bakeout and leak-test requirements for the selected model. Source contact counts and material fields alone do not establish HeatThermo vacuum, electrical-load or temperature ratings.',
    links: [
      ['Read the manufacturer’s thermocouple interface overview', 'https://www.accuglassproducts.com/thermocouple'],
      ['Identify thermocouple pair polarity through a connection', '/guides/thermocouple-wire-color-code/#identify-thermocouple-wire-polarity'],
      ['Specify the mating CF flange interface separately', '/temperature-sensors/accessories/vacuum-feedthroughs/cf-flange/'],
    ],
  },
];

const bearingRtdLeadResistanceReference = [
  'Bearing RTD Reads High After Cable Extension: Check the Two-Wire Lead Contribution',
  [
    'A short-lead bench check and a remote installed reading include different wiring conditions. ',
    ['Texas Instruments’ A Basic Guide to RTD Measurements, SBAA275A', 'https://www.ti.com/lit/an/sbaa275/sbaa275.pdf'],
    ' explains on page 4 that a two-wire input includes the resistance of both leads. Page 2 supplies the IEC 60751 Pt100 reference equation. The independent calculation below isolates that contribution; it is not a measurement of an operating bearing or a HeatThermo accuracy claim.',
  ],
  {
    anchor: 'bearing-rtd-two-wire-lead-resistance-error',
    drawing: {
      src: '/assets/heatthermo-bearing-rtd-two-wire-lead-resistance-error.webp', width: 2304, height: 1776,
      alt: 'Bearing Pt100 two-wire lead-resistance budget with a nominal 100 ohm element at zero C and two assumed 0.50 ohm leads, producing 101 ohms and an ideal apparent temperature of about 2.56 C on the IEC 60751 curve',
      caption: 'Independent ideal example: an IEC 60751 Pt100 at a true 0°C is 100 Ω. If each of two leads adds 0.50 Ω, the input sees 101 Ω. Inverting the positive-temperature Callendar–Van Dusen reference equation gives about 2.5596°C, or 2.56°C. The example excludes element and instrument tolerances, self-heating and additional contact resistance. It does not show a real bearing-temperature rise.',
    },
    table: [
      ['Example input or calculation', 'Value', 'Meaning'],
      ['Nominal Pt100 element at true 0°C', '100 Ω', 'IEC 60751 reference value'],
      ['Assumed first lead / second lead', '0.50 Ω / 0.50 Ω', 'Total assumed lead contribution: 1.00 Ω'],
      ['Resistance presented to an ideal two-wire input', '100 + 0.50 + 0.50 = 101 Ω', 'Element and both lead resistances are included'],
      ['Apparent temperature from 101 Ω', 'About +2.56°C', 'Calculated with the stated Pt100 reference curve, not an observed bearing event'],
    ],
    tableNote: 'For positive temperatures, use R = 100 × (1 + A·T + B·T²), with A = 3.9083 × 10⁻³ and B = −5.775 × 10⁻⁷ from SBAA275A, revised March 2023. Do not replace the assumed lead values with cable length alone or use the calculated 2.56°C as a permanent trim. Check each installed lead, connector and termination at known conditions and identify any temperature-dependent change along the route. Confirm the instrument’s configured Pt100 curve and two-, three- or four-wire mode. Three-wire compensation needs a compatible measurement circuit and matched relevant lead resistances; adding a conductor without matching the instrument topology is insufficient. Compare the sensor and input at stable reference conditions, then evaluate the installed sensing contact and bearing thermal path. Include other error sources before attributing a high indication solely to lead resistance or concluding that the bearing itself has heated.',
    links: [
      ['Identify the element leads and input wiring mode', '/guides/pt100-wiring-diagram/#two-wire-pt100-wiring'],
      ['Compare readings at stable reference points', '/guides/temperature-sensor-calibration/#compare-readings-at-stable-test-points'],
      ['Look up nominal Pt100 resistance values', '/guides/pt100-resistance-chart/'],
    ],
  },
];
const cartridgeControllerOffIsolationReference = [
  'Cartridge Heater Controller: An OFF Command Is Separate from Supply Isolation',
  [
    'The ',
    ['Omron G3NA data sheet', 'https://www.ia.omron.com/data_pdf/cat/g3na_j166-e1_2_12.pdf?id=992'],
    ' lists nonzero leakage-current limits for the AC-output group that includes G3NA-210B-UTU. Page 17 explains that the snubber circuit can pass leakage current even without a control input. A controller’s OFF indication therefore does not establish that the cartridge-heater supply is isolated. Keep the operating command, actual load state and approved isolation function separate when specifying the kit.',
  ],
  {
    anchor: 'cartridge-controller-off-command-and-isolation',
    drawing: {
      src: '/assets/heatthermo-cartridge-controller-off-command-and-isolation.webp', width: 2304, height: 1776,
      alt: 'Cartridge heater controller reference distinguishing an OFF command from supply isolation, with G3NA-210B-UTU AC-output leakage limits of 5 mA at 100 V AC and 10 mA at 200 V AC under their stated source conditions',
      caption: 'The cited AC-output leakage fields are 5 mA maximum at 100 V AC and 10 mA maximum at 200 V AC. They are manufacturer limits at stated conditions, not measured heater-kit current or heating power. The lower panel distinguishes a controller OFF request from approved supply isolation; it does not specify a terminal layout or protective circuit.',
    },
    table: [
      ['Source field or system check', 'Published value or distinction', 'Application to the cartridge kit'],
      ['G3NA-210B-UTU AC-output leakage at 100 V AC', '5 mA maximum', 'Retain the source AC condition; not an actual heater-current reading'],
      ['G3NA-210B-UTU AC-output leakage at 200 V AC', '10 mA maximum', 'Do not extrapolate this field to 240 V AC or a DC-output model'],
      ['Controller requests OFF', 'A control command to the switching device', 'Does not by itself verify the load-side electrical state or isolation'],
      ['Isolation and protective functions', 'Approved complete-system design and procedure', 'Identify how the heater supply is interrupted and verified before service'],
    ],
    tableNote: 'Do not calculate actual heater wattage from these leakage-current limits alone or use them to diagnose a cartridge that remains hot. Review the selected SSR model, load circuit and command state, together with sensor location and thermal lag. Page 13 also discusses semiconductor failure and the possibility of output elements shorting under abnormal heating, so a correct OFF command alone cannot demonstrate that load power was interrupted. Specify the independent temperature-limit and shutdown functions required by the equipment design and the approved supply-isolation procedure for cartridge replacement. These source examples do not define a complete safety circuit, grant a kit rating or replace the selected components’ installation requirements. Retain the separate drive-current, load-current, ambient and heat-sink checks already given on this page.',
    links: [
      ['Read the manufacturer’s G3NA specifications', 'https://www.ia.omron.com/products/family/992/specification.html'],
      ['Retain the controller drive and SSR load-rating checks', '#cartridge-controller-catalog-drive-and-load'],
      ['Review the cartridge zone and sensing-point layout', '#cartridge-heater-controller-matching'],
      ['Check the cartridge installation and system interfaces', '/guides/choose-a-heating-element/#cartridge-heater-installation'],
    ],
  },
];

const multipointLoggerInputsTimingReference = [
  'Multipoint Readout Planning: Count External Inputs and Check the Conversion Budget',
  [
    'The ',
    ['Pico USB TC-08 data sheet', 'https://www.picotech.com/download/datasheets/usb-tc-08-thermocouple-data-logger-data-sheet.pdf'],
    ' specifies eight direct thermocouple inputs per unit. Its internal cold-junction-compensation temperature can also be displayed as a ninth reading, but that is not another external process junction. Use a point-to-input schedule for the multipoint assembly, then check the enabled-channel timing and capture mode. The TC-08 is a third-party readout example, not a supplied HeatThermo logger or a complete multipoint-system specification.',
  ],
  {
    anchor: 'multipoint-junctions-logger-inputs-and-scan-time',
    drawing: {
      src: '/assets/heatthermo-multipoint-junctions-logger-inputs-and-scan-time.webp', width: 2304, height: 1776,
      alt: 'Multipoint thermocouple planning reference separating eight USB TC-08 external thermocouple inputs from its internal CJC reading, showing a four-input shortfall for an independent twelve-point example and a 900 ms conversion budget for eight TC channels plus CJC',
      caption: 'Source hardware fields: 8 external channels per unit and conversion time of 100 ms per thermocouple channel plus 100 ms for CJC. An independent eight-channel TC example with CJC enabled therefore budgets 8 × 100 + 100 = 900 ms for conversion. Separately, twelve independent process junctions exceed one unit’s eight direct inputs by four. Neither calculation establishes simultaneous acquisition or an actual logging interval.',
    },
    table: [
      ['Source field or independent calculation', 'Value', 'Meaning for the point schedule'],
      ['TC-08 external thermocouple inputs', '8 per unit', 'Map each independent process junction to a supported input'],
      ['Internal CJC reading', 'Internal reference temperature, displayed separately', 'Not a ninth external multipoint junction'],
      ['Source conversion-time field', '100 ms per TC channel + 100 ms for CJC', 'Use the enabled thermocouple channel count and retain the CJC condition'],
      ['Eight enabled TC channels with CJC', '8 × 100 + 100 = 900 ms', 'Independent hardware-conversion budget; not a guaranteed file-update interval'],
      ['Independent twelve-junction requirement', '12 − 8 = 4 additional inputs needed', 'One unit cannot directly provide twelve independent TC input channels'],
    ],
    tableNote: 'A headline maximum of ten measurements per second does not mean ten samples per second at every point in an eight-point thermocouple assembly. Check conversion timing, channel enablement, software settings, transport and actual timestamps. The source separately limits its cloud capture mode to up to 1 S/s per channel; do not treat the calculated 900 ms as the cloud logging period. Its option to disable CJC applies when all channels are voltage inputs, not as a shortcut to faster compensated thermocouple logging. Match supported thermocouple types, connectors and transition materials, input range, grounding and isolation requirements for the selected acquisition system. Do not join two junctions to one input when independent readings are required. Record each location, channel tag and permitted measurement-time difference, then verify the complete configuration with a trial export.',
    links: [
      ['Read the manufacturer’s TC-08 overview', 'https://www.picotech.com/data-logger/tc-08/thermocouple-data-logger'],
      ['Retain the existing multipoint layout and datum example', '#multipoint-thermocouple-layout'],
      ['Map each junction to the assembly channel schedule', '#multipoint-channel-schedule'],
      ['Match the sensing positions to the measurement arrangement', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const threeWireRtdMismatchModelReference = [
  'Three-Wire Pt100 Lead Compensation: State the Circuit Model and Matching Assumptions',
  [
    ['Texas Instruments SBAA275A, revised March 2023', 'https://www.ti.com/lit/an/sbaa275/sbaa275.pdf'],
    ' gives a dual-current-source example in Figure 1-5, page 5. With IDAC1 = IDAC2, the stated reference scaling and ideal remaining measurement terms, Equations 6–8 imply an effective resistance of R_RTD + R_lead1 − R_lead2. The two relevant lead terms cancel when they match. This conditional example is not a universal formula for every three-wire PLC, transmitter or readout.',
  ],
  {
    anchor: 'three-wire-rtd-lead-mismatch-and-input-model',
    drawing: {
      src: '/assets/heatthermo-three-wire-rtd-lead-mismatch-and-input-model.webp', width: 2304, height: 1776,
      alt: 'Three-wire Pt100 compensation example for the TI Figure 1-5 matched-current model, comparing balanced 0.50 ohm leads with 0.60 and 0.50 ohm leads that leave 0.10 ohm residual and about 0.256 C apparent error at a true zero C',
      caption: 'Independent examples for the stated model: a 100 Ω Pt100 at true 0°C with R_lead1 = R_lead2 = 0.50 Ω leaves no residual lead term. With R_lead1 = 0.60 Ω and R_lead2 = 0.50 Ω, effective resistance is 100.10 Ω. Inverting the positive-temperature IEC 60751 CVD curve gives approximately 0.255875°C, or 0.256°C. No particular terminal colors or physical pin positions are assigned.',
    },
    table: [
      ['Input or result in the stated model', 'Matched example', 'Mismatched example'],
      ['Nominal Pt100 element at true 0°C', '100 Ω', '100 Ω'],
      ['R_lead1 / R_lead2', '0.50 Ω / 0.50 Ω', '0.60 Ω / 0.50 Ω'],
      ['Residual R_lead1 − R_lead2', '0 Ω', '+0.10 Ω'],
      ['Derived effective resistance', '100 Ω', '100.10 Ω'],
      ['Ideal indicated temperature', '0°C', 'Approximately +0.256°C'],
    ],
    tableNote: 'The positive-temperature conversion uses R = 100 × (1 + 0.0039083·T − 0.0000005775·T²), from the IEC 60751 coefficients on page 2 of SBAA275A. The effective-resistance equation assumes the matched excitation currents and scaling in Figure 1-5. Other three-wire circuits may estimate or compensate lead resistance differently, so identify the actual input topology and manufacturer terminal drawing before assigning lead roles. Include current-source mismatch, reference and ADC error, connector resistance, lead-temperature changes and the remaining sensor and installation error budget. Do not sum all three lead resistances as the compensated result, apply the example as a permanent temperature trim, or interpret a system wiring contribution as failure of the element’s declared tolerance class. Verify the selected instrument and installed channel at stable reference points.',
    links: [
      ['Identify three-wire Pt100 element ends and input terminals', '/guides/pt100-wiring-diagram/#three-wire-pt100-wiring'],
      ['Retain nominal Pt100 and Pt1000 resistance references', '#reference-resistance'],
      ['Keep element tolerance separate from the installed error budget', '#rtd-tolerance-classes'],
      ['Compare readings at stable reference points', '/guides/temperature-sensor-calibration/#compare-readings-at-stable-test-points'],
    ],
  },
];

const oilVolumeMassDensityReference = [
  'Oil Heater Duty: Convert Working Volume to Mass at the Correct Temperature',
  [
    'The density table in the ',
    ['ExxonMobil Mobiltherm 600 Series PDS, 10-2026', 'https://www.mobil.com/en-US/Industrial/pds/GL-XX-Mobiltherm-600-Series'],
    ' lists 0.880 kg/L for Mobiltherm 610 and 0.906 kg/L for Mobiltherm 611 at 15°C, using ASTM D1298. Use the actual oil grade and density at the volume-measurement temperature when converting a tank load to mass. The examples below use an independently assumed 100 L working volume also measured at 15°C; they are not measurements of a customer tank.',
  ],
  {
    anchor: 'oil-heater-volume-mass-and-density-reference',
    answer: 'Use the oil grade and the temperature at which its working volume is measured. With the cited 15°C densities and an independently assumed 100 L also measured at 15°C, Mobiltherm 610 gives 88 kg and Mobiltherm 611 gives 90.6 kg. Neither load is 100 kg. A hot measured volume requires the appropriate same-condition density or a direct mass measurement; mass alone still does not provide oil heat capacity, heat losses, heater kW or warm-up time.',
    drawing: {
      src: '/assets/heatthermo-oil-heater-volume-mass-and-density-reference.webp', width: 2304, height: 1776,
      alt: 'Oil immersion heater mass-input reference using Mobiltherm 610 and 611 densities of 0.880 and 0.906 kg per litre at 15 C, calculating 88 and 90.6 kg for separate assumed 100 litre loads measured at the same temperature',
      caption: 'For the stated 15°C examples, mass = volume × density. A 100 L Mobiltherm 610 load gives 100 × 0.880 = 88 kg; a 100 L Mobiltherm 611 load gives 100 × 0.906 = 90.6 kg. The same-temperature condition matters. These typical-property calculations do not supply oil heat capacity, heater power or heat-up time.',
    },
    table: [
      ['Source field or example input', 'Mobiltherm 610', 'Mobiltherm 611'],
      ['Density at 15°C, ASTM D1298', '0.880 kg/L', '0.906 kg/L'],
      ['Independent example working volume at 15°C', '100 L', '100 L'],
      ['Calculated mass at the stated condition', '88 kg', '90.6 kg'],
      ['Still needed for a warm-up calculation', 'Oil specific heat over the required temperature span', 'Oil specific heat over the required temperature span'],
    ],
    tableNote: 'Tank nominal capacity is not necessarily the working oil volume, and a volume measured hot should not simply be multiplied by a 15°C density. Obtain mass directly or use a density value for the same grade and measurement temperature. To estimate warm-up duty, also obtain oil specific heat over the starting-to-target temperature span, the allowed time, vessel and accessory heat capacity, and heat losses during warm-up. Do not substitute the water calculator’s density or specific-heat assumptions for the oil. Mass alone does not establish an installed heater rating. Review active sheath area, allowable film temperature, deposits, minimum oil level and circulation separately using the exact fluid and equipment requirements. The source typical properties do not establish HeatThermo power, warm-up performance or permitted surface loading.',
    links: [
      ['Keep oil viscosity and bulk/film temperature conditions in the review', '#oil-heater-grade-viscosity-and-film-limit'],
      ['Check cold-start circulation and heated area', '#oil-heater-cold-start'],
      ['Calculate heat-up duty using the correct liquid inputs', '/guides/immersion-heater-sizing/#calculate-heat-up-power-or-time'],
    ],
  },
];

const flangedHeaterNetworkResistanceReference = [
  'Flanged Heater Resistance: Distinguish One Element, One Phase Bank and Two Line Terminals',
  [
    'The ',
    ['anonymized electrical fields from the supplied 9 kW reference configuration', 'https://heatthermo.com/assets/heatthermo-9kw-heater-electrical-reference.pdf'],
    ' describe nine nominal 1000 W, 220 V elements, with three in parallel per phase of a star connection. The assembly label is nominal 9 kW at 380 V three-phase. The calculation below consistently uses the individual element labels to illustrate different equivalent resistances. These are independent rated-operating-point calculations, not measured cold resistances or manufacturer acceptance limits.',
  ],
  {
    anchor: 'flanged-heater-element-bank-and-line-resistance',
    drawing: {
      src: '/assets/heatthermo-flanged-heater-element-bank-and-line-resistance.webp', width: 2304, height: 1776,
      alt: 'Flanged heater nominal resistance reference separating a 48.4 ohm element, a 16.13 ohm three-element parallel phase bank and a 32.27 ohm two-line-terminal equivalent under an isolated floating-star model, with cold acceptance treated separately',
      caption: 'Using one 220 V / 1000 W label, R_nom = 220² / 1000 = 48.4 Ω. Three identical elements in parallel give 48.4 / 3 ≈ 16.13 Ω per phase bank. In the stated intact, isolated floating-star model with the third line terminal open and no external paths, two line terminals include two such banks: 2 × 48.4 / 3 ≈ 32.27 Ω. Round after the complete calculation. These values are not a cold-resistance test range.',
    },
    table: [
      ['Circuit level in the independent model', 'Calculation from the individual element label', 'Nominal equivalent'],
      ['One element', '220² / 1000', '48.4 Ω'],
      ['One phase bank, three equal elements in parallel', '48.4 / 3', 'Approximately 16.13 Ω'],
      ['Two line terminals, stated floating-star conditions', '2 × 48.4 / 3', 'Approximately 32.27 Ω'],
      ['Actual cold acceptance', 'Obtain the selected manufacturer’s test temperature, circuit condition and allowed range', 'Not specified by the source labels'],
    ],
    tableNote: 'The line-terminal model assumes the star links remain intact, the star point floats, the third line terminal is open, and no external wiring or auxiliary path changes the network. Actual connections, separately switched stages, neutral or grounding arrangements and additional paths can change an observed equivalent. Do not infer the actual terminal pinout from this figure or modify the heater connections on that basis. Use the approved circuit and service procedure to identify the network being checked. Resistance inferred from rated voltage and power represents the chosen nominal operating-point basis; cold resistance depends on the element material, temperature and manufacturer tolerances. Assembly and component labels can also use rounded nominal values. Do not combine their different levels to invent an exact test limit. A network value alone does not establish that each element is within its individual specification.',
    links: [
      ['Retain the supplied configuration’s installation and bundle checks', '#flanged-heater-9kw-example'],
      ['Identify the rated circuit across the actual terminals', '/guides/heating-element-resistance/#calculate-resistance-for-the-circuit-across-the-terminals'],
      ['Keep cold resistance and insulation tests separate', '/guides/heating-element-resistance/#cold-and-insulation-resistance'],
    ],
  },
];
const typeKKxGradeReference = [
  'Type K Wire and KX Cable: Check Grade, Conductor Temperature and Insulation Separately',
  [
    'Table 3.4 in the ',
    ['TC extension and compensating cable guide', 'https://www.tc-inc.com/thermocouple-and-rtd-guide/thermocouple-cable-colour-codes-and-tolerances.html'],
    ' labels its IEC columns IEC 60584-3:2007. Its KX row gives a conductor cable-temperature range of −25°C to +200°C, with Class 1 ±1.5°C and Class 2 ±2.5°C. The manufacturer explicitly notes that the range refers to the conductors and that insulation can restrict the usable range further. Keep these extension-cable fields separate from the measuring junction’s exposure and from the rating of the selected jacket.',
  ],
  {
    anchor: 'type-k-kx-grade-and-cable-temperature',
    drawing: {
      src: '/assets/heatthermo-type-k-kx-grade-and-cable-temperature.webp', width: 2304, height: 1776,
      alt: 'Type K and KX cable selection reference showing the TC guide IEC-labeled KX conductor range of minus 25 to plus 200 C, Class 1 and Class 2 cable tolerances, and separate checks for sensing grade, insulation and instrument transitions',
      caption: 'The manufacturer’s IEC-labeled KX summary lists −25°C to +200°C for the conductors, Class 1 ±1.5°C and Class 2 ±2.5°C. The selected insulation can impose a narrower usable range. The sensing junction, extension run and instrument connection each require their own local-temperature and specification review; a hot-tip rating does not qualify the extension run.',
    },
    table: [
      ['KX source field', 'Published IEC-column value', 'Ordering or installation check'],
      ['Conductor cable-temperature range', '−25°C to +200°C', 'Verify actual cable temperatures and the selected insulation limit'],
      ['Class 1 cable tolerance', '±1.5°C in the source summary', 'Confirm the required standard edition, grade certificate and applicable test conditions'],
      ['Class 2 cable tolerance', '±2.5°C in the source summary', 'Do not identify the tolerance class from conductor colors alone'],
      ['Complete measurement accuracy', 'Not specified by these cable fields', 'Include sensor, transitions, instrument input and cold-junction compensation separately'],
    ],
    tableNote: 'This is an attributed manufacturer summary, not a reproduction of the full standard or a certificate for a HeatThermo cable. Confirm the standard edition required by the equipment, the ordered K or KX grade, conductor construction, tolerance documentation, insulation and connector limits. Use sensing-grade wire where a measuring junction requires it; do not transfer that junction’s temperature rating to a KX extension run. IEC Type K green-positive and white-negative identification does not distinguish Class 1 from Class 2. The source also compares historical ANSI columns; those values are not substituted into this IEC example. Cable tolerance is only one contribution to the measurement chain and must not be presented as the complete installed system accuracy.',
    links: [
      ['Verify the wiring convention and pair polarity', '/guides/thermocouple-wire-color-code/#thermocouple-wire-colors'],
      ['Retain the millivolt check with a known reference connection temperature', '#wire-millivolt-check'],
      ['Review insulation choices separately', '/guides/thermocouple-wire-color-code/#thermocouple-wire-insulation-types'],
    ],
  },
];

const adhesivePatchFootprintReference = [
  'Adhesive Thermocouple Fit: Separate the Patch Footprint From Cable-End Dimensions',
  [
    'The specifications on page A-27 of the ',
    ['Omega SA1XL datasheet', 'https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/SA1XL.pdf'],
    ' list patch length 25.4 mm and patch width 9.5 mm. A separate cable-end field gives strip length 25.4 mm with 12.7 mm bare wire. The repeated 25.4 mm number describes two different features. Use the patch envelope to review the available mounting face and the termination drawing to review cable preparation.',
  ],
  {
    anchor: 'adhesive-thermocouple-patch-footprint-and-lead-strip',
    drawing: {
      src: '/assets/heatthermo-adhesive-thermocouple-patch-footprint-and-lead-strip.webp', width: 2304, height: 1776,
      alt: 'SA1XL adhesive thermocouple dimension reference showing a 25.4 by 9.5 mm patch bounding rectangle and separate 25.4 mm strip-length and 12.7 mm bare-wire fields, without assigning an undocumented sensing-junction or lead-exit position',
      caption: 'The dimensioned rectangle represents only the published 25.4 × 9.5 mm patch envelope. It does not locate the junction, define the adhesive contact area, or reproduce a complete assembly drawing. The separate strip-length field is 25.4 mm, with 12.7 mm bare wire. The published 9.5 mm metric width is retained rather than assigning extra precision from its rounded inch equivalent.',
    },
    table: [
      ['SA1XL source dimension', 'Published field', 'What it describes'],
      ['Patch length', '25.4 mm (1.0 in)', 'Length of the patch envelope'],
      ['Patch width', '9.5 mm (0.375 in)', 'Width of the patch envelope; use the selected drawing for fit tolerances'],
      ['Strip length', '25.4 mm (1.0 in)', 'Separate cable-end preparation field'],
      ['Bare wire', '12.7 mm (0.5 in)', 'Exposed-wire field within the specified termination arrangement'],
      ['Actual sensing point and installed response', 'Not established by these dimensions', 'Obtain junction coordinates and a test defined for the intended surface installation'],
    ],
    tableNote: 'Provide the usable mounting area, surface material, curvature, finish, preparation and local thermal cycle. Obtain the approved patch outline and tolerances, actual junction location, sensing face, lead exit and adhesive arrangement before locating the measurement point. A cable-end strip length is not a junction coordinate or a patch thickness. Support the leads so cable movement does not peel the patch from the surface. The datasheet advertises response below 0.15 seconds, but the quoted pages do not establish the step conditions, contact arrangement or response-fraction criterion needed to predict a customer installation. Verify response with a defined test rather than treating the catalog claim as an installed guarantee. The previously listed adhesive, cement-on sensor and lead-wire temperature limits remain separate checks.',
    links: [
      ['Keep the adhesive, cement-on and lead-wire temperature limits separate', '#self-adhesive-thermocouple-component-temperature-limits'],
      ['Check surface contact and replacement access', '/thermocouples/surface-mount/#surface-contact-and-service'],
      ['Match the mounting to the real sensing point', '/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point'],
    ],
  },
];

const quartzGuardProtectionReference = [
  'Quartz Heater Replacement: Check the Guard and Thermal-Protection Service Fields',
  [
    'Page 11-103, Rev 2 (8-18), of the ',
    ['Tempco KMH quartz-heater catalog', 'https://www.tempco.com/wp-content/uploads/Resources/11-Process-Resources/Quartz1_3ElmntStrghtCatalogPages.pdf'],
    ' specifies standard polypropylene guards and states that PTFE guards are available for chromic acid and temperatures above 180°F (82°C). It separately lists thermal-protector options by solution-service temperature. These fields explain why the quartz tube alone is insufficient to select a heater for a hot process bath. Confirm current component options and the complete assembly for the exact chemistry and cycle.',
  ],
  {
    anchor: 'quartz-heater-guard-and-protector-service-fields',
    drawing: {
      src: '/assets/heatthermo-quartz-heater-guard-and-protector-service-fields.webp', width: 2304, height: 1776,
      alt: 'Quartz immersion heater reference separating the KMH standard polypropylene guard, PTFE guard option above the stated 180 F condition, and 1L or 1M solution-service fields, with an independent 90 C equals 194 F example that is not a protector trip setting',
      caption: 'The KMH source lists polypropylene as the standard guard and PTFE as available for chromic acid and above 180°F (82°C). Its thermal-fuse entries are 1L for solutions up to 180°F and 1M for solutions from 180°F to 220°F. Independently converting an assumed 90°C bath gives 194°F, within that stated 1M service band. This comparison does not establish an actual trip temperature, minimum liquid level or approval for the bath.',
    },
    table: [
      ['KMH source field', 'Published description', 'Replacement check'],
      ['Standard guard', 'Polypropylene', 'Identify the actual material and complete bath exposure'],
      ['Available guard option', 'PTFE for chromic acid and temperatures above 180°F (82°C)', 'Confirm current guard selection, chemistry, temperature and assembly fit'],
      ['Thermal-fuse code 1L', 'Solutions up to 180°F', 'Solution-service field; obtain the actual protector data separately'],
      ['Thermal-fuse code 1M', 'Solutions from 180°F to 220°F', 'Solution-service field; not a stated trip setpoint'],
      ['Independent 90°C bath example', '90 × 9 / 5 + 32 = 194°F', 'Review both guard and protection; the conversion alone does not select an approved heater'],
      ['Source supply-scope codes', 'C: complete assembly; H: less guard; E: element only; J: tube only', 'Specify whether the replacement is the complete assembly or an individually matched component'],
    ],
    tableNote: 'The same source excludes use in hydrofluoric acid or alkaline solutions. Do not treat a PTFE guard option as universal chemical compatibility or a temperature approval for the quartz heater. Provide the full bath composition, concentrations, replenishment and cleaning chemicals, normal and peak temperature, liquid levels, circulation and tank layout. The 1L and 1M entries identify thermal-fuse solution-service categories; the source separately lists 2L and 2M bi-metal switch options. Confirm the actual protector model, operating characteristics, reset or replacement behavior, location and control interface rather than inferring them from the service band. Minimum cover over the hot zone and low-level protection require their own installation review. A replacement element or quartz tube is not automatically a replacement for the guard, terminal assembly or protective controls.',
    links: [
      ['Retain the hot-zone and minimum-liquid-level comparison', '#quartz-heater-same-length-and-liquid-cover'],
      ['Review immersion-heater surface loading and submergence', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
      ['Specify the complete bath and tank arrangement', '/heating-elements/immersion-heaters/plating-tanks/'],
    ],
  },
];
const rtdExcitationSelfHeatingReference = [
  'RTD Accuracy: Check Excitation Current and the Units of the Self-Heating Coefficient',
  [
    ['Texas Instruments SBAA275A, revised March 2023', 'https://www.ti.com/lit/an/sbaa275/sbaa275.pdf'],
    ' explains RTD self-heating in section 1.5.2, page 7. Equation 14 uses ΔT = I²R / E, where E is expressed in mW/°C when power is in mW. The discussion includes 2.5 mW/°C for small thin-film elements and emphasizes that the coefficient varies with construction and measurement medium. The first-order examples below use that value conditionally, with constant 100 Ω resistance near nominal 0°C. They are calculations, not measurements of a selected probe.',
  ],
  {
    anchor: 'rtd-excitation-current-and-self-heating-units',
    drawing: {
      src: '/assets/heatthermo-rtd-excitation-current-and-self-heating-units.webp', width: 2304, height: 1776,
      alt: 'RTD self-heating calculation comparing 0.25 and 0.50 mA through a constant 100 ohm element, producing 0.00625 and 0.025 mW, with conditional rises of 0.0025 and 0.010 C for E equal to 2.5 mW per C and its reciprocal 0.4 C per mW',
      caption: 'For the stated constant-resistance model, 0.25 mA gives (0.00025 A)² × 100 Ω = 0.00625 mW; 0.50 mA gives 0.025 mW. With conditional E = 2.5 mW/°C, the corresponding first-order rises are 0.0025°C and 0.010°C. Equivalently, S = 1 / E = 0.4°C/mW uses ΔT = P × S. Doubling current gives four times the power under the same assumptions.',
    },
    table: [
      ['Independent constant-resistance example', '0.25 mA element current', '0.50 mA element current'],
      ['Resistance used near nominal 0°C', '100 Ω', '100 Ω'],
      ['Calculated power I²R', '0.00625 mW', '0.025 mW'],
      ['Conditional dissipation coefficient E', '2.5 mW/°C', '2.5 mW/°C'],
      ['Equivalent reciprocal coefficient S', '0.4°C/mW', '0.4°C/mW'],
      ['First-order model rise P / E', '0.0025°C', '0.010°C'],
    ],
    tableNote: 'Check the units on the selected sensor’s data: a coefficient in mW/°C divides power, while a reciprocal coefficient in °C/mW multiplies power. Obtain the value for the actual element, sheath, medium, flow and mounting; do not use the TI discussion value as a HeatThermo assembly specification. Identify the current actually passing through the RTD, including any pulsed operation, rather than adding all current-source settings without checking the input circuit. These examples hold resistance and E constant and omit other errors. A different current can also change the input signal and noise performance, so use the instrument and sensor requirements when selecting excitation. Self-heating is separate from the element’s tolerance class, lead compensation and total installed accuracy. Verify the installed channel with stable reference conditions if a system accuracy claim is required.',
    links: [
      ['Retain the assembled RTD tolerance-class limits and intervals', '#rtd-tolerance-classes'],
      ['Keep the three-wire matching assumptions separate', '#three-wire-rtd-lead-mismatch-and-input-model'],
      ['Compare the installed measurement at stable test points', '/guides/temperature-sensor-calibration/#compare-readings-at-stable-test-points'],
    ],
  },
];


const immersionVoltagePowerReference = [
  'Immersion Heater Output: Match the Rated Circuit to the Actual Terminal Voltage',
  [
    'Page 11-15 of the ',
    ['Tempco screw plug immersion-heater catalog', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/ScrewPlugHtrCatalogPages.pdf'],
    ' lists TSP01855 in the 240 V single-phase column on the 3 kW row. Using that rating as an independent fixed-resistance example gives R_nom = 240² / 3000 = 19.2 Ω. At an assumed 208 V across the same terminals, with the same wiring and resistance, calculated input is 208² / 19.2 ≈ 2253.3 W. The rated kilowatt number alone therefore does not determine the input available for a tank duty at another voltage.',
  ],
  {
    anchor: 'immersion-heater-rated-voltage-and-delivered-power',
    drawing: {
      src: '/assets/heatthermo-immersion-heater-rated-voltage-and-delivered-power.webp', width: 2304, height: 1776,
      alt: 'Single-phase immersion heater input-power reference based on the TSP01855 240 V 3 kW catalog rating, deriving 19.2 ohms and comparing 3000 W at 240 V with about 2253.3 W at 208 V under unchanged fixed-resistance and full-conduction assumptions',
      caption: 'The single-phase fixed-resistance model gives 3000 W at 240 V and approximately 2253.3 W at 208 V across the stated power terminals. The ratio is (208 / 240)² ≈ 75.1%. The 19.2 Ω value is derived from the rated operating point; it is not a specified cold-test limit. This is a calculated comparison, not measured output or approval to substitute a supply.',
    },
    table: [
      ['Input or result in the independent model', 'Rated-voltage case', 'Lower-voltage comparison'],
      ['Voltage across the same single-phase power terminals', '240 V', '208 V'],
      ['Assumed constant resistance from 240² / 3000', '19.2 Ω', '19.2 Ω'],
      ['Calculated continuous input V² / R', '3000 W', 'Approximately 2253.3 W'],
      ['Fraction of the stated rated power', '100%', 'Approximately 75.1%'],
      ['Actual installed input and tank heat-up time', 'Require operating and heat-duty evidence', 'Require operating and heat-duty evidence'],
    ],
    tableNote: 'The comparison assumes a constant resistance, unchanged connections and continuous full conduction. Actual element resistance changes with temperature, while switching duty and SCR or other power-control waveforms can change the average input. Verify the rated circuit, actual operating voltage and appropriate power measurements with the equipment documentation. This source example is single phase: do not substitute a line-to-neutral voltage for a line-to-line circuit, apply this simple two-terminal model to arbitrary three-phase or dual-voltage connections, or infer a permitted wiring change. Confirm any separate auxiliary supplies and control ratings. Use the resulting available power together with actual liquid mass and specific heat, vessel heating, losses and concurrent process loads when assessing warm-up. Do not infer installed temperature, minimum liquid cover or a guaranteed heating time from this electrical calculation.',
    links: [
      ['Calculate heat-up duty using the actual liquid inputs', '/guides/immersion-heater-sizing/#calculate-heat-up-power-or-time'],
      ['Identify the circuit across the terminals before comparing resistance', '/guides/heating-element-resistance/#calculate-resistance-for-the-circuit-across-the-terminals'],
      ['Retain liquid, duty and mounting checks', '#industrial-immersion-heater-liquid-and-duty'],
    ],
  },
];
const surfaceConstructionBendingReference = [
  "Surface Thermocouple Bending: Rigid Tube and MI Sheath Are Different Constructions",
  [
    "Page 4 of the ",
    [
      "WIKA TC50 datasheet TE 65.50, 02/2026",
      "https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6550_en_co.pdf"
    ],
    " lists 3 or 6 mm metallic-probe diameters and separately describes two constructions. The tubular design is rigid to the metal probe tip and must not be bent. In the sheathed design, the flexible portion is mineral-insulated cable. For that design the source permits a radius of three times the sheath diameter, except at the transition. Identify the selected construction and its permitted bend region before fitting it around equipment."
  ],
  {
    "anchor": "surface-thermocouple-rigid-versus-mi-bending",
    "drawing": {
      "src": "/assets/heatthermo-surface-thermocouple-rigid-versus-mi-bending.webp",
      "width": 2304,
      "height": 1776,
      "alt": "Surface thermocouple construction reference separating the WIKA TC50 rigid tubular design from the bendable mineral-insulated sheath portion, with conditional source 3D radius examples of 9 mm for 3 mm sheath and 18 mm for 6 mm sheath while excluding the transition",
      "caption": "The TC50 source states that the rigid tubular construction must not be bent. Its sheathed MI design allows the stated 3D radius except at the transition. Independent multiplication gives 9 mm for a 3 mm sheath and 18 mm for a 6 mm sheath, where that source rule and the selected drawing apply. No bend arc or radius datum is inferred from the diameter alone."
    },
    "table": [
      [
        "Item",
        "Source field",
        "Installation check"
      ],
      [
        "Tubular design",
        "Rigid construction; must not be bent",
        "Confirm the supplied construction rather than relying on appearance"
      ],
      [
        "Sheathed design",
        "Flexible portion is MI cable; radius 3D except at the transition",
        "Locate the permitted MI portion and transition on the approved drawing"
      ],
      [
        "Conditional 3 mm MI example",
        "3D = 9 mm",
        "Confirm the applicable radius reference and forming restrictions"
      ],
      [
        "Conditional 6 mm MI example",
        "3D = 18 mm",
        "Confirm the applicable radius reference and forming restrictions"
      ]
    ],
    "tableNote": "The outside diameter does not identify the internal construction or authorize reshaping a finished assembly. Keep the rigid tip, MI section, transition, flexible connecting cable and contact mount distinct. Obtain the approved bend radius and its reference, angle, permitted forming location and any restrictions on repeated bending. Review the contact face, actual sensing point, mounting support, lead exit and local temperature after the geometry is defined. The illustration does not infer the bend shape, junction position, transition length or HeatThermo forming limits. The previously listed mounting-block dimensions and complete length A require their own drawing checks.",
    "links": [
      [
        "Retain the mounting envelope and bore comparison",
        "#surface-thermocouple-mount-envelope-and-bore"
      ],
      [
        "Check contact and replacement access",
        "#surface-contact-and-service"
      ],
      [
        "Match mounting to the intended measurement point",
        "/guides/thermocouple-types/#match-the-mounting-to-the-sensing-point"
      ]
    ]
  }
];

const bearingBodyFlangeReference = [
  "Bearing RTD Fit: Separate Body Diameter, Flange Diameter and the Passing Route",
  [
    "Page 2 of ",
    [
      "Pyromation’s Miniature Temperature Sensors catalog",
      "https://www.pyromation.com/Lit/BSCatalog.pdf"
    ],
    " lists the miniature RTD Case Style B body as 0.188 in diameter by 0.250 in length. Its lower Case Style B illustration separately identifies a flange 0.250 in diameter by 0.030 in axial length. Use those distinct fields to review the bearing pocket, stop face and any narrower passage that the assembly must travel through. These are third-party reference fields, not HeatThermo dimensions."
  ],
  {
    "anchor": "bearing-rtd-body-flange-and-passage",
    "drawing": {
      "src": "/assets/heatthermo-bearing-rtd-body-flange-and-passage.webp",
      "width": 2304,
      "height": 1776,
      "alt": "Bearing RTD nominal diameter comparison from Pyromation Case Style B showing a 0.188 inch body and 0.250 inch flange, with a separate assumed 0.200 inch passing opening that is larger than the body but smaller than the flange",
      "caption": "The concentric circles compare only the published nominal diameters: 0.188 in body = 4.7752 mm, and 0.250 in flange = 6.35 mm. In an independent example with a 0.200 in (5.08 mm) passage through which the whole flange must travel, the body is smaller than the opening but the flange is larger. A flange intentionally retained outside the pocket as a stop has a different fit requirement."
    },
    "table": [
      [
        "Item",
        "Nominal value",
        "Check"
      ],
      [
        "Case Style B body diameter",
        "0.188 in = 4.7752 mm",
        "Actual body limits and the pocket dimensions"
      ],
      [
        "Case Style B body length field",
        "0.250 in",
        "Length reference and intended seated position"
      ],
      [
        "Case Style B flange diameter",
        "0.250 in = 6.35 mm",
        "Whether this feature passes through an opening or remains outside as a stop"
      ],
      [
        "Case Style B flange axial field",
        "0.030 in",
        "Approved axial references; do not infer the overall length by addition"
      ],
      [
        "Independent assumed passing opening",
        "0.200 in = 5.08 mm",
        "Example only; not a recommended pocket or fit"
      ]
    ],
    "tableNote": "Review the complete insertion and withdrawal route, including access holes, liners, steps, retainers, springs and cable attachments. Compare each feature that must pass with the smallest opening along that route, using its actual tolerances. If a flange is designed to stop at the pocket entrance, it need not pass into that pocket; identify the stop face and assembly sequence before judging fit. The source axial fields alone do not establish total length, shoulder position, sensing-tip location or installed contact depth. Obtain the bearing manufacturer’s approved pocket and attachment arrangement and the selected sensor drawing. This nominal diameter example does not establish a clearance tolerance, installed response, bearing temperature accuracy or a HeatThermo product rating.",
    "links": [
      [
        "Retain the bearing RTD lead-resistance check",
        "#bearing-rtd-two-wire-lead-resistance-error"
      ],
      [
        "Match the replacement RTD to its installed pocket",
        "/guides/pt100-wiring-diagram/#match-the-replacement-probe-to-the-installation"
      ],
      [
        "Record stable-temperature comparison conditions",
        "/guides/temperature-sensor-calibration/#compare-readings-at-stable-test-points"
      ]
    ]
  }
];

const referenceEntries = [
  ['surface-mount-thermocouple', surfaceConstructionBendingReference],
  ['bearing-rtd-probes', bearingBodyFlangeReference],
  ['rtd', rtdExcitationSelfHeatingReference],
  ['immersion-heaters', immersionVoltagePowerReference],
  ['type-k-thermocouple-wire', typeKKxGradeReference],
  ['self-adhesive-thermocouples', adhesivePatchFootprintReference],
  ['quartz-immersion-heaters', quartzGuardProtectionReference],
  ['oil-immersion-heaters', oilVolumeMassDensityReference],
  ['flanged-immersion', flangedHeaterNetworkResistanceReference],
  ['cartridge-heaters-with-controllers', cartridgeControllerOffIsolationReference],
  ['multipoint-thermocouples', multipointLoggerInputsTimingReference],
  ['rtd', threeWireRtdMismatchModelReference],
  ['extruder-barrel-heaters', extruderBandClampWidthReference],
  ['thermocouple-feedthroughs', thermocoupleFeedthroughContactCountReference],
  ['bearing-rtd-probes', bearingRtdLeadResistanceReference],
  ['heater-control-panels', heaterPanelContactorCategoryReference],
  ['flanged-thermowells', flangedWellNominalAndStemReference],
  ['handheld-thermocouple-probes', handheldShaftTipDimensionsReference],
  ['surface-mount-thermocouple', surfaceMountEnvelopeReference],
  ['low-density-cartridge-heaters', lowDensityActualDiameterReference],
  ['plating-tank-heaters', platingProtectorServiceReference],
  ['type-n', typeNCurveMismatchReference],
  ['self-adhesive-thermocouples', adhesiveComponentLimitsReference],
  ['infrared-heaters', infraredVoltagePowerReference],
  ['dry-block-calibrators', dryBlockLengthClearanceReference],
  ['temperature-calibration-baths', bathOpeningHolderPassageReference],
  ['rtd-calibrators', rtdSpanExcitationReference],
  ['type-e', typeEIntervalSensitivityReference],
  ['thermocouple-calibrators', calibratorReferenceJunctionAccuracyReference],
  ['tankless-water-heater-elements', tanklessVoltageActivationReference],
  ['tankless-water-heater-elements', tanklessSamePowerConfigurationReference],
  ['rtd-temperature-transmitters', rtdLowSupplyLoopBudgetReference],
  ['type-s', typeSInputOutputReference],
  ['thermocouple-extension-wire', extensionCopperTransitionReference],
  ['infrared-thermocouple-sensors', infraredCalibrationTargetReference],
  ['reference-thermometers', referenceReadoutProbeAccuracyReference],
  ['temperature-limit-controllers', limitRelayResetTimerReference],
  ['flexible-sheathed-thermocouples', formedThermocoupleLengthReference],
  ['high-temperature-thermocouple-wire', highWireModelInsulationReference],
  ['bare-wire-thermocouples', bareWireDiameterLoopReference],
  ['copper-immersion-heaters', copperWaterWettedMaterialReference],
  ['copper-immersion-heaters', copperEqualLoadReplacementCheck],
  ['low-watt-density-water-heating-elements', waterLoadingActiveAreaReference],
  ['low-watt-density-water-heating-elements', waterLoadingPercentageCheck],
  ['thermostatic-immersion-heaters', immersionThermostatContactLoadReference],
  ['food-thermocouple-probes', foodTipThreadDepthReference],
  ['waterproof-thermocouples', waterproofM12BoundaryReference],
  ['exposed-junction-thermocouples', exposedJunctionCodeTransitionReference],
  ['micro-thermocouples', miniatureSheathEnvelopeReference],
  ['magnetic-thermocouples', magneticContactRetentionReference],
  ['roller-surface-thermocouples', rollerSurfaceSpeedReference],
  ['flexible-heaters', flexibleConstructionThicknessReference],
  ['metal-jacketed-drum-heaters', metalDrumLegacyControlReference],
  ['inline-oil-heaters', inlineOilInterfaceControlReference],
  ['type-c', typeCWireErrorBandReference],
  ['kiln-thermocouples', kilnLengthProjectionReference],
  ['ceramic-thermocouple-insulators', ceramicInsulatorBoreLengthReference],
  ['nozzle-band-heaters', nozzleBandLeadWidthReference],
  ['ceramic-strip-heaters', ceramicStripVoltageMountReference],
  ['band-heaters-with-thermocouples', bandThermocoupleSensingReference],
  ['thermocouple-connectors', standardConnectorPartReference],
  ['thermocouple-crimp-connectors', crimpSpliceAndSheathInsertReference],
  ['pcb-thermocouple-connectors', pcbConnectorVariantReference],
  ['spring-loaded-thermocouple', adjustableBayonetLengthReference],
  ['thermocouple-bayonet-adapters', bayonetAdapterLengthReference],
  ['miniature-thermocouple-connectors', miniatureConnectorPitchReference],
  ['mica-strip-heaters', micaStripTerminationReference],
  ['washdown-unit-heaters', washdownHeaterClearanceReference],
  ['over-the-side-immersion', overSideTankClearanceReference],
  ['high-temperature', furnaceElementWireReference],
  ['ceramic-sheathed-thermocouples', ceramicAssemblySupportReference],
  ['mineral-insulated', miBendAndTransitionReference],
  ['oil-immersion-heaters', oilGradeViscosityReference],
  ['circulation-heaters', circulationPartAndBoundaryReference],
  ['compressed-air-heaters', airHeaterFlowAndHeatedLengthReference],
  ['industrial-digital-thermometers', digitalThermometerResolutionReference],
  ['remote-reading-digital-thermometers', remoteDigitalThermometerLengthReference],
  ['thermocouple-welders', thermocoupleWelderWireAndEnvelopeReference],
  ['heating-cables', heatTraceExposureAndVoltageReference],
  ['pellet-stove-igniters', pelletIgniterMountingAndResistanceReference],
  ['hot-tub-heating-elements', spaHeaterPlatformReference],
  ['industrial-convection-heaters', convectorHousingAndVoltageReference],
  ['duct-heaters', finnedDuctAirflowReference],
  ['infrared-heating-panels', infraredPanelLoadingReference],
  ['drum-immersion-heaters', drumImmersionLowLevelReference],
  ['drum-immersion-heaters', drumUpperHeatedHeightCheck],
  ['shielded-thermocouples', thermocoupleShieldConnectionReference],
  ['thermowells', thermowellLaggingAndExtensionReference],
  ['pt1000-sensors', wikaTr33Pt1000CurrentAndRangeReference],
  ['rtd-connectors', wikaTr33DirectM12PinReference],
  ['miniature-cartridge-heaters', tempcoMiniatureCatalogSizeMatch],
  ['tubular-heaters', tempcoTubularCatalogPartMatch],
  ['tubular-heaters', tempcoTubularElectricalByDiameterReference],
  ['straight-tubular-heating-elements', tempcoStraightTubularLengthsReference],
  ['u-shaped-tubular-heating-elements', tempcoUShapedBendReference],
  ['flexible-tubular-heaters', tempcoTubularFieldFormingReference],
  ['incoloy-tubular-heating-elements', tempcoIncoloy800And840Reference],
  ['stainless-steel-tubular-heaters', tempcoTubularStainlessSheathReference],
  ['band-heaters', bandHeaterConstructionFitReference],
  ['mica-band-heaters', tempcoMicaBandClampLimitsReference],
  ['ceramic-band-heaters', tempcoCeramicBandRadialBuildReference],
  ['melt-bolt-thermocouples', tempcoFixedMeltBoltProjectionReference],
  ['retractable-melt-bolt-thermocouples', tempcoAdjustableMeltBoltTravelReference],
  ['fast-response-thermocouples', omegaFastThermocoupleTimeConstantReference],
  ['bimetal-thermometers', wikaBimetalDialRangeAndErrorReference],
  ['gas-actuated-thermometers', wikaF73CapillaryBendReference],
  ['soldering-iron-heating-elements', hakkoHeatingElementPartsReferenceReference],
  ['high-temperature-cartridge-heaters', tempcoHighTempCartridgeLeadLimitsReference],

  ...thermocoupleReferences,
  ['thermocouples', thermocoupleAccuracyOrder],
  ['thermocouples', thermocoupleFamilyReference],
  ['thermocouples', thermocoupleFamilyTolerance],
  ...thermocoupleToleranceReferences,
  ['rtd', platinumRtdReference],
  ['pt1000-sensors', platinumRtdReference],
  ['ds18b20-sensors', ds18b20Reference],
  ['threaded-thermocouple', screwInTypeKSelection],
  ['threaded-thermocouple', probeThreadIdentification],
  ['threaded-thermocouple', threadedProbeDrawingLengthCheck],
  ['type-k', typeKProbeClearanceCheck],
  ['threaded-rtd-probes', pipeThreadPitchReference],
  ['threaded-thermowells', pipeThreadPitchReference],
  ['screw-plug-immersion', pipeThreadPitchReference],
  ['immersion-heaters', immersionHeaterMountingComparison],
  ['flanged-immersion', flangedHeaterFitExample],
  ['flanged-immersion', flangedReducedNozzleCheck],
  ['evaporator-defrost-heaters', evaporatorDefrostOemReference],
  ['crankcase-heaters', crankcaseBeltHeaterOemReference],
  ['enclosure-heaters', enclosureHeaterThermostatReference],
  ['aluminum-foil-heaters', foilRefrigerationCatalogReference],
  ['strip-heaters', stripSlotReference],
  ['thermocouple-panel-jacks', omegaMpjPanelReference],
  ['mosi2-heating-elements', kanthalMosi2Reference],
  ['silicon-carbide-heating-elements', kanthalGlobarSdReference],
  ['ptfe-immersion-heaters', ptfeClearanceReference],
  ['cartridge-heaters-with-controllers', cartridgeControllerReference],
  ['cartridge-heaters-with-controllers', omronSsrAcDcOutputReference],
  ['finned-strip-heaters', finnedStripReplacementReference],
  ['coil-heaters', hotRunnerCoilReference],
  ['duct-temperature-sensors', ductSensorLengthReference],
  ['silicone-rubber-heaters', siliconeHeaterMountingReference],
  ['polyimide-heaters', polyimideHeaterCatalogReference],
  ['thin-film-rtd-elements', thinFilmRtd0805Reference],
  ['scr-power-controllers', scrPhaseConfigurationReference],
  ['heat-trace-controllers', heatTraceDeratingReference],
  ['self-regulating-heating-cables', raychemBtvColdStartReference],
  ['pipe-clamp-thermocouples', pipeClampDiameterReference],
  ['dual-element-thermocouples', dualThermocoupleWikaReference],
  ['ptc-ceramic-heaters', stegoPtcInrushReference],
  ['high-density-cartridge-heaters', tempcoCartridgeHeatedLengthReference],
  ['cartridge-heaters-with-thermocouple', tempcoCartridgeJunctionReference],
  ['washer-thermocouples', omegaWasherSeatReference],
  ['flanged-rtd-probes', wikaFlangedRtdImmersionReference],
  ['spring-loaded-rtd-probes', wikaSpringLoadedRtdReference],
  ['hot-runner-temperature-controllers', moldMastersHotRunnerCardReference],
  ['ceramic-fiber-heaters', kanthalCeramicFiberPanelReference],
  ['thermocouple-vacuum-gauge-tubes', televacVacuumGaugeRangeReference],
  ['3d-printer-cartridge-heaters', e3dV6HeaterResistanceReference],
  ['handheld-infrared-pyrometers', flukePyrometerSpotReference],
  ['solid-state-relays', omronSsrHeatSinkReference],
  ['constant-wattage-heating-cables', thermonFpCircuitLengthReference],
  ['bimetal-thermometers', dwyerBtImmersionReference],
  ['silicone-drum-heaters', briskHeatDrumMaterialReference],
  ['ntc-thermistor-probes', [
    'Will a replacement NTC probe meet the controller limits?',
    'Suppose a controller accepts 3,500 to 3,700 Ω at 50 °C. A candidate specified at 3,550 to 3,730 Ω overlaps that window, but its upper limit exceeds the requirement by 30 Ω.',
    {
      anchor: 'ntc-replacement-window', sizingTool: 'ntcFit',
      answer: 'Compare both ends of the specified resistance range at the same temperature and measurement point. Matching the nominal resistance at 25 °C only checks one point.',
      selectionCase: 'A second candidate rated 3,540 to 3,660 Ω leaves 40 Ω on each side at this point. Repeat at cold start and the hottest operating point, including any harness resistance seen by the controller.',
      tableNote: 'Enter candidate limits as seen at the controller. Add the minimum external loop resistance to the probe minimum and the maximum to the probe maximum. These examples assume no parallel leakage. If a reading drops after washdown, isolate and inspect the connector before accepting a new curve.',
      links: [['Check the example 10K chart', '#vishay-ntc-10k-curve-reference'], ['Estimate B from two readings', '/guides/ntc-thermistor-guide/#ntc-beta-calculator']],
    },
  ]],
  ['ntc-thermistor-probes', vishayNtcResistanceReference],
  ['nichrome-heating-elements', kanthalNichromeWireReference],
  ['sauna-heating-elements', harviaSaunaElementRatingsReference],
  ['sanitary-thermowells', wikaTw22SealReference],
  ['quartz-immersion-heaters', tempcoQuartzHotZoneReference],
  ['quartz-immersion-heaters', quartzSameLengthCoverCheck],
  ['capillary-thermostats', robertshawBulbFitReference],
  ['finned-tubular-heaters', tempcoFinnedFormingReference],
  ['ceramic-thermocouple-protection-tubes', wikaCeramicTubeStackReference],
  ['controlled-heating-tapes', briskHeatTapeControlReference],
  ['thermocouple-connection-heads', wikaConnectionHeadPortReference],
  ['right-angle-cartridge-heaters', tempcoRightAngleElbowReference],
  ['titanium-immersion-heaters', processTechnologyTitaniumMountReference],
  ['titanium-immersion-heaters', titaniumOpeningWidthCheck],
  ['fine-wire-thermocouples', omegaFineWireDiameterReference],
  ['high-temperature-thermocouple-connectors', omegaHighTempConnectorEnvelopeReference],
  ['split-sheath-cartridge-heaters', daltonWattFlexBoreReference],
  ['tube-skin-thermocouples', wikaTubeSkinSheathBendReference],
  ['rtd-connectors', wikaRtdM12PinReference],
  ['kiln-heating-elements', skuttKm1027ElementPartsReference],
  ['needle-thermocouples', testoNeedleTipReference],
  ['thermocouple-terminal-blocks', omegaTerminalBlockRailReference],
  ['brew-kettle-heating-elements', boilCoilKettleEnvelopeReference],
  ['brew-kettle-heating-elements', brewKettleObstructionCheck],
  ['ptc-air-heating-elements', stegoPtcFanHeaterDepthReference],
  ['heated-hoses', gracoHeatedHoseBendReference],
  ['miniature-cartridge-heaters', tempcoMiniatureColdEndReference],
  ['miniature-rtd-probes', wikaTr33NeckReference],
  ['bimetal-temperature-switches', wikaTfs135ResetReference],
  ['quartz-infrared-heating-elements', ceramicxQuartzEnvelopeReference],
  ['sanitary-rtd-probes', sanitaryWikaTr21Reference],
  ['ceramic-infrared-heating-elements', ceramicxTroughReference],
  ['high-temperature-lead-wire', radixLeadWireReference],
  ['handheld-thermocouple-readers', handheldThermocoupleReaderReference],
  ['wireless-thermocouple-systems', wirelessThermocoupleSystemReference],
  ['thermocouple-data-loggers', thermocoupleLoggerCatalogReference],
  ['thermocouple-multiplexers', thermocoupleMultiplexerReference],
  ['thermocouple-multiplexers', campbellRemoteReferenceBlock],
  ['thermocouple-selector-switches', thermocoupleSelectorOemReference],
  ['thermocouple-temperature-transmitters', thermocoupleTransmitterMountReference],
  ['thermocouple-signal-conditioners', thermocoupleConditionerInputReference],
  ['thermocouple-calibrators', thermocoupleCalibratorReference],
  ['dry-block-calibrators', dryBlockCalibratorReference],
  ['temperature-calibration-baths', calibrationBathReference],
  ['pid-temperature-controllers', pidControllerOutputReference],
  ['rtd-temperature-transmitters', rtdTransmitterModelReference],
  ['rtd-temperature-transmitters', rtdLoopTestReference],
  ['din-rail-temperature-transmitters', dinRailTransmitterReference],
  ['rtd-calibrators', rtdCalibratorExcitationReference],
  ['rtd-calibrators', rtdLoopTestReference],
  ['thermocouple-extension-wire', wireBenchReference],
  ['thermocouple-connectors', wireBenchReference],
  ...thermocoupleWireReferences,
  ['high-temperature-lead-wire', awgReference],
  ['ceramic-power-terminal-blocks', awgReference],
  ['stranded-thermocouple-wire', awgReference],
  ...['rtd', 'pt1000-sensors', 'threaded-rtd-probes', 'flanged-rtd-probes', 'surface-mount-rtd-probes', 'dual-element-rtd-probes']
    .map(id => [id, rtdThermometerTolerance]),
  ...rtdElementToleranceReferences,
];

const priorityAirBlanketBaseEvidence = [
  ['ptc-air-heating-elements', [
    'PTC Air Heater Rating: Retain Inlet Temperature, Flow and Startup Current',
    ['The ', ['DBK PTC Pre-Heater Module data sheet (2022)', 'https://datasheets.dbk-worldwide.com/EN/Datasheets/PTCFinnedResistorHeaters/DBKITM_PTC%20Pre-Heater%20Module_en.pdf'], ' gives a heating-capacity point and a separate maximum inrush field. These are published DBK module examples for reviewing an air heater, not HeatThermo ratings or results for an untested air path.'],
    {
      anchor: 'ptc-air-heater-rated-flow-and-inrush',
      answer: 'Select a PTC air heater against the actual supply and airflow conditions, and check startup separately. DBK lists 1,550 W for its PTC Pre-Heater Module at 10 °C and 250 m³/h, a 220–240 V AC/DC rating and a separate 17 A maximum inrush at 230 V. An independent 1,550/230 calculation gives about 6.74 A; it does not replace the specified inrush or define its duration. The listed module outline is 120 × 228 × 52 mm, ordered as length × width × height. Specify whether the required supply includes a fan, and establish delivered flow at the installed system pressure. A catalog capacity point or a complete fan-heater example does not establish the performance of every bare core or enclosure.',
      table: [
        ['DBK source field', 'Published condition', 'Selection check'],
        ['Heating capacity', '1,550 W at 10 °C and 250 m³/h', 'Retain both air conditions; verify actual flow through the fins.'],
        ['Supply / startup', '220–240 V AC/DC; maximum inrush 17 A at 230 V', 'Check cold-start waveform and duration, supply and switching separately from steady duty.'],
        ['Module outline', '120 × 228 × 52 mm (L × W × H)', 'Include mounting, wires, air passage and the fan or air source.'],
      ],
      tableNote: 'The source states that its data do not replace independent application tests. Confirm the complete selected module and rating conditions. Do not transfer the dimensions or heating capacity of the separate STEGO fan assemblies to this DBK module, or infer a guaranteed outlet temperature from the wattage alone.',
      links: [['Review a fan and heater at the installed operating point', '/heating-elements/duct-heaters/inline/with-fan/#fan-heater-operating-point-and-power-basis']],
    },
  ]],
  ['composite-repair-heating-blankets', [
    'Composite Curing Blanket Fit: Heated Area, Cold Outline and Vacuum Seal',
    ['The ', ['BriskHeat SRV catalog sheet, p. 204', 'https://www.briskheat.com/cdn/shop/files/srv_silicone_rubber_composite_curing_heating_blankets_with_vacuum_seal-catalog_1.pdf?v=2088793886233646695'], ' separates heated area from blanket size. Its ', ['composite curing blanket instructions, pp. 5–6', 'https://www.briskheat.com/cdn/shop/files/10362-08-curing-blanket-instructions-rev_h.pdf?v=13982077056596852313'], ' address surface contact, sensor placement and the vacuum-sealing region. These are manufacturer reference conditions, not our product dimensions or an approved resin cure recipe.'],
    {
      anchor: 'composite-curing-blanket-heated-area-and-seal',
      answer: 'Size a composite curing blanket by the active heated footprint and the complete installed outline. BriskHeat’s SRV catalog example lists a 6 × 6 in heated area, a 9 × 12 in blanket size and 180 W. Using the entire blanket outline as the heated area would include unheated regions. Seal construction also changes the listed flexibility: 3 in (76 mm) radii with the blanket seal, versus 0.25 in (6 mm) without it. Keep the catalog’s nominal units and confirm the actual port, border and seal drawing. The instructions place the control sensing device between the blanket and the surface to be cured and require good contact. Follow the approved resin or repair schedule and verify the loaded arrangement; the 450 °F (232 °C) maximum exposure field is not a cure setting or a uniformity result.',
      table: [
        ['SRV source field', 'Catalog example', 'What to keep separate'],
        ['Active heated area', '6 × 6 in (152 × 152 mm)', 'Repair coverage and actual temperature-monitoring locations.'],
        ['Overall blanket size', '9 × 12 in (229 × 305 mm)', 'Unheated outline, ports, seal and lead clearance.'],
        ['Listed power', '180 W; catalog density 5 W/in²', 'Actual voltage, zones and hot-bonder connection; not a universal cure duty.'],
        ['Flexibility', 'With seal: 3 in (76 mm) radii; without seal: 0.25 in (6 mm)', 'The selected seal construction and installed contour.'],
      ],
      tableNote: 'The inch/mm pairs above are the source’s nominal labels, not new tolerances. Do not infer individual border widths, port positions or a drawing scale from total dimensions. The instruction manual distinguishes the unheated vacuum-sealing region from the heated section. Review the exact blanket, contact, control and independent monitoring positions, insulation and the approved cure procedure; neither a catalog density nor an exposure limit establishes cure uniformity.',
      links: [['Plan channel timing and records for the cure', '/temperature-controls/thermocouple-data-loggers/#thermocouple-logger-channel-timing-and-record-plan']],
    },
  ]],
  ['drum-base-heaters', [
    'Drum Base Heater Fit: Platen, Base and Complete Unit Dimensions',
    ['The ', ['HBD Base Drum Heater technical sheet published by Thorne & Derrick, pp. 2–3', 'https://www.heatingandprocess.com/wp-content/uploads/2016/09/Drum-Heater-%E2%80%93-Base-Drum-Heater-HBD-Spec-Sheet.pdf'], ' describes a catalog heater for metal drums and lists the platen, base and control enclosure separately. Use it as a selection example, not as HeatThermo dimensions, load capacity or a heating-time test.'],
    {
      anchor: 'drum-base-heater-platen-and-overall-envelope',
      answer: 'Check the full drum base heater and container interface before selecting by drum capacity. The cited HBD sheet describes 200–210 litre metal drums, a 550 mm platen top, a 600 mm base and an overall unit measuring 880 × 600 × 105 mm. The control enclosure therefore matters to floor space and access even when the drum fits the top. The sheet lists 900 W, 110 V or 230 V versions and a 0–150 °C thermostat. Match the selected supply version and verify the drum bottom profile, contact, filled mass and allowed local temperature. The thermostat range does not guarantee a contents temperature or heating time. The catalog’s metal-drum application also does not qualify plastic containers; actual container and load approval require their own evidence.',
      table: [
        ['HBD source field', 'Published example', 'Installation review'],
        ['Container', '200–210 litre metal drums', 'Actual bottom profile, material, loaded mass and handling.'],
        ['Platen / base', 'Top Ø550 mm; base Ø600 mm; platen height 70 mm', 'Contact surface and supporting envelope are separate fields.'],
        ['Complete unit', '880 mm long × 600 mm wide × 105 mm high', 'Include control access, cable route and service space.'],
        ['Electrical / control', '900 W; 110 V or 230 V; thermostat 0–150 °C', 'Select the voltage version; verify process and contact temperatures independently.'],
      ],
      tableNote: 'These dimensions and ratings belong to the cited HBD configuration. A nominal 200 litre label does not specify the permitted filled mass, base fit or compatibility of another drum. The source’s separate heating graph uses an HBD together with an HIJD insulated jacket; it is not a standalone heating-time guarantee for another material, fill or installation.',
      links: [['Review contact, retention and temperature sensing', '/guides/choose-a-heating-element/#mount-contact-heaters']],
    },
  ]],
];

const flatRingAreaEvidence = [
  ['ring-heaters', [
    'Flat Ring Heater Dimensions: Annular Face, Holes and Active Area',
    ['The ', ['Tempco mica strip heater catalog, p. 8-26', 'https://www.tempco.com/Tempco/Resources/08-Strip-Resources/MicaStripCatalogPages.pdf'], ' requests inside and outside diameters, electrical ratings and termination type for ring heaters, plus mounting-hole locations and sizes when needed. The geometry below is an independent hypothetical example, not a Tempco or HeatThermo model, an offered size or an approved power rating.'],
    {
      anchor: 'flat-ring-heater-annular-area-and-cutouts',
      answer: 'Specify a flat ring heater by the inner and outer diameters, thickness, hole pattern, working face and terminals. For one annular face, A = π × (OD² − ID²) / 4. In an independent hypothetical example with OD 200 mm and ID 100 mm, the geometric face is about 235.62 cm². Four non-overlapping Ø8 mm holes located wholly within that annulus remove about 2.01 cm², leaving 233.61 cm² of geometric face. An assumed 300 W divided by this remaining area gives about 1.28 W/cm². This quotient does not establish active winding area or allowable watt density: cold margins, terminal cutouts and the heating layout remain unspecified. Use the actual active-area drawing and verify contact, retention, heat transfer and temperatures before setting the electrical rating.',
      table: [
        ['Field', 'Source or independent example', 'What to verify'],
        ['Order dimensions', 'Tempco p. 8-26: ID, OD, electrical rating, termination type; hole locations and sizes', 'Add thickness, datum face, contact and service access on the selected assembly drawing.'],
        ['One annular face', 'Assumed OD 200 mm, ID 100 mm: area ≈ 23,561.94 mm² = 235.62 cm²', 'Use π × (OD² − ID²) / 4 with same-unit diameters; exclude the center opening. This is one geometric face, not both faces or an approved winding area.'],
        ['Mounting holes', 'Assumed four Ø8 mm holes: total ≈ 2.01 cm²; remaining face ≈ 233.61 cm²', 'This subtraction assumes separate holes wholly inside the annulus. Check all actual cutouts and inactive regions.'],
        ['Illustrative area quotient', 'Assumed 300 W / 233.61 cm² ≈ 1.28 W/cm²', 'Arithmetic only; no offered ring, thermal test or allowable surface loading is established.'],
      ],
      tableNote: 'The example dimensions and wattage are explicit assumptions and must not be used as production specifications. A rectangular strip’s area formula or catalog watt-density limit cannot simply be transferred to this annular geometry. Obtain the selected heater’s active layout, construction limits, mating surface, mounting details and operating conditions; the inner opening and the complete terminal envelope also need their own fit checks.',
      links: [['Use the defined active area for surface loading', '/guides/heating-element-watt-density/#surface-watt-density']],
    },
  ]],
];

const transitionAndHeadInstallationEvidence = [
  ['inconel-thermocouples', [
    'Keep the Cable Transition Outside Its Temperature Limit',
    ['The ', ['WIKA TC50 data sheet TE 65.50, 02/2026, pages 4–5', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6550_en_co.pdf'], ' includes an Alloy 600 sheath option for its MI construction and separates the sensor, connecting cable, transition and connector temperature limits. This construction example explains which locations to check; it does not supply a service rating for every Inconel-sheathed probe.'],
    {
      anchor: 'inconel-probe-transition-hot-zone',
      answer: 'For a furnace-wall or heated-tool installation, mark the hot-zone boundary and the sheath-to-cable transition on the same drawing. Where the selected TC50 MI design has temperature-limited connecting components, the source requires enough metal length to place them outside the hot zone. It also excludes the transition from immersion, bending and compression-fitting attachment. Establish the actual local temperatures and approved geometry for the replacement; moving the transition outside a wall is not by itself proof that it stays within its limit.',
      table: [
        ['Location to mark', 'Selection or replacement check'],
        ['Sensing tip and exposed sheath', 'Retain the required sensing depth from the installed mounting reference. Review the actual sheath alloy, thermocouple type, atmosphere, continuous exposure and cycling.'],
        ['Mounting and hot-zone boundary', 'Locate the wall, insulation, clamp or fitting and any heat-conducting path toward the termination. Do not infer a safe stand-off distance from insertion length alone.'],
        ['Sheath-to-cable transition', 'Check the seal and transition temperature limit at that location. For the cited TC50 design, keep this region out of the process and do not bend it or attach a compression fitting to it.'],
        ['Lead and connector', 'Check the installed temperature along the lead route and at the connector, as well as the matching thermocouple circuit and polarity. A higher-temperature sheath does not upgrade these components.'],
      ],
      tableNote: 'Use the selected assembly drawing and component specifications. No universal furnace stand-off length, allowable probe temperature, response time or service life is established by this reference. The existing Type K drawing dimensions and Alloy 600 material data remain separate checks.',
      links: [['Specify sheath, junction, geometry and lead conditions', '#inconel-probe-sheath-selection'], ['Distinguish alloy material properties from a probe rating', '#inconel-600-material-identity-and-probe-temperature']],
    },
  ]],
  ['thermocouple-connection-heads', [
    'Check the Transmitter Fit and Complete Head Sealing',
    ['The ', ['WIKA TC10-B data sheet TE 65.02, 08/2025, pages 4, 13 and 17', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6502_en_co.pdf'], ' distinguishes the connection-head protection from that of the complete instrument, gives assembly sealing conditions and requires the built-in transmitter limits and approvals to be checked separately. Use the BSZ-H port examples above to identify interfaces, then review the complete installed configuration.'],
    {
      anchor: 'thermocouple-head-transmitter-fit-and-sealing',
      answer: 'A replacement housing must accommodate the selected insert or transmitter, its terminals and its wiring with the cover closed. Match both external threads and the internal mounting drawing. Check the hottest expected temperature inside the head against the installed electronics limits. The head model or thread size alone does not establish either transmitter compatibility or complete-assembly ingress protection.',
      table: [
        ['Replacement question', 'Evidence to check'],
        ['Will the insert or transmitter fit?', 'Compare its mounting pattern and installed height with the head drawing. Include terminals, wire-bend clearance, cover seal and access for tightening the connections.'],
        ['Will the electronics remain within their limits?', 'Use the actual transmitter operating instructions and local head-temperature conditions. Keep medium temperature, head ambient conditions and electronics limits separate.'],
        ['Will the cable entry seal?', 'Match the cable gland to the port and the actual cable outside size. Follow the selected assembly instructions for seals, threaded connections and tightening.'],
        ['Does the head rating apply to the complete probe?', 'Not automatically. The TC10-B source states that complete-instrument protection can differ from the head and conditions it on the suitable thermowell, gland, cable size and threaded assembly.'],
        ['Are hazardous-area approvals interchangeable?', 'No. Check the complete ordered configuration and applicable documentation. The source notes that transmitters have their own hazardous-area certificates; the housing name is not approval for every combination.'],
      ],
      tableNote: 'These are selection checks from a manufacturer reference, not an IP test result or approval for a HeatThermo housing. Use the actual housing, insert or transmitter, cable gland, seals and assembled-probe documentation. Confirm what is included in the quoted supply.',
      links: [['Identify the separate cable and neck threads', '#wika-bsz-h-head-port-reference'], ['Specify a terminal block', '/temperature-sensors/accessories/terminal-blocks/'], ['Specify a complete probe with connection head', '/thermocouples/connection-head/']],
    },
  ]],
];

const probeChecks = [
  ['rtd', ['When does a two-wire Pt100 need lead compensation?',
    'At 100 °C the nominal element is 138.5055 Ω. With 1 Ω on each side, an uncompensated input sees 140.5055 Ω and indicates about 105.28 °C. Enter the resistance of each path at its service temperature.',
    {
      anchor: 'pt100-lead-error', sizingTool: 'pt100Leads',
      answer: 'Compare the error from both leads and their contacts with the portion of the measurement budget reserved for wiring.',
      selectionCase: 'For a 0.5 °C wiring allowance this installation exceeds the budget. A three-wire input can reduce the error if the paths match. If one leg runs through a hotter cable tray, consider a four-wire input with separate sense leads or a local transmitter.',
      tableNote: 'The calculator inverts the full nominal curve. A fixed subtraction set at room temperature cannot track changes in lead resistance.',
      links: [['Check three-wire path readings', '/guides/pt100-wiring-diagram/#pt100-three-wire-meter-readings'], ['Convert a measured resistance', '/guides/pt100-resistance-chart/#pt100-inverse']],
    }]],
  ['thermowells', ['Will the replacement thermowell reach the same point in the pipe?',
    'A 150 mm insertion through a 40 mm stand-off projects 110 mm into a pipe with a 250 mm inside diameter. This puts the tip 15 mm short of the centerline and leaves 140 mm to the far wall.',
    {
      anchor: 'well-tip-position', sizingTool: 'wellProjection',
      answer: 'Subtract the distance from the installed mounting face to the near inner wall from the face-to-tip length. Use the actual internal diameter after lining.',
      selectionCase: 'If a replacement nozzle increases the stand-off to 65 mm, projection falls to 85 mm. Restoring 110 mm would require a 175 mm face-to-tip dimension. Review the changed unsupported length and flow loads before ordering.',
      tableNote: 'For a threaded well, establish the installed reference after thread engagement. For angled or offset ports, measure the available path from a section drawing instead.',
      links: [['See the insertion and bore drawing', '/guides/thermowell-selection-guide/#thermowell-insertion'], ['Review stainless steel grades', '/guides/thermowell-selection-guide/#stainless-well-grade']],
    }]],
];

export const productReferences = new Map();
for (const [id, section] of [...englishBenchmarks, ...parameterExamples, ...processCases, ...serviceCases, ...applicationCases, ...replacementCases, ...dutyCases, ...purchaseCases, ...sensorCases, ...connectionCases, ...powerCases, ...controllerCases, ...contactCases, ...bandCases, ...insertCases, ...cartridgeCases, ...cartridgeVerification, ...stripVerification, ...infraredVerification, ...airVerification, ...flowVerification, ...bathVerification, ...sheathVerification, ...tankVerification, ...mountVerification, ...waterVerification, ...kitchenVerification, ...vaporVerification, ...wellVerification, ...applianceVerification, ...controlSelection, ...wireSelection, ...probeChecks, ...heaterSelectionCases, ...referenceEntries, ...productFitEvidence, ...liquidAndWiringEvidence, ...protectionAndNobleWireEvidence, ...airMeasurementEvidence, ...liquidDutyEvidence, ...steamCapacityUnitEvidence, ...sensorFitEvidence, ...cableAndMountEvidence, ...keywordProductEvidence, ...polyimideAndRtdEvidence, ...ceramicAndTraceEvidence, ...wireAndUnitsProductEvidence, ...padAndMultipairEvidence, ...wellAndFlowEvidence, ...coilAndHoseEvidence, ...castInterfaceEvidence, ...alloyAndCfEvidence, ...terminalAndAirQualityEvidence, ...threeProductSelectionEvidence, ...heaterCircuitAndFitEvidence, ...priorityAirBlanketBaseEvidence, ...flatRingAreaEvidence, ...transitionAndHeadInstallationEvidence, ...mountingAndRtdClassEvidence, ...cartridgeInstallationEvidence, ...enclosureControlEvidence, ...thermocoupleTransitionEvidence, ...powerControlMeasurementEvidence, ...serviceSections]) {
  if (!productReferences.has(id)) productReferences.set(id, []);
  productReferences.get(id).push(section);
}
