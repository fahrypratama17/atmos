import { useQuery } from '@tanstack/react-query';
import { useWeatherStore } from '../stores/weatherStore';
import { getWeather } from '../services/WeatherService';

export function useWeather() {
  const location = useWeatherStore((state) => state.location);

  return useQuery({
    queryKey: ['weather', location.latitude, location.longitude],

    queryFn: ({ signal }) =>
      getWeather(location.latitude, location.longitude, signal),

    staleTime: 5 * 60 * 1000,
  });
}
