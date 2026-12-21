import { Sunrise, Sunset } from 'lucide-react';
import type { WeatherResponse } from '../types/type';
import { formatTime } from '../utils/weather';

interface SunDayLightProps {
  weather: WeatherResponse;
}

const SunDayLight = ({ weather }: SunDayLightProps) => {
  const { daily, timezone } = weather;

  return (
    <section className="panel sun-panel">
      <div className="section-heading">
        <h2>Sun & Daylight</h2>
      </div>

      <div className="sun-details">
        <div className="sun-item">
          <Sunrise size={29} />

          <div>
            <span>Sunrise</span>

            <strong>{formatTime(daily.sunrise[0])}</strong>
          </div>
        </div>

        <div className="sun-arc">
          <div className="sun-horizon" />
        </div>

        <div className="sun-item">
          <Sunset size={29} />

          <div>
            <span>Sunset</span>

            <strong>{formatTime(daily.sunset[0])}</strong>
          </div>
        </div>
      </div>

      <div className="timezone">
        <span>Local timezone</span>

        <strong>{timezone}</strong>
      </div>
    </section>
  );
};
export default SunDayLight;
