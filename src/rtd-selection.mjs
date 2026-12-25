// Historical examples, method references and exclusions are documented in
// docs/rtd-selection.md. All trial limits are illustrative.
const ti = ["Texas Instruments, A Basic Guide to RTD Measurements", "https://www.ti.com/lit/an/sbaa275/sbaa275.pdf"];
const wika = ["WIKA TR10-A measuring inserts", "https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6001_en_co.pdf"];

export const rtdExamples = new Map([
  ['rtd', {
    title: "When is it worth running four wires to a Pt100?",
    intro: "Once you confirm a passive Pt100 input, set aside a specific allowance for wiring. Suppose the process runs at 150 °C and the two leads together may add at most 1 °C. Each row includes both leads and their connections at operating temperature.",
    table: [
      ["Lead pair", "Indicated", "Lead bias"],
      ["0.30 Ω", "150.803 °C", "+0.803 °C"],
      ["0.90 Ω", "152.411 °C", "+2.411 °C"],
    ],
    caseText: "Only the lower resistance meets that allowance. For the higher resistance, check whether the input can drive a four-wire probe with separate current and sense connections all the way to the element. Splitting the wires at a junction box leaves any shared two-wire tail in the reading.",
    next: "Send the input model, terminal diagram and resistance of each segment. Reserve separate allowances for the element and readout before approving a two-wire replacement.",
    source: ti,
    tool: 'pt100Leads',
    presets: [
      ["0.15 Ω per lead", {temperature: 150, outbound: 0.15, returning: 0.15}],
      ["0.45 Ω per lead", {temperature: 150, outbound: 0.45, returning: 0.45}],
    ],
  }],
  ['pt1000-sensors', {
    title: "Will the same 9 m Pt1000 cable pass at both ends of the process range?",
    intro: "Allow 0.20 °C for wiring. Hold each conductor at 40 Ω/km to isolate the effect of sensor temperature. A 9 m one-way run adds 0.72 Ω for the pair and another 0.08 Ω at the connections. Compare that 0.80 Ω total with each limit. Cable lengths are rounded down to whole millimeters.",
    table: [
      ["Sensor", "Allowed", "One-way limit"],
      ["−80 °C", "0.8034 Ω", "9.042 m"],
      ["100 °C", "0.7585 Ω", "8.481 m"],
    ],
    caseText: "The cold point passes by only about 0.0034 Ω. At the hot point, the Pt1000 curve is flatter and the run fails. Keeping 9 m would require each conductor to stay at or below 37.69 Ω/km at the hot test point with those same contacts.",
    next: "Ask for maximum conductor resistance at the actual cable temperature, including any warm conduit sections. Repeat with worst-case contact resistance and leave margin below the calculated length.",
    source: ti,
    tool: 'pt1000',
    presets: [
      ["Check at −80 °C", {temperature: -80, error: 0.2, rate: 40, contacts: 0.08, length: 9}],
      ["Check at 100 °C", {temperature: 100, error: 0.2, rate: 40, contacts: 0.08, length: 9}],
    ],
  }],
  ['rtd-connectors', {
    title: "Can cleaning one pin make a three-wire Pt100 offset worse?",
    intro: "Suppose the input compensates two matched paths. Isolate the connector and measure each mated contact with a four-terminal resistance meter under the same conditions. Path A stays at 90 mΩ while cleaning lowers the resistance of path B.",
    table: [
      ["Path B", "Gap", "Bias near 0 °C"],
      ["80 mΩ", "10 mΩ", "0.02559 °C"],
      ["20 mΩ", "70 mΩ", "0.1791 °C"],
    ],
    caseText: "The total resistance falls but the mismatch grows. Dividing the gap by 0.39083 Ω/°C estimates the magnitude for simple lead subtraction. The sign depends on which path the input subtracts. A continuity beep cannot resolve this difference.",
    next: "Check the whole mating pair and crimp joints, then repeat after remating. Include the pin map and the two complete lead resistances when requesting a replacement.",
    source: ti,
    tool: 'rtdMismatch',
    presets: [
      ["Before cleaning", {a: 0.09, b: 0.08}],
      ["After cleaning", {a: 0.09, b: 0.02}],
    ],
  }],
  ['dual-element-rtd-probes', {
    title: "Would a pair of Class A elements trip a 0.30 °C disagreement alarm?",
    intro: "Compare the elements together at a stable 150 °C reference with a readout that can resolve the difference. For an IEC 60751 Class A version rated at that point, each element has a limit of ±(0.15 + 0.002 × 150) = ±0.45 °C.",
    table: [
      ["Element A", "Element B", "Pair gap"],
      ["149.60 °C", "150.40 °C", "0.80 °C"],
      ["149.90 °C", "150.10 °C", "0.20 °C"],
    ],
    caseText: "Every reading is within 0.45 °C of the reference in this example. Only the second pair falls below the proposed alarm threshold. Swap the two inputs after stabilisation. If the high reading stays with the channel, investigate its wiring and input offset.",
    next: "Specify a maximum pair difference at each critical temperature. Agree on test uncertainty and acceptance margins before using a matched pair for alarm duty.",
    source: wika,
  }],
  ['thin-film-rtd-elements', {
    title: "Can the board keep its excitation setting after a Pt1000 chip swap?",
    intro: "Check the measurement current for the exact package. For Vishay PTS 1206, the listed DC ranges are 0.1–1.0 mA for Pt100 and 0.1–0.25 mA for Pt1000. At 0 °C the upper endpoints give these nominal values.",
    table: [
      ["Chip and drive", "Voltage", "Power"],
      ["Pt100 at 1 mA", "100 mV", "0.1000 mW"],
      ["Pt1000 at 0.25 mA", "250 mV", "0.0625 mW"],
    ],
    caseText: "Leaving the old 1 mA setting on the Pt1000 would put 1 V across the chip and dissipate 1 mW, outside the cited current range. Even at 0.25 mA the amplifier sees 2.5 times the original voltage at zero.",
    next: "Check input headroom at the highest expected resistance, change the conversion curve and verify self-heating on the finished board. Include the chip code, current source and amplifier range in the request.",
    source: ["Vishay PTS chip measurement currents, document 28762", "https://www.vishay.com/docs/28762/pts.pdf"],
  }],
  ['wire-wound-rtd-elements', {
    title: "Is a two-current test sensitive enough to justify changing a wire-wound insert?",
    intro: "Use two permitted currents in a stable medium at fixed immersion. Let the reading settle after each change. In both trials the probe reads 25.030 °C at 0.5 mA. Assume each reading can be off by ±0.010 K.",
    table: [
      ["At 1 mA", "Rise at 0.5 mA", "At zero current"],
      ["25.120 °C", "0.030 K", "25.000 °C"],
      ["25.045 °C", "0.005 K", "25.025 °C"],
    ],
    caseText: "If heating scales with current squared, doubling current makes the rise four times as large. Divide the reading change by three for the low-current rise. The second change of 0.015 K is smaller than the combined 0.020 K reading bound, so the test cannot resolve that rise.",
    next: "Return to 0.5 mA and check for drift. Record the sequence, medium and flow. If a warm bias persists at low current, check immersion and the reference before changing the insert.",
    source: ti,
    tool: 'twoCurrentRise',
    presets: [
      ["Test a 0.090 K change", {low: 0.5, lowT: 25.03, high: 1, highT: 25.12, bound: 0.01}],
      ["Test a 0.015 K change", {low: 0.5, lowT: 25.03, high: 1, highT: 25.045, bound: 0.01}],
    ],
  }],
  ['spring-loaded-rtd-probes', {
    title: "How much free length tolerance can a spring-loaded insert accept?",
    intro: "Suppose the measured cavity varies from 156 to 159 mm and the supplier allows 2 to 6 mm compression. Measure free reach from the same support face as depth. Compare two samples from a proposed batch.",
    table: [
      ["Free reach", "Spring travel", "Result"],
      ["161 mm", "2 to 5 mm", "At lower limit"],
      ["162.5 mm", "3.5 to 6.5 mm", "0.5 mm over"],
    ],
    caseText: "The deepest cavity needs at least 159 + 2 = 161 mm. The shallowest permits at most 156 + 6 = 162 mm. A nominal 161.5 mm insert with ±0.5 mm tolerance uses the entire window before any additional variation.",
    next: "Include installed gasket thickness, hot growth and measurement uncertainty in the depth limits. Request minimum and maximum free reach and the load at both travel limits before ordering a batch.",
    source: wika,
    tool: 'springWindow',
    presets: [
      ["Try 161 mm reach", {free: 161, short: 156, long: 159, low: 2, high: 6}],
      ["Try 162.5 mm reach", {free: 162.5, short: 156, long: 159, low: 2, high: 6}],
    ],
  }],
  ['threaded-rtd-probes', {
    title: "Will a 4 × 30 mm threaded Pt100 fit a deeper replacement port?",
    intro: "A 4 mm diameter and 30 mm length identify a candidate only. Assume the drawing confirms 30 mm from shoulder to tip, a 1 mm compressed seal and a 10 mm sensitive zone ending at the tip. Measure port depth from the seating face to the pipe interior.",
    table: [
      ["Port depth", "Tip in flow", "Zone start"],
      ["17 mm", "12 mm", "2 mm inside pipe"],
      ["21 mm", "8 mm", "2 mm in port"],
    ],
    caseText: "The deeper port needs 21 + 1 + 10 = 32 mm just to bring the back of the zone flush with the wall. Add the required clearance and tolerances, then check the opposite wall and possible interference.",
    next: "Send a section view with the thread and pitch, seating face, seal and active length. Verify the pressure seal and required immersion separately. A clear tip alone cannot establish measurement accuracy.",
    source: ["Fluke industrial probe selection and immersion guide", "https://www.fluke.com/en-us/learn/blog/temperature-calibration/industrial-temperature-readout-and-probe-selection-guide"],
    tool: 'rtdProjection',
    presets: [
      ["Check a 17 mm port", {reach: 30, seal: 1, wall: 17, zone: 10}],
      ["Check a 21 mm port", {reach: 30, seal: 1, wall: 21, zone: 10}],
    ],
  }],
  ['flanged-rtd-probes', {
    title: "Can a thicker nozzle assembly hide part of a flanged RTD?",
    intro: "Keep the installed face-to-tip reach at 250 mm. On the example drawing the sensing element begins 10 mm back from the tip and extends another 30 mm toward the flange. Measure to the inner vessel wall from the same installed face.",
    table: [
      ["Face to wall", "Near edge", "Far edge"],
      ["207 mm", "+3 mm", "+33 mm"],
      ["215 mm", "−5 mm", "+25 mm"],
    ],
    caseText: "The tip still enters the vessel by 35 mm in the second assembly, but 5 mm of the active span sits inside the nozzle. Moving the whole span past the wall requires more than 255 mm reach for this geometry.",
    next: "Mark the gasket position, nozzle length and sensing edges on the assembly drawing. If increasing reach, have the thermowell support and flow loading reviewed before releasing the flange order.",
    source: ["WIKA TR10-F flanged resistance thermometer drawing", "https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6006_en_co.pdf"],
    tool: 'rtdSpan',
    presets: [
      ["Try 207 mm to wall", {reach: 250, wall: 207, setback: 10, span: 30}],
      ["Try 215 mm to wall", {reach: 250, wall: 215, setback: 10, span: 30}],
    ],
  }],
  ['surface-mount-rtd-probes', {
    title: "Should you replace the pipe sensor or change how it is mounted?",
    intro: "Compare the same surface probe with a verified wall reference at a stable 80.0 °C. Keep the clamp, contact patch and reference position fixed. Change only the approved insulation over the sensor and allow both readings to settle.",
    table: [
      ["Mount", "Surface RTD", "Wall error"],
      ["Exposed", "76.8 °C", "−3.2 °C"],
      ["Insulated", "79.4 °C", "−0.6 °C"],
    ],
    caseText: "The 2.6 °C improvement with the same element points to heat loss through the mount or leads. The remaining 0.6 °C difference still exceeds an example ±0.5 °C wall target. Check contact on the curved pipe and reference uncertainty before ordering a tighter element class.",
    next: "Send the pipe outside diameter, clamp photo, airflow and both settled readings. If you need fluid temperature, also compare against an immersed reference under the same flow conditions.",
    source: ["WIKA TR50 mounting arrangements for surface sensors", "https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6050_en_co.pdf"],
  }],
  ['bearing-rtd-probes', {
    title: "Does the same M16 × 1.5 thread guarantee the same bearing contact?",
    intro: "Consider a nominal Ø10 × 50 mm bearing probe with an adjustable M16 × 1.5 mount. The body size does not specify where the tip sits after locking. On a single-start thread that moves the support directly, one turn shifts it by 1.5 mm.",
    table: [
      ["Inward turn", "Advance", "New reach"],
      ["¼ turn", "0.375 mm", "32.375 mm"],
      ["½ turn", "0.750 mm", "32.750 mm"],
    ],
    caseText: "Both examples start with 32 mm measured free reach from a fixed housing face. A shim, locknut or separate sliding probe can change that relationship. These distances cannot establish tip force or a safe number of turns.",
    next: "With the machine isolated, record the locked projection and stationary pocket depth. Request the maker’s permitted preload and clearance to moving parts. Verify the setting after tightening the locknut.",
    source: ["Pyromation bearing sensor case and spring options", "https://www.pyromation.com/Lit/BSCatalog.pdf"],
  }],
  ['sanitary-rtd-probes', {
    title: "Which sanitary insert fits when both clamp faces measure 50.5 mm?",
    intro: "For the WIKA TR21-A DIN 32676 row A DN 25–40 example, the neck M is 20.35 mm. Two lines can share this clamp size and still require different inserts. Add M to the process insertion U1 on each assembly drawing.",
    table: [
      ["Line", "U1", "Insert l1"],
      ["Short port", "50 mm", "70.35 mm"],
      ["Long port", "75 mm", "95.35 mm"],
    ],
    caseText: "The longer insertion needs another 25 mm even though the clamp faces match. A short spare can leave an air gap. Forcing the longer spare into the short assembly can load the tip before the seat closes.",
    next: "Match the insert to the assembly tag, neck and process drawing. Confirm bore, seating arrangement and seal compatibility with the equipment owner before qualifying a common spare.",
    source: ["WIKA TR21-A replacement insertion formula and clamp dimensions", "https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6026_en_co.pdf"],
  }],
  ['miniature-rtd-probes', {
    title: "Can a miniature Pt100 overheat at the plug with the correct neck?",
    intro: "For the cited WIKA TR33 tapered-thread Pt100 at 165 °C process temperature, retain the required 70 mm neck. The connector has its own 85 °C maximum. Compare two enclosure tests at the same load after thermal stabilisation.",
    table: [
      ["Cover", "Plug", "Margin to limit"],
      ["Open", "77 °C", "+8 °C"],
      ["Closed", "89 °C", "−4 °C"],
    ],
    caseText: "The production cover raises the measured plug temperature by 12 °C. The closed machine misses the limit even though the neck meets the drawing. A smaller mating plug may solve a clearance issue without solving this thermal one.",
    next: "Record peak connector temperature with the cover closed at worst ambient. Check the cable and socket ratings separately. Review ventilation or move the connection and repeat the test before approving the layout.",
    source: ["WIKA TR33 neck and connector temperature limits", "https://www.wika.com/media/Data-sheets/Temperature/Resistance-thermometers/ds_te6033_en_co.pdf"],
  }],
  ['rtd-temperature-transmitters', {
    title: "Does a 0.04 mA offset pass after widening the RTD transmitter span?",
    intro: "Apply the midpoint of each configured linear 4–20 mA range. Both should produce 12.00 mA. Suppose a loop meter reads 12.04 mA in each test and the transmitter has a separate ±0.5 °C error allowance.",
    table: [
      ["Span setting", "Applied", "Error"],
      ["0 to 100 °C", "50 °C", "+0.25 °C"],
      ["−100 to 300 °C", "100 °C", "+1.00 °C"],
    ],
    caseText: "The same offset uses 0.04 / 16 = 0.25% of span. Only the narrower range meets the illustrative allowance before test uncertainty. For the 400 °C span the current error must stay within ±0.020 mA to meet ±0.5 °C.",
    next: "Check the configured endpoints against the PLC and repeat at low and high points to distinguish offset from gain error. Include the simulated resistance, measured current and PLC display for each point.",
    source: ["WIKA T15 digital temperature transmitter data sheet", "https://www.wika.com/media/Data-sheets/Temperature/Temperature-transmitters/ds_te1501_en_co.pdf"],
    tool: 'rtdScale',
    presets: [
      ["Check 0 to 100 °C", {low: 0, high: 100, temp: 50, reading: 12.04}],
      ["Check −100 to 300 °C", {low: -100, high: 300, temp: 100, reading: 12.04}],
    ],
  }],
  ['rtd-calibrators', {
    title: "Why can a four-wire Pt100 input pass simulation but fail with the field probe?",
    intro: "Start with a Pt100 (385) input and matching source curve. A nominal 100 °C point corresponds to 138.5055 Ω. Compare the ideal resistance seen by the input with and without an unsensed two-wire tail beyond the last pair of sense connections.",
    table: [
      ["Shared tail", "Added loop", "Input sees"],
      ["None", "0 Ω", "138.5055 Ω"],
      ["0.15 Ω per leg", "0.30 Ω", "138.8055 Ω"],
    ],
    caseText: "For a Fluke 712B simulation, use the stacking leads at the calibrator terminals as shown in Figure 9. A pass there checks the receiver and the wiring up to that point. Any two-wire length beyond the field sense junction still adds resistance when the probe is reconnected.",
    next: "Mark the connection point on the test record. Measure the isolated probe in four-wire mode at its own terminals where accessible. Record the instrument resolution and uncertainty alongside the nominal values.",
    source: ["Fluke 712B Users Manual, RTD measurement and simulation", "https://media.fluke.com/b48e6a74-19c1-4faf-addf-b10800c24414_original%20file.pdf"],
  }],
]);
