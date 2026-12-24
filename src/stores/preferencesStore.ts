import { create } from 'zustand';
import type {
  Preferences,
  TemperatureUnit,
  WindUnit,
} from '../schemas/PreferencesSchema';
import { createJSONStorage, persist } from 'zustand/middleware';
import { PreferenceSchema } from '../schemas/PreferencesSchema';

interface PreferencesStore extends Preferences {
  setTemperatureUnit: (unit: TemperatureUnit) => void;
  setWindUnit: (unit: WindUnit) => void;
}

export const usePreferencesStore = create<PreferencesStore>()(
  persist(
    (set) => ({
      temperatureUnit: 'C',
      windUnit: 'km/h',

      setTemperatureUnit: (unit) => {
        set({ temperatureUnit: unit });
      },

      setWindUnit: (unit) => {
        set({ windUnit: unit });
      },
    }),

    {
      name: 'atmos-preferences',

      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({
        temperatureUnit: state.temperatureUnit,
        windUnit: state.windUnit,
      }),

      merge: (persistedState, currentState) => {
        const result = PreferenceSchema.safeParse(persistedState);

        if (!result.success) {
          return currentState;
        }

        return {
          ...currentState,
          ...result.data,
        };
      },
    },
  ),
);
