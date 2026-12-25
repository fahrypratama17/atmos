import { Star } from 'lucide-react';
import { useFavoriteButton } from '../hooks/useFavoriteButton';
import { isNamedCity } from '../const/location';
import { useWeatherStore } from '../stores/weatherStore';

const FavoriteButton = () => {
  const location = useWeatherStore((state) => state.location);
  const { isFavorite, handleToggleFavorite } = useFavoriteButton();

  if (!isNamedCity(location.id)) {
    return null;
  }

  return (
    <button
      className={`favorite-button ${isFavorite ? 'is-favorite' : ''}`}
      onClick={handleToggleFavorite}
      type="button"
    >
      <Star size={18} fill={isFavorite ? 'currentColor' : 'none'} />
      <p>{isFavorite ? 'Favorite' : 'Add to favorites'}</p>
    </button>
  );
};
export default FavoriteButton;
