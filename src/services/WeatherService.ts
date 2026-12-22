import type {
  GeocodingResponse,
  Location,
  WeatherResponse,
} from '../types/type';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export async function searchCity(city: string, signal?: AbortSignal): Promise<Location[]> {
  const params = new URLSearchParams({
    name: city,
    count: '5',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_URL}?${params.toString()}`, {signal});

  if (!response.ok) {
    throw new Error('Failed to search for cities.');
  }

  const data: GeocodingResponse = await response.json();

  return data.results ?? [];
}

export async function getWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),

    current: [
      'temperature_2m',
      'apparent_temperature',
      'relative_humidity_2m',
      'weather_code',
      'wind_speed_10m',
      'is_day',
    ].join(','),

    hourly: [
      'temperature_2m',
      'weather_code',
      'precipitation_probability',
      'is_day',
    ].join(','),

    daily: [
      'weather_code',
      'temperature_2m_max',
      'temperature_2m_min',
      'precipitation_probability_max',
      'sunrise',
      'sunset',
    ].join(','),

    timezone: 'auto',
    forecast_days: '7',
  });

  const response = await fetch(`${WEATHER_URL}?${params.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Failed to fetch weather data.');
  }

  const data: WeatherResponse = await response.json();
  return data;
}
