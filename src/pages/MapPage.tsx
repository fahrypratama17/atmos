import WeatherMap from '../components/WeatherMap';
import { useWeatherPage } from '../hooks/useWeatherPage';

const MapPage = () => {
  const { weather, loading, error } = useWeatherPage();

  return <WeatherMap weather={weather} loading={loading} error={error} />;
};

export default MapPage;
