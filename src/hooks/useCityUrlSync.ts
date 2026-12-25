import { useEffect, useState } from 'react';
import { useWeatherStore } from '../stores/weatherStore';
import { searchCity, getCityById } from '../services/WeatherService';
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

      try {
        const params = new URLSearchParams(window.location.search);

        const reference = getCityFromUrl(params);

        if (!reference) {
          updateCityUrl(useWeatherStore.getState().location);

          setUrlError(null);

          return;
        }

        const location =
          reference.type === 'id'
            ? await getCityById(reference.id, requestController.signal)
            : ((
                await searchCity(reference.name, requestController.signal)
              )[0] ?? null);

        if (requestController.signal.aborted) {
          return;
        }

        if (!location) {
          throw new Error('City could not be found.');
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
