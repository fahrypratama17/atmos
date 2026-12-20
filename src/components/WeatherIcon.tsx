import type { WeatherIconProps } from '../types/type';
import { getWeatherIcon } from '../utils/weather';

const WeatherIcon = ({
  code,
  isDay = true,
  size = 32,
  className,
}: WeatherIconProps) => {
  const Icon = getWeatherIcon(code, isDay);

  return <Icon size={size} strokeWidth={1.5} className={className}></Icon>;
};
export default WeatherIcon;
