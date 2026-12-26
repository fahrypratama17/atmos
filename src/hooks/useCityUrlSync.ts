import { useEffect, useState } from 'react';
import { useLocation, useMatch, useNavigate } from 'react-router';
import { useQueryClient } from '@tanstack/react-query';
import { useWeatherStore } from '../stores/weatherStore';
import { isNamedCity } from '../const/location';
import {
  buildPagePath,
  getRoutePage,
  cityReferenceQuery,
} from '../utils/cityRoute';

export function useCityUrlSync() {
  const routerLocation = useLocation();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const cityMatch = useMatch('/city/:city');
  const [urlError, setUrlError] = useState<string | null>(null);
  const [resolving, setResolving] = useState(false);
  const { pathname, search } = routerLocation;
  const page = getRoutePage(pathname);
  const pathCity = cityMatch?.params.city;

  useEffect(() => {
    let active = true;
    let applyingUrl = false;

    const params = new URLSearchParams(search);
    const cityReference = pathCity ?? params.get('id') ?? params.get('city');
    const comparisonRef = params.get('compare');

    function syncRoute(
      location: ReturnType<typeof useWeatherStore.getState>['location'],
    ) {
      const nextPath = buildPagePath(page, location, comparisonRef);

      if (nextPath !== pathname + search) {
        navigate(nextPath, {
          replace: true,
        });
      }
    }

    async function syncFromUrl() {
      setUrlError(null);

      if (!cityReference) {
        syncRoute(useWeatherStore.getState().location);
        setResolving(false);

        return;
      }

      setResolving(true);

      try {
        const city = await queryClient.fetchQuery(
          cityReferenceQuery(cityReference),
        );

        if (!active) return;

        queryClient.setQueryData(
          cityReferenceQuery(city.id.toString()).queryKey,
          city,
        );

        applyingUrl = true;

        try {
          useWeatherStore.getState().setLocation(city);
        } finally {
          applyingUrl = false;
        }

        syncRoute(city);
      } catch (error) {
        if (!active) return;

        setUrlError(
          error instanceof Error
            ? error.message
            : 'Failed to resolve city from URL.',
        );
      } finally {
        if (active) {
          setResolving(false);
        }
      }
    }

    const unsubscribe = useWeatherStore.subscribe((state, previousState) => {
      if (state.location === previousState.location || applyingUrl) {
        return;
      }

      active = false;

      setResolving(false);
      setUrlError(null);

      if (isNamedCity(state.location.id)) {
        queryClient.setQueryData(
          cityReferenceQuery(state.location.id.toString()).queryKey,
          state.location,
        );
      }

      syncRoute(state.location);
    });

    void syncFromUrl();

    return () => {
      active = false;

      unsubscribe();
    };
  }, [pathname, search, pathCity, page, navigate, queryClient]);

  return {
    urlError,
    resolving,
  };
}
