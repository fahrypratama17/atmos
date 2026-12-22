import { create } from 'zustand';
import type { Location } from '../types/type';

interface WeatherStore {
  location: Location;
  setLocation: (location: Location) => void;
}

const Default_loc: Location = {
  id: 1642911,
  name: 'Jakarta',
  latitude: -6.2088,
  longitude: 106.8456,
  country: 'Indonesia',
};

export const useWeatherStore = create<WeatherStore>()((set) => ({
  location: Default_loc,

  setLocation: (location) => {
    set({ location });
  },
}));
