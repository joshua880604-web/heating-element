// Manufacturer specifications are retained, not numerically altered.
// The length stack and record plan are independent, explicitly assumed examples.
const probeSource = 'https://www.farnell.com/datasheets/4016083.pdf';
const loggerSource = 'https://www.picotech.com/download/datasheets/usb-tc-08-thermocouple-data-logger-data-sheet.pdf';
const switchSource = 'https://assets.omega.com/pdf/process-switches/selector-switch/OSW_SW14.pdf';

export const threeProductSelectionEvidence = [
  ['threaded-thermocouple', [
    'Threaded Thermocouple Replacement: Check Installed Projection and Its Tolerance Stack',
    [
      'A catalog length does not by itself establish how far the tip reaches beyond the installed port. The ',
      ['Labfacility TC-64 data sheet, Oct-23, pages 2–3', probeSource],
      ', separates process-connection and sheath-length options. Use the actual assembly and mating-port drawings to locate their installed references. The independent example below uses an assumed gasketed parallel-thread connection; it is not a TC-64 variant or a HeatThermo production drawing.',
    ], {
      anchor: 'threaded-probe-installed-projection-and-tolerance-stack',
      answer: 'In this independent design example, installed projection P = I − B = 90.0 − 26.4 = 63.6 mm. The assumed ±0.4 mm and ±0.3 mm tolerances give worst-case limits of 62.9–64.3 mm. Compare that complete interval, not just the nominal value, with the required tip location.',
      drawing: {
        src: '/assets/heatthermo-threaded-probe-installed-projection-example.svg', width: 1440, height: 1040,
        download: ['Download the three selection diagrams (PDF)', '/assets/heatthermo-three-product-selection-diagrams.pdf'],
        alt: 'Threaded thermocouple selection schematic showing a defined installed reference, assumed 90 mm tip length and 26.4 mm port stack, giving 63.6 mm nominal projection with 62.9 to 64.3 mm worst-case limits',
        caption: 'Original selection schematic with assumed dimensions and tolerances. I is the agreed installed reference-to-tip length; B is the stack to the inner wall. P = I − B. The diagram locates the tip, not a verified junction coordinate, and supplies no thread, pressure or service-temperature rating.',
      },
      table: [
        ['Length-stack input or result', 'Independent example and replacement check'],
        ['Installed reference-to-tip length I', 'Assume I = 90.0 ± 0.4 mm, giving 89.6–90.4 mm. Obtain the corresponding dimension and tolerance on the actual probe drawing; do not substitute an unqualified overall or catalog sheath length.'],
        ['Installed stack to the inner wall B', 'Assume B = 26.4 ± 0.3 mm, giving 26.1–26.7 mm. Its definition includes the installed port / wall geometry and the agreed compressed-seal reference. Confirm those surfaces on the mating drawing.'],
        ['Projection P = I − B', 'Nominal P = 90.0 − 26.4 = 63.6 mm. Worst-case minimum is 89.6 − 26.7 = 62.9 mm; maximum is 90.4 − 26.1 = 64.3 mm. These limits use independent extremes, not a statistical tolerance estimate.'],
        ['Check the entire interval against a required tip window', 'For an independently assumed required tip window of 63.0–65.0 mm, the nominal 63.6 mm lies inside, but the 62.9–64.3 mm worst-case projection interval does not fit completely: its minimum is 0.1 mm short. Review the actual reference and tolerances rather than approving the nominal value alone. This assumed window is not a supplied-model requirement.'],
        ['Fit and measuring-location acceptance', 'Compare the full projection interval with the required tip location and the nearest internal obstruction. Keep the actual sensing-junction location, diameter, flow, thermal contact, expansion and pressure boundary in the assembly review. The arithmetic does not approve the installation.'],
        ['Tapered-thread replacement', 'This example uses an agreed reference for a gasketed parallel connection. For NPT or another tapered connection, define the approved installed engagement and reference on its own drawing. Do not transfer this seat or stack directly to a different thread form.'],
      ],
      tableNote: 'The 90.0 mm and 26.4 mm nominal inputs and the independently assumed ±0.4 mm and ±0.3 mm tolerances define this worked example. The tolerances are not obtained by scaling a supplier drawing. These inputs are assumptions, not altered manufacturer specifications or supplied-model dimensions. No minimum immersion, tightening torque, pressure acceptance or response time is inferred. Confirm the selected probe, mating port and seal in the intended operating condition before ordering a replacement.',
      links: [
        ['Identify the actual installed measurement reference', '#threaded-probe-measurements'],
        ['Check thread form and sealing interface separately', '#pipe-thread-pitch'],
        ['Compare fixed mounting with an adjustable compression fitting', '/thermocouples/threaded-probes/compression-fitting/'],
      ],
    },
  ]],
  ['thermocouple-data-loggers', [
    'Thermocouple Data Logger Timing: A Six-Channel Budget and Record-Count Example',
    [
      'A recording interval, a channel-conversion allowance and a row in an exported file describe different parts of a test. Page 8 of the ',
      ['Pico TC-08 data sheet, MM001.en-12', loggerSource],
      ', specifies 100 ms per thermocouple channel plus 100 ms for cold-junction compensation. Keep those source values unchanged when estimating a different active-channel count; verify the complete operating cycle and file timestamps on the chosen instrument.',
    ], {
      anchor: 'thermocouple-logger-channel-timing-and-record-plan',
      answer: 'For the assumed six-channel, 15-second, four-hour plan, expect 960 complete rows with six temperature values in each row: 5,760 values total, excluding an extra end-time row. These are record-count calculations, not measured data or memory-byte specifications.',
      aliases: ['thermocouple-logger-five-channel-timing-and-record-plan'],
      drawing: {
        src: '/assets/heatthermo-thermocouple-logger-timing-and-record-plan.svg', width: 1440, height: 1040,
        download: ['Download the three selection diagrams (PDF)', '/assets/heatthermo-three-product-selection-diagrams.pdf'],
        alt: 'Thermocouple data logger planning diagram with six 100 ms input allowances plus 100 ms cold-junction compensation, and a separate four-hour fifteen-second record plan totaling 5760 temperature values',
        caption: 'Original planning diagram. The 0.70 s conversion budget is calculated from the cited TC-08 fields for six active thermocouple channels with CJC; it is not a measured scan or a drawing of firmware execution order. The four-hour record-count example uses separately assumed logging requirements.',
      },
      table: [
        ['Timing or storage quantity', 'Calculation and required interpretation'],
        ['Six-channel conversion budget', '6 × 100 ms + 100 ms CJC = 700 ms = 0.70 s. This adds the stated allowances; it does not include every software, USB, scheduling or file-writing delay, and does not establish simultaneous acquisition.'],
        ['Independent requested record plan', 'Assume six channels, one complete row every 15 s, and a 4 h run. This is a test-plan request, not a claim that a particular software mode has been configured or verified.'],
        ['Per-channel and total values', '4 h = 14,400 s. For requested times 0, 15, …, 14,385 s, there are 14,400 / 15 = 960 values per channel, or 6 × 960 = 5,760 temperature values. A complete row at exactly 14,400 s adds six values, giving 5,766.'],
        ['CSV rows and memory units', 'If the chosen export puts six channel values in each row, this plan has 960 complete data rows, before headers or extra endpoint records. Other layouts can use more rows. Neither a value count nor a row count establishes bytes used, timestamp accuracy or instrument memory capacity.'],
        ['A missing row versus a blank channel value', 'In a hypothetical complete-row export, one missing row leaves 959 rows and 959 × 6 = 5,754 values. One blank channel cell with all 960 rows present leaves 5,759 populated temperature values. Check timestamps and each required channel field; do not replace a missing measurement with zero or treat these examples as an acquired file.'],
        ['Example complete-row layout', 'One timestamp field plus six identified temperature fields makes seven fields in this expressly assumed layout. The 960 data rows exclude a header row. Extra date, time, status or per-channel timestamp fields change the layout; confirm the real export. Field count alone does not prove that values are valid or simultaneous.'],
        ['Actual recording acceptance', 'Retain the instrument model, enabled channels and thermocouple types, CJC and input settings, requested interval, recording mode and original export. Check same-channel revisit times, missing or repeated values and any per-channel time offsets. One shared row timestamp does not prove simultaneous sampling.'],
      ],
      tableNote: 'The 100 ms fields belong to Pico’s TC-08 data sheet. The six-channel timing sum and the 4 h / 15 s record count are independent calculations, not HeatThermo instrument ratings or acquired test data. Confirm the actual logger, probes, software mode, input limits, uncertainty and timestamp behavior before specifying an acceptance test or storage guarantee.',
      links: [
        ['Compare the existing manufacturer logger examples', '#thermocouple-logger-catalog-comparison'],
        ['Separate scanning hardware from the recording task', '/temperature-controls/thermocouple-multiplexers/#thermocouple-multiplexer-model-comparison'],
        ['Check probe wiring and reference-junction conditions', '/guides/thermocouple-wire-color-code/'],
      ],
    },
  ]],
  ['thermocouple-selector-switches', [
    'Thermocouple Selector Switch: Three Probe Positions, Two Poles and Contact Transfer',
    [
      'Contact action is part of the ordered switch, not a property to infer from channel count or a shared housing. Pages G-72 and G-73 of the ',
      ['Omega OSW / SW14 selector-switch catalog', switchSource],
      ', distinguish make-before-break and break-before-make configurations. The SW14 ordering note specifies B for break-before-make and M for make-before-break. Use the selected switch and readout diagrams to determine the actual terminals and behavior during a change of channel.',
    ], {
      anchor: 'thermocouple-selector-two-pole-transfer-and-off-state',
      answer: 'In the logical three-probe example, two linked poles select the positive and negative paths of one probe. With B selected, B+ connects to readout + and B− connects to readout −; A and C are unselected. This is a functional example, not supplier terminal numbering.',
      drawing: {
        src: '/assets/heatthermo-thermocouple-selector-two-pole-transfer.svg', width: 1440, height: 1040,
        download: ['Download the three selection diagrams (PDF)', '/assets/heatthermo-three-product-selection-diagrams.pdf'],
        alt: 'Logical two-pole thermocouple selector schematic selecting probe B from three logical probe pairs and keeping its positive and negative paths together, with break-before-make open transfer and make-before-break overlap states shown separately',
        caption: 'Original functional schematic with three logical probe pairs and two linked poles, not a supplier’s terminal numbering or a three-channel product specification. The settled B state connects both B paths to the shared readout; A and C are unselected. Transfer-state illustrations do not specify actual inter-pole timing, contact bounce or an approved installation.',
      },
      table: [
        ['Channel, pole or readout check', 'What to verify for thermocouple measurement'],
        ['Three probe selections, two switched paths', 'A, B and C identify three measuring-point selections in this functional example. Two linked poles select the positive and negative conductor paths of the same probe. Pole count is not channel count; a separate OFF position and all actual terminal connections must be confirmed on the ordered switch.'],
        ['Settled channel A, B or C', 'The intended positive and negative paths belong to the same selected probe. Check the exact terminal map, contact materials, extension wiring, reference-junction conditions and instrument thermocouple-type setting.'],
        ['B selected: positive path', 'Logical B+ connects to the shared readout + input in the schematic. This is a functional path, not a physical terminal number or thermocouple wire-color instruction.'],
        ['B selected: negative path', 'Logical B− connects to the shared readout − input through the linked second pole. Both selected paths belong to probe B; do not pair one probe’s positive leg with another probe’s negative leg.'],
        ['B selected: unselected probe pairs', 'The A+ / A− and C+ / C− paths are not connected to the shared readout in this settled B state. Check the actual switch drawing and transfer behavior separately; an unselected channel is not evidence of safe isolation.'],
        ['Break-before-make transfer', 'The previous contact opens before the next closes. The logical intermediate state has neither pair selected. Determine how the actual readout handles an open input, including break detection and recovery; no universal settling delay is supplied by this schematic.'],
        ['Make-before-break transfer', 'The next contact closes before the previous opens. The logical overlap can connect the two input pairs during transfer. A reading during that overlap is not evidence of either probe’s settled temperature. Verify actual pole timing and the readout’s acceptance behavior.'],
        ['Independent OFF position', 'A detented OFF position is separate from a brief transfer state. Catalog page G-71 says the two-pole OFF position may be left open or shorted for the intended instrument arrangement. Confirm the supplied configuration; do not assume OFF always means an open thermocouple input.'],
        ['Source examples, unchanged', 'The G-72 table places OSW3-12 in the 12-position, make-before-break group. For the SW14 two-pole family, the B / M suffix selects the specified action. Keep the actual model and suffix on the approved drawing instead of changing a source value to create a new specification.'],
      ],
      tableNote: 'These are low-level temperature-signal selection checks, not heater-power switching instructions. The Omega model and suffix fields retain their source meanings. The A/B/C diagram is an independent explanation, not a HeatThermo model drawing, contact rating or isolation certificate. Establish valid settled readings and any required alarm handling using the actual switch, readout and installation conditions.',
      links: [
        ['Retain the model-specific panel and terminal comparison', '#thermocouple-selector-switch-catalog-comparison'],
        ['Compare automatic channel scanning separately', '/temperature-controls/thermocouple-multiplexers/'],
        ['Review terminal contact materials and local temperature', '/temperature-sensors/accessories/terminal-blocks/#thermocouple-terminal-block-contact-alloy-and-temperature'],
      ],
    },
  ]],
];
