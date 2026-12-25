import { LoaderCircle, MapIcon, MapPin } from 'lucide-react';
import { useWeatherMap } from '../hooks/useWeatherMap';
import { useWeatherUnit } from '../hooks/useWeatherUnit';
import type { WeatherResponse } from '../types/type';
import { CircleMarker, MapContainer, TileLayer } from 'react-leaflet';
import MapController from './MapController';
import { Tooltip } from 'react-leaflet';
import WeatherIcon from './WeatherIcon';

interface WeatherMapProps {
  weather: WeatherResponse | null;
  loading: boolean;
  error: string | null;
}

const WeatherMap = ({ weather, loading, error }: WeatherMapProps) => {
  const { location, favorites, selectMapLocation, selectFavoriteCity } =
    useWeatherMap();

  const { formatTemp } = useWeatherUnit();

  const isSelectedFavorite = favorites.some((city) => city.id === location.id);

  return (
    <section className="panel weather-map-panel">
      <div className="section-heading">
        <div className="weather-map-title">
          <MapIcon size={20} />

          <h2>Weather map</h2>
        </div>
      </div>

      <p className="weather-map-description">
        Click anywhere on the map to explore local weather conditions.
      </p>

      <MapContainer
        center={[location.latitude, location.longitude]}
        zoom={7}
        scrollWheelZoom={false}
        className="weather-map"
      >
        <TileLayer
          attribution={
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          }
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
          maxZoom={19}
        />

        <MapController
          location={location}
          onSelectLocation={selectMapLocation}
        />

        {favorites.map((city) => {
          const isActive = city.id === location.id;

          return (
            <CircleMarker
              key={city.id}
              center={[city.latitude, city.longitude]}
              radius={isActive ? 11 : 8}
              bubblingMouseEvents={false}
              pathOptions={{
                color: isActive ? '#60a5fa' : '#fbbf24',

                fillColor: isActive ? '#60a5fa' : '#fbbf24',

                fillOpacity: 0.9,
                weight: 3,
              }}
              eventHandlers={{
                click: () => selectFavoriteCity(city),
              }}
            >
              <Tooltip direction="top">
                {city.name}

                {isActive ? ' — Selected' : ' — Favorite'}
              </Tooltip>
            </CircleMarker>
          );
        })}

        {!isSelectedFavorite && (
          <CircleMarker
            center={[location.latitude, location.longitude]}
            radius={11}
            bubblingMouseEvents={false}
            pathOptions={{
              color: '#ffffff',
              fillColor: '#60a5fa',
              fillOpacity: 1,
              weight: 3,
            }}
          >
            <Tooltip direction="top">{location.name}</Tooltip>
          </CircleMarker>
        )}
      </MapContainer>

      <div className="weather-map-legend">
        <div className="map-legend-item">
          <span className="map-dot selected-dot" />
          Selected location
        </div>

        <div className="map-legend-item">
          <span className="map-dot favorite-dot" />
          Favorite city
        </div>
      </div>

      <div className="map-weather-summary">
        <div className="map-summary-location">
          <MapPin size={22} />

          <div>
            <span>Selected location</span>

            <h3>{location.name}</h3>

            <small>
              {location.latitude.toFixed(2)}
              {', '}
              {location.longitude.toFixed(2)}
            </small>
          </div>
        </div>

        {loading && <LoaderCircle size={26} className="spin" />}

        {!loading && !weather && error && (
          <span role="alert">Weather unavailable</span>
        )}

        {weather && (
          <div className="map-summary-weather">
            <WeatherIcon
              code={weather.current.weather_code}
              isDay={weather.current.is_day === 1}
              size={40}
            />

            <strong>{formatTemp(weather.current.temperature_2m)}</strong>
          </div>
        )}
      </div>
    </section>
  );
};

export default WeatherMap;
