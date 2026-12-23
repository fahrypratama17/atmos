import { Star } from 'lucide-react';
import { useFavoriteButton } from '../hooks/useFavoriteButton';

const FavoriteButton = () => {
  const { isFavorite, handleToggleFavorite } = useFavoriteButton();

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
