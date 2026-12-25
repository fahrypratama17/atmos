import { MapPin } from 'lucide-react';
import type { Location } from '../types/type';
import { formatDate } from '../utils/weather';
import FavoriteButton from './FavoriteButton';
import ShareCityButton from './ShareCityButton';

interface PageHeadingProps {
  location: Location;
  time?: string;
}

const PageHeading = ({ location, time }: PageHeadingProps) => {
  return (
    <section className="page-heading">
      <div>
        <div className="location-label">
          <MapPin size={17} />

          {location.country ?? 'Weather forecast'}
        </div>

        <h1>{location.name}</h1>

        <p>{time ? formatDate(time) : 'Your local weather forecast'}</p>
      </div>

      <div className='page-heading-actions'>
      <FavoriteButton />

      <ShareCityButton />
      </div>
    </section>
  );
};
export default PageHeading;
