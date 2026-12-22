// Match the shared form validator's three decimal places before subtracting.
const ticks = x => Math.round(x * 1000);
const diff = (a, b) => (ticks(a) - ticks(b)) / 1000;
const show = new Intl.NumberFormat('en-US', {maximumSignificantDigits: 6}).format;
const temp = (id,label,value) => [id,label+' (°C)',value,-273.15,3000];

export const diagnosticChecks = {
  selectorSettling: {
    product: 'thermocouple-selector-switches', title: 'Readout settling after switching thermocouples',
    button: 'Estimate display lag',
    fields: [
      temp('initial','Previous steady display',180),
      temp('final','New steady display',100),
      ['tau','Readout filter time constant (s)',2,0.001,3600],
      ['elapsed','Time since stable connection (s)',4,0,86400],
    ],
    calculate({initial,final,tau,elapsed}) {
      const remaining = diff(initial,final) * Math.exp(-elapsed/tau);
      const reading = final + remaining;
      const lag = Math.abs(remaining) < 0.0005 ? 'below 0.0005 K in magnitude' : '≈ ' + show(remaining) + ' K';
      return {reading, remaining,
        message: `Predicted display ≈ ${show(reading)} °C. Display minus new steady value ${lag}.`,
        note: 'Ideal first-order filter on temperature after a step between stable inputs. Excludes open-input detection, filter reset and sensor lag.'};
    },
  },
  gaugeComparison: {
    product: 'thermocouple-vacuum-gauge-tubes', title: 'Vacuum gauge difference from a reference',
    button: 'Compare absolute pressures',
    fields: [
      ['indicated','Tube and readout (mTorr absolute)',540,0,1000000],
      ['reference','Reference instrument (mTorr absolute)',500,0.001,1000000],
    ],
    calculate({indicated,reference}) {
      const difference = diff(indicated,reference);
      const relative = difference * 100 / reference;
      return {difference,relative,
        message: `Gauge minus reference = ${difference} mTorr. Difference relative to reference ≈ ${show(relative)}%.`,
        note: 'Use the same gas and stabilized absolute pressure within both instruments’ ranges. This comparison gives neither a gas correction nor a calibration acceptance limit.'};
    },
  },
  usefulFlowHeat: {
    product: 'circulation-heaters', title: 'Circulation heater power reaching the fluid',
    button: 'Compare fluid and electrical power',
    fields: [
      ['flow','Mass flow through heater (kg/h)',720,0.001,10000000],
      ['cp','Mean specific heat (kJ/kg·K)',4.18,0.001,100],
      temp('inlet','Heater inlet',25),temp('outlet','Heater outlet',35),
      ['power','Mean metered heater power (kW)',9,0.001,1000000],
    ],
    calculate({flow,cp,inlet,outlet,power}) {
      if (outlet < inlet) throw new RangeError('Check flow direction and sensor locations. The heating model requires outlet temperature at or above inlet.');
      const capacityRate = flow * cp / 3600;
      const fluid = capacityRate * diff(outlet,inlet);
      const difference = power - fluid;
      const gap = Math.abs(difference) < 0.0005 ? 'below 0.0005 kW in magnitude' : '≈ ' + show(difference) + ' kW';
      return {fluid,difference,capacityRate,
        message: `Heat to fluid ≈ ${show(fluid)} kW. Metered input minus fluid heat ${gap}. Each 1 K of rise takes ${show(capacityRate)} kW at this flow.` +
          (difference <= -0.0005 ? ' Review time alignment, other heat sources and measurement uncertainty.' : ''),
        note: 'Single phase with no boiling or condensation at steady flow. A power difference includes measurement effects and cannot establish a loss mechanism by itself.'};
    },
  },
  probeStep: {
    product: 'connection-head-thermocouples', title: 'Probe response from a temperature step record',
    button: 'Estimate time to 63.2%',
    fields: [
      temp('initial','Initial stable temperature',20),temp('final','Final stable temperature',100),
      ['t1','Earlier time since step (s)',8,0,86400],temp('v1','Earlier reading',68),
      ['t2','Later time since step (s)',10,0.001,86400],temp('v2','Later reading',73),
    ],
    calculate({initial,final,t1,v1,t2,v2}) {
      if (initial === final || t2 <= t1) throw new RangeError('Enter distinct stable temperatures and increasing sample times.');
      // Exact thousandths of a degree multiplied by 1000 for the 63.2% threshold.
      const targetUnits = ticks(initial)*368 + ticks(final)*632;
      const part = targetUnits - ticks(v1)*1000;
      const range = (ticks(v2)-ticks(v1))*1000;
      if (Math.sign(range) !== Math.sign(final-initial) || part/range < 0 || part/range > 1) {
        throw new RangeError('Use two readings bracketing the first 63.2% crossing in the direction of the step.');
      }
      const target = targetUnits/1e6;
      const seconds = t1 + diff(t2,t1)*(part/range);
      return {target,seconds,
        message: `63.2% target = ${target} °C. Estimated crossing ≈ ${show(seconds)} s after the step.`,
        note: 'Linear interpolation between two samples. Compare matched flow, immersion, input filtering and sample intervals. The time includes the complete measurement chain.'};
    },
  },
  scanSkew: {
    product: 'thermocouple-multiplexers', title: 'Channel timing error during a temperature ramp',
    button: 'Estimate first-to-last difference',
    fields: [
      ['channels','Sequential channels in the scan',8,2,10000],
      ['interval','Time between adjacent sample centers (ms)',25,0.001,60000],
      ['rate','Common ramp rate (K/s)',4,-10000,10000],
    ],
    calculate({channels,interval,rate}) {
      if (!Number.isInteger(channels)) throw new RangeError('Enter a whole number of channels.');
      const skew = (channels-1)*ticks(interval)/1000;
      const apparent = skew*rate/1000;
      return {skew,apparent,
        message: `First to last sample = ${skew} ms. Last minus first from timing alone ≈ ${show(apparent)} K.`,
        note: 'Uniform sequential sampling on the same linear ramp. Use the actual time between channels including settling. Exclude delays between scans.'};
    },
  },
  noiseSpan: {
    product: 'shielded-thermocouple-wire', title: 'Thermocouple noise span in temperature units',
    button: 'Estimate peak-to-peak variation',
    fields: [
      ['low','Lowest signal deviation (µV)',-12,-100000,100000],
      ['high','Highest signal deviation (µV)',18,-100000,100000],
      ['slope','Local sensitivity magnitude (µV/K)',40,0.001,1000],
    ],
    calculate({low,high,slope}) {
      if (high < low) throw new RangeError('The highest deviation must be at least the lowest deviation.');
      const span = diff(high,low);
      const variation = span/slope;
      return {span,variation,
        message: `Peak-to-peak voltage = ${span} µV. Equivalent temperature span ≈ ${show(variation)} K.`,
        note: 'Small signal near a stable point with a nonzero local slope. Compare identical bandwidths and recording windows. Peak-to-peak spread is distinct from RMS noise and calibration error.'};
    },
  },
};
