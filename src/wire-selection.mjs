const sheets = 'https://www.kanthal.com/en/products/datasheets/material-datasheets/wire/resistance-heating-wire-and-resistance-wire/';
const wirePage = '/heating-elements/open-coil-heaters/nichrome/#nichrome-wire-calculator';
const alloyPage = '/heating-elements/open-coil-heaters/heat-treatment-furnaces/#nicr-fecral';

export const wireSelection = [
  ['nichrome-heating-elements', [
    'Nichrome wire calculator for resistance, current and power',
    'For 5 m of 0.80 mm Nikrothal® 80, use 1.09 Ω·mm²/m at 20 °C. The cold resistance is about 10.84 Ω. At an assumed wire temperature of 800 °C, Ct = 1.04 gives 11.28 Ω. With 48 V across this path, the result is about 4.26 A and 204.3 W.',
    {
      anchor: 'nichrome-wire-calculator', sizingTool: 'nichromeWire',
      answer: 'Use the bare wire diameter and the full conductor path. Divide resistivity by πd²/4 to find ohms per metre. Multiply by length and the grade-specific temperature factor, then calculate full-on power as V²/R.',
      selectionCase: 'If a replacement measures high at room temperature, compare it with the cold result. At unchanged length and grade, reducing diameter from 0.80 to 0.76 mm raises resistance by about 10.8%. Check the wire size and measurement endpoints before changing the coil layout.',
      tableNote: 'Use Ct = 1 for the 20 °C calculation. For another temperature, enter the published factor for the exact alloy. The example assumes a wire temperature and cannot predict it from watts.',
      links: [['Check the Nikrothal 80 data and diameter table', '#kanthal-nikrothal-80-wire-reference'], ['Find wire length from coil dimensions', '/heating-elements/open-coil-heaters/#open-coil-span-wire-length-and-cold-resistance'], ['Compare NiCr and FeCrAl at a target power', alloyPage]],
    },
  ]],
  ['heat-treatment-furnace-elements', [
    'NiCr or FeCrAl for a replacement furnace element?',
    ['Compare the wire data for ', ['Nikrothal® 80', sheets + 'nikrothal-80/'], ' and ', ['Kanthal® A-1', sheets + 'kanthal-a-1/'], '. The table uses the manufacturer’s values for these two grades. Other nickel–chromium and iron–chromium–aluminium alloys can differ.'],
    {
      anchor: 'nicr-fecral', sizingTool: 'furnaceWire',
      answer: 'Match operating resistance first, then check how the required wire length changes the surface load and support spacing. A higher maximum wire temperature alone does not establish interchangeability.',
      table: [
        ['Manufacturer wire data', 'Nikrothal® 80 (NiCr)', 'Kanthal® A-1 (FeCrAl)'],
        ['Resistivity at 20 °C', '1.09 Ω·mm²/m', '1.45 Ω·mm²/m'],
        ['Resistivity factor at 800 °C', '1.04', '1.03'],
        ['Maximum continuous wire temperature in air', '1,200 °C', '1,400 °C'],
      ],
      selectionCase: 'The default NiCr example needs 11.52 Ω at 48 V and 200 W. For 0.80 mm wire at an assumed 800 °C, the length is 5.108 m. Change both resistivity and factor to 1.45 and 1.03 for A-1. Length falls to 3.877 m and surface load rises about 32% at the same power. Review available radiating area before accepting the substitution.',
      tableNote: 'Length = (V²/P) × (πd²/4) / (ρ₂₀ × Ct). Use the voltage across one path. The published air limits apply to wire material. Verify the actual atmosphere, element temperature, thermal cycling and support design for the furnace.',
      links: [['Calculate power from a known wire length', wirePage]],
    },
  ]],
  ['kiln-heating-elements', [
    'Why can two series elements heat different kiln zones unevenly?',
    'Consider a hypothetical 240 V series branch with 12 Ω and 18 Ω at operating temperature. Both elements carry 8 A. The voltage drops are 96 V and 144 V, so the elements dissipate 768 W and 1,152 W respectively.',
    {
      anchor: 'kiln-series-power', sizingTool: 'kilnSeries',
      answer: 'In a series circuit the same current passes through both elements. The higher resistance receives more electrical power because P = I²R. Parallel elements at equal voltage follow the opposite trend.',
      selectionCase: 'Two 15 Ω elements would draw the same total current and deliver the same 1,920 W, but each would supply 960 W. A total-current check alone would miss that change in zone balance.',
      tableNote: 'This example describes no specific kiln model. Check the manufacturer’s circuit diagram and position map. Cold resistance readings and zone temperatures alone cannot establish the operating power split.',
      links: [['Check replacement parts by kiln position', '#skutt-km1027-element-parts-reference']],
    },
  ]],
];
