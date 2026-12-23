import z from 'zod';

export const CitySearchSchema = z
  .string()
  .trim()
  .min(2, 'City name must contain at least 2 characters')
  .max(100, 'City name is too long');

export const LocationSchema = z.object({
  id: z.number(),
  name: z.string(),
  latitude: z.number().min(-90).max(90),
  longitude: z.number().min(-180).max(180),
  country: z.string().optional(),
  admin1: z.string().optional(),
});

export const GeocodingResponseSchema = z.object({
  results: z.array(LocationSchema).default([]),
});

export const CurrentWeatherSchema = z.object({
  time: z.string(),
  temperature_2m: z.number(),
  apparent_temperature: z.number(),
  relative_humidity_2m: z.number().min(0).max(100),
  weather_code: z.number(),
  wind_speed_10m: z.number(),
  is_day: z.union([z.literal(0), z.literal(1)]),
});

export const HourlyWeatherSchema = z.object({
  time: z.array(z.string()),
  temperature_2m: z.array(z.number()),
  weather_code: z.array(z.number()),
  precipitation_probability: z.array(z.number().min(0).max(100)),
  is_day: z.array(z.union([z.literal(0), z.literal(1)])),
});

export const DailyWeatherSchema = z.object({
  time: z.array(z.string()),
  weather_code: z.array(z.number()),
  temperature_2m_max: z.array(z.number()),
  temperature_2m_min: z.array(z.number()),
  precipitation_probability_max: z.array(z.number().min(0).max(100)),
  sunrise: z.array(z.string()),
  sunset: z.array(z.string()),
});

export const WeatherResponseSchema = z.object({
  timezone: z.string(),
  current: CurrentWeatherSchema,
  hourly: HourlyWeatherSchema,
  daily: DailyWeatherSchema,
});

export const PersistedWeatherSchema = z.object({
  location: LocationSchema,
  favorites: z.array(LocationSchema),
})