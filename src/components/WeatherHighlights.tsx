import { Droplet, Thermometer, Umbrella, Wind } from 'lucide-react';
import type { WeatherResponse } from '../types/type';
import { getCurrentHourIndex } from '../utils/forecast';
import StatCard from './StatCard';
import { useWeatherUnit } from '../hooks/useWeatherUnit';

interface WeatherHighlightsProps {
  weather: WeatherResponse;
}

const WeatherHighlights = ({ weather }: WeatherHighlightsProps) => {
  const { current, hourly } = weather;

  const hourlyIndex = getCurrentHourIndex(weather);
  const rainChance = hourly.precipitation_probability[hourlyIndex];

  const { convertWind, convertTemp, windUnit, temperatureUnit } =
    useWeatherUnit();

  return (
    <section className="highlights">
      <StatCard
        icon={Droplet}
        label="Humidity"
        value={current.relative_humidity_2m}
        unit=" %"
        progress={current.relative_humidity_2m}
      ></StatCard>

      <StatCard
        icon={Wind}
        label="Wind Speed"
        value={convertWind(weather.current.wind_speed_10m).toFixed(1)}
        unit={` ${windUnit}`}
        description="Current wind conditions"
      ></StatCard>

      <StatCard
        icon={Thermometer}
        label="Feels like"
        value={Math.round(convertTemp(weather.current.apparent_temperature))}
        unit={` °${temperatureUnit}`}
        description="Apparent temperature"
      ></StatCard>

      <StatCard
        icon={Umbrella}
        label="Chance of rain"
        value={rainChance ?? '-'}
        unit=" %"
        description="Current forecast hour"
      ></StatCard>
    </section>
  );
};
export default WeatherHighlights;
