import { useQuery } from '@tanstack/react-query';
import { getWeather } from '../services/WeatherService';
import type { Location } from '../types/type';

export function useWeather(location: Location) {
  const query = useQuery({
    queryKey: ['weather', location.latitude, location.longitude],
    queryFn: ({ signal }) =>
      getWeather(location.latitude, location.longitude, signal),
    staleTime: 5 * 60 * 1000,
  });

  return {
    weather: query.data ?? null,
    loading: query.isPending || query.isFetching,
    error: query.error?.message ?? null,
    refreshWeather: query.refetch,
  };
}
