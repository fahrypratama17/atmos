import { ChartNoAxesCombined } from 'lucide-react';
import { useHourlyChart } from '../hooks/useHourlyChart';
import type { ChartRange, WeatherResponse } from '../types/type';
import {
  Bar,
  CartesianGrid,
  ComposedChart,
  Legend,
  Line,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { formatChartTime, formatChartTooltip } from '../utils/chart';

interface HourlyWeatherChartProps {
  weather: WeatherResponse;
}

const Chart_Range: ChartRange[] = [12, 24, 48];

const HourlyWeatherChart = ({ weather }: HourlyWeatherChartProps) => {
  const { range, setRange, chartData, temperatureUnit } =
    useHourlyChart(weather);

  return (
    <section className="panel weather-chart-panel">
      <div className="weather-chart-heading">
        <div className="weather-chart-title">
          <ChartNoAxesCombined size={22} />

          <div>
            <h2>Hourly weather trends</h2>

            <p>Temperature & precipitation probability</p>
          </div>
        </div>

        <div className="chart-range">
          {Chart_Range.map((hours) => (
            <button
              key={hours}
              className={`chart-range-button ${range === hours ? 'selected-range' : ''}`}
              onClick={() => setRange(hours)}
            >
              {hours}H
            </button>
          ))}
        </div>
      </div>

      {chartData.length > 0 ? (
        <div className="weather-chart">
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart
              data={chartData}
              margin={{ top: 15, right: 5, bottom: 5, left: 5 }}
            >
              <CartesianGrid
                stroke="#243044"
                strokeDasharray="4 4"
                vertical={false}
              />
              <XAxis
                dataKey="time"
                tickFormatter={formatChartTime}
                tick={{ fill: '#8e9db5', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
                tickMargin={12}
                minTickGap={22}
              />
              <YAxis
                yAxisId="temperature"
                orientation="left"
                domain={['dataMin - 2', 'dataMax + 2']}
                unit={`°${temperatureUnit}`}
                width={44}
                tick={{ fill: '#fbbf24', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <YAxis
                yAxisId="rain"
                orientation="right"
                domain={[0, 100]}
                unit="%"
                width={44}
                tick={{ fill: '#8bb8ff', fontSize: 11 }}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                labelFormatter={(label) => formatChartTooltip(String(label))}
                contentStyle={{
                  background: '#131d2e',
                  border: '1px solid #34445c',
                  borderRadius: '10px',
                  fontSize: '12px',
                  color: '#e9edf5',
                }}
                labelStyle={{
                  color: '#e9edf5',
                  marginBottom: '8px',
                }}
                cursor={{
                  fill: '#ffffff08',
                }}
              />
              <Legend
                iconType="circle"
                wrapperStyle={{
                  fontSize: '12px',
                  paddingTop: '16px',
                }}
              />
              <Bar
                yAxisId="rain"
                dataKey="rainChance"
                name="Chance of rain"
                unit="%"
                fill="#4c87db"
                fillOpacity={0.55}
                radius={[4, 4, 0, 0]}
                maxBarSize={28}
              />
              <Line
                yAxisId="temperature"
                dataKey="temperature"
                name="Temperature"
                unit={`°${temperatureUnit}`}
                type="linear"
                stroke="#fbbf24"
                strokeWidth={2.5}
                dot={false}
                activeDot={{
                  r: 5,
                  stroke: '#131d2e',
                  strokeWidth: 2,
                }}
                connectNulls={false}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>
      ) : (
        <div className="chart-empty">No hourly forcast data available.</div>
      )}

      <div className="chart-footer">
        <p>Hourly forecast · {chartData.length} hours</p>

        <p>Local time: {weather.timezone}</p>
      </div>
    </section>
  );
};
export default HourlyWeatherChart;
