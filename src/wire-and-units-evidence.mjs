// Unit conversions and material/interface examples retain their source basis.
// Calculated values do not certify cable grade, heater resistance or accuracy.
const inputSource = 'https://www.wika.com/media/Data-sheets/Temperature/Temperature-transmitters/ds_te3801_en_co.pdf';
const alloySource = 'https://www.kanthal.com/en/products/material-datasheets/wire/resistance-heating-wire-and-resistance-wire/nikrothal-80/';
const unitSource = 'https://nvlpubs.nist.gov/nistpubs/Legacy/SP/nistspecialpublication811e2008.pdf';

export const wireAndUnitsProductEvidence = [
  ['thermocouple-extension-wire', [
    'Thermocouple Extension Length: Check Cable Resistance Against the Actual Input',
    [
      'The ', ['WIKA T38 data sheet TE 38.01, 01/2025', inputSource],
      ', lists thermocouple lead-resistance and monitoring conditions separately from the sensor’s thermoelectric conversion. This illustrates why a cable type or a nominal millivolt range alone cannot establish one universal permissible extension length.',
    ], {
      anchor: 'thermocouple-extension-length-and-input-resistance',
      table: [
        ['T38 source field or cable check', 'What to verify before confirming the extension'],
        ['Thermocouple lead-resistance field', 'Page 10 lists a maximum 10 kΩ for the thermocouple input. This is an instrument-specific field, not a general limit for every thermocouple receiver or a cable length in metres. Use the selected instrument’s connection and monitoring definitions.'],
        ['Lead-resistance influence', 'For Type K, page 5 lists 6 µV per 1,000 Ω as a separate influence field. Proportional arithmetic gives 6 µV at 1 kΩ and 60 µV at 10 kΩ on that stated basis. An allowed resistance field therefore does not mean zero input influence; these are not complete system errors or universal °C offsets.'],
        ['Cable data needed to determine length', 'Obtain resistance per unit length for the actual positive and negative conductors at the specified temperature, plus the connection contributions. Identify whether the input specification applies to an individual lead or the complete path. Do not substitute ordinary copper-cable data for an unspecified thermocouple alloy pair.'],
        ['Diagnostic current is a separate condition', 'Page 8 lists a nominal 50 µA thermocouple monitoring current during the test cycle and 0 µA otherwise. Do not treat that diagnostic value as a continuous measuring current or combine it with the normal lead-influence term to invent a steady temperature correction.'],
        ['Grade, terminals and installation', 'Keep type, polarity, extension or compensating grade and transition-temperature limits matched to the circuit. Check the receiving input, shield termination, route, insulation and noise conditions. Meeting a lead-resistance limit does not by itself approve the extension or certify installed accuracy.'],
      ],
      tableNote: 'The resistance, influence and test-current values belong to the cited WIKA T38 input, not HeatThermo cable or every receiver. The data sheet says specified accuracy no longer applies if the lead-resistance limit is exceeded. The µV examples are evaluations of one published influence field; they do not include cable-grade error, cold-junction compensation, non-isothermal transitions, other input errors or uncertainty. Use the actual cable and instrument documentation.',
      links: [
        ['Retain the reference-end temperature check', '#extension-wire-copper-transition-reference'],
        ['Specify the conductor grade and insulation separately', '/guides/thermocouple-wire-color-code/#extension-wire-and-compensating-cable'],
      ],
    },
  ]],
];

