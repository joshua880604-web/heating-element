import { referenceMillivolts, referenceTemperatureC } from '../public/thermocouple-reference.js';

const tiSource = 'https://www.ti.com/lit/an/sbaa274/sbaa274.pdf';
const nistSource = 'https://nvlpubs.nist.gov/nistpubs/Legacy/MONO/nistmonograph175.pdf';
const shxSource = 'https://assets.dwyeromega.com/spec/SHX.pdf';
const clampSource = 'https://assets.dwyeromega.com/spec/SMPW-CC.pdf';
const e = t => referenceMillivolts('K', t);
const measuredMv = e(100) - e(35);
const compensatedMv = measuredMv + e(25);
export const copperExtensionExample = {
  type: 'K', tipC: 100, copperTransitionC: 35, inputCjcC: 25,
  e100: e(100), e35: e(35), e25: e(25), measuredMv, compensatedMv,
  indicatedC: referenceTemperatureC('K', compensatedMv),
  correctMeasuredMv: e(100) - e(25),
};
const mv = value => `${value.toFixed(4)} mV`;
const indicated = copperExtensionExample.indicatedC.toFixed(2);

export const thermocoupleTransitionEvidence = [
  ['thermocouple-extension-wire', [
    'Why Can Copper Extension Wiring Cause an Error Even With CJC Enabled?',
    ['Pages 2, 7 and 8 of ', ['TI’s A Basic Guide to Thermocouple Measurements, SBAA274A', tiSource], ' locate cold-junction compensation at the known thermocouple transitions and explain adding its equivalent voltage before conversion. The ideal Type K calculation below uses the ', ['NIST reference function', nistSource], ' with explicitly assumed temperatures; it is not an installed measurement.'],
    {
      anchor: 'thermocouple-copper-extension-and-cjc-location',
      answer: `The instrument must compensate for the actual thermocouple-to-copper transition temperature. In this assumed case, both remote transitions are at 35 °C while the instrument applies CJC for 25 °C. With a 100 °C tip, the nominal indication is about ${indicated} °C. Enabling local CJC does not measure the remote terminal temperature.`,
      drawing: {
        src: '/assets/heatthermo-copper-extension-cold-junction-location.webp', width: 2304, height: 1344,
        alt: 'Original Type K calculation showing a 100 degree Celsius sensing tip, both remote thermocouple to copper transitions at 35 degrees and instrument CJC at 25 degrees, giving a nominal indication near 90.18 degrees',
        caption: `Assumed ideal conditions: a homogeneous Type K pair, both remote copper transitions at 35 °C, a Type K input adding the 25 °C reference voltage, and no other measurement errors. E(100) − E(35) + E(25) = ${mv(compensatedMv)}, which converts to about ${indicated} °C. The temperatures are scenario inputs, not a test record.`,
        download: ['Download the vector diagram (SVG)', '/assets/heatthermo-copper-extension-cold-junction-location.svg'],
      },
      table: [
        ['Ideal calculation or installation check', 'Value and implication'],
        ['Assumed physical temperatures', 'Tip 100 °C; both Type K-to-copper transitions in one isothermal block at 35 °C; local input CJC at 25 °C. Polarity and input type are correct in this example.'],
        ['Type K reference voltages, relative to 0 °C', `E(100) = ${mv(e(100))}; E(35) = ${mv(e(35))}; E(25) = ${mv(e(25))}. Displayed values are rounded after evaluation of the reference function.`],
        ['Remote copper extension with local CJC', `Measured voltage is E(100) − E(35) = ${mv(measuredMv)}. Adding E(25) gives ${mv(compensatedMv)} and an indicated temperature of about ${indicated} °C. Add reference voltages before conversion, rather than adding temperatures directly.`],
        ['Matching extension to the actual 25 °C input junction', `For the same ideal 100 °C tip, E(100) − E(25) = ${mv(copperExtensionExample.correctMeasuredMv)}. Adding the matching E(25) restores E(100). Use type-compatible extension wiring to the intended reference point or the instrument’s documented remote-reference design.`],
      ],
      tableNote: 'This example assumes isothermal positive and negative transitions at each stated reference location and omits cable tolerances, gradients, instrument errors and uncertainty. It does not approve an arbitrary copper splice or supply a fixed correction for an installed circuit. Identify all material transitions, the actual CJC sensing point and the specified input configuration before changing wiring.',
      links: [['Keep a DC millivolt bench check separate from this CJC-enabled case', '#extension-wire-copper-transition-reference'], ['Check thermocouple type and conductor polarity', '/guides/thermocouple-wire-color-code/#identify-thermocouple-wire-polarity']],
    },
  ]],
  ['high-temperature-thermocouple-connectors', [
    'Does a 650 °C Ceramic Plug Upgrade Every Part of the Connection?',
    ['The ', ['Omega SHX/USHX sheet', shxSource], ' lists −29 to 650 °C for that ceramic connector family. The separate ', ['SMPW-CC sheet, page 1', clampSource], ' rates its glass-filled nylon construction from −29 to 180 °C. These are distinct supplier constructions, not approval of a mixed-family mating pair.'],
    {
      anchor: 'high-temperature-connector-mating-half-and-cable-limits',
      answer: 'Check the exact plug, socket, cable entry and attached insulation at their own local temperatures. A ceramic plug does not increase the temperature capability of a lower-rated socket or cable. Physical engagement, thermocouple contact compatibility and temperature suitability are separate checks.',
      table: [
        ['Published construction or interface', 'What the temperature field establishes'],
        ['SHX / USHX ceramic family: −29 to 650 °C', 'Use the cited family specification and selected plug/socket drawing. The existing SHX-K-M and SHX-K-F dimensions remain separate mechanical checks; the family range does not rate every attached cable or alternative socket.'],
        ['SMPW-CC glass-filled nylon: −29 to 180 °C', 'Page 1 identifies an integral cable-clamp cap and a 180 °C upper field for this construction. Keep the complete SMPW-CC designation; do not substitute a 200 °C field from another connector family.'],
        ['Mating half and conductor transitions', 'Verify the actual contact materials, polarity, engagement and installed temperatures on both sides. These two catalog examples do not establish cross-family interchangeability or an approved mixed assembly.'],
        ['Cable entry and hot-zone boundary', 'Locate the termination, clamp and cable insulation relative to the hot equipment. A cooler cable exit and a hotter measuring tip can have different temperatures, so check each location rather than assigning the probe-tip temperature to every component.'],
      ],
      tableNote: 'The quoted ranges are manufacturer reference fields, not HeatThermo assembly ratings. No mixed SHX/SMPW-CC connection is specified here. Use the actual mating drawings and local thermal conditions; a single connector label does not qualify the complete installed circuit.',
      links: [['Retain the SHX body, blade and withdrawal-space check', '#omega-shx-ceramic-connector-reference'], ['Specify exposure at both halves and the cable entry', '#high-temperature-thermocouple-connector-fit-and-exposure'], ['Locate any transition from thermocouple alloy to copper', '/temperature-sensors/accessories/extension-wire/#thermocouple-copper-extension-and-cjc-location']],
    },
  ]],
];
