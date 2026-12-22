const nist = 'https://doi.org/10.6028/NIST.MONO.175';
const yamari = 'https://yamari.co.jp/english/knowledge/symbols-for-types-of-compensating-lead-wires';
const bipm = 'https://www.bipm.org/documents/20126/41773843/Thermocouple_Thermometry_Part1.pdf/d23088f8-3bab-bacc-0cae-7358eb2666b4';

export const connectionCases = [
  ['thermocouple-extension-wire', [
    'Why can a reversed extension pair look correct on the bench?',
    ['The ', ['BIPM guide to thermocouple thermometry, section 4.3', bipm],
      ', describes how a polarity error can go unnoticed when the extension leads are at similar temperatures. In this example the pair is crossed at both ends. The original probe polarity reaches the instrument, but the extension segment contributes its voltage with the wrong sign.'],
    {
      anchor: 'extension-pair-double-reversal', sizingTool: 'reversedExtension',
      answer: 'When the two ends of the extension are at the same temperature, that segment contributes zero net voltage in either direction. The error appears as the probe head warms relative to the instrument.',
      table: [
        ['Fixed measuring junction at 400 °C', 'Nominal Type K result with correct cold junction compensation'],
        ['Head and input both at 20 °C', 'The indicated temperature is 400 °C in both wiring arrangements. A single ambient check cannot distinguish them.'],
        ['Head at 60 °C and input at 20 °C', 'Correct wiring still gives 400 °C. With the extension crossed twice, the signal changes by about −3.277 mV and the indication falls to about 321.94 °C.'],
      ],
      selectionCase: 'Before ordering a replacement probe, trace each conductor through every terminal and record the temperature at both ends of the suspect segment. Ask qualified staff to compare the isolated harness with a verified pair under controlled conditions. A single reversal requires a different analysis.',
      tableNote: 'For the ideal pair, add 2 × [E(input) − E(head)] to E(measuring junction) and invert the Type K reference function. E denotes voltage relative to 0 °C. This assumes equal positive and negative terminal temperatures at each end. The example excludes wire tolerance and instrument error.',
      links: [['Type K reference functions in NIST Monograph 175', nist], ['Check the separate effect of a copper transition', '#thermocouple-copper-extension-and-cjc-location']],
    },
  ]],
  ['type-s-thermocouple-compensating-wire', [
    'Which Type S compensating cable fits both the contact temperature and the error allowance?',
    ['The SCA and SCB rows in ', ['Yamari’s compensating lead wire table', yamari],
      ' use JIS C 1610-2012 designations. Here the compensating contacts range from 20 to 125 °C and the project allocates ±40 µV to the cable. The table below uses the published Class 2 limits.'],
    {
      anchor: 'type-s-sca-scb-allowance', sizingTool: 'typeSContact',
      answer: 'Neither cited row covers both example requirements. SCA exceeds its contact temperature range. SCB covers the temperatures, but its stated error limit exceeds the allocation by 20 µV.',
      table: [
        ['Cited cable', 'Compensating contact interval', 'Class 2 tolerance', 'Decision at 125 °C'],
        ['SCA', '0 to 100 °C', '±30 µV', 'The upper contact is 25 °C beyond the cited interval. Do not use the ±30 µV value there.'],
        ['SCB', '0 to 200 °C', '±60 µV', 'A ±40 µV allocation requires a tighter documented limit or a revised design.'],
      ],
      selectionCase: 'If an approved relocation keeps both contacts between 20 and 90 °C, the cited SCA row leaves 10 µV of the allocation. Verify actual temperatures during startup and shutdown and obtain the tolerance record for the ordered cable.',
      tableNote: 'These are supplier reference rows. Keep the ANSI SX insulation example separate. Do not infer an equivalent grade from a similar label. A cable allowance in microvolts does not establish total loop accuracy in degrees.',
      links: [['Check jacket and route temperatures', '#type-s-compensating-wire-grade-versus-insulation'], ['IEC 60584-3:2021 scope for cable tolerances and identification', 'https://webstore.iec.ch/en/publication/63754']],
    },
  ]],
  ['thermocouple-connectors', [
    'How much reading error can a connector add across a hot panel?',
    ['The public scope and significance sections of ', ['ASTM E2820-13(2024)', 'https://store.astm.org/e2820-13r24.html'],
      ' describe evaluating base-metal thermocouple connectors in a temperature gradient. Ask for the test direction, temperatures at both ends, reference pair and signed voltage difference. A housing temperature rating alone cannot supply that difference.'],
    {
      anchor: 'connector-thermal-emf', sizingTool: 'connectorEmf',
      answer: 'Add the measured connector contribution to the nominal signal at the operating point. For Type K at 400 °C, an extra +50 µV corresponds to approximately +1.184 °C.',
      table: [
        ['Same hypothetical +50 µV contribution', 'Equivalent indication', 'Indicated error'],
        ['Type K at 0 °C', '1.266 °C', '+1.266 °C'],
        ['Type K at 400 °C', '401.184 °C', '+1.184 °C'],
      ],
      selectionCase: 'If the offset changes when a cabinet warms up, compare the installed mating pair with a reference path under the same thermal conditions. Record contact materials, orientation and both terminal temperatures. A continuity check alone cannot reveal thermal EMF.',
      tableNote: 'The calculator adds the signed difference divided by 1,000 to the Type K reference value in mV and inverts the curve. The ASTM scope describes verification of deviations of at least 1 °C. This conversion does not perform the standard test or certify a connector.',
      links: [['Reference functions in NIST Monograph 175', nist], ['Check the temperature of each mating half', '#connector-pair-survey']],
    },
  ]],
  ['thermocouple-panel-jacks', [
    'How much panel space does a bank of miniature jacks need?',
    ['The ', ['Omega MPJ series sheet', 'https://assets.dwyeromega.com/spec/MPJ.pdf'],
      ' specifies individual cutouts of 8.1 × 16.7 mm. This layout uses the listed 14.3 mm horizontal centers and 23.8 mm minimum row spacing. Reserve panel edge distances and any forbidden areas before entering usable dimensions.'],
    {
      anchor: 'panel-jack-array', sizingTool: 'jackArray',
      answer: 'Eight jacks across and two rows occupy an opening envelope of 108.2 × 40.5 mm. Eight openings have seven horizontal intervals. Leave the panel material between individual cutouts intact.',
      table: [
        ['Dimension', 'Example for 16 jacks'],
        ['Outside edges of openings', 'Width = 8.1 + 7 × 14.3 = 108.2 mm. Height = 16.7 + 1 × 23.8 = 40.5 mm.'],
        ['Usable rectangle of 110 × 42 mm', '1.8 mm total width and 1.5 mm total height remain. Centering the array splits these margins between opposite edges.'],
      ],
      selectionCase: 'A ninth jack in each row increases the width to 122.5 mm. A 110 mm space falls short by 12.5 mm. Before releasing the panel drawing, verify rear clip access, terminal clearance and removal of a center plug with its neighbors installed.',
      tableNote: 'Use the current drawing for the ordered jack. The calculated rectangle bounds the separate openings. It excludes machining tolerances, faceplates, label strips and wire bends.',
      links: [['Check material between MPJ openings', '#thermocouple-panel-jack-omega-mpj-reference'], ['Check adjacent plug grips', '/temperature-sensors/accessories/connectors/miniature/#mini-plug-panel-pitch']],
    },
  ]],
  ['rtd-connectors', [
    'Why does a two-wire Pt100 read higher after fitting a connector?',
    ['In the two-wire circuit shown by ', ['Analog Devices in its RTD system design guide', 'https://www.analog.com/en/resources/analog-dialogue/articles/how-to-select-and-design-the-best-rtd-temperature-sensing-system.html'],
      ', both lead resistances enter the measured resistance. The same series rule applies to the two mated contact paths. Enter one resistance per path in milliohms, including each termination only once.'],
    {
      anchor: 'two-wire-pt100-contacts', sizingTool: 'pt100Contacts',
      answer: 'For a two-wire input, add the two path resistances. Even perfectly matched contacts can raise the reading. A three-wire compensation circuit treats the paths differently.',
      table: [
        ['Example at 100 °C', 'What the input sees'],
        ['No added contact resistance', 'The nominal IEC 60751 Pt100 resistance is 138.5055 Ω.'],
        ['50 mΩ outgoing and 70 mΩ returning', 'The contacts add 0.120 Ω. A total of 138.6255 Ω corresponds to about 100.316 °C, a +0.316 °C contribution.'],
      ],
      selectionCase: 'If a replacement fails a tight error budget, request low-resistance measurements of the assembled paths under the agreed mating and environmental conditions. Compare with the same cable before adding the connector. Check whether the reported values already include the crimp.',
      tableNote: 'The model adds the two resistances to the nominal element resistance before inverting the Pt100 curve. It excludes other leads, self-heating and instrument compensation. A 4–20 mA transmitter on an M12 plug needs a separate loop check.',
      links: [['Compare three-wire imbalance', '#rtd-connector-lead-imbalance'], ['Identify the M12 output before ordering', '#rtd-m12-output-and-pinout']],
    },
  ]],
  ['type-k-thermocouple-wire', [
    'How do I read KCA and KCB on a legacy Japanese cable schedule?',
    ['Use the edition on the original order. ', ['Yamari’s JIS C 1610 comparison and note 2', yamari],
      ' trace the designations below. The positive conductor changes between the two compensating rows. These intervals describe the compensating contacts in the cited table.'],
    {
      anchor: 'jis-type-k-compensating-legacy',
      table: [
        ['1995 marking', '2012 marking', 'Positive / negative conductors', 'Contact range'],
        ['KCB', 'KCA', 'Iron / copper-nickel alloy', '0 to 150 °C'],
        ['KCC', 'KCB', 'Copper / copper-nickel alloy', '0 to 100 °C'],
      ],
      selectionCase: 'At a 120 °C transition, the second row is 20 °C beyond its interval. Check the existing alloy pair and both termination temperatures before approving the replacement. These codes describe compensating cable. Specify KX separately when extension-grade conductors are required.',
      links: [['Review KX grade and insulation', '#type-k-kx-grade-and-cable-temperature']],
    },
  ]],
  ['type-n-thermocouple-wire', [
    'Type N cable selection for a furnace that cools overnight',
    ['The ', ['Type N rows in Yamari’s JIS C 1610-2012 table', yamari],
      ' show two options with the same Class 2 tolerance of ±100 µV. Their contact temperature ranges differ.'],
    {
      anchor: 'nx-nc-cold-start',
      table: [
        ['Cable', 'Contact interval', 'Example from −10 °C overnight to 140 °C in service'],
        ['NX', '−25 to 200 °C', 'Both endpoints lie within the interval. Check the jacket and terminal ratings independently.'],
        ['NC', '0 to 150 °C', 'The overnight contact falls 10 °C below the lower limit even though the 140 °C operating point is inside.'],
      ],
      tableNote: 'Confirm when valid measurement is required, including cold startup. Record temperatures where the conductors join, independently of the furnace chamber temperature.',
    },
  ]],
  ['type-t-thermocouple-wire', [
    'How much signal allowance remains for a TX extension pair?',
    ['For compensating contacts between −25 and 100 °C, ', ['Yamari’s TX entry under JIS C 1610-2012', yamari],
      ' lists ±30 µV for Class 1 and ±60 µV for Class 2. At a −20 °C transition and an illustrative cable allowance of ±45 µV, Class 1 leaves 15 µV while Class 2 exceeds the allowance by 15 µV.'],
    {
      anchor: 'tx-contact-allowance',
      selectionCase: 'Move that transition to −30 °C and neither quoted limit applies. If the measuring tip is colder than the terminal block, identify both locations and specify the sensing wire up to the transition. Confirm the cable’s full routing limits on the actual reel documentation.',
      links: [['Review a freezer installation', '#tx-route-limits']],
    },
  ]],
  ['type-e-thermocouple-wire', [
    'What should the EX reel certificate say for a warm terminal box?',
    ['In ', ['Yamari’s EX row for JIS C 1610-2012', yamari],
      ', both classes cover compensating contacts from −25 to 200 °C. The listed limits are ±120 µV for Class 1 and ±200 µV for Class 2. Confirm the applicable standard before comparing offers.'],
    {
      anchor: 'ex-reel-tolerance',
      selectionCase: 'A measured 197 °C terminal with a possible 5 °C additional rise can reach 202 °C. Neither row establishes the tolerance at that peak. Review terminal placement and log the hottest cycle before relying on the quoted class.',
      links: [['Check conductor identification separately', '#type-e-extension-wire-red-white']],
    },
  ]],
];
