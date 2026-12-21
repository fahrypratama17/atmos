import type { WeatherResponse } from '../types/type';
import { formatTemperature, getWeatherDescription } from '../utils/weather';
import WeatherIcon from './WeatherIcon';

interface CurrentWeatherProps {
  weather: WeatherResponse;
}

const CurrentWeather = ({ weather }: CurrentWeatherProps) => {
  const { current, daily } = weather;
  const isDay = current.is_day === 1;

  return (
    <section className={`hero-card ${isDay ? 'day-theme' : 'night-theme'}`}>
      <div className="hero-content">
        <span className="hero-label">Current weather</span>
      </div>

      <div className="current-temperature">
        {formatTemperature(current.temperature_2m)}

        <span>C</span>
      </div>

      <h2>{getWeatherDescription(current.weather_code)}</h2>

      <p>Feels like {formatTemperature(current.apparent_temperature)}</p>

      <div className="temperature-range">
        <span>High {formatTemperature(daily.temperature_2m_max[0])}</span>

        <span>Low {formatTemperature(daily.temperature_2m_min[0])}</span>
      </div>

      <div className="hero-visual">
        <WeatherIcon code={current.weather_code} isDay={isDay} size={164} />
      </div>
    </section>
  );
};
export default CurrentWeather;
