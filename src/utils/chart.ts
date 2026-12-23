import type {
  ChartRange,
  HourlyChartData,
  WeatherResponse,
} from '../types/type';

export function getHourlyChartData(
  weather: WeatherResponse,
  hours: ChartRange,
): HourlyChartData[] {
  const { current, hourly } = weather;

  const currentHour = current.time.slice(0, 13);

  const startIndex = hourly.time.findIndex(
    (time) => time.slice(0, 13) >= currentHour,
  );

  if (startIndex === -1) {
    return [];
  }

  return hourly.time
    .slice(startIndex, startIndex + hours)
    .map((time, index) => {
      const originalIndex = startIndex + index;

      return {
        time,
        temperature: hourly.temperature_2m[originalIndex] ?? null,
        rainChance: hourly.precipitation_probability[originalIndex] ?? null,
      };
    });
}

export function formatChartTime(time: string): string {
  const [date, hour] = time.split('T');

  if (!hour) return time;

  if (hour.startsWith('00:00')) {
    const day = date.slice(8, 10);
    const month = date.slice(5, 7);

    return `${day}/${month} 00:00`;
  }

  return hour.slice(0, 5);
}

export function formatChartTooltip(time: string): string {
  return time.replace('T', ' · ');
}
