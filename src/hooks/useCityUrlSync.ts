import { useEffect, useState } from 'react';
import { useWeatherStore } from '../stores/weatherStore';
import { searchCity } from '../services/WeatherService';
import { getCityFromUrl, updateCityUrl } from '../utils/cityUrl';

export function useCityUrlSync() {
  const [urlError, setUrlError] = useState<string | null>(null);

  useEffect(() => {
    let controller: AbortController | null = null;

    let applyingUrl = false;

    async function syncFromUrl() {
      controller?.abort();

      const requestController = new AbortController();

      controller = requestController;

      const params = new URLSearchParams(window.location.search);
      const cityName = params.get('city')?.trim();

      if (!cityName) {
        updateCityUrl(useWeatherStore.getState().location);

        return;
      }

      try {
        let location = getCityFromUrl(params);

        if (!location) {
          const cities = await searchCity(cityName, requestController.signal);

          location = cities[0] ?? null;
        }

        if (requestController.signal.aborted) {
          return;
        }

        if (!location) {
          throw new Error(`City "${cityName}" could not be found.`);
        }

        applyingUrl = true;

        try {
          useWeatherStore.getState().setLocation(location);
        } finally {
          applyingUrl = false;
        }

        updateCityUrl(location);

        setUrlError(null);
      } catch (error) {
        if (requestController.signal.aborted) {
          return;
        }

        setUrlError(
          error instanceof Error
            ? error.message
            : 'Failed to load city from URL.',
        );

        updateCityUrl(useWeatherStore.getState().location);
      }
    }

    const unsubscribe = useWeatherStore.subscribe((state, previousState) => {
      if (state.location === previousState.location || applyingUrl) {
        return;
      }

      controller?.abort();
      updateCityUrl(state.location);
      setUrlError(null);
    });

    void syncFromUrl();

    const handlePopState = () => {
      void syncFromUrl();
    };

    window.addEventListener('popstate', handlePopState);

    return () => {
      controller?.abort();
      unsubscribe();
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  return {
    urlError,
  };
}
