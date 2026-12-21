import { CloudSun, RefreshCw } from 'lucide-react';
import type { Location } from '../types/type';
import CitySearch from './CitySearch';

interface HeaderProps {
  onSelectCity: (city: Location) => void;
  onRefresh: () => void;
  loading: boolean;
}

const Header = ({ onSelectCity, onRefresh, loading }: HeaderProps) => {
  return (
    <header className="header">
      <div className="brand">
        <div className="brand-icon">
          <CloudSun size={25} />
        </div>

        <span>ATMOS</span>
      </div>

      <CitySearch onSelectCity={onSelectCity} />

      <button
        className="icon-button refresh-button"
        onClick={onRefresh}
        disabled={loading}
        title="Refresh weather"
      >
        <RefreshCw size={20} className={loading ? 'spin' : ''} />
      </button>
    </header>
  );
};
export default Header;
