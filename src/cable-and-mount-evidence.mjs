// These public manufacturer examples retain their model and test conditions.
// They are not certificates or operating limits for HeatThermo products.
const fittingSource = 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6540_en_co.pdf';
const wireSource = 'https://www.tempco.com/wp-content/uploads/2025/12/TCWire_ExtWireCatalogPages.pdf';
const chemicalSource = 'https://www.processtechnology.com/wp-content/uploads/2024/05/3hx-datasheet-2022-0521.pdf';
const chemicalInstall = 'https://www.processtechnology.com/wp-content/uploads/2024/05/heaterinstallation.pdf';

export const cableAndMountEvidence = [
  ['compression-fitting-thermocouples', [
    'Compression Fitting Thermocouples: Confirm Adjustment Before Locking the Ferrule',
    [
      'The ', ['WIKA TC40 data sheet TE 65.40, 02/2026, pp. 10–11', fittingSource],
      ', distinguishes a stainless steel ferrule, a PTFE ferrule and a spring-loaded fitting. Their adjustment and pressure conditions differ even though each arrangement allows an insertion length to be set during assembly.',
    ], {
      anchor: 'compression-fitting-ferrule-adjustment-and-pressure',
      table: [
        ['TC40 source configuration', 'Adjustment, connection conditions and installation check'],
        ['Stainless steel ferrule', 'The fitting slides along the probe before the first tightening. The source says sliding is no longer possible after loosening. Set the required installed tip position and verify the reference face before the initial lock; do not plan to reposition this ferrule as if it were reusable PTFE.'],
        ['Metal-ferrule pressure and temperature', 'The source lists 20 bar at a maximum 150 °C for a 6 mm probe, separately from a 500 °C maximum at the process connection when unpressurised. The latter is not a 20 bar / 500 °C rating. Obtain conditions for the actual diameter and assembly.'],
        ['PTFE ferrule', 'The source allows repeated setting and sliding after loosening, with a maximum process-connection temperature of 150 °C and use without pressure. Re-adjustability does not establish suitability for a pressurised process.'],
        ['Spring-loaded metal-ferrule fitting', 'The source retains spring pre-tension while the installed length is set, but says the ferrule no longer slides after loosening. It lists 150 °C at the process connection and use without pressure. A spring mechanism is not a pressure-seal approval.'],
        ['Connection envelope and length references', 'WIKA lists a smallest possible X of approximately 50 mm for the metal-ferrule version and 100 mm for the spring-loaded version, due to fitting length. A and X describe the supplied condition. Use the actual installed drawing for tip reach, spring travel, transition clearance and removal space; these X values are not universal minimum immersion depths.'],
      ],
      tableNote: 'These are conditions of the cited WIKA TC40 configurations, not generic limits for all compression fittings or HeatThermo probes. The process-connection temperature is separate from the measuring-tip and lead limits. Use the selected fitting’s assembly procedure and drawing; do not infer a tightening torque or move a locked ferrule by force.',
      links: [
        ['Check the complete high-pressure probe boundary separately', '/thermocouples/threaded-probes/high-pressure/#high-pressure-thermocouple-seal-test-basis'],
        ['Review MI probe transition and bending restrictions', '/thermocouples/mineral-insulated/'],
      ],
    },
  ]],
  ['shielded-thermocouple-wire', [
    'Shielded Thermocouple Wire: Check Cable Diameter as Well as the KX Pair',
    [
      'Page 14-110 of the ', ['Tempco thermocouple and extension-wire catalog', wireSource],
      ', lists unshielded and shield-and-drain KX cable with the same 20-gauge solid conductor description. The cable envelopes differ. This matters when a replacement must pass through an existing gland, connector backshell or crowded cable route.',
    ], {
      anchor: 'shielded-thermocouple-wire-envelope-and-drain',
      table: [
        ['Tempco KX reference', 'Published construction and replacement check'],
        ['TCWR-1026 / TCWR-1030', '20-gauge solid KX with PVC insulation; nominal overall dimensions 0.092 × 0.154 in; insulation temperature limit 221 °F / 105 °C. The catalog lists 100 ft and 250 ft spools respectively.'],
        ['TCWR-1056 / TCWR-1058', '20-gauge solid KX with PVC, shield and drain; nominal overall diameter 0.169 in; insulation temperature limit 221 °F / 105 °C. The catalog lists 100 ft and 250 ft spools respectively.'],
        ['Gland and connector fit', 'The same conductor gauge does not establish the same jacket shape or outside dimension. Check the gland’s approved clamping range and round-cable requirement against the selected jacket. Nominal catalog dimensions are not manufacturing tolerances or a cable-entry seal approval.'],
        ['Signal pair versus shield and drain', 'Keep both KX signal conductors identified through the terminal schedule. The drain is the screen connection, not a substitute for either thermocouple conductor. Record how the shield is terminated at the sensor, junction box and instrument according to the equipment design.'],
        ['Temperature and noise checks', 'These two PVC examples both list 105 °C insulation limits; adding a screen does not raise that temperature. If the complaint is an unstable reading, check the actual input isolation, junction grounding, route, nearby switching equipment and screen terminations. The cited table supplies no guaranteed installed noise reduction.'],
      ],
      tableNote: 'These model codes and nominal dimensions belong to Tempco. They do not establish HeatThermo stock, delivery lengths or a finished cable rating. Confirm the ordered thermoelectric grade, insulation, construction and dimension tolerances separately. Shield grounding must follow the complete equipment design; the source table does not prescribe one universal termination scheme.',
      links: [
        ['Keep KX conductor grade separate from insulation', '/temperature-sensors/accessories/extension-wire/type-k/#type-k-kx-grade-and-cable-temperature'],
        ['Identify differential and common-mode input limits', '/guides/grounded-vs-ungrounded-thermocouples/#thermocouple-input-differential-and-common-mode-limits'],
      ],
    },
  ]],
  ['type-s-thermocouple-compensating-wire', [
    'Type S Compensating Wire: A Higher Insulation Temperature Does Not Extend the Compensation Range',
    [
      'The ', ['Tempco extension-wire catalog, pp. 14-106 and 14-111', wireSource],
      ', lists a 0–200 °C cable-temperature range for its ANSI-labeled SX compensating pair. Its R/SX construction table separately lists PVC, FEP and glass-braid insulation temperatures. Those are different fields, not interchangeable operating limits.',
    ], {
      anchor: 'type-s-compensating-wire-grade-versus-insulation',
      answer: 'Select Type S compensating cable by its approved conductor grade and its separate insulation limit at the actual cable temperatures. Tempco lists an ANSI SX compensating interval of 0–200 °C, while its R/SX construction table lists PVC at 105 °C, FEP at 204 °C and glass braid at 482 °C. Two independent route examples show why both checks matter: 150 °C is inside that SX interval but above the cited PVC limit; 250 °C is below the glass-braid limit but outside the SX interval. Neither example qualifies an installation. Confirm the ordered designation, governing standard, transition temperatures and terminations. These source fields do not establish an IEC SCA/SCB grade, a whole-system accuracy or permission to use compensating cable as the platinum-rhodium/platinum measuring junction.',
      table: [
        ['Tempco source field', 'What it does and does not establish'],
        ['SX compensating conductor pair', 'Page 14-106 identifies copper positive and copper-alloy negative conductors with a 32–392 °F / 0–200 °C range. The pair is not the platinum-rhodium/platinum measuring junction and is not qualified here to enter the furnace hot zone.'],
        ['TCW-123-102, PVC', 'The R/SX table lists 20-gauge solid conductors, PVC insulation and a 221 °F / 105 °C maximum-temperature field. This insulation limit is lower than the separate SX conductor interval.'],
        ['TCW-123-103, FEP', 'The same table lists FEP insulation and 400 °F / 204 °C. That insulation figure does not extend the source’s SX compensating interval beyond 200 °C. Check both the conductor and insulation conditions.'],
        ['TCW-123-104, glass braid', 'The source lists glass-braid insulation and 900 °F / 482 °C. This is not evidence of thermoelectric compensation to 482 °C. A hotter-rated jacket does not qualify the compensating alloys at that cable temperature.'],
        ['Polarity, designation and certificate', 'The cited R/SX table uses the ANSI convention: black positive, red negative and green overall. Keep the ordered standard and grade explicit; do not use those colors to identify an IEC SCA/SCB grade or certify its tolerance. Obtain the selected cable’s conformity or calibration record for the actual transition temperatures.'],
      ],
      tableNote: 'These are attributed Tempco catalog fields, not HeatThermo cable specifications or a statement that all Type S compensation uses this construction. Page 14-106 also qualifies temperature-equivalent tolerances by measuring-junction temperature because the thermocouple response is nonlinear. No blanket whole-system accuracy or extrapolated tolerance is assigned here. Review conductor grade, insulation, terminations and local cable temperatures together, using the required standard edition and selected product certificate.',
      links: [
        ['Compare extension and compensating cable roles', '/guides/thermocouple-wire-color-code/#extension-wire-and-compensating-cable'],
        ['Review the Type S measuring assembly separately', '/thermocouples/type-s/'],
      ],
    },
  ]],
  ['chemical-immersion-heaters', [
    'Chemical Immersion Heater Selection: Verify Bath Chemistry and Surface Loading Together',
    [
      'The ', ['Process Technology 3HX fluoropolymer-heater data sheet DS_3HX_05212021', chemicalSource],
      ', describes PTFE-covered stainless steel elements with a 10 W/in² design and explicitly calls for lower watt densities for highly viscous solutions and technical acids. Material selection and surface loading therefore need the actual bath conditions, rather than only a heater kW value.',
    ], {
      anchor: 'chemical-immersion-heater-chemistry-and-surface-loading',
      answer: 'Select chemical compatibility and surface loading together. The cited 3HX design lists 10 W/in² and explicitly calls for lower densities for highly viscous solutions and technical acids. An independent conversion gives about 1.55 W/cm²; the source’s own parenthetical field is 1.5 W/cm². Keep those fields distinct and confirm the selected design basis with the manufacturer. A PTFE sleeve or one watt-density figure does not establish suitability for another bath: provide composition, concentration, temperature, circulation, deposits and cleaning exposures for the complete wetted assembly.',
      table: [
        ['Source field or process condition', 'What to confirm for the actual chemical tank'],
        ['3HX construction example', 'The source identifies PTFE-sleeved 304 stainless steel elements and a polypropylene terminal enclosure. The wetted sleeve, internal element, seals, head and conduit see different exposures; identify the bath-contact and splash/vapour conditions separately. This construction is not a compatibility approval for every chemical.'],
        ['Published 10 W/in² design', 'The data sheet gives 10 W/in² and calls for lower densities for highly viscous solutions and technical acids. Using 1 in² = 6.4516 cm², 10 W/in² converts to approximately 1.55 W/cm². Obtain the selected design’s permitted surface loading for the named chemistry, concentration, temperature, circulation and deposit condition.'],
        ['Hypothetical 3 kW area check', 'At an assumed 10 W/in², 3,000 W ÷ 10 W/in² = 300 in² of active surface. This arithmetic is not a selected 3HX model, a geometry drawing or permission to apply that density to a different solution. Use the drawing’s complete active surface and immersion requirements.'],
        ['Keep source units and independent area conversions separate', 'The source prints 10 W/in² with 1.5 W/cm² in parentheses. Independently, 10 ÷ 6.4516 ≈ 1.55 W/cm². Retaining 10 W/in² for the hypothetical 3 kW example gives 300 in² × 6.4516 = 1,935.48 cm² of active surface. Do not read 300 in² as 300 cm² or treat an independent conversion as a revised manufacturer loading approval. Confirm the selected heater’s applicable design basis.'],
        ['Operating bath and cleaning cycle', 'Provide chemical names, concentration ranges, contaminants, normal/peak temperatures, fill limits and circulation. List cleaning and rinsing chemicals and their temperatures separately. A material acceptable in the operating bath may require a different review for a cleaner or concentrated residue.'],
        ['Deposits, coverage and inspection', 'The manufacturer’s installation guide requires the hot zone to remain immersed, with level and overtemperature protection. Its cleaning guidance warns that scraping can damage fluoropolymer surfaces and recommends consulting the process supplier for chemical sludge removal. Define an approved inspection and cleaning method for the actual heater and solution.'],
      ],
      tableNote: 'The 3HX construction and surface loading are manufacturer examples, not HeatThermo material approvals, nameplate values or a chemical-resistance guarantee. The metric surface-loading value is independently converted and rounded; the hypothetical area calculation uses W/in² throughout. Neither low watt density nor PTFE alone establishes fluid compatibility, tank safety or acceptable deposits. Confirm the complete design and protection arrangement for the actual service.',
      links: [
        ['Read the source installation and cleaning requirements', chemicalInstall],
        ['Separate heater duty from the required heat load', '/guides/immersion-heater-sizing/'],
      ],
    },
  ]],
];
