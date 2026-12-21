import type { WeatherResponse } from '../types/type';

export function getCurrentHourIndex(weather: WeatherResponse): number {
  const currentHour = weather.current.time.slice(0, 13);

  const index = weather.hourly.time.findIndex(
    (time) => time.slice(0, 13) === currentHour,
  );

  return Math.max(0, index);
}

export function getHourlyForecast(weather: WeatherResponse, limit = 12) {
  const hourlyIndex = getCurrentHourIndex(weather);
  const { hourly } = weather;

  return hourly.time
    .slice(hourlyIndex, hourlyIndex + limit)
    .map((time, index) => {
      const originalIndex = hourlyIndex + index;

      return {
        time,
        temperature: hourly.temperature_2m[originalIndex],
        code: hourly.weather_code[originalIndex],
        isDay: hourly.is_day[originalIndex] === 1,
        rain: hourly.precipitation_probability[originalIndex],
      };
    });
}
