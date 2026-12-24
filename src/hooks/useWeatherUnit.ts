import { usePreferencesStore } from '../stores/preferencesStore';
import {
  convertTemperature,
  convertTemperatureDifference,
  convertWindSpeed,
  dataTemperatures,
  formatWindSpeed,
} from '../utils/units';

export function useWeatherUnit() {
  const temperatureUnit = usePreferencesStore((state) => state.temperatureUnit);

  const windUnit = usePreferencesStore((state) => state.windUnit);

  return {
    temperatureUnit,
    windUnit,

    formatTemp: (value: number) => dataTemperatures(value, temperatureUnit),
    formatWind: (value: number) => formatWindSpeed(value, windUnit),
    convertTemp: (value: number) => convertTemperature(value, temperatureUnit),
    convertWind: (value: number) => convertWindSpeed(value, windUnit),
    convertTempDifference: (value: number) =>
      convertTemperatureDifference(value, temperatureUnit),
  };
}
