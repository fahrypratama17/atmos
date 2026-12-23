import { useQuery } from '@tanstack/react-query';
import { getWeather } from '../services/WeatherService';
import type { Location } from '../types/type';

export function useWeather(location: Location | null) {
  const query = useQuery({
    queryKey: ['weather', location?.latitude, location?.longitude],
    queryFn: ({ signal }) => {
      if (!location) {
        throw new Error('Location is required');
      }
      return getWeather(location.latitude, location.longitude, signal);
    },

    enabled: location !== null,
    staleTime: 5 * 60 * 1000,
  });

  return {
    weather: query.data ?? null,
    loading: query.isPending || query.isFetching,
    error: query.error?.message ?? null,
    refreshWeather: query.refetch,
  };
}
