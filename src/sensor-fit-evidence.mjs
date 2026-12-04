// Public manufacturer examples retain their own model identity and test basis.
// None of these dimensions or component ratings defines a HeatThermo assembly.
const squareSource = 'https://www.hotwatt.com/download/18.5191821516de2b54437fa4a/1751567061486/Hotwatt-2020-Catalog.pdf';
const miSource = 'https://www.tempco.com/Tempco/Resources/14-Temp-Sensors-Resources/MICableforSensorsCatalogPages.pdf';
const bolt13Source = 'https://www.labfacility.com/product_pdf/download/pdf/id/2368';
const bolt25Source = 'https://www.labfacility.com/product_pdf/download/pdf/id/2369';
const sealSource = 'https://www.conaxtechnologies.com/wp-content/themes/conax/pdf/5001-pg-hpg.pdf';

export const sensorFitEvidence = [
  ['square-cartridge-heaters', [
    'Square Cartridge Heater Fit: Check Both Face Dimensions and the Pocket Limits',
    [
      'The ', ['Backer Hotwatt catalog, printed pp. 19–20', squareSource],
      ', describes square cartridge heaters installed in milled slots and gives upper and lower limits for both cross-section dimensions. Its nominal size alone is insufficient to specify a replacement pocket. The examples below belong to Hotwatt, not HeatThermo.',
    ], {
      anchor: 'square-cartridge-heater-face-and-pocket-fit',
      answer: 'Check both pairs of opposing faces and the corner profiles, not only the nominal square size. The cited Hotwatt SS25 group lists 0.245–0.249 in across each face pair. In the existing hypothetical pocket of 0.250–0.252 in, the total cold clearance across opposing faces is 0.001–0.007 in, or 0.0254–0.1778 mm by exact conversion. Repeat the check for the other axis. Positive face clearance does not establish corner seating, adequate thermal contact, a centered per-side gap or an acceptable hot fit.',
      table: [
        ['Source field or fit check', 'Dimensions and how to use them'],
        ['Hotwatt SS25-4', 'Nominal 1/4 in square; each face-to-face dimension is listed as 0.249/0.245 in, meaning 0.245–0.249 in. The row lists a 4 in sheath length and a 10–150 W catalog range. These are not the pocket dimensions or the heated-length limits.'],
        ['Hotwatt SS37-4', 'Nominal 3/8 in square; each cross-section dimension is 0.370–0.374 in. The 4 in sheath-length row lists 10–210 W. Confirm the actual selected voltage and wattage; a catalog range is not one nameplate rating.'],
        ['Hypothetical pocket calculation', 'For a pocket width of 0.250–0.252 in and the source’s 0.245–0.249 in heater width, the total cold clearance across opposing faces is 0.001–0.007 in. Minimum = smallest pocket minus largest heater; maximum = largest pocket minus smallest heater. Repeat for the other face pair.'],
        ['Independent metric conversion of the same cold-limit example', 'Heater face limits: 0.245–0.249 in = 6.2230–6.3246 mm. Assumed pocket limits: 0.250–0.252 in = 6.3500–6.4008 mm. The resulting total opposed-face clearance is 0.0254–0.1778 mm. These are exact conversions of the stated inch limits, not additional manufacturing precision or a recommended milling allowance.'],
        ['Corners, depth and contact', 'Record pocket corner radii, heater corner geometry, flatness, pocket depth, retention and the assembly/removal direction. A positive face clearance does not prove that the corners seat or that the heated faces transfer heat adequately. Confirm the heated and cold sections against the tool drawing.'],
        ['Sheath temperature versus lead insulation', 'The source’s overview states a maximum surface temperature up to 1200 °F (649 °C), while its termination section lists 200 °C Teflon insulation on 1/4 in square units and 250 °C fiberglass on the other listed sizes. These are separate fields; the lead exit cannot inherit the sheath-temperature figure.'],
      ],
      tableNote: 'The clearance example is arithmetic under stated cold dimensional limits, not a recommended machining allowance or an operating-temperature fit. It assumes each pair of opposite faces can be assessed independently and does not establish a centered per-side gap. Use an approved heater-and-pocket drawing for thermal expansion, contact, corner relief and retention. The supplier’s catalog values, certifications and power ranges do not certify a HeatThermo replacement.',
      links: [
        ['Compare square and other cartridge heater configurations', '/heating-elements/cartridge-heaters/'],
      ],
    },
  ]],
  ['mineral-insulated-thermocouple-cables', [
    'MI Thermocouple Cable Stock: Specify the Insulation Test and End Condition',
    [
      'The ', ['Tempco-Pak MI cable catalog, p. 14-114', miSource],
      ', separates the cable’s room-temperature insulation test from its handling and storage requirements. This is useful when buying cut lengths for probe fabrication: cable stock still needs a defined junction, termination and finished-probe inspection.',
    ], {
      anchor: 'mi-cable-insulation-test-and-cut-end-condition',
      table: [
        ['Tempco-Pak source condition', 'What to retain in the cable specification'],
        ['0.093 in O.D. and smaller', 'The source specifies a minimum 100 MΩ insulation resistance at 50 VDC, at room temperature, both wire-to-wire and wire-to-sheath. Record the tested cable length and condition with the result.'],
        ['0.100 in O.D. and larger', 'The same source specifies a minimum 100 MΩ at 100 VDC, at room temperature, for both measurements. It does not justify testing every MI cable at 500 VDC or treating this room-temperature value as a hot insulation rating.'],
        ['Diameter boundaries and other constructions', 'The two published groups leave diameters between 0.093 and 0.100 in unspecified in this passage. Obtain an applicable written test method for the actual diameter, conductor arrangement and insulation; do not interpolate a test voltage or transfer these values to another supplier.'],
        ['Cut ends and moisture', 'The source says stock ends are sealed and exposed ends should be squared and resealed immediately after cutting to prevent contamination and moisture absorption. State whether the delivered ends are temporary sealed, weld sealed or prepared for fabrication, with a handling method for subsequent cuts.'],
        ['Coil, lot and finished-probe acceptance', 'Specify thermocouple alloy pair, conductor count, sheath grade and diameter, cut/coil length and traceable lot. The source describes calibration samples from each coil; request the actual lot certificate and test conditions. A cable test does not verify the later hot junction, transition seal, connector polarity or assembled response time.'],
      ],
      tableNote: 'These are Tempco’s published cable-stock conditions, not HeatThermo acceptance limits. The cited passage does not state the tested length or a universal resistance-per-length criterion. Record those details before comparing certificates. Any insulation test must use the approved method for the isolated cable, with connected instruments excluded. Moisture recovery and fabrication require a material-specific procedure and a repeat acceptance check.',
      links: [
        ['Review finished mineral-insulated thermocouple probes', '/thermocouples/mineral-insulated/'],
      ],
    },
  ]],
  ['bolt-on-thermocouples', [
    'Bolt-On Thermocouple Replacement: Thread Pitch Is Separate from Bolt Length',
    [
      'Labfacility publishes two Type K bolt-sensor examples with the same M8 × 1 mm thread pitch but different bolt lengths: ',
      ['XE-5563-001, 13 mm', bolt13Source], ' and ', ['XE-5564-001, 25 mm', bolt25Source],
      '. This distinguishes a surface bolt-sensor replacement from either a ring-lug sensor under a fastener or a probe that projects into a melt channel.',
    ], {
      anchor: 'bolt-on-thermocouple-pitch-length-and-junction',
      table: [
        ['Labfacility source field', 'Replacement check'],
        ['XE-5563-001 versus XE-5564-001', 'The product titles identify 13 mm and 25 mm bolt lengths respectively. Both specification sheets list M8 × 1 mm thread pitch. Matching the M8 label alone therefore does not verify length or thread pitch.'],
        ['Type, junction and termination', 'Both examples list Type K, grounded junctions, 2 m glassfibre cable with stainless steel overbraid, and bare tails. Check each field independently against the receiving instrument and installation; a matching thread does not establish electrical compatibility.'],
        ['Published maximum temperature', 'Both sheets state 250 °C for these products. This is not a generic limit for every bolt-on thermocouple, and it does not establish the rating of a different cable, transition or termination.'],
        ['Seated length and junction position', 'The sheets do not dimension the junction position, usable thread engagement, shoulder seating or blind-hole bottom clearance. Obtain a drawing of the actual bolt and tapped hole before confirming fit. Do not treat the title’s bolt length as a verified sensing depth.'],
        ['Grounded sensing and signal isolation', 'These examples use a grounded junction, so a sheath-to-thermoelement continuity path is intentional. It is not by itself evidence of an insulation fault. Check the instrument input isolation, grounding arrangement and actual junction construction when investigating noise or selecting a replacement.'],
      ],
      tableNote: 'The cited model codes and specifications belong to Labfacility and are comparison references, not HeatThermo offerings or interchangeable-part approvals. The public sheets provide no measured response-time curve or tightening torque; neither is inferred here. A surface bolt sensor, melt-bolt probe and washer thermocouple require different mounting and sensing checks.',
      links: [
        ['Compare ring-lug and washer mounting instead', '/thermocouples/surface-mount/bolt-on/washer/'],
        ['Check grounded versus ungrounded junction selection', '/guides/grounded-vs-ungrounded-thermocouples/'],
      ],
    },
  ]],
  ['high-pressure-thermocouples', [
    'High Pressure Thermocouple Seals: Keep Pressure and Temperature Conditions Together',
    [
      'The ', ['Conax PG/HPG catalog, printed pp. 17–19', sealSource],
      ', provides a useful component example: one mounting thread and probe size can have different pressure guide values depending on the sealant. Its test-condition footnote is essential when reviewing a complete high-pressure probe.',
    ], {
      anchor: 'high-pressure-thermocouple-seal-test-basis',
      table: [
        ['Conax component example', 'Condition and implication for a probe assembly'],
        ['MPG-125 geometry', 'The standard mounting thread is 1/8 in NPT. The tube/probe diameter field is 0.125 in, shown as 3.18 mm in the source. This is the sealed element diameter, not the NPT nominal size.'],
        ['Same MPG-125, different sealants', 'The source table gives 800 psig (55 bar) with Teflon and 2,000 psig (138 bar) with Lava. These are component guide values established at 68 °F (20 °C), using stainless steel rod as the sealed element; pressure ratings may degrade at higher temperatures.'],
        ['Separate sealant temperature fields', 'The source’s sealant guide lists Teflon from −185 to +232 °C and Lava from −185 to +870 °C. Those material ranges do not establish the listed room-temperature pressure at the maximum temperature. Obtain the combined pressure-temperature basis for the actual configuration.'],
        ['Actual sheath and restraint', 'The catalog warns that its torque values may not apply to soft, fragile or crushable elements. A stainless steel rod test does not establish the result for a hollow or mineral-insulated sheath. Confirm sheath wall, condition, element restraint and the seal manufacturer’s approved assembly method.'],
        ['Complete pressure boundary', 'Identify the process connection, seal, sheath, tip weld and any thermowell as separate parts of the actual boundary. The catalog says its pressure/torque ratings apply only to bores drilled by Conax. Request the selected assembly drawing, material records, pressure-temperature basis and agreed leak/proof-test records rather than assigning a component rating to the whole thermocouple.'],
      ],
      tableNote: 'These Conax fitting examples are not HeatThermo probe ratings, design approvals or installation instructions. Rounded metric values are retained as published. Do not combine an independent sealant maximum temperature with a 20 °C pressure value. Approval of the complete pressure boundary, medium compatibility, assembly and test procedure is required for the actual service.',
      links: [
        ['Review threaded-probe mounting information', '/thermocouples/threaded-probes/'],
      ],
    },
  ]],
];
