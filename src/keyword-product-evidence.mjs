// Keyword research identifies customer tasks; these manufacturer references
// supply the technical basis. Illustrative calculations are not factory ratings.
const btvSource = 'https://cdn.chemelex.com/Product%20Documents/Data%20Sheets/RAYCHEM-DS-H51086-BTV-EN.pdf';
const siliconeSource = 'https://www.tempco.com/Tempco/Resources/09-Flexible-Resources/SiliRubberCatalogPages.pdf';
const micaSource = 'https://www.tempco.com/Tempco/Resources/01-Band-Resources/DurabandsCatalogPages.pdf';
const finnedSource = 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/FinnedTubularSpecsTolrncs.pdf';

export const keywordProductEvidence = [
  ['self-regulating-heating-cables', [
    'Self-Regulating Heat Tracing: Power Output and Circuit-Length Adjustments Are Different',
    [
      'Pages 2–3 of the ', ['RAYCHEM BTV data sheet H51086, EN-2504', btvSource],
      ', separate power-output adjustment factors, circuit-length adjustment factors and exposure limits. Check the selected model and actual supply voltage before comparing a heat-loss calculation with the permissible circuit length.',
    ], {
      anchor: 'self-regulating-heat-trace-voltage-output-and-exposure',
      table: [
        ['RAYCHEM source field', 'Condition to retain in the heat-trace design'],
        ['5BTV2-CR/CT at 208 V', 'The adjustment table lists 0.91 for power output and 0.94 for circuit length. Use each in its own check against the applicable BTV2 reference data; the length factor is not the output factor.'],
        ['5BTV2-CR/CT at 277 V', 'The same row lists 1.08 for power output and 1.09 for circuit length. A 9% length adjustment does not mean a 9% output increase. Use the manufacturer’s design method with the correct voltage, breaker and startup condition.'],
        ['Output curve and operating pipe temperature', 'The published curves are nominal power output on metal pipes at 120 and 240 V, plotted against pipe temperature. Compare the applicable output at the required maintain temperature with the pipe heat loss. Do not replace the pipe temperature with the ambient startup temperature from the circuit-length table.'],
        ['Continuous and intermittent exposure', 'The BTV source lists 150 °F (65 °C) maximum maintain or continuous exposure and 185 °F (85 °C) maximum intermittent exposure, power on/off, with a maximum cumulative intermittent exposure of 1,000 hours. The intermittent value is not a continuous maintain rating.'],
        ['Temperature limit versus controlled setpoint', 'A maximum maintain temperature is a product limit, not a promise that every pipe will settle at that temperature. The installed heat balance depends on pipe, insulation, ambient conditions, valves, supports and cable routing. Define the required regulating and limiting arrangement for that service.'],
      ],
      tableNote: 'These RAYCHEM family limits and adjustment factors do not rate a HeatThermo cable or approve a complete installation. Apply the selected manufacturer’s design and installation instructions, including actual cable construction, circuit protection and connection components. The source’s Celsius equivalents are retained as published. Exposure duration, cold-start circuit length and heat delivered at the maintain temperature remain separate checks.',
      links: [
        ['Retain the cold-start circuit-length check', '#self-regulating-cable-raychem-btv-reference'],
        ['Review the complete heating-cable specification', '/heating-elements/heating-cables/'],
      ],
    },
  ]],
  ['silicone-rubber-heaters', [
    'Silicone Heater Pads: Check the Area Basis Before Reusing the Same Wattage',
    [
      'Page 9-5 of the ', ['Tempco silicone rubber heater catalog', siliconeSource],
      ', uses a 5 × 10 in heater, 135 W and 50 in² to calculate 2.7 W/in². It also identifies the conditions behind its surface-temperature graph: a heater energized in still air, without insulation or a load. That graph is not a temperature-control setting for a bonded, loaded pad.',
    ], {
      anchor: 'silicone-heater-pad-area-basis-and-loaded-temperature',
      table: [
        ['Source example or design change', 'Calculation and installation implication'],
        ['Tempco’s stated area example', '5 in × 10 in = 50 in²; 135 W ÷ 50 in² = 2.7 W/in². This is an average over the area used in that example, not a local trace-temperature measurement or a HeatThermo nameplate value.'],
        ['Hypothetical revised area', 'If a new drawing defines 40 in² as the comparable heating-area basis while power stays at 135 W, the average becomes 3.375 W/in²: 25% above 2.7 W/in². Retain the area definition when comparing designs; the arithmetic does not approve the revised load.'],
        ['Cutouts, cold borders and local pattern', 'Identify the overall pad outline, holes, unheated regions and actual heater pattern separately. Page 9-4 describes arranging the element around holes and cutouts. A planned cutout in a fabricated design does not establish permission to trim or drill an existing finished pad.'],
        ['Still-air curve versus a loaded installation', 'The source’s still-air, no-load, no-insulation graph does not predict the temperature of the process, bond line or lead exit in an installed assembly. Record the substrate, contact, insulation, airflow and thermal load used for the actual temperature check.'],
        ['Sensing and attachment', 'Locate the process sensor and any separate temperature limit on the drawing. Check the pad, adhesive or retention method and lead transition at their actual local temperatures. Good average watt density does not establish uniform contact or exclude a local hot spot.'],
      ],
      tableNote: 'The 135 W / 50 in² values are an attributed supplier example; 40 in² is an explicitly hypothetical revised design. The calculations are not operating limits or test results. Do not transfer a free-air curve to a loaded process, or use area arithmetic to infer an adhesive temperature limit, heating time, uniformity or a complete assembly rating.',
      links: [
        ['Keep the smooth and PSA-backed stock ratings separate', '#silicone-heater-stock-mounting-ratings'],
        ['Review the area basis for heater watt density', '/guides/heating-element-watt-density/'],
      ],
    },
  ]],
  ['mica-band-heaters', [
    'Two-Piece Mica Band Heater: Confirm Whether Volts and Watts Apply to Each Half',
    [
      'Page 1-28 of the ', ['Tempco Duraband catalog', micaSource],
      ', describes a two-piece construction for cylinders where the heater cannot be slipped over the end. It states that two-piece band heaters are rated in watts and volts per half when ordering. Keep that supplier-specific convention separate from a complete assembly’s electrical drawing and nameplate.',
    ], {
      anchor: 'mica-band-heater-two-piece-half-ratings',
      answer: 'Record the rating of each half and the complete circuit rather than inferring the electrical arrangement from a physical split. Tempco’s cited Duraband ordering convention states watts and volts per half. In the existing hypothetical pair rated 500 W at 240 V per half, each nominal resistance is 115.2 Ω. With 240 V across each half, total nominal power is 1,000 W; a mathematical series representation of the same resistances across 240 V gives 250 W total. These are different hypothetical circuits, not a terminal-link instruction. Use the actual nameplates and approved connection diagram, and confirm another manufacturer’s own rating convention.',
      table: [
        ['Replacement question', 'Source condition or explicitly hypothetical circuit'],
        ['One piece or two pieces?', 'The source’s one-piece design can be fitted where it slips over the end of the cylinder. Its two-piece design addresses installations without that access. Check room for each half, hinges, straps, terminals and tools; matching band inside diameter and width alone does not establish an installation path.'],
        ['Per-half versus whole-band rating', 'Under the Duraband ordering convention, record watts and volts for each half. For another manufacturer or an existing assembly, obtain its own rating convention. Two physical halves do not establish whether a quoted wattage belongs to one half or to the complete band.'],
        ['Hypothetical pair: 500 W, 240 V per half', 'Using the nominal rated operating-point relation R = V²/P, each identical half is represented by 115.2 Ω. This inferred nominal resistance is not a cold acceptance value or evidence that an actual heater uses this circuit.'],
        ['Voltage across each half matters', 'With 240 V across each hypothetical half, the pair delivers 1,000 W in total. If the same pair is instead represented in series across 240 V, total nominal power is 240² ÷ (2 × 115.2) = 250 W. A physical split does not identify the electrical network.'],
        ['What to send for a replacement', 'Provide the complete and per-half nameplates, terminal-link diagram, supply voltage, number of separately controlled zones and the actual mounting drawing. Confirm the approved circuit rather than choosing terminal links from this arithmetic example.'],
      ],
      tableNote: 'The 500 W / 240 V halves are hypothetical, not Tempco stock model specifications or HeatThermo ratings. The calculation assumes identical resistive halves at the stated nominal resistance and an ideal supply; temperature-dependent resistance, tolerances and switching are omitted. It supplies no actual terminal pinout or permission to reconnect an installed band heater. Verify the selected assembly’s drawing, voltage and cold-test specification.',
      links: [
        ['Retain the clamping-style and mounting-envelope check', '#tempco-mica-band-clamp-limits'],
        ['Identify the circuit across the measured terminals', '/guides/heating-element-resistance/#calculate-resistance-for-the-circuit-across-the-terminals'],
      ],
    },
  ]],
  ['finned-tubular-heaters', [
    'Finned Tubular Heater Replacement: Fin Width and Pitch Can Change the Linear Loading Limit',
    [
      'The ', ['Tempco finned tubular specifications, p. 10-16A, Rev. 1 (07-2024)', finnedSource],
      ', attach fin-width and pitch conditions to their maximum linear power-density table. A replacement with the same sheath diameter and wattage cannot be screened from diameter alone if its fins have changed.',
    ], {
      anchor: 'finned-tubular-heater-fin-width-pitch-and-loading',
      answer: 'Keep fin width and fins per inch with the linear-loading value. For the cited Tempco 0.315 in sheath, 84 W per linear inch applies to 3/8 in fins at 4.5–5 fins/in. The source calls for 83% of that value with 5/16 in fins or fewer than 4.5 fins/in: 84 × 0.83 = 69.72 W/in. The existing hypothetical 900 W over 12 active inches gives 75 W/in, above that derated comparison value. A nominal fin-envelope fit does not settle this loading check. Verify the selected construction, finish, actual airflow and inlet conditions separately; W/in is neither sheath W/in² nor a required fan flow.',
      table: [
        ['Tempco source condition or screening example', 'Value and how to use it'],
        ['0.315 in sheath reference', 'The source lists 84 W per linear inch for this diameter. Its table values are for 3/8 in fins at 4.5–5 fins/in. This is a linear loading field, not 84 W/in² or an airflow requirement.'],
        ['Narrower fins or reduced pitch count', 'The source says to derate to 83% for 5/16 in fins or fewer than 4.5 fins/in. For the 84 W/in row, 84 × 0.83 = 69.72 W per linear inch. This is a 17% reduction, not an 83% reduction; the calculated decimals do not add test precision.'],
        ['Hypothetical 900 W over 12 active inches', 'On that stated active-length basis, 900 W ÷ 12 in = 75 W per linear inch. It is below the source’s 84 W/in reference but above its 69.72 W/in derated arithmetic value. The narrower-fin case therefore cannot be justified by the original row alone.'],
        ['Materials and finish limits', 'The source separately lists 750 °F (400 °C) for steel-fin constructions and 1,200 °F (650 °C) for its stated stainless-fin constructions; a nickel-plated finish is listed at 500 °F maximum. These are separate construction/finish fields, not a universal allowable inlet-air temperature.'],
        ['Duty and actual airflow', 'Confirm fin width, pitch and outside envelope, active centerline length, cold ends and the selected material/finish. Review inlet temperature, actual minimum airflow, flow distribution, deposits and protection. Passing a catalog loading screen does not establish safe operation at every airflow.'],
      ],
      tableNote: 'All catalog limits belong to the cited Tempco constructions. The 900 W / 12 in case is hypothetical; the linear-density calculation does not approve a HeatThermo element or establish a required fan flow. Keep fin geometry, sheath surface watt density, linear loading and the installed air-heating duty distinct. Use the actual drawing and manufacturer-approved thermal conditions.',
      links: [
        ['Check the separate fin envelope and forming references', '#tempco-finned-tubular-forming-reference'],
        ['Review complete electric duct heater conditions', '/heating-elements/duct-heaters/'],
      ],
    },
  ]],
];
