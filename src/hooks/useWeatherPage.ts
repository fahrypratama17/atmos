import { useOutletContext } from 'react-router';
import type { useWeather } from './useWeather';

type WeatherPageContext = ReturnType<typeof useWeather>;

export function useWeatherPage() {
  return useOutletContext<WeatherPageContext>();
}
