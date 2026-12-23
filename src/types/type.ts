import type z from 'zod';
import type { CurrentWeatherSchema, DailyWeatherSchema, GeocodingResponseSchema, HourlyWeatherSchema, LocationSchema, WeatherResponseSchema } from '../schemas/weatherSchema';

export type Location = z.infer<typeof LocationSchema>;
export type GeocodingResponse = z.infer<typeof GeocodingResponseSchema>
export type CurrentWeather = z.infer<typeof CurrentWeatherSchema>
export type HourlyWeather = z.infer<typeof HourlyWeatherSchema>
export type DailyWeather = z.infer<typeof DailyWeatherSchema>
export type WeatherResponse = z.infer<typeof WeatherResponseSchema>

export interface WeatherIconProps {
  code: number;
  isDay?: boolean;
  size?: number;
  className?: string;
}

export type ChartRange = 12 | 24 | 48

export interface HourlyChartData {
  time: string;
  temperature: number | null;
  rainChance: number | null;
}

export type RainRisk = "low" | "moderate" | "high"

export interface RainHour {
  time: string;
  probability: number;
}

export interface RainOutlookResult {
  hours: RainHour[];
  maxProbability: number;
  peakTime: string;
  risk: RainRisk;
}