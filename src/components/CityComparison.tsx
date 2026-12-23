import { GitCompareArrows, MapPin, Thermometer, X } from 'lucide-react';
import { useCityComparison } from '../hooks/useCityComparison';
import CitySearch from './CitySearch';
import ComparisonWeatherCard from './ComparisonWeatherCard';

const CityComparison = () => {
  const {
    primaryCity,
    comparisonCity,
    primaryWeather,
    comparisonWeather,
    availableCities,
    isSameCity,
    temperatureDifference,
    selectComparisonCity,
    clearComparison,
  } = useCityComparison();

  const difference =
    temperatureDifference === null
      ? null
      : Math.round(Math.abs(temperatureDifference) * 10) / 10;

  return (
    <section className="panel comparison-panel">
      <div className="section-heading">
        <div className="comparison-title">
          <GitCompareArrows size={20} />

          <h2>Compare cities</h2>
        </div>

        {comparisonCity && (
          <button className="comparison-clear" onClick={clearComparison}>
            <X size={18} />
          </button>
        )}
      </div>

      <div className="comparison-controls">
        <CitySearch onSelectCity={selectComparisonCity} />
      </div>

      {availableCities.length > 0 && (
        <div className="comparison-favorites">
          <p>Compare with favorites:</p>

          <div className="comparison-city-options">
            {availableCities.map((city) => (
              <button
                key={city.id}
                className="comparison-city-options"
                onClick={() => selectComparisonCity(city)}
              >
                <MapPin /> {city.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {isSameCity && (
        <div className="comparison-warning" role="alert">
          Please select a diferent city to compare.
        </div>
      )}

      <div className="comparison-grid">
        <ComparisonWeatherCard
          city={primaryCity}
          label="Current location"
          weather={primaryWeather.weather}
          loading={primaryWeather.loading}
          error={primaryWeather.error}
          onRetry={primaryWeather.refreshWeather}
        />

        {comparisonCity && !isSameCity ? (
          <ComparisonWeatherCard
            city={comparisonCity}
            label="Current location"
            weather={comparisonWeather.weather}
            loading={comparisonWeather.loading}
            error={comparisonWeather.error}
            onRetry={comparisonWeather.refreshWeather}
          />
        ) : (
          <div className="comparison-empty">
            <GitCompareArrows size={34} />

            <h3>Select another city</h3>

            <p>Search for a city or select one from your favorites.</p>
          </div>
        )}
      </div>

      {comparisonCity && !isSameCity && difference !== null && (
        <div className="comparison-summary">
          <Thermometer size={20} />

          <p>
            {difference === 0
              ? 'Both cities have approximately the same temperature.'
              : temperatureDifference! > 0
                ? `${primaryCity.name} is ${difference}°C warmer than ${comparisonCity.name}.`
                : `${comparisonCity.name} is ${difference}°C warmer than ${primaryCity.name}.`}
          </p>
        </div>
      )}
    </section>
  );
};
export default CityComparison;
