// These examples stay readable without JavaScript. The calculator uses the same starting values.
export const sensorCases = [
  ['threaded-thermocouple', [
    'Will the head clear the pipe when I screw in the probe?',
    'A side outlet extends 45 mm from the thread axis. A neighboring pipe passes 42 mm from that axis at the same height. Allowing 2 mm extra clearance requires a 47 mm radius, so the assembly falls short by 5 mm even if the outlet clears the pipe in its final position.',
    {
      anchor: 'threaded-head-clearance', sizingTool: 'fittingSweep', kicker: 'Quick Answer',
      answer: 'Trace the circle swept by the widest rotating part at every height it passes during installation. Measure from the thread centerline to the nearest face of the obstruction.',
      selectionCase: 'A compact head with a 38 mm rotating radius leaves 2 mm after the same allowance. Ask for a dimensioned view with the gland fitted. If the head can be fitted separately, confirm the approved assembly sequence and access for sealing and wiring.',
      tableNote: 'This conservative check assumes a full turn and a fixed obstacle. Confirm wrench swing, lead routing and extraction space on the actual equipment. Follow the specified sealing procedure even if the outlet faces the wrong way.',
      links: [['Which 1/2-inch connection is marked on the probe?', '#pipe-thread-pitch'], ['Check the thread and seal', '#thread-form-and-seal'], ['Check installed tip projection', '#threaded-probe-installed-projection-and-tolerance-stack']],
    },
  ]],
  ['high-temperature', [
    'Has the furnace probe reading changed since commissioning?',
    'At a 1,000 °C comparison point the indication was initially 1 °C above the reference. It is now 4 °C above it. The observed change is +3 °C. If the two comparisons have absolute error bounds of 0.8 and 1.2 °C, the change could be as small as +1 °C or as large as +5 °C.',
    {
      anchor: 'furnace-probe-error-change', sizingTool: 'furnaceShift', kicker: 'Furnace maintenance',
      answer: 'Subtract the initial signed error from the latest signed error. For a conservative interval, add the two absolute bounds and apply that sum on either side of the change.',
      selectionCase: 'Here the interval excludes zero. Repeat at the recorded insertion depth and check the reference, extension circuit and readout before attributing the change to the probe. If the latest error were +2 °C, the interval would include zero.',
      tableNote: 'Use comparable conditions and justified hard bounds. A certificate’s expanded uncertainty carries a coverage statement and cannot automatically serve as a hard bound. Two checks cannot predict service life.',
      links: [['Check position after a lining change', '#furnace-lining-probe-reach'], ['Identify conductors and insulation', '#furnace-thermocouple-wire-and-insulation']],
    },
  ]],
  ['rtd', [
    'Is the Pt100 input contributing to a temperature offset?',
    'With the probe disconnected, a simulator presents 175.856 Ω at the input. The IEC 60751 nominal Pt100 curve gives 200.000 °C. A display of 200.3 °C puts this channel about 0.3 °C high at that point.',
    {
      anchor: 'pt100-input-substitution', sizingTool: 'pt100Substitution', kicker: 'Input verification',
      answer: 'Convert the simulated resistance to its expected temperature, then subtract that temperature from the display. Record the sign and test point before considering an offset adjustment.',
      selectionCase: 'If the input reads correctly at 100 Ω but reads high at 175.856 Ω, a single offset adjustment would also move the zero point. Check the selected curve and wiring mode, then request a second test near the operating temperature.',
      tableNote: 'Have qualified staff put the process in a safe state and follow the instrument’s simulation procedure. Account for the simulator, lead arrangement and display resolution. Test the probe separately against a reference.',
      links: [['Look up nominal resistance', '#reference-resistance'], ['Review lead imbalance', '#three-wire-rtd-lead-mismatch-and-input-model']],
    },
  ]],
  ['pt1000-sensors', [
    'Why might a Pt1000 read low after washdown?',
    'At 100 °C a nominal Pt1000 measures 1,385.055 Ω. A 1 MΩ path across the two element terminals reduces the apparent resistance to approximately 1,383.139 Ω. The indicated temperature falls to about 99.495 °C, a −0.505 °C error.',
    {
      anchor: 'pt1000-parallel-leakage', sizingTool: 'pt1000Shunt', kicker: 'Wet connector example',
      answer: 'A conductive path between terminals can lower apparent resistance. Divide the element resistance by one plus the ratio of element resistance to leakage resistance, using ohms for both. Convert the result back on the Pt1000 curve.',
      selectionCase: 'If the offset tracks cleaning cycles, review the mating seal, gland cable range and connector orientation. Ask for readings before and after cleaning at a stable reference temperature. Added series lead resistance can mask a low bias.',
      tableNote: 'This model covers a direct parallel path. Leakage to the sheath depends on the grounding and input circuit. Follow approved test limits for each disconnected component and keep insulation test voltages away from connected electronics.',
      links: [['Compare series cable error', '#pt1000-cable-length'], ['Check excitation current', '#wika-tr33-pt1000-measuring-current']],
    },
  ]],
  ['pid-temperature-controllers', [
    'Can I copy the proportional band to a replacement PID controller?',
    'With a 0–400 °C configured range, a 5% proportional band spans 20 °C. Copying 5% to a 0–800 °C controller doubles that width to 40 °C. On the new span, 2.5% represents the original 20 °C band.',
    {
      anchor: 'pid-proportional-band', sizingTool: 'pidBand', kicker: 'Controller replacement',
      answer: 'Check how each manual defines the P setting. When both use a percentage of the configured input span, multiply the original percentage by the old span and divide by the new span.',
      selectionCase: 'For a −50 to 350 °C range, enter a span of 400 °C. If the new controller asks for degrees or gain, confirm its convention and scaling. Check integral time units, derivative settings, output limits and cycle period before commissioning.',
      tableNote: 'Matching band width alone does not reproduce loop behavior. Verify the permitted range and control action. Use an approved commissioning procedure with independent protection in place.',
      links: [['Check output cycle resolution', '#pid-cycle-resolution'], ['Review a heating step after tuning', '#pid-autotune-overshoot']],
    },
  ]],
  ['rtd-temperature-transmitters', [
    'Why does the PLC show 75 °C when the transmitter shows 50 °C?',
    'A 12 mA signal is halfway between 4 and 20 mA. A transmitter scaled from −50 to 150 °C assigns 50 °C to that signal. A PLC scaled from 0 to 150 °C assigns 75 °C. The 25 °C difference comes from the two scale settings.',
    {
      anchor: 'rtd-plc-scale-mismatch', sizingTool: 'receiverScale', kicker: 'Loop commissioning',
      answer: 'For each device, multiply its temperature span by the fraction (mA − 4) / 16 and add its lower endpoint. Compare both results at the same current.',
      selectionCase: 'Both devices agree at 20 mA in this example, so a full-scale check alone misses the mismatch. At 4 mA the difference reaches 50 °C. Record all three points before adjusting the probe or requesting a new transmitter.',
      tableNote: 'Use increasing, temperature-linear ranges. Verify channel units, raw count scaling and alarm behavior separately. The calculated difference excludes instrument errors.',
      links: [['Compare measured endpoint currents', '#rtd-loop-span-error'], ['Check available voltage under load', '#rtd-transmitter-low-supply-loop-budget']],
    },
  ]],
];
