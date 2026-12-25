import { useWeather } from './hooks/useWeather';
import { useWeatherStore } from './stores/weatherStore';
import Header from './components/Header';
import PageHeading from './components/PageHeading';
import Footer from './components/Footer';
import WeatherStatus from './components/WeatherStatus';
import CurrentWeather from './components/CurrentWeather';
import WeatherHighlights from './components/WeatherHighlights';
import HourlyForecast from './components/HourlyForecast';
import DailyForecast from './components/DailyForecast';
import SunDayLight from './components/SunDayLight';
import './App.css';
import FavoriteCities from './components/FavoriteCities';
import CityComparison from './components/CityComparison';
import HourlyWeatherChart from './components/HourlyWeatherChart';
import RainOutlook from './components/RainOutlook';
import UnitSettings from './components/UnitSettings';
import { useCityUrlSync } from './hooks/useCityUrlSync';
import WeatherMap from './components/WeatherMap';

const App = () => {
  const { urlError } = useCityUrlSync();
  const location = useWeatherStore((state) => state.location);
  const setLocation = useWeatherStore((state) => state.setLocation);
  const { weather, loading, error, refreshWeather } = useWeather(location);

  return (
    <div className="app">
      <Header
        onSelectCity={setLocation}
        onRefresh={refreshWeather}
        loading={loading}
      />

      <main className="dashboard">
        {urlError && (
          <div className="url-error" role="alert">
            {urlError}
          </div>
        )}

        <PageHeading location={location} time={weather?.current.time} />

        <UnitSettings />

        <FavoriteCities />

        <WeatherMap weather={weather} loading={loading} error={error} />

        <WeatherStatus
          loading={loading}
          error={error}
          onRetry={refreshWeather}
        />

        {!loading && !error && weather && (
          <>
            <CurrentWeather weather={weather} />

            <RainOutlook weather={weather} />

            <WeatherHighlights weather={weather} />

            <HourlyForecast weather={weather} />

            <HourlyWeatherChart weather={weather} />

            <div className="bottom-grid">
              <DailyForecast weather={weather} />
              <SunDayLight weather={weather} />
            </div>
          </>
        )}

        <CityComparison />
      </main>

      <Footer />
    </div>
  );
};
export default App;
