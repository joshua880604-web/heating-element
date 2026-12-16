// Supplier properties and component ratings retain their attribution. Geometry
// below is a hypothetical calculation, not a manufactured HeatThermo design.
const wireSource = 'https://www.kanthal.com/en/products/material-datasheets/wire/resistance-heating-wire-and-resistance-wire/nikrothal-80/';
const hoseSource = 'https://www.graco.com/content/dam/graco/tech_documents/manuals/309/309572/309572EN-ZAV.pdf';

export const coilAndHoseEvidence = [
  ['open-coil-heaters', [
    'Open-Coil Replacement: Coil Span Is Not the Resistance-Wire Length',
    [
      'Calculate cold resistance using the wire path between the specified terminals, not the axial span of the coil. The ',
      ['Kanthal Nikrothal 80 wire data sheet', wireSource],
      ' gives 1.09 Ω·mm²/m resistivity at 20 °C. The hypothetical round-wire helix below uses that material property to show how wire diameter, mean coil diameter, pitch, complete turns and terminal tails enter different parts of the calculation.',
    ], {
      anchor: 'open-coil-span-wire-length-and-cold-resistance',
      sizingTool: 'coilPath',
      selectionCase: 'For the example in the table, the helix uses 1.41725 m of wire. Include both tails to obtain 1.47725 m for a cold end-to-end check. If the tails run cooler or use a different material, calculate their operating resistance separately.',
      table: [
        ['Hypothetical geometry or replacement check', 'Calculation basis and result'],
        ['Wire diameter versus coil diameter', 'Assume 1.00 mm round wire and 10.00 mm coil outside diameter. The wire-centreline helix diameter is D = 10.00 − 1.00 = 9.00 mm. Use this mean diameter, not the outside diameter, for the wire-path calculation. Wire cross-sectional area is A = π × 1.00²/4 ≈ 0.7854 mm².'],
        ['Complete helical turns and axial advance', 'Assume N = 50 complete helical turns with 2.00 mm axial advance per revolution. The start-to-end centreline axial advance is Np = 100.00 mm. This defines the mathematical helix interval; it is not a finished assembly overall-length dimension or the distance between the centres of the first and last of 50 separately counted turns.'],
        ['Wire path in the helix', 'For that constant-diameter, constant-pitch helix, L = N × √[(πD)² + p²] ≈ 1,417.25 mm, or 1.41725 m. The 100 mm axial advance is therefore not the length to enter as conductor length in R = ρL/A.'],
        ['Tail length and cold resistance', 'Add two illustrative 30.00 mm straight tails of the same wire: total conductor length is about 1.47725 m. Using the cited 20 °C resistivity, R = 1.09 × 1.47725 / 0.785398 ≈ 2.05 Ω between the ends of those tails. The model excludes joints, separate lead conductors and dimensional or material tolerances.'],
        ['Installed stretch and replacement acceptance', 'Changing the axial spacing of an existing coil does not by itself add conductor length. Record the as-installed pitch and supports separately from the wire-path length and measured cold resistance. Actual deformation, damage, alloy changes and temperature can change resistance or service behavior; stretching is not a substitute for the specified electrical and mechanical design.'],
      ],
      tableNote: 'All geometry and tail dimensions above are explicitly hypothetical. The nominal 2.05 Ω result is a cold-wire calculation at 20 °C, not a HeatThermo resistance tolerance, wattage, safe voltage or element-temperature rating. Check the actual drawing, conductor grade, terminals, supports, expansion, atmosphere and cooling before approving a replacement. The helix does not model end transitions or provide a winding specification.',
      links: [
        ['Calculate resistance for the developed wire length', '/heating-elements/open-coil-heaters/nichrome/#nichrome-wire-calculator'],
        ['Keep branch resistance and operating watts separate', '#open-coil-heater-circuit-load'],
        ['Check alloy and wire-diameter effects for a nichrome element', '/heating-elements/open-coil-heaters/nichrome/#nichrome-wire-diameter-and-resistance'],
        ['Distinguish cold resistance from operating resistance', '/guides/heating-element-resistance/#heater-resistance-alloy-resistivity-and-temperature'],
      ],
    },
  ]],
  ['heated-hoses', [
    'Heated Hose Replacement: Match the Main Hose, Whip and Sensor Pressure Limits',
    [
      'A higher-rated sensor does not increase the pressure rating of a lower-rated hose. The ',
      ['Graco Power-Lock heated hose manual, 309572ZAV', hoseSource],
      ', page 8, requires the system to stay within the pressure and temperature rating of its lowest-rated component. Pages 32–33 list different limits for the air line, fluid hoses and fluid temperature sensors. These are Graco reference components, not interchangeable parts or HeatThermo ratings.',
    ], {
      anchor: 'heated-hose-system-component-pressure-and-temperature',
      table: [
        ['Graco source component or boundary', 'Replacement implication'],
        ['Standard two-component main hoses', 'Page 32 lists part 246045 at 2,000 psi maximum fluid working pressure and part 246052 at 3,500 psi. The shared product family does not establish the same pressure rating; identify the complete part number and approved configuration.'],
        ['Whip hose', 'The same page lists part 249586 at 2,000 psi and part 246056 at 3,500 psi maximum fluid working pressure. Include the whip, adapters and every pressure-containing connection in the assembly review, not only the long main hose.'],
        ['Fluid temperature sensor (FTS)', 'Page 33 lists FTS part 261669 at 5,000 psi maximum fluid working pressure. Its rating cannot raise a 2,000 psi component limit elsewhere in a compatible assembly. This comparison does not establish that the cited parts can be connected or used together.'],
        ['Air pressure versus fluid pressure', 'Page 32 separately lists 130 psi maximum air working pressure. That air-line figure is not the fluid-hose pressure rating. Identify which passage and connection each stated pressure belongs to.'],
        ['Temperature and complete service conditions', 'The source lists 180 °F / 82 °C maximum fluid operating temperature. Check the selected assembly’s permitted pressure at temperature, fluid and cleaning compatibility, motion and connection ratings. These published maxima do not create a new combined operating envelope or allow the temperature limit to be raised because a sensor has a higher pressure rating.'],
      ],
      tableNote: 'Use the exact assembly documentation and compatible parts schedule. Request the main hose, whip, fittings and sensor identities, the fluid and cleaning temperatures, pressure excursions, and any pressure–temperature derating required by the supplier. The cited parts and limits belong to Graco’s manual; they do not certify a replacement HeatThermo hose or establish suitable materials for another fluid.',
      links: [
        ['Check the hose route and bend envelope', '#heated-hose-route-and-bend-radius'],
        ['Review the temperature-sensor bend-radius example', '#graco-power-lock-fts-bend-reference'],
      ],
    },
  ]],
];
