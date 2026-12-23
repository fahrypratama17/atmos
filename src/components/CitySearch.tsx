import { LoaderCircle, MapPin, Search } from 'lucide-react';
import { useCitySearch } from '../hooks/useCitySearch';
import type { Location } from '../types/type';

interface CitySearchProps {
  onSelectCity: (city: Location) => void;
}

const CitySearch = ({ onSelectCity }: CitySearchProps) => {
  const {
    query,
    cities,
    searching,
    searchError,
    handleSearch,
    handleQueryChange,
    handleSelectCity,
  } = useCitySearch(onSelectCity);

  return (
    <div className="search-container">
      <form className="search-form" onSubmit={handleSearch}>
        <Search size={19} />

        <input
          type="text"
          placeholder="Search for a city..."
          value={query}
          disabled={searching}
          onChange={(event) => handleQueryChange(event.target.value)}
        />

        <button type="submit" disabled={searching || !query.trim()}>
          {searching ? <LoaderCircle size={17} className="spin" /> : 'Search'}
        </button>
      </form>

      {cities.length > 0 && (
        <div className="search-results">
          {cities.map((city) => (
            <button
              key={city.id}
              type="button"
              className="city-result"
              onClick={() => handleSelectCity(city)}
            >
              <MapPin size={18} />

              <div>
                <strong>{city.name}</strong>

                <small>
                  {[city.admin1, city.country].filter(Boolean).join(', ')}
                </small>
              </div>
            </button>
          ))}
        </div>
      )}

      {searchError && (
        <div className="search-error" role="alert">
          {searchError}
        </div>
      )}
    </div>
  );
};

export default CitySearch;
