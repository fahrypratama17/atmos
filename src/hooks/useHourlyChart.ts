import { useState } from 'react';
import type { ChartRange, WeatherResponse } from '../types/type';
import { getHourlyChartData } from '../utils/chart';

export function useHourlyChart(weather: WeatherResponse) {
  const [range, setRange] = useState<ChartRange>(24);

  const chartData = getHourlyChartData(weather, range);

  return {
    range,
    setRange,
    chartData,
  };
}
