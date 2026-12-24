import { Droplet } from 'lucide-react';
import type { WeatherResponse } from '../types/type';
import { getHourlyForecast } from '../utils/forecast';
import { formatTime } from '../utils/weather';
import WeatherIcon from './WeatherIcon';
import { useWeatherUnit } from '../hooks/useWeatherUnit';

interface HourlyForecastProps {
  weather: WeatherResponse;
}

const HourlyForecast = ({ weather }: HourlyForecastProps) => {
  const hourlyForecast = getHourlyForecast(weather);
  const { formatTemp } = useWeatherUnit();

  return (
    <section className="panel hourly-panel">
      <div className="section-heading">
        <h2>Hourly forecast</h2>

        <span>Next 12 hours</span>
      </div>

      <div className="hourly-grid">
        {hourlyForecast.map((hour, index) => (
          <div
            key={hour.time}
            className={`hourly-item ${index === 0 ? 'active-hour' : ''}`}
          >
            <span>{index === 0 ? 'Now' : formatTime(hour.time)}</span>

            <WeatherIcon code={hour.code} isDay={hour.isDay} size={27} />

            <strong>{formatTemp(hour.temperature)}</strong>

            <small>
              <Droplet size={12} /> {hour.rain ?? '-'}
            </small>
          </div>
        ))}
      </div>
    </section>
  );
};
export default HourlyForecast;