export const wireAndUnitsGuideAdditions = [
  {
    slug: 'heating-element-resistance',
    section: [
      'Heater Resistance and Temperature: Use the Actual Alloy Data',
      [
        'The ', ['Kanthal Nikrothal 80 material data sheet, updated 2024-09-05', alloySource],
        ', lists electrical resistivity at 20 °C and a temperature factor of resistivity, Ct. A material resistivity factor is not a finished heater’s measured cold-resistance tolerance. Keep the alloy, wire temperature and geometry model explicit when explaining a resistance change.',
      ], {
        anchor: 'heater-resistance-alloy-resistivity-and-temperature',
        table: [
          ['Nikrothal 80 source field or stated model', 'Value and interpretation'],
          ['Electrical resistivity at 20 °C', '1.09 Ω·mm²/m. In R = ρL/A, use consistent length and cross-section units. The material value alone does not establish the resistance of a finished heater circuit.'],
          ['Ct at 400 °C', 'The source lists 1.04. Multiplying its 20 °C resistivity by Ct gives 1.09 × 1.04 = 1.1336 Ω·mm²/m. The extra calculated digits do not create a material tolerance or test precision.'],
          ['Ct at 1,000 °C', 'The source lists 1.05, giving 1.09 × 1.05 = 1.1445 Ω·mm²/m by the same calculation. Do not replace an alloy-specific table with one universal copper temperature coefficient.'],
          ['Hypothetical fixed-geometry wire model', 'If one uniform wire is represented by 100 Ω at 20 °C and L/A is held constant, Ct = 1.04 gives 104 Ω at 400 °C. This simplified model omits thermal expansion, temperature gradients, lead sections, joints and manufacturing variation.'],
          ['Compare a real cold measurement', 'Identify the actual heater alloy and cold-test temperature, isolate the intended circuit according to its procedure, and compare with that part’s specified cold resistance and tolerance. A sheath or process temperature does not by itself identify the internal wire temperature.'],
        ],
        tableNote: 'Nikrothal 80 is a particular Kanthal alloy reference, not a declaration of the material in a HeatThermo element. Ct is labeled as a resistivity factor in the source. Applying it to resistance requires the explicit geometry and uniform-temperature assumptions stated here; the 100 Ω case is hypothetical. Neither the material table nor V²/P supplies a universal cold acceptance range for an assembled heater.',
        links: [
          ['Retain the distinctions between nominal, cold and insulation resistance', '#cold-and-insulation-resistance'],
          ['Identify the actual rated circuit before using V²/P', '#calculate-resistance-for-the-circuit-across-the-terminals'],
        ],
      },
    ],
    faq: ['Can I use one copper temperature coefficient to correct any heater resistance reading?', 'Use the actual alloy data and the heater’s test specification. The cited Nikrothal 80 sheet gives a resistivity factor of 1.04 at 400 °C and 1.05 at 1,000 °C relative to its 20 °C basis. A finished heater also has geometry, temperature gradients, leads and joints. These factors are not universal cold-resistance corrections or production tolerances.'],
  },
  {
    slug: 'heating-element-watt-density',
    section: [
      'Convert W/in² and W/cm² Without Changing the Area Basis',
      [
        ['NIST SP 811 (2008), Appendix B.8, p. 50', unitSource],
        ', gives 1 international inch = 2.54 cm. Squaring the length factor gives exactly 1 in² = 6.4516 cm². Power per unit area therefore uses the square-area conversion, not just the length factor.',
      ], {
        anchor: 'watt-density-square-inch-square-centimetre-conversion', tool: 'loadingUnits',
        table: [
          ['Stated surface loading', 'Independent conversion on the same active area'],
          ['1 W/cm²', '1 × 6.4516 = 6.4516 W/in².'],
          ['10 W/in²', '10 ÷ 6.4516 = approximately 1.5500 W/cm².'],
          ['20 W/in²', '20 ÷ 6.4516 = approximately 3.1000 W/cm².'],
          ['10 W/cm²', '10 × 6.4516 = 64.516 W/in². Equal numerical labels in W/cm² and W/in² do not describe equal loading.'],
          ['W per linear inch', 'This is power per length, not surface watt density. Converting it to W/in² requires the applicable heated-surface geometry; fin area, tube sheath area and a flat pad footprint are different area bases.'],
        ],
        tableNote: 'The area conversion is exact for the international inch; displayed quotients are rounded arithmetic, not measured heater performance. Keep the same active area and heating-zone definition on both sides of a conversion. Matching units does not establish an allowable loading for a particular material, medium, flow, temperature or installation.',
        links: [
          ['Calculate the cylindrical active sheath area', '#tubular-watt-density-examples'],
          ['Keep finned-heater linear loading separate from its sheath loading', '/heating-elements/tubular-heaters/finned/#finned-tubular-heater-fin-width-pitch-and-loading'],
        ],
      },
    ],
    faq: ['Are 10 W/in² and 10 W/cm² the same heater watt density?', 'No. Using exactly 1 in² = 6.4516 cm², 10 W/in² is approximately 1.5500 W/cm², while 10 W/cm² is 64.516 W/in². Convert the squared area unit and retain the same active-surface definition before comparing two specifications.'],
  },
];
