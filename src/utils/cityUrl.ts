import { DEVICE_LOCATION_ID } from '../const/location';
import { LocationSchema } from '../schemas/WeatherSchema';
import type { Location } from '../types/type';

const Location_Params = ['city', 'id', 'lat', 'lon', 'country', 'admin1'];

export function buildCityUrl(location: Location): URL {
  const url = new URL(window.location.href);

  Location_Params.forEach((param) => {
    url.searchParams.delete(param);
  });

  if (location.id === DEVICE_LOCATION_ID) {
    return url;
  }

  url.searchParams.set('city', location.name);

  url.searchParams.set('id', location.id.toString());

  url.searchParams.set('lat', location.latitude.toString());

  url.searchParams.set('lon', location.longitude.toString());

  if (location.admin1) {
    url.searchParams.set('admin1', location.admin1);
  }

  return url;
}

export function getCityFromUrl(params: URLSearchParams): Location | null {
  const city = params.get('city');
  const id = params.get('id');
  const lat = params.get('lat');
  const lon = params.get('lon');

  if (!city?.trim() || !id?.trim() || !lat?.trim() || !lon?.trim()) {
    return null;
  }

  const cityId = Number(id);

  if (!Number.isInteger(cityId) || cityId <= 0) {
    return null;
  }

  const result = LocationSchema.safeParse({
    id: cityId,
    name: city,

    latitude: Number(lat),
    longitude: Number(lon),

    country: params.get('country') ?? undefined,

    admin1: params.get('admin1') ?? undefined,
  });

  if (!result.success) {
    return null;
  }

  return result.data;
}

export function updateCityUrl(location: Location) {
  const url = buildCityUrl(location);

  if (url.href === window.location.href) {
    return;
  }

  window.history.replaceState(window.history.state, '', url.toString());
}
