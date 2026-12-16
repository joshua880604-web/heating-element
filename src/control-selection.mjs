export const controlSelection = [
  ['pid-temperature-controllers', [
    'How much overshoot remains after PID autotuning?',
    'In a heating trial from 80 to 120 °C, the process peaks at 126 °C and settles at 119 °C. The peak exceeds the target by 6 °C, or 15% of the requested 40 °C rise. The settled error is −1 °C.',
    {
      anchor: 'pid-autotune-overshoot', sizingTool: 'pidPeak',
      answer: 'After autotune, review a recorded setpoint step under a representative load. Check the highest temperature and the settled error separately. A stable final display can hide an earlier excursion.',
      selectionCase: 'If a lighter batch peaks at 131 °C on the same step, the excess increases to 11 °C. Compare the output trace with the sensor trace. A continued rise after output falls to zero warrants a review of stored heat and sensor lag before changing gains.',
      tableNote: 'Use the controller maker’s tuning procedure only where the permitted process range accommodates the test. Record ramp settings, cycle time and whether the output reached its limit.',
      links: [['Check minimum output pulse duration', '#pid-cycle-resolution'], ['Review independent high-limit operation', '/temperature-controls/temperature-limit-controllers/#temperature-limit-trip-and-reset']],
    },
  ]],
  ['solid-state-relays', [
    'Why can an SSR run hot below its rated load current?',
    'A relay dissipating 15 W through a 0.2 K/W interface and a 2 K/W heat sink runs an estimated 33 °C above local air. At 40 °C inside the panel, the case reaches about 73 °C, leaving 7 °C to an illustrative 80 °C case limit.',
    {
      anchor: 'ssr-case-temperature', sizingTool: 'ssrCase',
      answer: 'Use the relay loss at the actual load current. Multiply that loss by the sum of case-to-sink and sink-to-air thermal resistance, then add the temperature of the air entering the sink.',
      selectionCase: 'If adjacent relays raise inlet air to 50 °C, the same calculation gives 83 °C. Check recirculation, mounting orientation and interface installation. For a shared heat sink, include the other devices’ losses in the sink temperature calculation.',
      tableNote: 'These hypothetical values are independent of the Omron example. Obtain relay loss and the case limit from the exact data sheet. Heater wattage and semiconductor junction limits belong to different parts of the calculation.',
      links: [['Compare published SSR current limits with and without a heat sink', '#omron-g3na-ssr-heatsink-reference']],
    },
  ]],
  ['scr-power-controllers', [
    'Which current should a meter show during SCR burst firing?',
    'With 240 V across 24 Ω, each energized cycle carries 10 A RMS. One on cycle in four gives 5 A RMS over the complete window and 600 W average heat. Multiplying 10 A by 25% would underestimate RMS current.',
    {
      anchor: 'scr-burst-meter', sizingTool: 'scrBurst',
      answer: 'Multiply full-on current by the square root of the on-cycle fraction. For average watts, multiply full-on power by the fraction itself. Use the observed cycle count after any controller limits.',
      selectionCase: 'Two on cycles in eight have the same RMS current as one in four. A short meter capture can show very different readings if the on cycles are grouped. Check true-RMS capability, measurement window and crest-factor limits.',
      tableNote: 'Use full-on conditions when reviewing on-cycle requirements. A lower window RMS reading alone cannot establish a controller rating.',
      links: [['Check how the 4–20 mA command maps to power', '#scr-heater-command-scaling'], ['Review the burst waveform example', '#scr-burst-duty-average-power-and-rms']],
    },
  ]],
  ['temperature-limit-controllers', [
    'Does a recorded high-limit trip fall inside the specified band?',
    'Suppose the permitted trip range is 178 to 182 °C. A reference reading of 181.5 °C is inside that range. With a symmetric 1 °C test allowance, the interval extends from 180.5 to 182.5 °C and crosses the upper boundary.',
    {
      anchor: 'limit-trip-interval', sizingTool: 'limitTrip',
      answer: 'Compare the reference reading at the specified trip event with both limits. Include the test allowance from the approved procedure. A peak recorded later during heat soak answers a separate question.',
      selectionCase: 'A reading of 180.5 °C with the same allowance gives 179.5 to 181.5 °C. Record the reference location, ramp rate, event time and actual heater cutoff separately so that two tests can be compared.',
      tableNote: 'These example temperatures do not define a trip setting. A qualified reviewer must apply the equipment acceptance criteria and verify the complete protective function.',
      links: [['Document shutdown, fault and reset behavior', '#temperature-limit-trip-and-reset']],
    },
  ]],
  ['heater-control-panels', [
    'Which panel line carries the most current with unequal heater zones?',
    'At 240 V line to line, a 2.4 kW branch across AB draws 10 A and a 4.8 kW branch across BC draws 20 A. With CA off, line B carries about 26.46 A. Lines A and C carry 10 A and 20 A respectively.',
    {
      anchor: 'panel-unequal-zones', sizingTool: 'panelDelta',
      answer: 'List the simultaneous load on each line pair. For a balanced three-phase supply, two outgoing resistive branch currents at one line are 60° apart. Their combined magnitude is √(I₁² + I₂² + I₁I₂).',
      selectionCase: 'The same total 7.2 kW divided equally across AB, BC and CA gives about 17.32 A per line. Using that balanced figure for the original schedule would understate the highest line current by about 9.14 A.',
      tableNote: 'Use actual full-on power at the stated voltage. Review every permitted combination including simultaneous warm-up. Check auxiliary loads, protection and conductor requirements separately.',
      links: [['Compare contactor coil and load ratings', '#heater-panel-contactor-load-category-and-coil'], ['Estimate heat from a dedicated SSR heat sink', '/temperature-controls/solid-state-relays/#ssr-case-temperature']],
    },
  ]],
];
