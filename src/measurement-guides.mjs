import { iecClasses, iecTolerance } from '../public/measurement-checks.js';

function classRule(rule) {
  if (!rule) return '—';
  const [min, max, fixed, factor, threshold] = rule;
  const interval = `${min} to ${max} °C`;
  if (threshold) return `${interval} · 1 up to 1100 °C, then 1 + 0.003 × (t − 1100)`;
  const term = `${factor} × |t|`;
  return `${interval} · ${fixed ? `max(${fixed}, ${term})` : term}`;
}

const iec = ['IEC 60584-1:2013', 'https://webstore.iec.ch/en/publication/2521'];
const astm = ['ASTM E230/E230M-23', 'https://store.astm.org/e0230_e0230m-23.html'];
const limits = '/guides/thermocouple-temperature-limits/';
const accuracy = '/guides/thermocouple-accuracy/';

function pointTable(type, points, classes) {
  return [
    ['Measuring point', ...classes.map(n => 'Class ' + n)],
    ...points.map(t => [t + ' °C', ...classes.map(n => {
      const band = iecClasses[type][n - 1];
      if (!band || t < band[0] || t > band[1]) return 'Outside class';
      return '±' + Number(iecTolerance(type, n, t).toFixed(7)) + ' °C';
    })]),
  ];
}

