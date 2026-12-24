import { useWeatherUnit } from '../hooks/useWeatherUnit';
import type { WeatherResponse } from '../types/type';
import { getWeatherDescription } from '../utils/weather';
import WeatherIcon from './WeatherIcon';

interface CurrentWeatherProps {
  weather: WeatherResponse;
}

const CurrentWeather = ({ weather }: CurrentWeatherProps) => {
  const { convertTemp, formatTemp, temperatureUnit } = useWeatherUnit();
  const { current } = weather;
  const isDay = current.is_day === 1;

  return (
    <section className={`hero-card ${isDay ? 'day-theme' : 'night-theme'}`}>
      <div className="hero-content">
        <p className="hero-label">Current weather</p>
      </div>

      <div className="current-temperature">
        {Math.round(convertTemp(weather.current.temperature_2m))}

        <p>°{temperatureUnit}</p>
      </div>

      <h2>{getWeatherDescription(current.weather_code)}</h2>

      <div className="temperature-range">
        <p>Feels like {formatTemp(weather.current.apparent_temperature)}</p>

        <p>High {formatTemp(weather.daily.temperature_2m_max[0])}</p>

        <p>Low {formatTemp(weather.daily.temperature_2m_min[0])}</p>
      </div>

      <div className="hero-visual">
        <WeatherIcon code={current.weather_code} isDay={isDay} size={164} />
      </div>
    </section>
  );
};
export default CurrentWeather;
