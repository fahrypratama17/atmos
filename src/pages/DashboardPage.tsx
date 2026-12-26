import CurrentWeather from '../components/CurrentWeather';
import DailyForecast from '../components/DailyForecast';
import HourlyForecast from '../components/HourlyForecast';
import HourlyWeatherChart from '../components/HourlyWeatherChart';
import RainOutlook from '../components/RainOutlook';
import SunDayLight from '../components/SunDayLight';
import WeatherHighlights from '../components/WeatherHighlights';
import WeatherStatus from '../components/WeatherStatus';
import { useWeatherPage } from '../hooks/useWeatherPage';

const DashboardPage = () => {
  const { weather, loading, error, refreshWeather } = useWeatherPage();

  return (
    <>
      <WeatherStatus loading={loading} error={error} onRetry={refreshWeather} />

      {weather && (
        <>
          <CurrentWeather weather={weather} />

          <RainOutlook weather={weather} />

          <WeatherHighlights weather={weather} />

          <HourlyForecast weather={weather} />

          <HourlyWeatherChart weather={weather} />

          <div className="bottom=grid">
            <DailyForecast weather={weather} />

            <SunDayLight weather={weather} />
          </div>
        </>
      )}
    </>
  );
};

export default DashboardPage;
