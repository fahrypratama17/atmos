import { create } from 'zustand';
import type { Location } from '../types/type';
import { createJSONStorage, persist } from 'zustand/middleware';
import { PersistedWeatherSchema } from '../schemas/weatherSchema';

interface WeatherStore {
  location: Location;
  favorites: Location[];

  setLocation: (location: Location) => void;
  toggleFavorite: (city: Location) => void;
  removeFavorite: (cityId: number) => void;
}

const Default_loc: Location = {
  id: 1642911,
  name: 'Jakarta',
  latitude: -6.2088,
  longitude: 106.8456,
  country: 'Indonesia',
};

export const useWeatherStore = create<WeatherStore>()(
  persist(
    (set) => ({
      location: Default_loc,

      favorites: [],

      setLocation: (location) => {
        set({ location });
      },

      toggleFavorite: (city) => {
        set((state) => {
          const exists = state.favorites.some(
            (favorite) => favorite.id === city.id,
          );

          return {
            favorites: exists
              ? state.favorites.filter((favorite) => favorite.id !== city.id)
              : [...state.favorites, city],
          };
        });
      },

      removeFavorite: (cityId) => {
        set((state) => ({
          favorites: state.favorites.filter((city) => city.id !== cityId),
        }));
      },
    }),

    {
      name: 'atmos-weather-storage',

      storage: createJSONStorage(() => localStorage),

      partialize: (state) => ({
        location: state.location,
        favorites: state.favorites,
      }),

      merge: (persistedState, currentState) => {
        const result = PersistedWeatherSchema.safeParse(persistedState);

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
