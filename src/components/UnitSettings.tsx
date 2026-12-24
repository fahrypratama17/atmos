import { Thermometer, Wind } from 'lucide-react';
import type { TemperatureUnit, WindUnit } from '../schemas/PreferencesSchema';
import { usePreferencesStore } from '../stores/preferencesStore';

const Temperature_Options: TemperatureUnit[] = ['C', 'F'];
const Wind_Options: WindUnit[] = ['km/h', 'mph'];

const UnitSettings = () => {
  const temperatureUnit = usePreferencesStore((state) => state.temperatureUnit);
  const windUnit = usePreferencesStore((state) => state.windUnit);
  const setTemperatureUnit = usePreferencesStore(
    (state) => state.setTemperatureUnit,
  );
  const setWindUnit = usePreferencesStore((state) => state.setWindUnit);

  return (
    <div className="unit-settings">
      <div className="unit-setting">
        <div className="unit-label">
          <Thermometer size={16} />

          <p>Temperature</p>
        </div>

        <div className="unit-options" role="group">
          {Temperature_Options.map((unit) => (
            <button
              key={unit}
              type="button"
              className={`unit-button ${temperatureUnit === unit ? 'active-unit' : ''}`}
              onClick={() => setTemperatureUnit(unit)}
            >
              °{unit}
            </button>
          ))}
        </div>
      </div>

      <div className="unit-setting">
        <div className="unit-label">
          <Wind size={16} />

          <p>Wind speed</p>
        </div>

        <div className="unit-options" role="group">
          {Wind_Options.map((unit) => (
            <button
              key={unit}
              type="button"
              className={`unit-button ${windUnit === unit ? 'active-unit' : ''}`}
              onClick={() => setWindUnit(unit)}
            >
              {unit}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UnitSettings;
