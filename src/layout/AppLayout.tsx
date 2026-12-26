import { Outlet } from 'react-router';
import FavoriteCities from '../components/FavoriteCities';
import Header from '../components/Header';
import Navigation from '../components/Navigation';
import PageHeading from '../components/PageHeading';
import UnitSettings from '../components/UnitSettings';
import { useCityUrlSync } from '../hooks/useCityUrlSync';
import { useWeather } from '../hooks/useWeather';
import { useWeatherStore } from '../stores/weatherStore';
import Footer from '../components/Footer';

const AppLayout = () => {
  const { urlError, resolving } = useCityUrlSync();

  const location = useWeatherStore((state) => state.location);
  const setLocation = useWeatherStore((state) => state.setLocation);

  const weatherState = useWeather(location);

  const { weather, loading, refreshWeather } = weatherState;

  return (
    <div className="app">
      <Header
        onSelectCity={setLocation}
        onRefresh={refreshWeather}
        loading={loading || resolving}
      />

      <Navigation />

      <main className="dashboard">
        {resolving && <p role="status">Resolving shared city...</p>}

        {urlError && (
          <div className="url-error" role="alert">
            {urlError}
          </div>
        )}

        <PageHeading location={location} time={weather?.current.time} />

        <UnitSettings />

        <FavoriteCities />

        <Outlet context={weatherState}/>
      </main>

      <Footer />
    </div>
  );
};

export default AppLayout;