export const accuracyGuide = {
  slug: 'thermocouple-accuracy', group: 'sensing',
  name: 'Thermocouple Accuracy and IEC Tolerance Calculator',
  description: 'Compare IEC tolerance classes for K, J, T, E, N, R, S and B. Calculate the initial limit at a test point and check how much room remains for the measurement circuit.',
  calculator: 'tolerance', quoteProduct: 'thermocouples',
  answer: ['How accurate is a Type K thermocouple at 500 °C?', 'At 500 °C, IEC Class 1 permits an initial deviation of ±2 °C and Class 2 permits ±3.75 °C. A process that requires the complete channel to stay within ±2 °C would use up its entire allowance on the Class 1 conductors alone.'],
  quickLinks: [['Calculate a tolerance', '#tolerance-calculator'], ['Compare eight types', '#class-table'], ['Check Type K and J', '#type-k-and-j-accuracy'], ['Check Type T at low temperatures', '#type-t-accuracy'], ['Review the complete channel', '#channel-budget']],
  related: ['type-k', 'type-j', 'type-t', 'type-s', 'thermocouple-extension-wire', 'thermocouple-calibrators'],
  readNext: ['thermocouple-temperature-limits', 'temperature-sensor-calibration', 'cold-junction-compensation', 'thermocouple-types'],
  sections: [
    ['IEC thermocouple tolerance chart', [
      'The table summarizes initial tolerances under ', iec, '. Each cell gives the temperature interval followed by the magnitude of the ± limit in °C. Use the numerical temperature t in °C. A dash marks an unassigned class. Check the class on the order and certificate before using a row.',
    ], {
      anchor: 'class-table',
      table: [
        ['Type', 'Class 1', 'Class 2', 'Class 3'],
        ...Object.entries(iecClasses).map(([type, rules]) => [
          ['Type ' + type, '/thermocouples/type-' + type.toLowerCase() + '/'],
          ...[0, 1, 2].map(index => classRule(rules[index])),
        ]),
      ],
      tableNote: 'Class 3 at low temperatures may require specially selected conductors. A Class 1 certificate alone does not establish Class 3 performance. For contractual acceptance, use the specified edition and material certificate.',
      links: [['Cross-check the published thermocouple tolerance tables from TC Ltd', 'https://www.tc.co.uk/thermocouple-information/thermocouple-tolerances.html'], ['Check exposure and assembly limits', limits]],
    }],
    ['How accurate are Type K and Type J thermocouples at the same temperature?', 'At 500 °C, Type J and Type K have the same IEC Class 1 initial limit of ±2 °C. Changing the alloy alone buys no extra margin at this point. The two types use different voltage curves, so check the input setting before changing probes.', {
      anchor: 'type-k-and-j-accuracy',
      table: pointTable('K', [100, 375, 500, 750], [1, 2]),
      tableNote: 'Each row applies to both types. At 800 °C, Type K gives ±3.2 °C in Class 1 and ±6 °C in Class 2. Both Type J classes stop at 750 °C, even if the display can show higher temperatures.',
      links: [['Check what a mismatched J or K input will display', '/guides/type-k-vs-type-j-thermocouple/#kj-input-error'], ['Look up nominal Type K millivolts', '/guides/type-k-thermocouple-chart/']],
    }],
    ['How accurate is a Type T thermocouple at low temperatures?', 'At −80 °C, IEC Type T Class 3 allows an initial deviation of ±1.2 °C. Classes 1 and 2 start at −40 °C. A Class 1 result at the ice point cannot establish performance in a deep freezer.', {
      anchor: 'type-t-accuracy',
      table: pointTable('T', [-100, -80, -40, 0, 100, 200], [1, 2, 3]),
      selectionCase: 'For a freezer alarm with a ±0.5 °C channel limit at −80 °C, the Class 3 allowance alone exceeds the target by 0.7 °C. Ask for comparison data at the alarm point, including uncertainty. Check the installed probe against a nearby reference before attributing a warm reading to probe drift.',
      tableNote: 'At −40 °C the class intervals overlap. Use the class documented for the supplied pair. The limits do not add together.',
      links: [['Check a Type T probe near the freezer wall', '/thermocouples/type-t/'], ['Compare probe and reference readings', '/guides/temperature-sensor-calibration/#deviation-calculator']],
    }],
    ['When does the percentage term control?', 'For Type K Class 1, compare 1.5 °C with 0.004 × |t|. They coincide at 375 °C. At 200 °C the fixed term controls. At 500 °C the calculated term is 2 °C. Use the larger value once.', {
      table: [
        ['Ordered class and point', 'Calculation', 'Initial tolerance'],
        ['T Class 3 at −100 °C', 'max(1, 0.015 × 100)', '±1.5 °C'],
        ['S Class 1 at 1400 °C', '1 + 0.003 × (1400 − 1100)', '±1.9 °C'],
        ['B Class 2 at 1000 °C', '0.0025 × 1000', '±2.5 °C'],
      ],
      tableNote: 'Type R and S Class 1 use a different rule above 1100 °C. For a temperature difference in °F, multiply the °C limit by 1.8 without adding 32.',
    }],
    ['Can I substitute ASTM special limits for IEC Class 1?', [
      'Specify the standard, edition, type, grade and temperature span explicitly. In ', astm, ', section 1.2 directs the reader to Table 1 for thermocouples, Table 2 for extension wires and Table 3 for compensating extension wires. A match at one temperature does not establish equivalence over the entire order.',
    ], {
      selectionCase: 'If a drawing calls for Type K to ASTM special limits over 100–800 °C and the quote offers IEC Class 1, request evidence covering the ordered ASTM interval. The calculator above evaluates IEC limits only.',
    }],
    ['How much error can the whole channel tolerate?', 'For an initial worst-case check, add the magnitudes of non-overlapping bounds expressed in the same units at the same operating point. Check whether the instrument specification already includes reference compensation.', {
      anchor: 'channel-budget',
      table: [
        ['Illustrative channel at 500 °C', 'Bound'],
        ['Type K Class 1 conductors', '2.0 °C'],
        ['Extension pair at its actual transitions', '0.6 °C assumed'],
        ['Input including cold junction compensation', '0.5 °C assumed'],
        ['Worst-case sum', '3.1 °C'],
      ],
      selectionCase: 'Against a ±3 °C requirement this combination exceeds the allowance by 0.1 °C before drift or installation bias. Request tighter component bounds or characterize the installed channel at the required points.',
      tableNote: 'This sum is a screening bound. An uncertainty evaluation also needs a measurement model, distributions, sensitivities and correlations. Use the agreed decision rule when assessing measured deviations.',
      links: [['Try the oven example with your own limits', '#tolerance-calculator'], ['Trace a temperature-dependent wiring offset', '/guides/cold-junction-compensation/'], ['Specify the required accuracy in a probe inquiry', '/thermocouples/#specify-accuracy']],
    }],
  ],
  faq: [
    ['What is the difference between thermocouple precision and accuracy?', 'Suppose a stable reference reads 100.0 °C and three readings are 101.3, 101.4 and 101.3 °C. The spread is only 0.1 °C, yet all three readings are high by at least 1.3 °C. Repeating the measurement can reveal scatter. A comparison with a reference reveals the offset.'],
    ['How can I improve thermocouple accuracy before changing probes?', 'Compare the probe and a reference at the same depth after both settle. Repeat with the input terminals at a different stable ambient temperature. If the offset follows terminal temperature, check the extension pair and the location of the compensation sensor before adjusting the instrument.'],
    ['Does a display resolution of 0.1 °C guarantee accuracy within 0.1 °C?', 'Resolution describes the smallest displayed step. A channel may repeat to one digit and still have a systematic offset. Compare it with a suitable independent reference.'],
    ['Does an initial tolerance still apply after furnace service?', 'Exposure can change the thermoelectric response along the wire. Compare as-found results with earlier records under similar immersion and gradient conditions to assess drift.'],
  ],
};

