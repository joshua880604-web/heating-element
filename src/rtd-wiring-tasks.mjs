export const pt1000WiringSection = [
  'Pt1000 Wiring: Match the Lead Arrangement and Input Setting',
  ['A Pt1000 element has two resistance-element ends, just as a Pt100 does. Use the 2-, 3- or 4-wire arrangement supported by the selected probe and instrument, but configure the input for the actual resistance curve. The same lead count does not make the two sensor types interchangeable. ', ['TI SBAA275A, A Basic Guide to RTD Measurements, pages 2–5', 'https://www.ti.com/lit/an/sbaa275/sbaa275.pdf'], ' explains nominal RTD resistance and the lead arrangements as separate specifications.'],
  { anchor: 'pt1000-wiring-and-input-setting', table: [
    ['Connection check', 'Wiring decision'],
    ['Element at 0 °C', 'Pt100: 100 Ω. Pt1000: 1,000 Ω. These are different nominal resistance values.'],
    ['Lead arrangement', 'Identify the two element ends and the supported 2-, 3- or 4-wire mode. For Pt1000, confirm that the selected input supports that sensor curve in the required wire mode.'],
    ['Input setting', 'Select the specified Pt100 or Pt1000 curve and measurement range. A Pt100 setting is not a substitute for a Pt1000 setting.'],
  ], tableNote: 'These are nominal element definitions and wiring checks, not installed resistance limits or universal terminal numbers. Confirm the selected curve, excitation current, tolerance and the actual probe and input drawings.', links: [
    ['Check the existing 2-, 3- and 4-wire diagrams', '#pt100-element-ends'],
    ['Compare documented Pt1000 module wire modes', '/guides/pt100-vs-pt1000/#pt1000-input-module-wire-modes'],
    ['Estimate the cable length for a two-wire Pt1000 error allowance', '/temperature-sensors/rtd/pt1000/#pt1000-cable-length'],
  ] },
];

export const dualElementRtdWiringSection = [
  'Dual-Element RTD Wiring: Identify Both Sensor Circuits',
  ['A dual-element or duplex RTD contains two sensing elements. Identify the ends and wire mode for each element separately before assigning instrument terminals. Page 4 of ', ['WIKA TR10-A data sheet TE 60.01, 02/2026', 'https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6001_en_co.pdf'], ' lists single-element and dual-element 2-, 3- and 4-wire arrangements. A total conductor count alone does not identify the circuit.'],
  { anchor: 'dual-element-rtd-wiring', table: [
    ['RTD arrangement', 'Lead count and identification'],
    ['One four-wire element', '4 leads. Identify two current/sense lead pairs for one sensing element.'],
    ['Two two-wire elements', '2 × 2 = 4 leads. Identify two separate element circuits; this is not one four-wire measurement.'],
    ['Two three-wire elements', '2 × 3 = 6 leads. Identify a separate same-end pair and opposite-end lead for each element.'],
    ['Two four-wire elements', '2 × 4 = 8 leads. Identify current and sense connections for each element, matched to the supported input arrangement.'],
  ], tableNote: 'Counts describe the identified sensor leads, excluding shields, drains or other cable functions. For the cited WIKA configuration, the 2 × 4-wire option excludes a 3 mm diameter. Do not bridge elements to imitate a different wire mode. Use the assembly drawing and documented input connections, and confirm any required circuit or channel isolation separately.', links: [
    ['Review the element-end labels before testing', '#pt100-element-ends'],
    ['Check the supported PLC or transmitter input', '#connect-rtd-to-plc'],
    ['Check a duplex Pt100 pair against a reference and a channel agreement limit', '/temperature-sensors/rtd/dual-element/#duplex-pt100-channel-agreement'],
  ] },
];
