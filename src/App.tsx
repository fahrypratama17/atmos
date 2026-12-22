import { useState } from 'react';
import type { Location } from './types/type';
import { useWeather } from './hooks/useWeather';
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

const Default_loc: Location = {
  id: 1642911,
  name: 'Jakarta',
  latitude: -6.2088,
  longitude: 106.8456,
  country: 'Indonesia',
};

const App = () => {
  const [location, setLocation] = useState<Location>(Default_loc);
  const { weather, loading, error, refreshWeather } = useWeather(location);

  return (
    <div className="app">
      <Header
        onSelectCity={setLocation}
        onRefresh={refreshWeather}
        loading={loading}
      />

      <main className="dashboard">
        <PageHeading location={location} time={weather?.current.time} />

        <WeatherStatus
          loading={loading}
          error={error}
          onRetry={refreshWeather}
        />

        {!loading && !error && weather && (
          <>
            <CurrentWeather weather={weather} />

            <WeatherHighlights weather={weather} />

            <HourlyForecast weather={weather} />

            <div className="bottom-grid">
              <DailyForecast weather={weather} />
              <SunDayLight weather={weather} />
            </div>
          </>
        )}
      </main>

      <Footer />
    </div>
  );
};
export default App;
