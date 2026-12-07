// Attributed supplier examples retain their own model and construction scope.
// They are not HeatThermo specifications, stock or inspection results.
export const peerProductBenchmarks = [
  ['threaded-thermocouple', [
    'Threaded Probe Reference: Protection Tube and Measuring Insert Are Different Diameters',
    ['The ', ['WIKA TC10-C data sheet TE 65.03, 05/2025, p. 12', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6503_en_co.pdf'], ' lists different protection-tube and measuring-insert sizes within one threaded thermocouple series. These are WIKA construction examples, not HeatThermo models or pressure ratings.'],
    {
      anchor: 'threaded-probe-protection-tube-and-insert-diameters',
      answer: 'A threaded thermocouple’s outside protection-tube diameter is not necessarily its internal measuring-insert diameter. WIKA’s TC10-C straight mounting-thread version lists a 6 mm protection tube suitable for a 3 mm insert. Its straight double-threaded hex-bushing version lists 9 × 1 mm or 12 × 2.5 mm tubes suitable for a 6 mm insert. Both construction tables include a G ½ B process-connection option. Matching that thread option therefore does not establish the internal replacement size. Keep the selected construction, complete order code, installed length, head connection and insert diameter together on the actual assembly drawing.',
      table: [
        ['TC10-C source construction', 'Published tube and insert', 'What the thread alone cannot establish'],
        ['Straight mounting-thread version; G ½ B option', 'Protection tube: 6 mm; suitable measuring insert: 3 mm', 'The outside tube and internal insert are different parts.'],
        ['Straight double-threaded hex-bushing version; G ½ B option', 'Protection tube: 9 × 1 mm or 12 × 2.5 mm; suitable insert: 6 mm', 'A shared process-thread option does not make the inserts interchangeable.'],
      ],
      tableNote: 'The source also distinguishes a swivel male-nut head connection from a fixed, non-rotatable connection. Its listed material for these constructions is 1.4571. Do not treat an M24 × 1.5 head connection as the process thread, or infer pressure suitability from the tube dimensions. These construction rows do not identify a complete configured order code or an interchangeable HeatThermo assembly.',
      links: [['Match the actual assembly drawing and records', '#model-verification']],
    },
  ]],
  ['type-k', [
    'Type K Insert Replacement: Diameter, Length Tolerance and Bottom Contact',
    ['The ', ['WIKA TC10-A measuring-insert data sheet TE 65.01, 01/2026, p. 6', 'https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6501_en_co.pdf'], ' gives dimensional tolerances and fitting conditions for its replaceable inserts. Select a Type K version explicitly; the series also supports other thermocouple types. These figures apply to that source construction.'],
    {
      anchor: 'type-k-insert-dimensions-and-bottom-contact',
      answer: 'For a Type K measuring insert inside a thermowell, check diameter and installed bottom contact as well as nominal length. WIKA’s TC10-A table gives a 6 mm insert a +0/−0.1 mm diameter tolerance. Its length tolerance is +2/0 mm for 75–825 mm inserts and +3/0 mm above 825 mm. The source calls for a thermowell bore no more than 1 mm larger than the insert diameter and spring loading with a maximum 10 mm travel. These are manufacturer fitting conditions for that insert construction. The spring-travel limit is not permission to choose any length mismatch, and the dimensional table does not establish a complete probe’s temperature rating or calibration result.',
      table: [
        ['TC10-A source field', 'Published value', 'Replacement check'],
        ['6 mm measuring insert', 'Diameter tolerance +0/−0.1 mm', 'Match the actual bore and insert drawing, including any sleeve.'],
        ['Insert length 75–825 mm', 'Length tolerance +2/0 mm', 'Keep the insert-length datum and usable thermowell depth explicit.'],
        ['Insert length above 825 mm', 'Length tolerance +3/0 mm', 'Use the applicable length band rather than a universal ± tolerance.'],
        ['Thermowell fit / spring loading', 'Bore no more than 1 mm larger than insert diameter; spring travel maximum 10 mm', 'Verify the complete bottom-contact and spring arrangement.'],
      ],
      tableNote: 'The source’s insertion-length relationship to thermowell length is qualified by bottom thickness ≤5.5 mm. Retain the actual head, insert, thermowell and spring stack; neither 10 mm travel nor the 1 mm bore difference is a universal fit rule for every Type K probe. Confirm the selected Type K sensor, assembly working limits and required calibration separately.',
      links: [['Keep Type K assembly limits and calibration with the drawing', '#model-verification']],
    },
  ]],
  ['cartridge-heaters', [
    'Cartridge Cold Resistance: Keep the Manufacturer’s Compensation and Tolerances Separate',
    ['The ', ['Tempco Hi-Density cartridge catalog, p. 2-4, Rev. 3 (02/2022)', 'https://www.tempco.com/Tempco/Resources/02-Cartridge-Resources/HiDensityCartridgeCatalogPages.pdf'], ' separately lists power tolerance, resistance tolerance and a standard cold-ohm compensation. These are Tempco family specifications, not HeatThermo acceptance limits.'],
    {
      anchor: 'cartridge-cold-ohm-compensation-and-tolerance',
      answer: 'Use the ordered cartridge heater’s cold-resistance specification when judging a room-temperature reading. Tempco states that its standard Hi-Density cartridges are manufactured with cold ohms 3.3% lower than calculated hot ohms to compensate for resistance increasing with temperature. The same page separately lists wattage tolerance of +5%/−10% and resistance tolerance of +10%/−5%. These fields explain why V²/P alone is not a universal cold acceptance limit. Confirm the nominal resistance basis, reference temperature, ordered construction and acceptance range for the actual heater. The catalog fields do not supply a measured result or an insulation-test voltage and duration for another product.',
      table: [
        ['Tempco standard-family field', 'Published value', 'Use with the selected order'],
        ['Wattage tolerance', '+5% / −10%', 'Keep the specified voltage and power-rating basis.'],
        ['Resistance tolerance', '+10% / −5%', 'Confirm the applicable nominal resistance and test conditions.'],
        ['Cold-ohm compensation', 'Cold ohms 3.3% lower than calculated hot ohms', 'Supplier construction statement; not a universal material correction.'],
      ],
      tableNote: 'Do not combine these three fields into a new HeatThermo test range or infer an unstated reference temperature. The sheet treats miniature cartridges separately. Use the actual ordered family, alloy, drawing revision and manufacturer acceptance record, and keep cold resistance, insulation resistance and dielectric withstand as separate checks.',
      links: [['Specify the actual cold-resistance and insulation acceptance record', '#model-verification']],
    },
  ]],
  ['flanged-immersion', [
    'Square Flange Replacement: Match the Source Part’s Supply and Complete Plate Drawing',
    ['The ', ['Tempco flanged immersion heater catalog, p. 11-22, Rev. 1 (04/2014)', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/FlngdImmrsnHtrCatalogPages.pdf'], ' lists TPN01400 and TPN01401 under a 3½ in square steel flange with three Incoloy 800 elements. These are dated manufacturer part examples; current availability and the selected revision require confirmation.'],
    {
      anchor: 'flanged-heater-square-plate-and-source-voltage',
      answer: 'A square flange’s nominal size and heater kilowatts do not identify its supply or complete installed fit. Tempco lists TPN01400 at 240 V three-phase Y and TPN01401 at 480 V three-phase Y, both at 1.5 kW with a 12 7/16 in (316 mm) catalog B dimension. The source places them in its 3½ in square steel-flange, three-element Incoloy 800 family. Retain the actual part and terminal diagram, and compare the full plate, hole pattern, gasket and withdrawal envelope with the vessel. This source family is a separate example from the DN100 worked configuration on this page; it does not establish their interchangeability or a pressure rating.',
      table: [
        ['Tempco source part', 'Published electrical rating', 'Published dimensional field'],
        ['TPN01400', '1.5 kW; 240 V, three-phase Y', 'B = 12 7/16 in (316 mm)'],
        ['TPN01401', '1.5 kW; 480 V, three-phase Y', 'B = 12 7/16 in (316 mm)'],
        ['Shared source construction', 'Three Incoloy 800 elements', '3½ in square steel flange; verify the complete drawing and gasket'],
      ],
      tableNote: 'B is the catalog’s labeled dimension, not a newly established installed depth or active length. The source describes the relevant TPN general-immersion approval scope as non-pressure-rated; it is not a pressure qualification for this or another assembly. Keep source nominal units and obtain the current part, wiring and mating drawings. No HeatThermo stock, certification or lead time is inferred.',
      links: [['Check the actual flange, circuit and assembly evidence', '#model-verification']],
    },
  ]],
  ['screw-plug-immersion', [
    'Self-Contained Screw Plug Heater: Load Voltage and Contactor Coil Are Separate Fields',
    ['The ', ['Tempco screw plug catalog, p. 11-19, self-contained heater section', 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/ScrewPlugHtrCatalogPages.pdf'], ' lists complete controlled-heater examples separately from the general-purpose NPSM water-heater section on that same page. Retain the selected section and model when reading its ratings.'],
    {
      anchor: 'screw-plug-heater-load-voltage-and-control-coil',
      answer: 'Check whether a screw plug heater order includes only the element assembly or a complete contactor and temperature-control package. Tempco’s self-contained examples TSP01553 and TSP01554 both list 5 kW and 13⅛ in (333 mm) immersed length, but their supplies are 240 V and 480 V three-phase respectively. That family’s separate design fields include a 2 in NPT brass plug, three Incoloy 800 elements and a contactor with a 120 V holding coil. The coil field is not the main heater supply. Confirm the approved terminal diagram and required control power for the selected unit; do not infer a transformer, neutral connection or rewiring method from these catalog fields.',
      table: [
        ['Self-contained source item', 'Published field', 'Keep separate'],
        ['TSP01553', '5 kW; 240 V three-phase; immersed length 13⅛ in (333 mm)', 'Actual supply version and selected terminal diagram.'],
        ['TSP01554', '5 kW; 480 V three-phase; immersed length 13⅛ in (333 mm)', 'Same watts and length do not establish supply compatibility.'],
        ['Contactor / thermostat', '120 V holding coil; thermostat 60–250 °F (source labels 15–120 °C)', 'Control power and adjustable regulation are separate from heater load power.'],
        ['Over-temperature cutout', '350 °F (177 °C); manual reset', 'A cutout field is not the thermostat setting or a guaranteed fluid temperature.'],
      ],
      tableNote: 'The source describes a self-contained controlled assembly, not every 2 in screw plug heater. Its NPSM/O-ring general-purpose water heaters are a different section and construction. Confirm the selected plug, seal, controls, actual lowest liquid level and independent protection; a thermowell position or catalog cutout does not prove every installed low-level condition is detected. Source nominal temperature pairs are retained. No HeatThermo rating, control package or approval is established by this example.',
      links: [['Match the selected screw plug assembly and acceptance records', '#model-verification']],
    },
  ]],
];
