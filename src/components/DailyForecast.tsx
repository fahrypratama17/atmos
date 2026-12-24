import { Droplet } from 'lucide-react';
import type { WeatherResponse } from '../types/type';
import {
  formatDate,
  getWeatherDescription,
} from '../utils/weather';
import WeatherIcon from './WeatherIcon';
import { useWeatherUnit } from '../hooks/useWeatherUnit';

interface DailyForecastProps {
  weather: WeatherResponse;
}

const DailyForecast = ({ weather }: DailyForecastProps) => {
  const { daily } = weather;
  const { formatTemp } = useWeatherUnit();

  return (
    <section className="panel daily-panel">
      <div className="section-heading">
        <h2>7-day forecast</h2>
      </div>

      <div className="daily-list">
        {daily.time.map((date, index) => (
          <div className="daily-row" key={date}>
            <span className="day-name">
              {index === 0 ? 'Today' : formatDate(date)}
            </span>

            <WeatherIcon code={daily.weather_code[index]} size={25} />

            <span className="daily-condition">
              {getWeatherDescription(daily.weather_code[index])}
            </span>

            <span className="daily-rain">
              <Droplet size={14} />
              {daily.precipitation_probability_max[index]}%
            </span>

            <div className="daily-temperature">
              <span>{formatTemp(weather.daily.temperature_2m_min[index])}</span>

              <strong>
                {formatTemp(weather.daily.temperature_2m_max[index])}
              </strong>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default DailyForecast;
