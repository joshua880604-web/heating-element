// These sourced complete-equipment and component examples identify conditions
// to verify. Their ratings are not transferred to a HeatThermo heating element.
const circulationSource = 'https://www.tempco.com/Tempco/Resources/11-Process-Resources/CircHtrCatalogPages.pdf';
const bathSource = 'https://www.wika.com/media/Data-sheets/Calibration/Calibration-baths/ds_ct4630_en_co.pdf';
const steamSource = 'https://cdn.prod.website-files.com/60eebf33adef8e088bae3b75/611bc8adc0c26b3a008d11a1_RV60-210_Brochure_Rev0.pdf';
const relaySource = 'https://www.ia.omron.com/data_pdf/cat/g3na_j166-e1_2_12.pdf?id=992';

export const liquidDutyEvidence = [
  ['industrial-inline-water-heaters', [
    'Inline Water Heater: Match the Element Length to the Circulation Chamber',
    [
      'Pages 11-51 and 11-66 of the ',
      ['Tempco circulation-heater catalog', circulationSource],
      ', distinguish a dimensional drawing reference from its maximum immersed element length. Two clean-water examples below use different chamber references as their power increases. The maximum length field is not the heater’s active length or the piping face-to-face dimension.',
    ], {
      anchor: 'inline-water-heater-chamber-and-element-length',
      answer: 'The catalog’s 457 mm and 660 mm fields are maximum immersed element lengths for chamber drawing references 1.1 and 1.2. They do not state the actual element reach, active heated length or piping face-to-face length. Match the element and chamber drawings before treating a higher-power unit as a replacement.',
      table: [
        ['Tempco clean-water example', 'Catalog rating and chamber fit reference'],
        ['CHF01860', '3 kW, 240 V single-phase, drawing reference 1.1. The chamber table lists a maximum immersed element length of 18.0 in, shown as 457 mm.'],
        ['CHF01863', '6 kW, 240 V single-phase, drawing reference 1.2. The chamber table lists a maximum immersed element length of 26.0 in, shown as 660 mm.'],
        ['Read the rounded unit columns correctly', 'Using the exact inch conversion, 18.0 × 25.4 = 457.2 mm and 26.0 × 25.4 = 660.4 mm. The catalog prints 457 and 660 mm. These rounded columns do not add an inspection tolerance or establish the actual reach or heated length of either element.'],
        ['Maximum, actual and heated lengths', 'Use the chamber limit to screen the full immersed assembly. Obtain the actual element reach, cold section, supports and active length from its drawing. A maximum chamber allowance does not establish those dimensions.'],
        ['Hydraulic fit and lowest flow', 'Identify inlet and outlet connections separately from the removable heater interface. Review the actual flow range, heater pressure loss and temperature rise with the chamber full of liquid. A larger electrical rating does not establish acceptable cooling at the old minimum flow.'],
        ['Water and operating conditions', 'The cited examples use copper-sheath elements for the catalog’s clean-water application. Verify actual chemistry, deposits, materials, pressure, temperature and flow/temperature protection. Do not transfer that construction to another water treatment or fluid without review.'],
      ],
      tableNote: 'These are third-party complete circulation-heater references, not HeatThermo models or interchangeable parts. The source’s 457 and 660 mm values are rounded conversions of 18 and 26 in, not added inspection tolerances. The chamber table does not establish a universal minimum flow, a pressure-temperature rating, or an active-length dimension for a different assembly.',
      links: [
        ['Check the heat delivered to the actual water flow', '#inline-water-heater-sizing'],
        ['Review the distinction between warm-up and flow-through loads', '/guides/immersion-heater-sizing/#distinguish-warm-up-holding-and-flow-through-loads'],
      ],
    },
  ]],
  ['water-bath-heating-elements', [
    'Water Bath Element: Separate Heating Power, Stability and Uniformity',
    [
      'The ',
      ['WIKA CTB9100 data sheet CT 46.30, pp. 1–3', bathSource],
      ', describes a complete stirred liquid calibration bath and treats accuracy, stability and temperature distribution as separate fields. It is an equipment example for defining a test, not a performance rating for a replacement immersion element.',
    ], {
      anchor: 'water-bath-element-stability-and-uniformity',
      answer: 'Replacing the heater does not establish the complete bath’s stability, uniformity or accuracy. The cited WIKA CTB9100-225 lists ±0.05 K temperature stability and ±0.30 K accuracy as separate complete-instrument fields. Its stability footnote refers to the maximum temperature difference at a stable temperature over 30 minutes; axial and radial homogeneity depend on temperature, the probes and their number. Define the loaded working zone, fluid, fill, stirring and reference positions, then verify the required time variation and spatial differences separately after replacement.',
      table: [
        ['CTB9100-225 source field', 'What the field establishes'],
        ['Published temperature stability', '±0.05 K. The source footnote defines the stability field by the maximum temperature difference at a stable temperature over 30 minutes. This temporal field is not a spatial-uniformity specification.'],
        ['Published accuracy', '±0.30 K for this complete model. It is separate from stability and does not describe the tolerance of the heater element alone.'],
        ['Axial and radial homogeneity', 'The source makes both dependent on temperature, the probes and their number. Define the actual loaded working zone and reference positions rather than assigning the stability number to every point in the bath.'],
        ['Usable immersion and fluid', 'The source lists a 150 mm insertion depth. Its +40 to +255 °C range requires a suitable calibration liquid; it is not permission to operate an atmospheric water bath at 255 °C. Check the actual fluid, fill, displacement and temperature limits.'],
        ['Replacement element and loaded verification', 'Place the active element according to the bath drawing, with room for circulation around racks and vessels. Define the fill, load, stirring, reference sensor positions, setpoints and recording interval for the required stability and uniformity checks.'],
      ],
      tableNote: 'WIKA’s fields belong to its complete calibration bath, including control, stirring, fluid and sensing. They do not establish HeatThermo element accuracy, bath uniformity or measurement uncertainty. After a heater replacement, verify the assembled bath under the specified loaded conditions. Peak-to-peak limits or uncertainty must follow the agreed test definition rather than being inferred from a separately listed ± value.',
      links: [
        ['Define the calibration source and reference arrangement', '/guides/temperature-sensor-calibration/#calibration-reference-and-source'],
        ['Compare complete liquid calibration bath examples', '/temperature-controls/calibration-baths/#calibration-bath-model-comparison'],
      ],
    },
  ]],
  ['steam-generator-heating-elements', [
    'Steam Generator Element: Read the Steam-Capacity Basis Before Comparing kW',
    [
      'Page 1 of the ',
      ['Reimers RV60–RV210 brochure, Rev. 0', steamSource],
      ', lists complete electric boiler capacities with an important footnote: evaporation is stated from and at 212 °F (100 °C), at 0 psig. That equivalent evaporation basis is different from producing steam from cold feedwater.',
    ], {
      anchor: 'steam-element-feedwater-and-capacity-basis',
      table: [
        ['Source boiler field', 'Condition that must stay attached to it'],
        ['60 kW row: 205.0 lb/h steam capacity', 'This is the complete boiler’s published evaporation field from and at 212 °F, at 0 psig. It is not a universal output for any 60 kW replacement element.'],
        ['90 kW row: 307.5 lb/h steam capacity', 'The same source footnote applies. A kW comparison without feedwater and steam conditions does not establish equivalent output.'],
        ['Cold-feed correction in the source', 'The brochure says capacity is approximately 15% lower with 50 °F (10 °C) feedwater. Applying its approximate correction to the 60 kW row gives 205.0 × 0.85 ≈ 174.3 lb/h. This is a source-based estimate, not a HeatThermo test result.'],
        ['Pressure basis', 'The series operating-pressure field of 0–85 psig is separate from the steam-capacity footnote. Gauge pressure is not absolute pressure; 0 psig does not mean zero absolute pressure. Specify the actual steam condition for the equipment.'],
        ['Element and boiler acceptance', 'Match the approved vessel interface, full immersed envelope, active section, electrical circuits and original rating. Include working water level, feedwater temperature and flow, steam pressure, duty and losses, and the equipment’s required level and pressure/temperature protection.'],
      ],
      tableNote: 'The brochure concerns complete boilers, not standalone heater elements. Its steam-capacity basis, approximate cold-feed correction and operating-pressure range are not HeatThermo output, vessel ratings or certification. Verify the actual boiler design and same-configuration element documents; higher heater kW alone does not establish a permitted steam-capacity increase.',
      links: [
        ['Keep the active section covered at the specified operating level', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
        ['Identify heat-up, holding and continuous flow loads separately', '/guides/immersion-heater-sizing/#distinguish-warm-up-holding-and-flow-through-loads'],
        ['Compare capacity units while retaining the feedwater basis', '#steam-heater-capacity-units-and-feedwater-basis'],
      ],
    },
  ]],
  ['dc-immersion-heaters', [
    'DC Immersion Heater: Separate Relay Input Voltage From DC Load Rating',
    [
      'The ',
      ['Omron G3NA data sheet', relaySource],
      ', lists relays with the same DC control-input range but different output types. A DC control label therefore does not prove that the output can switch a DC immersion-heater circuit.',
    ], {
      anchor: 'dc-immersion-heater-relay-input-and-load',
      answer: 'A relay marked with a 5–24 V DC control input may still have an AC-only output. The cited G3NA-210B-UTU has a rated 24–240 V AC load output; G3NA-D210B-UTU has a rated 5–200 V DC load output. The illustrative 120 W, 12 V heater draws 10 A at its nominal rating: that equals the DC model’s listed upper current at 40°C with the specified heat sink and exceeds its 4 A upper current without one. It does not establish suitability in the actual enclosure; check the output type, ambient-temperature curve, mounting and cooling with the complete load and protection requirements.',
      table: [
        ['Omron component example', 'Input, load and thermal fields'],
        ['G3NA-210B-UTU DC5-24', 'Rated control input: 5–24 V DC. Rated load voltage: 24–240 V AC. The DC input suffix does not make this an output for a 12 V DC heater.'],
        ['G3NA-D210B-UTU DC5-24', 'Rated control input: 5–24 V DC. Rated load voltage: 5–200 V DC. The source separately lists DC load-current and heat-sink conditions; a matching voltage range alone is not a complete selection.'],
        ['DC-output current at the stated ambient', 'For G3NA-D210B-UTU, the output table lists 0.1–10 A at 40 °C with the specified heat sink, and 0.1–4 A at 40 °C without a heat sink. Retain the ambient, mounting and cooling conditions when evaluating the actual load.'],
        ['Check the nominal heater current', 'The existing illustrative 120 W, 12 V heater load is 10 A at its stated rating. That arithmetic does not show that a relay can carry the load in the actual enclosure, nor that the cable and protection are suitable. Review voltage at the heater and the complete switching arrangement.'],
        ['Keep liquid and electrical acceptance separate', 'Verify the DC supply range, switching output, polarity and protective functions alongside the heater’s active span, lowest liquid level, sheath and seal compatibility. An electrical component specification does not establish the assembled heater’s immersion or pressure rating.'],
      ],
      tableNote: 'The Omron examples are third-party components, not an approved HeatThermo wiring arrangement or a recommended relay selection. The specified heat sink and load-current-versus-ambient curve apply. Relay ambient temperature is not liquid temperature. Confirm the complete supplied assembly and actual control and power circuit; no cable gauge, fuse value or installed current rating is inferred here.',
      links: [
        ['Review the source’s current-versus-ambient specifications', 'https://www.ia.omron.com/products/family/992/specification.html'],
        ['Keep electrical power and resistance fields configuration-specific', '/guides/heating-element-resistance/'],
        ['Check the active span against minimum liquid level', '/guides/immersion-heater-sizing/#immersion-heater-submergence'],
      ],
    },
  ]],
];

export const steamCapacityUnitEvidence = [
  ['steam-generator-heating-elements', [
    'Steam Generator Element Inquiry: Keep Capacity Units and Feedwater Basis Together',
    [
      'Page 1 of the ',
      ['Reimers RV60–RV210 brochure, Rev. 0, dated 3/07/2018', steamSource],
      ', gives complete-boiler capacity in lb/h with parenthetical kg/h values. The independent conversions below use 1 lb = 0.45359237 kg and retain the source’s “from and at 212°F, at 0 psig” capacity basis. The calculated metric values are not revised manufacturer ratings or performance measurements.',
    ], {
      anchor: 'steam-heater-capacity-units-and-feedwater-basis',
      answer: 'The source’s 60 kW boiler row lists 205.0 lb/h on a from-and-at-212°F, 0 psig basis. An independent exact-unit conversion gives about 93.0 kg/h; the brochure’s own parenthetical field is 92.9 kg/h. Retain that distinction and the capacity basis. Its approximate 15% reduction for 50°F feedwater gives about 174.3 lb/h, or about 79.0 kg/h calculated from the unrounded intermediate, not a guaranteed output of a replacement element.',
      table: [
        ['Capacity field or unit check', 'Published condition and independent calculation'],
        ['Source capacity basis', 'The brochure states evaporation from and at 212°F (100°C), at 0 psig. Its separate 0–85 psig operating-pressure range is not a statement that this capacity applies unchanged throughout the range. Record the actual feedwater and steam conditions for the equipment.'],
        ['60 kW complete-boiler row', 'The source prints 205.0 lb/h and 92.9 kg/h. Independently, 205.0 × 0.45359237 = 92.98643585 kg/h, displayed here as about 93.0 kg/h. This is a conversion of the lb/h field, not a replacement for the manufacturer’s printed kg/h rating.'],
        ['90 kW complete-boiler row', 'The source prints 307.5 lb/h and 139.3 kg/h. Independently, 307.5 × 0.45359237 = 139.479653775 kg/h, or about 139.5 kg/h. Ask the manufacturer to confirm the required unit basis and applicable capacity before using a metric rating for equipment acceptance.'],
        ['Approximate cold-feed estimate for the 60 kW row', 'Using the brochure’s approximate 15% reduction at 50°F (10°C) feedwater: 205.0 × 0.85 = 174.25 lb/h, displayed as about 174.3 lb/h. Converting the unrounded 174.25 gives about 79.0 kg/h. The approximate source correction does not establish a precise production tolerance or a general factor for other steam conditions.'],
        ['What a replacement-element inquiry still needs', 'Identify the original element and boiler configuration, voltage and power per circuit, vessel interface, immersed envelope and working water level. Include feedwater temperature, required steam mass flow and pressure, duty and losses, and the equipment’s level and pressure/temperature protections. Complete-boiler capacity does not identify an interchangeable loose element or authorize a capacity upgrade.'],
      ],
      tableNote: 'Published lb/h and parenthetical kg/h fields are retained as source values even where the independent exact-unit conversions differ. The arithmetic is explicitly labelled and is not silently substituted as a corrected specification. These are third-party complete-boiler references, not HeatThermo steam-output tests, vessel ratings or certification. Confirm the selected manufacturer’s current capacity data and required operating basis for the actual equipment.',
      links: [
        ['Retain the original steam-capacity and cold-feed reference', '#steam-element-feedwater-and-capacity-basis'],
        ['Distinguish flow-through loads from warm-up and holding duty', '/guides/immersion-heater-sizing/#distinguish-warm-up-holding-and-flow-through-loads'],
      ],
    },
  ]],
];
