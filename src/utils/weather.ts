import {
  Cloud,
  CloudDrizzle,
  CloudFog,
  CloudLightning,
  CloudMoon,
  CloudRain,
  CloudSnow,
  CloudSun,
  Moon,
  Sun,
  type LucideIcon,
} from 'lucide-react';

export function getWeatherDescription(code: number): string {
  if (code === 0) return 'Celar sky';
  if (code === 1) return 'Mainly clear';
  if (code === 2) return 'Partly cloudy';
  if (code === 3) return 'Overcast';

  if ([45, 48].includes(code)) {
    return 'Foggy';
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return 'Drizzle';
  }

  if ([61, 63, 65, 66, 67].includes(code)) {
    return 'Rainy';
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return 'Snowy';
  }

  if ([80, 81, 82].includes(code)) {
    return 'Rain showers';
  }

  if ([95, 96, 99].includes(code)) {
    return 'Thunderstorm';
  }

  return 'Unknow weather';
}

export function getWeatherIcon(
  code: number,
  isDay: boolean = true,
): LucideIcon {
  if (code === 0) {
    return isDay ? Sun : Moon;
  }

  if ([1, 2].includes(code)) {
    return isDay ? CloudSun : CloudMoon;
  }

  if ([45, 48].includes(code)) {
    return CloudFog;
  }

  if ([51, 53, 55, 56, 57].includes(code)) {
    return CloudDrizzle;
  }

  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) {
    return CloudRain;
  }

  if ([71, 73, 75, 77, 85, 86].includes(code)) {
    return CloudSnow;
  }

  if ([95, 96, 99].includes(code)) {
    return CloudLightning;
  }

  return Cloud;
}

export function formatTemperature(value: number): string {
  return Number.isFinite(value) ? `${Math.round(value)}°` : '-';
}

export function formatTime(value: string): string {
  return value.split('T')[1]?.slice(0, 5) ?? '-';
}

export function formatDay(value: string): string {
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    timeZone: 'UTC',
  }).format(date);
}

export function formatDate(value: string): string {
  const date = new Date(`${value.slice(0, 10)}T00:00:00Z`);

  return new Intl.DateTimeFormat('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    timeZone: 'UTC',
  }).format(date);
}
