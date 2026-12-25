import { MAP_LOCATION_ID } from '../const/location';
import { LocationSchema } from '../schemas/WeatherSchema';
import { useWeatherStore } from '../stores/weatherStore';

export function useWeatherMap() {
  const location = useWeatherStore((state) => state.location);

  const favorites = useWeatherStore((state) => state.favorites);

  const setLocation = useWeatherStore((state) => state.setLocation);

  function selectMapLocation(latitude: number, longitude: number) {
    const result = LocationSchema.safeParse({
      id: MAP_LOCATION_ID,
      name: 'Map location',

      latitude: Number(latitude.toFixed(2)),
      longitude: Number(longitude.toFixed(2)),
    });

    if (!result.success) {
      return;
    }

    setLocation(result.data);
  }

  return {
    location,
    favorites,
    selectMapLocation,
    selectFavoriteCity: setLocation,
  };
}
