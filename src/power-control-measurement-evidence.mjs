const epackSource = 'https://www.eurotherm.com/products/power-control/power-controllers/epack-compact-scr-power-controllers/';
const omronSource = 'https://www.ia.omron.com/products/family/992/specification.html';
const supplyRmsV = 240;
const onPowerW = 2400;
const duty = 0.25;
const resistanceOhm = supplyRmsV ** 2 / onPowerW;
const onCycleRmsA = supplyRmsV / resistanceOhm;
export const burstDutyExample = {
  supplyRmsV, onPowerW, duty, resistanceOhm, onCycleRmsA,
  observationCycles: 4, onCycles: 1,
  loadWindowRmsV: supplyRmsV * Math.sqrt(duty),
  loadWindowRmsA: onCycleRmsA * Math.sqrt(duty),
  averagePowerW: onPowerW * duty,
};

export const powerControlMeasurementEvidence = [
  ['scr-power-controllers', [
    'Does 25% Burst Power Mean 25% Voltage and Current?',
    ['The ', ['Eurotherm EPack overview', epackSource], ' lists burst-firing and phase-angle modes separately. Interpret a demand percentage using the configured mode and feedback. The example below defines its own ideal full-cycle burst duty; it does not assign a firing period or percentage mapping to an EPack model.'],
    {
      anchor: 'scr-burst-duty-average-power-and-rms',
      answer: 'For an ideal fixed-resistance load with 25% full-cycle burst duty, average power is 25% of full-on power. Over a representative complete burst window, RMS load voltage and current are 50% of their full-on values because they vary with the square root of duty. During each on cycle, the load still receives the full on-cycle voltage and current.',
      drawing: {
        src: '/assets/heatthermo-burst-duty-rms-and-average-power.webp', width: 2304, height: 1344,
        alt: 'Original ideal burst waveform calculation with one on cycle in four, showing 240 volt and 10 ampere on-cycle RMS values, 120 volt and 5 ampere RMS over the full window, and 600 watts average power',
        caption: 'Independent single-phase calculation: 240 V RMS supply, fixed 24 Ω resistance, one complete on cycle and three off cycles. Full-on power is 2,400 W. Across the four-cycle observation window, RMS voltage across the load is 120 V, RMS current is 5 A and average real power is 600 W. This is not an acquired waveform or a manufacturer timing specification.',
        download: ['Download the vector diagram (SVG)', '/assets/heatthermo-burst-duty-rms-and-average-power.svg'],
      },
      table: [
        ['Ideal example or measurement boundary', 'Calculation and implication'],
        ['Full-on conditions', 'Assume 240 V RMS AC and constant R = 24 Ω. On-cycle RMS current is 240 ÷ 24 = 10 A; full-on power is 240² ÷ 24 = 2,400 W. This assumed resistance is not a measured cold acceptance value.'],
        ['25% duty over the complete observation window', 'D = 1 on cycle ÷ 4 total cycles = 0.25. Average power = D × 2,400 = 600 W. RMS voltage across the load = 240 × √D = 120 V; RMS load current = 10 × √D = 5 A. These are window-based RMS quantities, not DC average values.'],
        ['Supply voltage versus voltage across the switched load', 'The supply remains 240 V RMS in the example. The switched load sees an ideal zero-voltage interval during each off cycle. Using upstream supply RMS voltage and burst load RMS current together is not a direct measurement of real heater power.'],
        ['Meter and controller interpretation', 'Verify waveform support, bandwidth, crest factor and the averaging window of the actual meter. A short window may capture only an on or off interval. A displayed control demand is not necessarily this duty fraction when feedback, limits, scaling or firing mode differ.'],
      ],
      tableNote: 'The calculation assumes single-phase AC, constant resistance, complete sine-wave on cycles, zero off-state load voltage and no switching or wiring losses. It is not a three-phase two-leg waveform, a phase-angle calculation or a fixed controller output law. Review full on-cycle loading and the selected device’s thermal and switching conditions; average watts alone do not establish its rating.',
      links: [['Keep line current and three-phase topology separate', '#scr-power-controller-phase-configuration'], ['Choose the SSR load output independently of its control input', '/temperature-controls/solid-state-relays/#ssr-control-input-versus-load-output']],
    },
  ]],
  ['solid-state-relays', [
    'Does a DC Control Input Mean the SSR Can Switch a DC Heater?',
    ['The ', ['Omron G3NA specification tables', omronSource], ' separate input ratings from output ratings. The following complete DC-input versions share a nominal 5–24 V DC control range, but their rated load voltages and load types differ.'],
    {
      anchor: 'ssr-control-input-versus-load-output',
      answer: 'Read the load-output field as well as the control-input field. A DC control signal can drive either an AC-output or a DC-output SSR, depending on the exact order code. The DC5-24 control designation does not identify the heater supply that the output can switch.',
      table: [
        ['Omron complete input version', 'Separate control and load ratings'],
        ['G3NA-210B-UTU DC5-24', 'Rated control input: 5–24 V DC. Rated load voltage: 24–240 V AC; the source gives an operating load range of 19–264 V AC. Select this version by its AC load specification.'],
        ['G3NA-D210B-UTU DC5-24', 'Rated control input: 5–24 V DC. Rated load voltage: 5–200 V DC; the source gives an operating load range of 4–220 V DC. The D210B load specification is different from 210B.'],
        ['Current and cooling remain separate checks', 'For these 10 A models, the source lists 0.1–10 A at 40 °C with the specified heat sink and 0.1–4 A at 40 °C without it. Use each selected model’s current-versus-ambient and installation data rather than transferring another variant’s rating.'],
      ],
      tableNote: 'These are Omron reference versions, not HeatThermo relay or kit ratings. Rated and operating voltage fields are kept distinct. Correct control-input voltage and load type do not by themselves establish the complete current, cooling, protection or shutdown arrangement; the separate AC burst example is not DC switching guidance.',
      links: [['Retain the separate G3NA-225B-UTU heat-sink comparison', '#omron-g3na-ssr-heatsink-reference'], ['Interpret the ideal AC burst waveform at its stated assumptions', '/temperature-controls/scr-power-controllers/#scr-burst-duty-average-power-and-rms']],
    },
  ]],
];
