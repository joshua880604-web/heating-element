// Supplier component ratings retain their stated conditions. Heater-zone and
// opening/bend comparisons below are explicitly identified screening examples.
const controllerSource = 'https://www.ia.omron.com/data_pdf/cat/e5_c_e5_c-t_h177-e1_14_18.pdf?id=3101';
const relaySource = 'https://www.ia.omron.com/data_pdf/cat/g3na_j166-e1_2_12.pdf?id=992';
const finSource = 'https://www.tempco.com/Tempco/Resources/10-Tubular-Resources/FinnedTubularSpecsTolrncs.pdf';

export const heaterCircuitAndFitEvidence = [
  ['cartridge-heaters-with-controllers', [
    'Cartridge Heater Controller Matching: Separate Controller Power, SSR Drive and Heater Load',
    [
      'The voltage-output and model fields in the ',
      ['Omron E5CC / E5CC-U catalog, pages 21 and 23', controllerSource],
      ', describe the controller electronics and SSR-drive output separately. Page 4 of the ',
      ['Omron G3NA data sheet', relaySource],
      ', also separates the relay input specifications at 25 °C from load-current fields at 40 °C. Retain those conditions when checking the complete heater zone.',
    ], {
      anchor: 'cartridge-controller-drive-voltage-and-zone-load',
      answer: 'The controller’s SSR-drive voltage is not the cartridge supply voltage. In the cited example, 12 V DC ±20% gives a 9.6–14.4 V DC signal range; two assumed 120 V, 240 W cartridges in parallel draw 4 A at nominal rated conditions. Signal compatibility, heater current and SSR cooling require separate checks.',
      table: [
        ['Circuit field or calculation', 'Source condition and selection interpretation'],
        ['Power for the controller electronics', 'The E5CC-QX2AUM-000 example is a plug-in model whose A supply code is listed at 100–240 V AC. This supply field is separate from the controller’s low-current voltage output and from the heater branch rating. Confirm the exact ordered model and wiring.'],
        ['SSR-drive voltage range', 'The cited voltage output is 12 V DC ±20% (PNP): 12 × 0.80 = 9.6 V DC and 12 × 1.20 = 14.4 V DC. Do not treat this as a 12 V heater-power output or the controller’s own supply rating.'],
        ['Relay-input voltage comparison', 'For the G3NA-210B-UTU DC-input reference group, the source lists 4–32 V DC operating input and a constant-current input circuit, with 7 mA maximum input current in its 25 °C input table. The calculated 9.6–14.4 V DC drive interval lies within that voltage interval; this alone is not approval of a complete kit.'],
        ['Drive current versus heater current', 'The controller voltage-output field lists a 21 mA maximum load. Compare it with the selected SSR input requirement for the actual circuit. Neither 21 mA nor 7 mA is the cartridge load current, and dividing these numbers does not establish an approved number of parallel SSR inputs.'],
        ['Independent one-zone heater example', 'Assume two 120 V, 240 W resistive cartridges connected in parallel across 120 V. Each nominal current is 240 / 120 = 2 A. The zone totals 480 W and 4 A at those ratings. Actual cold resistance, supply variation and operating current require their own conditions and checks.'],
        ['Relay load rating and cooling', 'At 40 °C, the cited G3NA-210B-UTU load table lists 0.1–4 A without a heat sink and 0.1–10 A with an Omron heat sink or one of the specified size. The nominal 4 A example equals the no-heat-sink table endpoint; it supplies no allowance for a different ambient, current or installation. Apply the actual derating and mounting requirements.'],
        ['Complete zone review', 'Identify the controller, sensing point, input configuration, SSR and heat sink, real heater ratings, enclosure conditions and required independent limits and isolation functions. A numerical input match or nominal current calculation does not establish the complete system rating.'],
      ],
      tableNote: 'The Omron model ratings remain supplier-specific reference fields; the two-cartridge zone is an assumed calculation already used on this page, not a HeatThermo test record. Keep the input-table 25 °C condition and output-load 40 °C condition separate. The drive signal does not isolate the heater supply, and the 4 A comparison does not authorize operation without the specified thermal and protective review.',
      links: [
        ['Retain the original controller and SSR component comparison', '#cartridge-controller-catalog-drive-and-load'],
        ['Keep the OFF command separate from supply isolation', '#cartridge-controller-off-command-and-isolation'],
        ['Check the actual SSR heat-sink and installation conditions', '/temperature-controls/solid-state-relays/'],
      ],
    },
  ]],
  ['finned-tubular-heaters', [
    'Finned Tubular Heater Fit: Check the Opening and Factory Bend Radius Separately',
    [
      'The ',
      ['Tempco finned tubular specifications, p. 10-16A, Rev. 1 (07-2024)', finSource],
      ', give both fin outside diameters and minimum factory centerline bend radii for the 0.315 in sheath options. The independent 1.00 in opening / 0.800 in proposed-radius example below makes the two nominal comparisons explicit. These are the same example conditions used in the existing illustration, not dimensions for an actual installation.',
    ], {
      anchor: 'finned-tubular-heater-opening-and-bend-screen',
      answer: 'Fin outside diameter and minimum factory bend radius are separate constraints. Against the assumed 1.00 in local clear opening and 0.800 in proposed centerline radius, the 0.92 in fin / 0.750 in minimum-radius option passes both nominal comparisons. The 1.05 in fin / 0.875 in minimum-radius option fails both. Neither comparison approves the full installed heater.',
      table: [
        ['Nominal screening item', 'Calculation and interpretation'],
        ['What the assumed opening represents', 'Use a 1.00 in clear circular opening for a local finned cross-section only. This is not proof that a complete formed heater, bend, bracket or terminal can pass through the installation path. Actual finished limits, alignment and handling space remain to be checked.'],
        ['5/16 in fin option: opening', 'For the source’s 0.315 in sheath with 0.92 in fin outside diameter, 1.00 − 0.92 = 0.08 in nominal total diametral room. If circular and centered, that is 0.04 in per side, before tolerances and other obstructions. Positive nominal room is not an approved assembly clearance.'],
        ['3/8 in fin option: opening', 'For the source’s 1.05 in fin outside diameter, 1.00 − 1.05 = −0.05 in. That nominal local envelope is larger than the assumed opening. Do not accept it merely because the underlying sheath is still 0.315 in.'],
        ['5/16 in fin option: proposed bend', 'The source minimum factory centerline radius is 0.750 in. The assumed proposed radius of 0.800 in exceeds it by 0.050 in in this nominal comparison. Confirm the finished profile and selected construction.'],
        ['3/8 in fin option: proposed bend', 'The source minimum factory centerline radius is 0.875 in. The assumed 0.800 in radius is 0.075 in smaller, so that proposed bend does not meet the cited minimum. A larger minimum required radius cannot be accommodated by choosing a tighter bend.'],
        ['Geometry does not settle the loading check', 'The existing hypothetical 900 W over 12 active inches case is 75 W per linear inch. Under the cited 0.315 in sheath table conditions, the 84 W/in reference for 3/8 in fins at 4.5–5 fins/in is derated to 83% for 5/16 in fins: 84 × 0.83 = 69.72 W/in. Thus that load exceeds this narrower-fin comparison value even though its nominal local geometry passes above. This remains a catalog screening comparison, not installed thermal approval.'],
        ['Use both checks, then review the installation', 'The 5/16 in option passes these two arithmetic screens; the 3/8 in option fails both under the assumed conditions. Separately verify the full formed envelope and tolerances, supports, terminals, active and bare sections, fin pitch, loading and actual minimum airflow.'],
      ],
      tableNote: 'The 0.92 / 1.05 in fin diameters and 0.750 / 0.875 in minimum radii belong to the cited Tempco constructions. The 1.00 in opening and 0.800 in proposed radius are illustrative assumptions. These factory-forming fields are not field-bending instructions, thermal ratings or HeatThermo manufacturing approval. Do not replace a full installation-path, tolerance or airflow review with a nominal local-diameter check.',
      links: [
        ['Read the original fin and factory forming table', '#tempco-finned-tubular-forming-reference'],
        ['Retain the separate fin-width, pitch and linear-loading checks', '#finned-tubular-heater-fin-width-pitch-and-loading'],
        ['Identify the full formed profile and service clearances', '#finned-heater-drawing'],
      ],
    },
  ]],
];
