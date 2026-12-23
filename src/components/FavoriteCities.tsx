import { MapPin, Star, X } from 'lucide-react';
import { useWeatherStore } from '../stores/weatherStore';

const FavoriteCities = () => {
  const favorites = useWeatherStore((state) => state.favorites);
  const location = useWeatherStore((state) => state.location);
  const setLocation = useWeatherStore((state) => state.setLocation);
  const removeFavorite = useWeatherStore((state) => state.removeFavorite);

  return (
    <section className='panel favorite-panel'>
      <div className='section-heading'>
        <h2>Favorite Cities</h2>

        <p>{favorites.length} cities</p>
      </div>

      {favorites.length === 0 ? (
        <div className="favorite-empty">
          <Star size={22} />
          <p>Add your favorite cities to quick access</p>
        </div>
      ) : (
        <div className="favorite-list">
          {favorites.map((city) => {
            const isActive = location.id === city.id;

            return (
              <div
                key={city.id}
                className={`favorite-city ${isActive ? 'active-city' : ''}`}
              >
                <button
                  className="favorite-city-select"
                  onClick={() => setLocation(city)}
                >
                  <MapPin size={16} />

                  <div>
                    <strong>{city.name}</strong>

                    <small>{city.country}</small>
                  </div>
                </button>

                <button
                  className="favorite-city-remove"
                  onClick={() => removeFavorite(city.id)}
                >
                  <X size={16} />
                </button>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
};
export default FavoriteCities;
