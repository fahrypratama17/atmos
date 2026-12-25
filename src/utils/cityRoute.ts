import { queryOptions } from '@tanstack/react-query';
import { isNamedCity } from '../const/location';
import { getCityById, searchCity } from '../services/WeatherService';
import type { Location } from '../types/type';

export type AtmosPage = 'dashboard' | 'map' | 'compare';

export function getRoutePage(pathname: string): AtmosPage {
  const path = pathname.replace(/\/+$/, '');

  if (path === '/map') {
    return 'map';
  }

  if (path === '/compare') {
    return 'compare';
  }

  return 'dashboard';
}

export function buildPagePath(
  page: AtmosPage,
  location: Location,
  comparisonRef?: string | null,
): string {
  const hasCity = isNamedCity(location.id);

  if (page === 'dashboard') {
    return hasCity ? `/city/${location.id}` : '/';
  }

  const params = new URLSearchParams();

  if (hasCity) {
    params.set('city', location.id.toString());
  }

  if (page === 'compare' && comparisonRef) {
    params.set('compare', comparisonRef);
  }

  const query = params.toString();

  return `/${page}${query ? `?${query}` : ''}`;
}

export async function resolveCityReference(
  reference: string,
  signal?: AbortSignal,
): Promise<Location> {
  const value = reference.trim();

  if (/^[+-]?\d+$/.test(value)) {
    const id = Number(value);

    return getCityById(id, signal);
  }

  const cities = await searchCity(value, signal);

  const city = cities[0];

  if (!city) {
    throw new Error(`City "${value}" could not be found.`);
  }

  return city;
}

export function cityReferenceQuery(reference: string) {
  return queryOptions({
    queryKey: ['city-reference', reference.trim().toLowerCase()],

    queryFn: ({ signal }) => resolveCityReference(reference, signal),

    staleTime: 60 * 60 * 1000,
  });
}
