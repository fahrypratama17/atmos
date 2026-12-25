import {
  CitySearchSchema,
  GeocodingResponseSchema,
  WeatherResponseSchema,
  LocationSchema,
} from '../schemas/WeatherSchema';
import type { Location, WeatherResponse } from '../types/type';

const GEOCODING_URL = 'https://geocoding-api.open-meteo.com/v1/search';

const WEATHER_URL = 'https://api.open-meteo.com/v1/forecast';

export async function searchCity(
  city: string,
  signal?: AbortSignal,
): Promise<Location[]> {
  const validateCity = CitySearchSchema.safeParse(city);

  if (!validateCity.success) {
    throw new Error(validateCity.error.issues[0].message);
  }

  const params = new URLSearchParams({
    name: validateCity.data,
    count: '5',
    language: 'en',
    format: 'json',
  });

  const response = await fetch(`${GEOCODING_URL}?${params.toString()}`, {
    signal,
  });

  if (!response.ok) {
    throw new Error('Failed to search for cities.');
  }

  const result = GeocodingResponseSchema.safeParse(await response.json());

  if (!result.success) {
    throw new Error('Invalid city response from API');
  }

  return result.data.results;
}

export async function getWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<WeatherResponse> {
  const params = new URLSearchParams({
    latitude: latitude.toString(),
    longitude: longitude.toString(),

    temperature_unit: 'celsius',
    wind_speed_unit: 'kmh',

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

  const result = WeatherResponseSchema.safeParse(await response.json());

  if (!result.success) {
    throw new Error('Invalid weather response from API');
  }

  return result.data;
}

export async function getCityById(
  id: number,
  signal?: AbortSignal,
): Promise<Location> {
  if (!Number.isSafeInteger(id) || id <= 0) {
    throw new Error('Invalid city ID.');
  }

  const params = new URLSearchParams({
    id: id.toString(),
  });

  const response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/get?${params.toString()}`,
    { signal },
  );

  if (!response.ok) {
    throw new Error('Failed to get city information.');
  }

  const result = LocationSchema.safeParse(await response.json());

  if (!result.success) {
    throw new Error('Invalid city response from API');
  }

  if (result.data.id !== id) {
    throw new Error('City ID does not match,.');
  }

  return result.data;
}
