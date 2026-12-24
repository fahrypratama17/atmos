import {
  AlertCircle,
  Droplets,
  LoaderCircle,
  MapPin,
  Thermometer,
  Wind,
} from 'lucide-react';
import type { Location, WeatherResponse } from '../types/type';
import WeatherIcon from './WeatherIcon';
import { formatTemperature, getWeatherDescription } from '../utils/weather';
import { useWeatherUnit } from '../hooks/useWeatherUnit';

interface ComparisonWeatherCardProps {
  city: Location;
  label: string;
  weather: WeatherResponse | null;
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const ComparisonWeatherCard = ({
  city,
  label,
  weather,
  loading,
  error,
  onRetry,
}: ComparisonWeatherCardProps) => {
  const { formatTemp, formatWind } = useWeatherUnit();

  return (
    <article className="comparison-card">
      <div className="comparison-card-heading">
        <p>{label}</p>

        <h3>{city.name}</h3>

        <small>
          <MapPin size={13} />
          {city.country}
        </small>
      </div>

      {loading && (
        <div className="comparison-status">
          <LoaderCircle size={28} className="spin" />

          <p>Loading weather...</p>
        </div>
      )}

      {error && !weather && (
        <div className="comparison-status">
          <AlertCircle size={28} />

          <p>{error}</p>

          <button className="primary-button" onClick={onRetry}>
            Try again
          </button>
        </div>
      )}

      {weather && (
        <>
          {error && (
            <small role="alert">Unable to refresh. Showing cached data.</small>
          )}

          <div className="comparison-current">
            <WeatherIcon
              code={weather.current.weather_code}
              isDay={weather.current.is_day === 1}
              size={66}
            />

            <strong>
              {formatTemp(weather.current.temperature_2m)}
            </strong>

            <p>{getWeatherDescription(weather.current.weather_code)}</p>
          </div>

          <div className="comparison-stats">
            <div className="comparison-stat">
              <p>
                <Droplets size={17} /> Humidity
              </p>

              <strong>{weather.current.relative_humidity_2m}%</strong>
            </div>

            <div className="comparison-stat">
              <p>
                <Wind size={17} /> Wind Speed
              </p>

              <strong>{formatWind(weather.current.wind_speed_10m)}</strong>
            </div>

            <div className="comparison-stat">
              <p>
                <Thermometer size={17} /> Feels like
              </p>

              <strong>
                {formatTemp(weather.current.apparent_temperature)}
              </strong>
            </div>

            <div className="comparison-stat">
              <p>Highest temperature</p>

              <strong>
                {formatTemperature(weather.daily.temperature_2m_max[0])}
              </strong>
            </div>

            <div className="comparison-stat">
              <p>Lowest temperature</p>

              <strong>
                {formatTemperature(weather.daily.temperature_2m_min[0])}
              </strong>
            </div>
          </div>
        </>
      )}
    </article>
  );
};
export default ComparisonWeatherCard;
