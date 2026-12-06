// Published supplier parts illustrate replacement checks. They do not establish
// HeatThermo stock, casting capability, ratings or interchangeability.
const platenSource = 'https://www.tempco.com/Tempco/Resources/03-Cast-In-Resources/PlatenDieCatalogPages.pdf';
const bandSource = 'https://www.tempco.com/Tempco/Resources/03-Cast-In-Resources/CastInBandCatalogPages.pdf';
const installationSource = 'https://www.tempco.com/Tempco/Resources/03-Cast-In-Resources/CastInInstall.pdf';

export const castInterfaceEvidence = [
  ['aluminum-platen-heaters', [
    'Aluminum Platen Replacement: The Same Outline and Watts Can Require Different Supplies',
    [
      'Match the full part drawing and electrical rating before treating two platens as substitutes. Page 3-71, Rev 1 (8-18), of the ',
      ['Tempco platen die heater catalog', platenSource],
      ', lists CBH06162 and CBH06225 with the same nominal outline and total wattage but different three-phase supply voltages. The table identifies aluminum parts unless otherwise specified; it does not supply their complete internal wiring or hole coordinates.',
    ], {
      anchor: 'aluminum-platen-part-number-voltage-and-hole-layout',
      answer: 'Check the supply rating before ordering a replacement aluminum platen heater. Tempco CBH06162 and CBH06225 share a 22.750 × 18.000 × 0.750 in outline and 10 kW rating, but are listed for 480 V and 240 V three-phase supplies respectively. For a balanced resistive load at rated voltage, independently calculated line current is about 12.03 A or 24.06 A. The shared outline and 403-hole count do not provide hole coordinates, an internal star/delta diagram or proof of the same working-face temperature distribution. Match the actual drawing, nameplate, circuit and loaded-process acceptance requirements.',
      table: [
        ['Source part / check', 'Replacement requirement'],
        ['CBH06162', '22.750 × 18.000 × 0.750 in length × width × thickness; 10,000 W at 480 V. The note lists 30 in leads, three-phase supply and 403 holes of 1/4 in diameter. These are source dimensions and ratings, not HeatThermo specifications.'],
        ['CBH06225', 'The same 22.750 × 18.000 × 0.750 in nominal outline and 10,000 W, but rated at 240 V. Its note also lists 30 in leads, three-phase supply and 403 holes of 1/4 in diameter. Matching dimensions, watts and hole count do not make the electrical requirements identical.'],
        ['Calculated supply current at rated duty', 'For a balanced resistive three-phase load delivering the listed 10 kW at its rated line-to-line voltage, I = P/(√3 × V): approximately 12.03 A at 480 V or 24.06 A at 240 V. These are calculated line currents, not conductor, contactor or protective-device selections. They do not identify an internal star or delta connection.'],
        ['Hole locations and embedded-element clearance', 'A count and diameter do not locate the holes. Obtain the actual coordinates, datums, depths, threads or through-hole details, internal element route and permitted machining. Do not reconstruct a drilling pattern from the catalog outline or transfer a hole position without checking the buried element.'],
        ['Working face and process acceptance', 'Specify the required contact area, flatness with its measurement conditions, surface finish, clamping and sensor position. Define any uniformity test by measuring area, load, setpoint and stabilization. A shared footprint and wattage do not establish the same loaded face temperature distribution.'],
      ],
      tableNote: 'The cited catalog revision supplies third-party replacement examples and does not establish current availability or compatibility with another machine. A HeatThermo platen requires its own drawing, circuit and acceptance requirements. Use the actual nameplate and terminal diagram for voltage, phase and circuit identity; the current calculation is not a proposal to reconnect either source part to another voltage.',
      links: [
        ['Check machining clearance over an embedded element', '/heating-elements/cast-in-heaters/#cast-in-heater-machining-clearance'],
        ['Define the platen contact and mounting conditions', '/guides/choose-a-heating-element/#mount-contact-heaters'],
        ['Review assumptions for heater line-current calculations', '/calculators/heater-amps/'],
      ],
    },
  ]],
  ['cast-barrel-extrusion-heaters', [
    'Cast Barrel Heater Replacement: Identify the Matched Halves and the Rating of Each Half',
    [
      'A half-round casting must match the retained hardware as well as the circuit. Tempco’s ',
      ['cast-in installation sheet D301', installationSource],
      ' says its half-round castings are machined as matched pairs with identifying numbers stamped on the edge. Page 3-45, Rev 1 (10-13), of its ',
      ['finned cast-in band catalog', bandSource],
      ' separately labels watts and volts for each half. These source conventions explain why a bore size and one resistance reading are insufficient replacement identifiers.',
    ], {
      anchor: 'cast-barrel-matched-halves-and-per-half-rating',
      answer: 'Identify both matched castings and the rating of each half before replacing an extruder barrel heater. Tempco D301 describes half-round castings machined as marked pairs and recommends installing matched pairs. Its CBH10362 catalog rating is 2,800 W at 240 V for each half. Two halves each operated at that rating provide 5,600 W; if connected in parallel to the same 240 V supply, calculated current is about 11.67 A per half and 23.33 A combined. This conditional example does not identify the machine wiring or establish that one new half matches the retained casting, clamp or cooling shroud.',
      table: [
        ['Source / assembly check', 'Before ordering'],
        ['Tempco CBH10362 example', 'The table lists 5.5 in I.D., 8.75 in O.D. and 12.5 in length, aluminum 319, 2,800 W and 240 V each half, single phase, S termination, bolt clamping and FS1 end type. The table key defines S as a screw terminal with a heavy-duty ceramic insulator. Obtain the source drawing for the complete physical interface.'],
        ['One half versus the complete powered set', 'Two halves each energized at their listed 2,800 W deliver 5,600 W combined. If both 240 V single-phase halves are connected in parallel to the same rated 240 V supply, the calculated current is about 11.67 A per half and 23.33 A combined. This conditional calculation does not specify the actual machine wiring or approve a different connection.'],
        ['Matched-pair identity', 'Record the markings on both castings, the barrel dimensions and the original pair drawing. D301 recommends installing matched pairs. When retaining one half, obtain the supplier’s confirmation of fit, clamping and replacement compatibility; a similar electrical rating does not establish a matched machined bore.'],
        ['Machined barrel contact', 'D301 calls for a clean, smooth mating surface and correct seating and clamping. It does not recommend heat-transfer paste on machined, smooth barrel surfaces. Review the actual assembly’s fit, finish, expansion and fastening procedure; do not treat a paste layer as a correction for a mismatched bore.'],
        ['Fins, end type and installed cooling path', 'Match the actual casting envelope, end features, terminal space, shroud and airflow route. The listed outside diameter alone does not establish the complete installed clearance, fan requirement or cooling capacity. Confirm the minimum flow and required heating/cooling behavior with the machine conditions.'],
      ],
      tableNote: 'These details belong to the cited Tempco parts and installation guidance. They do not make CBH10362 a HeatThermo model or prove that a single replacement half is interchangeable. Request both casting drawings, pairing marks, electrical circuits, sensors, fastening requirements and cooling layout for the real barrel zone. The illustrative currents do not size wiring or protection.',
      links: [
        ['Review the barrel zone and cooling layout', '#cast-barrel-heater-zone-and-cooling'],
        ['Keep the casting and buried heater drawing together', '/heating-elements/cast-in-heaters/#cast-in-heater-machining-clearance'],
        ['Compare the separate band-heater configuration', '/heating-elements/band-heaters/extruder-barrel/'],
      ],
    },
  ]],
];