export const limitsGuide = {
  slug: 'thermocouple-temperature-limits', group: 'sensing',
  name: 'Thermocouple Temperature Ranges and Service Limits',
  description: 'Check the temperature range of eight thermocouple types against the ordered class, continuous service, peak exposure, sheath, transition and instrument limits.',
  quoteProduct: 'thermocouples',
  answer: ['Can a Type K probe run continuously at 1372 °C?', 'The NIST Type K reference curve reaches 1372 °C. Continuous service at that temperature requires separate evidence for the particular construction and atmosphere. For example, the IEC Class 2 interval ends at 1200 °C even though the curve continues.'],
  quickLinks: [['Compare reference intervals', '#reference-ranges'], ['Check a furnace order', '#furnace-review'], ['Review the lead exit', '#local-exposure']],
  related: ['type-k', 'type-t', 'type-s', 'type-b', 'ceramic-thermocouple-protection-tubes'],
  readNext: ['thermocouple-accuracy', 'thermocouple-types', 'thermocouple-installation'],
  sections: [
    ['Thermocouple temperature range by type', [
      'The ', ['NIST ITS-90 reference functions', 'https://doi.org/10.6028/NIST.MONO.175'], ' describe nominal voltage versus temperature with a 0 °C reference junction. The class column shows only the interval for IEC Class 2. Other classes have different limits.',
    ], {
      anchor: 'reference-ranges',
      table: [
        ['Type', 'NIST reference interval (°C)', 'IEC Class 2 interval (°C)'],
        ...Object.entries({ K: '−270 to 1372', J: '−210 to 1200', T: '−270 to 400', E: '−270 to 1000', N: '−270 to 1300', R: '−50 to 1768.1', S: '−50 to 1768.1', B: '0 to 1820' }).map(([type, interval]) => {
          const [min, max] = iecClasses[type][1];
          return [['Type ' + type, '/thermocouples/type-' + type.toLowerCase() + '/'], interval, min + ' to ' + max];
        }),
      ],
      tableNote: 'Neither column gives a continuous service rating for a finished probe. For Type B, verify the readout’s minimum usable input and low-temperature sensitivity during startup.',
      links: [iec, ['Compare all available classes and calculate tolerance', accuracy + '#class-table']],
    }],
    ['When does a Type K or Type T reading fall outside its tolerance class?', 'Use the ordered class at every required temperature. A value can be inside the reference table and outside the tolerance interval. These examples use IEC 60584-1 initial conductor tolerances.', {
      anchor: 'k-t-range-examples',
      table: [
        ['Required point', 'Class check', 'Decision'],
        ['Type K at 1100 °C', 'Class 1 ends at 1000 °C. Class 2 allows ±8.25 °C (0.0075 × 1100).', 'For a ±5 °C requirement, a Class 2 marking alone cannot establish compliance. Request evidence at the working point.'],
        ['Type T at 375 °C', 'The NIST curve reaches 400 °C. IEC Classes 1 and 2 end at 350 °C.', 'Do not extrapolate either tolerance to 375 °C. Specify the required error there and review another construction or type.'],
        ['Type T at −80 °C', 'Class 3 allows ±1.20 °C (the greater of 1 and 0.015 × 80).', 'Request low-temperature qualification explicitly. A Class 1 certificate alone does not cover −80 °C.'],
      ],
      tableNote: 'Add separate allowances for the extension circuit, input, installation and drift. Check the permitted duration and temperature at the sheath, transition and cable for the actual order.',
      links: [iec, ['Check the published class intervals', 'https://www.tc.co.uk/thermocouple-information/thermocouple-tolerances.html']],
    }],
    ['Check continuous operation and peak excursions separately', [
      'For orders using ', astm, ', section 1.4 points to Table 6 for upper temperature recommendations. Record conductor diameter and construction, atmosphere, support, duration and cycle count. Request ratings for the actual assembly.',
    ], {
      anchor: 'furnace-review',
      table: [
        ['Illustrative Type K review', 'Requirement', 'Supplier data for this example'],
        ['Normal soak', '950 °C for 6 h', '1000 °C continuous'],
        ['Excursion', '1080 °C for 8 min', '1100 °C for up to 5 min'],
        ['Ordered tolerance', 'Class 1 throughout', 'Class 1 through 1000 °C'],
      ],
      selectionCase: 'The peak is 20 °C below the stated short-term ceiling but lasts 3 minutes longer than permitted. It also exceeds the Class 1 interval by 80 °C. Resolve both the exposure and measurement requirements before selecting a replacement.',
      tableNote: 'These example ratings belong to a hypothetical quote. Obtain the actual permitted duration, frequency and recovery conditions for the furnace atmosphere.',
    }],
    ['Which part of the assembly reaches its limit first?', 'Map temperatures along the installation. Compare each part with its own local exposure during startup, normal running, shutdown and cleaning.', {
      anchor: 'local-exposure',
      table: [
        ['Location', 'What to verify'],
        ['Sensing end', 'Temperature, chemical exposure, abrasion, thermal shock and drift history.'],
        ['Wall and transition', 'Heat conducted along the stem, seal rating and distance from insulation.'],
        ['Cable and connector', 'Extension grade, jacket, flexing, moisture and the highest temperature at either termination.'],
        ['Input module', 'Configured type, usable span, ambient limits and reference compensation range.'],
      ],
      selectionCase: 'A lead transition rated to 150 °C sees 165 °C during shutdown heat soak. Its exposure exceeds the limit by 15 °C even with the tip inside its rated range. Review the external extension length and remeasure after relocation.',
      links: [['Check a Type T extension route in cold service', '/temperature-sensors/accessories/extension-wire/type-t/#tx-route-limits'], ['Locate the sensing junction relative to the wall', '/guides/thermocouple-installation/#locate-junction']],
    }],
  ],
};
