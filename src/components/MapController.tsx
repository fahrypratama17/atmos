import { useEffect } from 'react';
import { useMap, useMapEvents } from 'react-leaflet';
import type { Location } from '../types/type';

interface MapControllerProps {
  location: Location;

  onSelectLocation: (latitude: number, longitude: number) => void;
}

const MapController = ({ location, onSelectLocation }: MapControllerProps) => {
  const map = useMap();

  const { latitude, longitude } = location;

  useMapEvents({
    click(event) {
      const { lat, lng } = event.latlng.wrap();

      onSelectLocation(lat, lng);
    },
  });

  useEffect(() => {
    map.panTo([latitude, longitude], { animate: true });
  }, [map, latitude, longitude]);

  return null;
};

export default MapController;