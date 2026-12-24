import { CloudRain, CloudSun, Droplets, Umbrella } from 'lucide-react';
import type { WeatherResponse } from '../types/type';
import { getRainOutlook } from '../utils/rain';
import { formatTime } from '../utils/weather';

interface RainOutlookProps {
  weather: WeatherResponse;
}

const Rain_Config = {
  low: {
    icon: CloudSun,
    title: 'Low chance of rain',
  },

  moderate: {
    icon: CloudRain,
    title: 'Rain possible in the next 3 hours',
  },

  high: {
    icon: Umbrella,
    title: 'Rain likely in the next 3 hours',
  },
};

const RainOutlook = ({ weather }: RainOutlookProps) => {
  const outlook = getRainOutlook(weather);
  if (!outlook) return null;

  const { hours, maxProbability, peakTime, risk } = outlook;
  const config = Rain_Config[risk];
  const Icon = config.icon;

  return (
    <section className={`rain-outlook rain-outlook--${risk}`}>
      <div className="rain-outlook-heading">
        <div className="rain-outlook-icon">
          <Icon size={28} strokeWidth={1.7} />

          <div>
            <h2>{config.title}</h2>

            <p>
              Highest hourly chance: {maxProbability}% · Forecast until{' '}
              {formatTime(peakTime)}
            </p>
          </div>
        </div>

        <div className="rain-outlook-grid">
          {hours.map((hour) => (
            <div key={hour.time} className="rain-hour">
              <p title={hour.time}>Until {formatTime(hour.time)}</p>

              <Droplets size={20} />

              <strong>{hour.probability}%</strong>

              <div className="rain-progress" role="progressbar">
                <div
                  className="rain-progress-fill"
                  style={{ width: `${hour.probability}` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default RainOutlook;
