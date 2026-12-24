const raychem = 'https://cdn.chemelex.com/Product%20Documents/Design%20Guides-Forms/RAYCHEM-DG-H56882-SelfRegulating-EN.pdf';
const weidmuller = 'https://assets.dam.weidmueller.com/assets/api/1ea9acb1-6173-47de-bf7a-92508902d4e2/Original/MB_KC_TERMINAL_BLOCKS_INSIDE_LABORATORY_EN_Web.pdf';

export const controllerCases = [
  ['hot-runner-temperature-controllers', [
    'Why does a manifold zone still heat after a low-current warning?',
    ['For equal resistive branches, ', ['the parallel circuit rule', 'https://openstax.org/books/college-physics-2e/pages/21-1-resistors-in-series-and-parallel'],
      ' gives the same voltage across each branch. Losing one of four paths at constant voltage reduces total current by 25%. The EWIKON pro CONTROL operating manual (article 18405, version 1.0, section 5.3.1.2.5) compares heating current with a reference and tolerance. On that model a zero reference disables current monitoring even though current is still displayed. Check the saved mold recipe and the monitoring settings before treating the absence of an alarm as evidence of a healthy zone.'],
    {
      anchor: 'runner-current-deviation', sizingTool: 'runnerCurrent',
      answer: 'Several manifold heaters can share one output in parallel. If one path opens, the others can still warm the thermocouple. Compare full-on current at the same element temperature and account for the voltage actually present at the zone.',
      table: [
        ['Four equal heaters in parallel on one output', 'How to read the current record'],
        ['Healthy baseline of 12 A at 240 V', 'The equivalent resistance is 20 Ω. Each path carries 3 A. Record the heater tags, voltage, current and element condition with the mold ID.'],
        ['Supply falls to 228 V', 'At unchanged resistance the expected full-on current falls to 11.4 A. The 0.6 A reduction is explained by voltage alone.'],
        ['Measured 8.55 A at 228 V', 'The missing 2.85 A is 25% of the expected current. This fits one open path out of four equal paths. A damaged connector or lead can also interrupt a path.'],
      ],
      selectionCase: 'If the temperature still reaches setpoint but recovery slows after each shot, compare the zone current with the healthy record before retuning. Have qualified staff verify the isolated branch resistances and connector pin map. A cable fault can follow the mold while the controller channel remains healthy.',
      tableNote: 'Expected current = baseline current × present voltage ÷ baseline voltage. Deviation uses expected current as the denominator. Use comparable full-conduction records. A meter averaging burst pauses, phase control or soft start can give a misleading comparison. The example does not set a trip threshold.',
      links: [['Check individual channel and shared feed loading', '#runner-card-loading'], ['Trace heater and thermocouple assignments', '#service-review']],
    },
  ]],
  ['heat-trace-controllers', [
    'Why can heat tracing run normally but trip after a cold shutdown?',
    ['The ', ['RAYCHEM self-regulating cable design guide H56882, Table 7 and Figure 6', raychem],
      ', lists circuit lengths by cable, supply, breaker rating and startup temperature. For branched runs on one breaker, add all connected heating cable. Use the manufacturer’s table for the exact installation.'],
    {
      anchor: 'trace-cold-start-length', sizingTool: 'traceLength',
      answer: 'Self-regulating cable can draw substantially more current when cold. A circuit that holds pipe temperature in normal service can exceed its permitted length when restarted after a winter outage. Check the coldest credible start separately from the hottest controller enclosure.',
      table: [
        ['5BTV, 240 V, 20 A breaker, metal pipe with glass tape', 'Published length limit compared with a 350 ft example'],
        ['50 °F (10 °C) startup', '540 ft maximum. The example has 190 ft remaining against this row.'],
        ['0 °F (about −18 °C) startup', '380 ft maximum. The same cable schedule has 30 ft remaining.'],
        ['−20 °F (about −29 °C) startup', '330 ft maximum. The example exceeds the cold-start limit by 20 ft.'],
      ],
      selectionCase: 'The main run uses 220 ft and branches use 105 ft. Another 25 ft around valves and supports takes the total from 325 to 350 ft. Count these allowances once. If the installed cable schedule already includes them, enter zero for extra cable. Have the designer review circuit separation and sensing locations before changing protection.',
      tableNote: 'Enter the published limit in feet. The metric result uses 1 ft = 0.3048 m. A length within the table does not establish controller switching capacity, pipe heat balance or protection compliance. Check the required ground-fault equipment protection for each branch and the permitted cold-start load of the switching device.',
      links: [['Check the controller at its maximum ambient', '#heat-trace-controller-raychem-catalog-ratings'], ['Decide whether branches need independent control', '#heat-trace-controller-two-branches']],
    },
  ]],
  ['ceramic-power-terminal-blocks', [
    'Why does one ceramic terminal run hotter than the next at the same current?',
    ['The ', ['Weidmüller laboratory guide, voltage drop test on page 20', weidmuller],
      ', uses a defined test current, conductor size and measurement path to assess contact quality. Its test conditions and acceptance limits belong to the terminal types covered there. Obtain the approved test procedure and limits for the actual ceramic assembly.'],
    {
      anchor: 'ceramic-terminal-path-loss', sizingTool: 'terminalLoss',
      answer: 'A higher resistance at a clamp, crimp or conductor joint concentrates heat in a small area. Compare recorded voltage drops across equivalent paths with the same test current, conductor preparation, sense points and temperature.',
      table: [
        ['Illustrative DC test record', 'Predicted resistive loss at 40 A RMS if resistance stays constant'],
        ['Path A measures 1 mV at 10 A', '1 mV ÷ 10 A = 0.1 mΩ. At 40 A the path dissipates 0.16 W.'],
        ['Path B measures 4 mV at 10 A', '4 mV ÷ 10 A = 0.4 mΩ. At 40 A the path dissipates 0.64 W, four times as much as A.'],
        ['Same path B at 20 A RMS', 'Halving current reduces the calculated loss to 0.16 W. A light-load inspection can miss heating that appears during full warm-up.'],
      ],
      selectionCase: 'If one lead discolors, have qualified personnel isolate the equipment and inspect the affected termination for damaged strands, oxidation, crimp fit and clamp damage. Compare like-for-like four-wire test records. A reading across two clamps and a link includes the whole path and cannot locate the defect by itself.',
      tableNote: 'Resistance in mΩ = measured mV ÷ test A. Loss in W = operating RMS current squared × mΩ ÷ 1,000. Use the current through one path. Heat conducted along the lead, local air and mounting affect actual temperature. Review a representative temperature-rise test and the approved torque for the exact hardware.',
      links: [['Match current rating with local temperature', '#ceramic-terminal-current-and-ambient'], ['Check bare wire dimensions', '#awg-conductor-dimensions']],
    },
  ]],
];
