// Illustrative assembly limits. See docs/ntc-selection.md for source boundaries.
export const ntcExamples = new Map([
  ['ntc-thermistor-probes', {
    title: 'Can I keep the original harness when replacing a 10K NTC probe?',
    intro: 'Check the resistance at the controller terminals. In this example the input accepts 1,020–1,120 Ω at an 85 °C trip point. The replacement probe, including its own leads, is specified at 1,030–1,110 Ω there. Add only the external harness and mating contacts.',
    table: [
      ['Extra loop', 'Input (Ω)', 'Upper margin'],
      ['2–6 Ω', '1,032–1,116', '+4 Ω'],
      ['2–14 Ω', '1,032–1,124', '−4 Ω'],
    ],
    caseText: 'The probe leaves 10 Ω for the external loop at its upper limit. The first harness fits at this point. The second can exceed the limit by 4 Ω even with a conforming probe. Added series resistance makes an NTC input read colder, which can delay a high-temperature trip.',
    next: 'Ask for the probe limits at both switching temperatures and mark where each resistance was measured. Include the maximum round-trip wiring resistance at cable temperature. If the quoted limits already include the harness, enter them directly without adding it again.',
    source: ['Vishay NTCLE100E3 resistance and tolerance tables', 'https://www.vishay.com/docs/29049/ntcle100.pdf'],
    tool: 'ntcFit',
    presets: [
      ['2–6 Ω harness', {point: 85, min: 1020, max: 1120, lower: 1032, upper: 1116}],
      ['2–14 Ω harness', {point: 85, min: 1020, max: 1120, lower: 1032, upper: 1124}],
    ],
  }],
]);
