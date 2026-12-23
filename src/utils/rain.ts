import type {
  RainHour,
  RainOutlookResult,
  RainRisk,
  WeatherResponse,
} from '../types/type';

export function getRainRisk(probability: number): RainRisk {
  if (probability >= 60) {
    return 'high';
  }

  if (probability >= 30) {
    return 'moderate';
  }

  return 'low';
}

export function getRainOutlook(
  weather: WeatherResponse,
): RainOutlookResult | null {
  const { current, hourly } = weather;

  const startIndex = hourly.time.findIndex((time) => time > current.time);

  if (startIndex === -1) {
    return null;
  }

  const hours: RainHour[] = [];

  for (let index = startIndex; index < startIndex + 3; index++) {
    const time = hourly.time[index];

    const probability = hourly.precipitation_probability[index];

    if (
      !time ||
      typeof probability !== 'number' ||
      !Number.isFinite(probability) ||
      probability < 0 ||
      probability > 100
    ) {
      return null;
    }

    hours.push({
      time,
      probability,
    });
  }

  const peak = hours.reduce((highest, hour) =>
    hour.probability > highest.probability ? hour : highest,
  );

  return {
    hours,
    maxProbability: peak.probability,
    peakTime: peak.time,
    risk: getRainRisk(peak.probability)
  }
}
