import { useWeatherStore } from '../stores/weatherStore';

export function useFavoriteButton() {
  const location = useWeatherStore((state) => state.location);
  const toggleFavorite = useWeatherStore((state) => state.toggleFavorite);

  const isFavorite = useWeatherStore((state) =>
    state.favorites.some((city) => city.id === state.location.id),
  );

  return {
    isFavorite,
    handleToggleFavorite: () => toggleFavorite(location),
  };
}
