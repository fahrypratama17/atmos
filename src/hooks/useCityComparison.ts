import { useState } from 'react';
import { useWeatherStore } from '../stores/weatherStore';
import type { Location } from '../types/type';
import { useWeather } from './useWeather';

export function useCityComparison() {
  const primaryCity = useWeatherStore((state) => state.location);
  const favorites = useWeatherStore((state) => state.favorites);

  const [comparisonCity, setComparisonCity] = useState<Location | null>(null);

  const isSameCity =
    comparisonCity !== null && primaryCity.id === comparisonCity.id;

  const primaryWeather = useWeather(primaryCity);

  const comparisonWeather = useWeather(isSameCity ? null : comparisonCity);

  const availableCities = favorites.filter(
    (city) => city.id !== primaryCity.id,
  );

  function selectComparisonCity(city: Location) {
    setComparisonCity(city);
  }

  function clearComparison() {
    setComparisonCity(null);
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

    selectComparisonCity,
    clearComparison,
  };
}
