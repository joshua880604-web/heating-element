# Sensor selection examples

Each question extends an existing English product page. The calculator directory and two product listing pages link to the new tools. The catalog search index changes only for the three products receiving calculators.

## DS18B20 bus timing

The [Basstor one-metre probe](https://www.basstor.com/ds18b20/1m-wire-ds18b20-temperature-sensor.html) and [waterproof probe](https://www.basstor.com/ds18b20/waterproof-digital-ds18b20-temperature-sensor.html) list a 6 × 50 mm case and 100 cm lead. Use these as reference dimensions. The legacy IP options do not establish immersion conditions for a particular cable entry.

The [Analog Devices DS18B20 data sheet](https://www.analog.com/media/en/technical-documentation/data-sheets/ds18b20.pdf) gives the maximum conversion time for each resolution, the +85 °C reset value and the command sequence. This example assumes one common conversion followed by individually addressed reads on a dedicated externally powered bus. The 12 ms read time and 4 ms overhead are assumptions to replace with host timing. Do not apply the result to sequential conversion commands or treat a conversion deadline as the thermal response of a sealed probe.

## Duct position

[Dwyer Series TE](https://assets.dwyeromega.com/spec/TE.pdf) identifies the 04 and 08 probe lengths. The measured seating datum, sensing setback, traverse band, damper envelope and minimum clearance are example inputs. Subtract the wall stack from reach for the tip, then subtract the setback only for the sensing point. The axial clearance check cannot establish clearance to the entire blade sweep.

## Infrared coverage

[Omega OS36](https://assets.dwyeromega.com/pdf/test-and-measurement-equipment/temperature/sensors/thermocouple-probes/OS36.pdf) describes model-specific field of view and emissivity conditions. The 14 and 10 mm trial spots are independent geometric inputs. At normal incidence the margin equals half the width difference less worst-case relative displacement. Check the energy fraction, calibrated range and target finish on the proposed assembly.

## Bimetal dial

[WIKA TM 52.01, page 4](https://www.wika.com/media/Data-sheets/Temperature/Dial-thermometers/ds_tm5201_en_co.pdf) gives NS 63 error limits of ±1 °C over 10–90 °C for a 0–100 °C dial and ±2 °C over 10–110 °C for a 0–120 °C dial. Apply the error limit only when both decision points lie in the measuring interval. The instrument allowance is illustrative. Keep [Dwyer BT immersion limits](https://assets.dwyeromega.com/spec/BT.pdf) separate from WIKA ratings. The [legacy magnetic surface sensor](https://www.basstor.com/thermocouple/magnetic-surface-thermometer.html) describes a thermocouple or RTD and cannot establish a mechanical dial specification.

Run `node --test` and `SITE_URL=https://heatthermo.com npm run build`. Check the paired calculator results and verify that unchanged example values are identified in the quote preview.
