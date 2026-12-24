import { useState } from 'react';
import type { ChartRange, WeatherResponse } from '../types/type';
import { getHourlyChartData } from '../utils/chart';
import { usePreferencesStore } from '../stores/preferencesStore';
import { convertTemperature } from '../utils/units';

export function useHourlyChart(weather: WeatherResponse) {
  const [range, setRange] = useState<ChartRange>(24);

  const temperatureUnit = usePreferencesStore((state) => state.temperatureUnit);

  const chartData = getHourlyChartData(weather, range).map((item) => ({
    ...item,

    temperature:
      item.temperature === null
        ? null
        : Number(
            convertTemperature(item.temperature, temperatureUnit).toFixed(1),
          ),
  }));

  return {
    range,
    setRange,
    chartData,
    temperatureUnit
  };
}
