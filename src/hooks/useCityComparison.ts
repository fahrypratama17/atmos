import { useSearchParams } from 'react-router';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { useWeatherStore } from '../stores/weatherStore';
import { useWeather } from './useWeather';
import { cityReferenceQuery } from '../utils/cityRoute';
import type { Location } from '../types/type';

export function useCityComparison() {
  const [searchParams, setSearchParams] = useSearchParams();

  const queryClient = useQueryClient();

  const primaryCity = useWeatherStore((state) => state.location);

  const favorites = useWeatherStore((state) => state.favorites);

  const comparisonRef = searchParams.get('compare')?.trim() ?? '';

  const comparisonQuery = useQuery({
    ...cityReferenceQuery(comparisonRef),

    enabled: comparisonRef.length > 0,
  });

  const comparisonCity = comparisonQuery.data ?? null;

  const isSameCity =
    comparisonCity !== null && primaryCity.id === comparisonCity.id;

  const primaryWeather = useWeather(primaryCity);

  const comparisonWeather = useWeather(isSameCity ? null : comparisonCity);

  const availableCities = favorites.filter(
    (city) => city.id !== primaryCity.id,
  );

  function selectComparisonCity(city: Location) {
    queryClient.setQueryData(
      cityReferenceQuery(city.id.toString()).queryKey,
      city,
    );

    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      params.set('compare', city.id.toString());

      return params;
    });
  }

  function clearComparison() {
    setSearchParams((previous) => {
      const params = new URLSearchParams(previous);

      params.delete('compare');

      return params;
    });
  }

  const temperatureDifference =
    primaryWeather.weather && comparisonWeather.weather && !isSameCity
      ? primaryWeather.weather.current.temperature_2m -
        comparisonWeather.weather.current.temperature_2m
      : null;

  return {
    primaryCity,
    comparisonCity,

    primaryWeather,
    comparisonWeather,

    availableCities,

    isSameCity,
    temperatureDifference,

    hasComparison: Boolean(comparisonRef),

    comparisonResolving: comparisonQuery.isLoading,

    comparisonResolveError: comparisonQuery.error?.message ?? null,

    selectComparisonCity,
    clearComparison,
  };
}
