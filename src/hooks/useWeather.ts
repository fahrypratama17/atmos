import { useEffect, useState } from 'react';
import { getWeather } from '../services/WeatherService';
import type { Location, WeatherResponse } from '../types/type';

interface WeatherResult {
  key: string;
  weather: WeatherResponse | null;
  error: string | null;
}

export function useWeather(location: Location) {
  const { latitude, longitude } = location;

  const [refreshCount, setRefreshCount] = useState(0);

  const [result, setResult] = useState<WeatherResult | null>(null);

  const requestKey = `${latitude}:${longitude}:${refreshCount}`;

  useEffect(() => {
    const controller = new AbortController();

    async function fetchWeather() {
      try {
        const data = await getWeather(latitude, longitude, controller.signal);

        if (!controller.signal.aborted) {
          setResult({
            key: requestKey,
            weather: data,
            error: null,
          });
        }
      } catch (err) {
        if (controller.signal.aborted) return;

        setResult({
          key: requestKey,
          weather: null,
          error: err instanceof Error ? err.message : 'Something went wrong.',
        });
      }
    }

    fetchWeather();

    return () => {
      controller.abort();
    };
  }, [latitude, longitude, requestKey]);

  function refreshWeather() {
    setRefreshCount((previous) => previous + 1);
  }

  const currentResult = result?.key === requestKey ? result : null;

  return {
    weather: currentResult?.weather ?? null,
    loading: currentResult === null,
    error: currentResult?.error ?? null,
    refreshWeather,
  };
}
