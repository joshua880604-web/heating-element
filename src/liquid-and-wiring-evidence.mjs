// Public component examples and explicitly assumed calculations support fit
// decisions; they do not establish ratings for a Lichengda finished assembly.
const coilSource = 'https://content.chromalox.com/-/media/chromalox/documents/product-pdfs/mod/mod-tls-ktls.ashx?rev=eabf13c285d14bd5a2fb2dc3d17e967e&hash=AD8C75EB212ED0441F12B1D3665905EC';
const hydraulicOilSource = 'https://www.mobil.com/en-US/Industrial/pds/GL-XX-Mobil-DTE-20-Series';
const clampSource = 'https://www.wika.com/media/Data-sheets/Temperature/Thermowells/ds_tw9522_en_co.pdf';
const terminalSource = 'https://www.tempco.com/Tempco/Resources/15-Accessories-Resources/CeramicAccessoriesCatalogPages.pdf';
const wireSource = 'https://www.tempco.com/wp-content/uploads/2025/12/TCWire_ExtWireCatalogPages.pdf';

export const liquidAndWiringEvidence = [
  ['coil-immersion-heaters', [
    'Coil Immersion Heater: Separate Tank Clearance, Coil Height and Tube Length',
    [
      'A circular arrangement can reduce one installation dimension without shortening the heated tube by the same amount. Page B-120 of the ',
      ['Chromalox TLS/KTLS catalog', coilSource],
      ', lists minimum tank-clearance dimension B separately for straight and circular layouts. Use the source’s dimension definition before comparing it with a vessel drawing.',
    ], {
      anchor: 'coil-immersion-envelope-and-tube-length',
      answer: 'Specify the complete installed envelope and the active length along the tube separately. In the cited Chromalox examples, the straight and circular assemblies have minimum tank-clearance B values of 12¼ in and 10⅝ in: a difference of 1⅝ in (41.275 mm), not a measured reduction in heated tube length. The independent four-turn helix example has about 2,516.1 mm of centreline length but only 120 mm of axial advance. That advance excludes the full tube envelope, risers and supports, and the calculated length is not automatically all heated.',
      table: [
        ['Dimension or calculation', 'Meaning for a replacement'],
        ['Catalog minimum tank clearance B', 'The 3 kW, 240 V, three-phase TLS-330A-036 and KTLS-330A-036 examples list B = 12¼ in (311.15 mm) and 10⅝ in (269.875 mm), respectively. B is a tank-clearance field, not a stated coil outside diameter or heated tube length.'],
        ['Compare the catalog B fields without changing their meaning', '12¼ − 10⅝ = 1⅝ in; 1.625 × 25.4 = 41.275 mm. This is the difference between the source’s minimum tank-clearance fields. It does not establish a difference in active tube length, outside coil diameter or the complete withdrawal envelope.'],
        ['Uniform-helix teaching model', 'For N complete turns of constant centreline diameter D and axial pitch p per turn, centreline length L = N × √((πD)² + p²). This model excludes straight risers, connecting bends and terminations.'],
        ['Assumed four-turn example', 'With D = 200 mm, p = 30 mm and N = 4, L ≈ 2,516.1 mm along the helix centreline. The axial advance is only N × p = 120 mm. That advance is not the complete installed height, and the tube length is not automatically all active.'],
        ['Outside envelope and opening', 'The centreline diameter in the calculation is not the outside envelope. Check the actual tube diameter, leads, risers, supports and complete path through the vessel opening. Use the installed drawing to establish height, width and withdrawal space.'],
        ['Where the heating starts and stops', 'Mark active and unheated lengths along the tube path, then locate the highest active point against the lowest operating liquid level. Check liquid movement, deposits and support locations separately from nominal tube length.'],
      ],
      tableNote: 'The catalog dimensions belong to the cited over-the-side assemblies. The uniform helix is a mathematical example, not a drawing of either catalog model or an available HeatThermo heater. It supplies neither a bend radius nor an allowable watt density or liquid-level margin.',
      links: [
        ['Review the source’s tank-clearance and riser fields', '/heating-elements/immersion-heaters/over-the-side/#over-the-side-heater-catalog-tank-clearance'],
        ['Check the active section at minimum liquid level', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
      ],
    },
  ]],
  ['hydraulic-tank-immersion-heaters', [
    'Hydraulic Tank Heater: Use Oil Viscosity at the Actual Starting Temperature',
    [
      'The ',
      ['ExxonMobil Mobil DTE 20 Series product data sheet', hydraulicOilSource],
      ', lists different viscosities for the hydraulic oils below, with separate values at 40 °C and 100 °C. These typical fluid properties help define an inquiry; they are not measured heater performance or permissible starting temperatures.',
    ], {
      anchor: 'hydraulic-oil-viscosity-and-heater-enable',
      answer: 'The viscosity grade is not a cold-start viscosity or heater setpoint. The cited Mobil DTE 24 and 25 entries carry ISO VG 32 and 46 labels, while their typical viscosities at 40 °C are 31.5 and 44.2 mm²/s. For another starting temperature, obtain the exact fluid’s viscosity-temperature data and the equipment maker’s permitted starting conditions; these labels and table values do not establish a pump-start or heater-enable temperature.',
      table: [
        ['Published fluid property', 'Mobil DTE 24', 'Mobil DTE 25'],
        ['Viscosity grade', 'ISO VG 32', 'ISO VG 46'],
        ['Kinematic viscosity at 40 °C, ASTM D445', '31.5 mm²/s', '44.2 mm²/s'],
        ['Kinematic viscosity at 100 °C, ASTM D445', '5.3 mm²/s', '6.7 mm²/s'],
      ],
      tableNote: 'A 40 °C value does not describe an arbitrary colder start. Obtain the exact oil’s viscosity-temperature data and the pump or equipment maker’s permitted starting conditions. Oil grade, viscosity index, pour point and flash point do not by themselves establish a heater-enable setting, oil-film limit or permitted sheath loading. For reservoir preheating before the pump runs, review heat transfer under that actual low-flow condition. Verify the active-zone position at the lowest running oil level, control sensing point and independent temperature/level protection with the equipment design. The source labels its properties as typical rather than a guaranteed specification.',
      links: [
        ['Review how sheath temperature depends on heat transfer', '/guides/heating-element-watt-density/#sheath-temperature-in-service'],
        ['Keep heat-transfer oil recommendations separate from hydraulic oil data', '/heating-elements/immersion-heaters/oil/#oil-heater-grade-viscosity-and-film-limit'],
      ],
    },
  ]],
  ['tri-clamp-immersion-heaters', [
    'Clamp-Mounted Heater: Flange Diameter Is Not the Clear Passage',
    [
      'As an interface reference, page 7 of the ',
      ['WIKA TW22 data sheet TW 95.22', clampSource],
      ', groups several nominal clamp sizes under the same outside diameter ØD. The source describes a hygienic thermowell connection, not a heater. Its table illustrates why a measured flange diameter alone cannot identify the vessel opening or the complete mating connection.',
    ], {
      anchor: 'tri-clamp-flange-and-clear-passage',
      answer: 'A flange outside diameter does not identify the clear passage. In the cited TW22 connection table, nominal Tri-Clamp sizes from 1 in through 1½ in share ØD = 50.5 mm, while nominal 2 in uses ØD = 64.0 mm. Obtain the actual mating ferrule, seal profile and smallest installed bore; the thermowell fitting reference does not establish a complete heater’s pressure rating or hygienic certification.',
      table: [
        ['TW22 source connection group', 'Published ØD and fit implication'],
        ['Tri-Clamp, nominal 1 in through 1½ in', 'ØD = 50.5 mm for the group. The same outside flange diameter does not distinguish those nominal tube sizes or establish the bore of the installed ferrule.'],
        ['Tri-Clamp, nominal 2 in', 'ØD = 64.0 mm. Check the matching standard, sealing profile, gasket and clamp rather than treating the nominal inch designation as a measured hole diameter.'],
        ['DIN 32676, DIN 11866 row A, DN 25 through DN 40', 'The source also lists ØD = 50.5 mm for this group. A common outside diameter does not on its own approve interchange between standards or gasket profiles.'],
        ['Passage for the heater assembly', 'Measure the smallest actual clear opening along the installed neck, including any liner, reducer or projecting gasket. Compare it with the complete tube bundle and support envelope during insertion, not with the flange outside diameter.'],
        ['Seal face and service access', 'Locate insertion depth and the highest active point from the specified installed sealing reference. Check the clamping and wiring space and the route needed to withdraw the complete heater.'],
      ],
      tableNote: 'The TW22 component reference does not establish a heater’s pressure-temperature rating, hygienic certification, gasket compatibility or electrical rating. Verify the vessel ferrule, gasket, clamp and heater as the actual mating assembly. Source pressure fields are not transferred to this heater page.',
      links: [
        ['Review the installed heated span and lowest liquid level', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
        ['Compare a bolted flange where that is the actual vessel interface', '/heating-elements/immersion-heaters/flanged/'],
      ],
    },
  ]],
  ['ceramic-power-terminal-blocks', [
    'Ceramic Terminal Block: Match the Complete Electrical and Temperature Conditions',
    [
      'The ',
      ['Tempco Ceramic Accessories catalog, pp. 15-10–15-12', terminalSource],
      ', lists different limits for different terminal constructions. A ceramic body does not supply one universal current or temperature rating for the contacts, screws and installed wiring.',
    ], {
      anchor: 'ceramic-terminal-current-and-ambient',
      answer: 'Keep the terminal’s current condition, ambient temperature and maximum-temperature field together for the exact construction. Tempco lists 44 A at 104 °F (40 °C) ambient for the EHD-108-106 family; its separate 240 °C maximum does not establish 44 A operation at 240 °C. EHD-108-114 has separately listed 50 A and 200 °C maxima, while EHD-108-101 lists 20 A and 450 °C maxima. These fields cannot be combined into a 50 A, 450 °C rating or treated as simultaneous operating points. Obtain the selected block’s conductor, termination, mounting and applicable current-versus-temperature evidence for the actual circuit.',
      table: [
        ['Tempco catalog construction', 'Published fields and their conditions'],
        ['EHD-108-101, internal-wiring block', 'The family lists maxima of 600 V AC, 20 A and 450 °C; 20–12 gauge wire and #8 screw terminals. These separately listed maxima do not provide a current-versus-temperature derating curve.'],
        ['EHD-108-114, enclosed heavy-duty block', 'The family lists maxima of 600 V AC, 50 A and 200 °C; 14–8 gauge wire and M4 screws. Do not assign the first block’s higher temperature field to this higher-current construction.'],
        ['EHD-108-106, exposed line-wiring block', 'The family lists 44 A at 104 °F (40 °C) ambient, 500 V AC maximum and 240 °C maximum temperature. Keep the 40 °C current condition attached to the 44 A field. It does not establish 44 A operation at 240 °C.'],
        ['Conductor and end preparation', 'Specify solid or stranded conductor, material, size, number of conductors per terminal and any required ferrule or lug. Confirm the permitted preparation and tightening procedure for the selected contact. Nominal wire area alone does not establish termination compatibility.'],
        ['Installed acceptance', 'Review continuous current through each circuit, terminal/enclosure temperature, spacing, insulation and mounting. Use the selected assembly’s rating conditions and required verification; a ceramic material temperature is not a complete terminal rating.'],
      ],
      tableNote: 'These are third-party component examples, not HeatThermo terminal models, certified ratings or an interchangeable replacement list. The catalog does not establish a simultaneous operating point at all listed maxima. Obtain the actual block drawing, conductor conditions and applicable temperature/current evidence for the requested configuration.',
      links: [
        ['Check the heater current for the specified supply and phase', '/calculators/heater-amps/'],
        ['Keep thermocouple signal terminal selection separate', '/temperature-sensors/accessories/terminal-blocks/'],
        ['Review the complete heater panel load schedule', '/temperature-controls/heater-control-panels/#heater-panel-contactor-load-category-and-coil'],
      ],
    },
  ]],
  ['stranded-thermocouple-wire', [
    'Stranded Thermocouple Wire: Match Finished Cable Size and the Termination',
    [
      'Page 14-108 of the ',
      ['Tempco Thermocouple Wire & Extension Wire catalog', wireSource],
      ', lists both solid and stranded 20-gauge Type K fiberglass-insulated duplex wire. Their nominal finished dimensions differ even though the gauge and insulation family are the same.',
    ], {
      anchor: 'stranded-wire-finished-envelope-and-termination',
      table: [
        ['Tempco 100-foot spool example', 'Published nominal finished dimensions'],
        ['TCWR-1025, Type K, 20 gauge solid, fiberglass', '0.060 × 0.116 in, approximately 1.52 × 2.95 mm. These are two overall cable dimensions, not the diameter of a bare conductor.'],
        ['TCWR-1034, Type K, 20 gauge stranded, fiberglass', '0.066 × 0.118 in, approximately 1.68 × 3.00 mm. Check the larger envelope against the actual cable entry, connector clamp and strain relief.'],
        ['Gauge and strand construction', 'A bare solid-wire AWG diameter is not the diameter of a stranded bundle or the finished insulated pair. Specify the manufacturer’s conductor construction, strand count and strand size separately from the finished cable dimensions.'],
        ['Sensor type and extension designation', 'Stranded construction does not determine the alloy pair or whether a cable is sensing, extension or compensating grade. Match the required type, designation, polarity and termination temperatures to the instrument and probe.'],
        ['Movement and termination', 'Obtain the permitted bending and flexing duty for the actual cable, plus the terminal’s approved preparation for stranded conductors. More strands alone do not supply a bend radius, continuous-flex life or a suitable ferrule material.'],
      ],
      tableNote: 'The published dimensions are nominal manufacturer examples, with metric conversions rounded to 0.01 mm; they are not tolerance limits or HeatThermo stock sizes. The same gauge does not establish identical insulation, current capacity, temperature limits or flexing performance. Retain the specified alloy path and the instrument maker’s connection requirements at each termination.',
      links: [
        ['Identify the thermocouple type and polarity convention', '/guides/thermocouple-wire-color-code/'],
        ['Check the original signal path when replacing a cable', '/guides/how-to-test-a-thermocouple/#check-millivolt-polarity-and-response'],
      ],
    },
  ]],
];
