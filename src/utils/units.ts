import type { TemperatureUnit, WindUnit } from '../schemas/PreferencesSchema';

export function convertTemperature(
  value: number,
  unit: TemperatureUnit,
): number {
  if (unit === 'F') {
    return (value * 9) / 5 + 32;
  }

  return value;
}

export function convertWindSpeed(value: number, unit: WindUnit): number {
  if (unit === 'mph') {
    return value / 1.609344;
  }

  return value;
}

export function formatTemperature(
  value: number,
  unit: TemperatureUnit,
): string {
  if (!Number.isFinite(value)) {
    return '-';
  }

  const converted = convertTemperature(value, unit);

  return `${Math.round(converted)}°${unit}`;
}

export function formatWindSpeed(value: number, unit: WindUnit): string {
  if (!Number.isFinite(value)) {
    return '-';
  }

  const converted = convertWindSpeed(value, unit);

  return `${converted.toFixed(1)} ${unit}`;
}

export function convertTemperatureDifference(
  difference: number,
  unit: TemperatureUnit,
): number {
  if (unit === 'F') {
    return (difference * 9) / 5;
  }

  return difference;
}
