import { Droplet, Thermometer, Umbrella, Wind } from 'lucide-react';
import type { WeatherResponse } from '../types/type';
import { getCurrentHourIndex } from '../utils/forecast';
import StatCard from './StatCard';
import { formatTemperature } from '../utils/weather';

interface WeatherHighlightsProps {
  weather: WeatherResponse;
}

const WeatherHighlights = ({ weather }: WeatherHighlightsProps) => {
  const { current, hourly } = weather;

  const hourlyIndex = getCurrentHourIndex(weather);
  const rainChance = hourly.precipitation_probability[hourlyIndex];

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
        value={current.wind_speed_10m}
        unit=" km/h"
        description="Current wind condition"
      ></StatCard>

      <StatCard
        icon={Thermometer}
        label="Feels like"
        value={formatTemperature(current.apparent_temperature)}
        unit=" C"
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
