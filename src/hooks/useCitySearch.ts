import { useQuery } from '@tanstack/react-query';
import { searchCity } from '../services/WeatherService';

export function useCitySearch(city: string) {
  const keyword = city.trim();

  return useQuery({
    queryKey: ['cities', keyword.toLowerCase()],

    queryFn: ({ signal }) => searchCity(keyword, signal),

    enabled: keyword.length >= 2,

    staleTime: 10 * 60 * 1000,
  });
}
