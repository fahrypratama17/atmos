import { DEVICE_LOCATION_ID, isNamedCity } from '../const/location';
import type { Location } from '../types/type';

const LOCATION_PARAMS = ['city', 'id', 'lat', 'lon', 'country', 'admin1'];

export type CityReference =
  | {
      type: 'id';
      id: number;
    }
  | {
      type: 'name';
      name: string;
    };

function applyCityParams(url: URL, location: Location): URL {
  if (!isNamedCity(location.id)) {
    return url;
  }

  LOCATION_PARAMS.forEach((param) => {
    url.searchParams.delete(param);
  });

  if (location.id === DEVICE_LOCATION_ID) {
    return url;
  }

  url.searchParams.set('city', location.name);

  url.searchParams.set('id', location.id.toString());

  return url;
}

export function buildCityUrl(location: Location): URL {
  const url = new URL(window.location.origin);

  url.pathname = window.location.pathname;

  return applyCityParams(url, location);
}

export function getCityFromUrl(params: URLSearchParams): CityReference | null {
  const id = params.get('id');
  const city = params.get('city')?.trim();

  if (id !== null) {
    const cityId = Number(id);

    if (!/^[1-9]\d*$/.test(id) || !Number.isSafeInteger(cityId)) {
      throw new Error('Invalid city ID in URL.');
    }

    return {
      type: 'id',
      id: cityId,
    };
  }

  if (city) {
    return {
      type: 'name',
      name: city,
    };
  }

  return null;
}

export function updateCityUrl(location: Location) {
  const url = applyCityParams(new URL(window.location.href), location);

  if (url.href === window.location.href) {
    return;
  }

  window.history.replaceState(window.history.state, '', url.toString());
}
