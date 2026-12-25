# Thermocouple selection examples

These nine English pages keep their original URL and opening question. The added selection section illustrates a purchasing decision. No example establishes a production limit, measured customer outcome or calibration certificate.

## Catalog checks

| Page | Historical record | Scope |
| --- | --- | --- |
| Overview and K | [K spring bayonet](https://www.basstor.com/thermocouple/k-type-bayonet-spring-thermocouple.html) and [J spring bayonet](https://www.basstor.com/thermocouple/spring-bayonet-j-type-thermocouple.html) | Both list M12 × 1.5 and a 5 mm diameter, 30 mm long tube. Confirm installed reach separately. The response times are trial inputs. |
| J | [M6 screw](https://www.basstor.com/thermocouple/j-type-thermocouple-m6-screw.html) | M6 is an identification clue. Conflicting pitch information is excluded. |
| T | [Type T](https://www.basstor.com/thermocouple/type-t-thermocouple.html) | Request actual diameter and lead routing. The table mixes types and provides no chamber performance data. |
| N | [Type N](https://www.basstor.com/thermocouple/thermocouple-type-n.html) | No Type N rating inferred from the K, E and RTD rows. The trial readings are illustrative. |
| S | [Type S](https://www.basstor.com/thermocouple/type-s-thermocouple.html) | The single PtRh 10-Pt row lists 650 mm length and 500 mm insertion. Seat datum, setbacks, zone and movement are example assumptions. |
| E | [Type E](https://www.basstor.com/thermocouple/type-e-thermocouple.html) | Mixed type table. No PLC scaling, input or transmitter claim taken from this record. |
| R and B | [Type R](https://www.basstor.com/thermocouple/type-r-thermocouple.html) and [Type B](https://www.basstor.com/thermocouple/platinum-rhodium-type-b-thermocouple.html) | Shared ceramic construction does not identify the alloy. Exclude shared temperature and response limits. |

The [100 mm Type K listing](https://www.basstor.com/thermocouple/100mm-probe-length-k-type-thermocouple-probe.html) has a length table starting at 300 mm. Neither dimension was used from that listing.

## Method checks

[NIST Monograph 175](https://doi.org/10.6028/NIST.MONO.175) and the following NIST ITS-90 tables use a 0 °C reference. Values below are in mV rounded to 0.001 mV.

| Type | Check points in °C | Table readings in order |
| --- | --- | --- |
| [K](https://its90.nist.gov/downloadFiles/type_k.tab.txt) | 100, 200 | 4.096, 8.138 |
| [J](https://its90.nist.gov/downloadFiles/type_j.tab.txt) | 20, 40, 100, 200 | 1.019, 2.059, 5.269, 10.779 |
| [E](https://its90.nist.gov/downloadFiles/type_e.tab.txt) | 100, 200 | 6.319, 13.421 |
| [R](https://its90.nist.gov/downloadFiles/type_r.tab.txt) | 100, 1200 | 0.647, 13.228 |
| [S](https://its90.nist.gov/downloadFiles/type_s.tab.txt) | 100, 1200 | 0.646, 11.951 |
| [B](https://its90.nist.gov/downloadFiles/type_b.tab.txt) | 20, 40, 1200 | −0.003, 0.000, 6.786 |

The J calculator subtracts unrounded reference function outputs before rounding. The R/S difference uses displayed values. The E example deliberately simulates two-point linear scaling to demonstrate the resulting error. Rounded Type B zero is not an exact root claim.

- [DwyerOmega](https://www.dwyeromega.com/en-us/resources/thermocouples-response-time) defines the 63.2% time constant. The example assumes a single first-order lag.
- [Fluke](https://www.fluke.com/en-us/learn/blog/temperature-calibration/industrial-temperature-readout-and-probe-selection-guide) discusses aligning sensing locations and immersion. Paired subtraction controls for a changing reference temperature.
- [NIST](https://www.nist.gov/pml/sensor-science/temperature-humidity/thermocouples-calibrations-services) describes comparison calibration. The illustrative review threshold belongs to the trial alone.
- [WIKA TE 65.80](https://www.wika.com/media/Data-sheets/Temperature/Thermocouples/ds_te6580_en_co.pdf) illustrates the insertion datum. Determine the actual setback from the assembly drawing.
