import { useState } from 'react';
import { useWeatherStore } from '../stores/weatherStore';
import { LocationSchema } from '../schemas/WeatherSchema';
import { DEVICE_LOCATION_ID } from '../const/location';

export function useGeolocation() {
  const setLocation = useWeatherStore((state) => state.setLocation);

  const [locating, setLocating] = useState(false);

  const [locationError, setLocationError] = useState<string | null>(null);

  function requestLocation() {
    setLocationError(null);

    if (!window.isSecureContext) {
      setLocationError('Location access requires a secure connection.');
      return;
    }

    setLocating(true);

    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords;

        const result = LocationSchema.safeParse({
          id: DEVICE_LOCATION_ID,
          name: 'My Location',
          country: 'User Country',

          latitude: Number(latitude.toFixed(2)),
          longitude: Number(longitude.toFixed(2)),
        });

        if (!result.success) {
          setLocationError('Invalid location data.');
          setLocating(false);

          return;
        }

        setLocation(result.data);
        setLocating(false);
      },

      (error) => {
        switch (error.code) {
          case 1:
            setLocationError('Location permission denied.');
            break;

          case 2:
            setLocationError('Unable to determine your location.');
            break;

          case 3:
            setLocationError('Location request timed out.');
            break;

          default:
            setLocationError('Failed to get your location.');
        }

        setLocating(false);
      },

      {
        enableHighAccuracy: false,
        timeout: 10000,
        maximumAge: 60000,
      },
    );
  }

  function clearLocationError() {
    setLocationError(null);
  }

  return {
    locating,
    locationError,
    requestLocation,
    clearLocationError,
  };
}
