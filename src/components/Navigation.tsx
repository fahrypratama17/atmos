import { NavLink } from 'react-router';
import { useWeatherStore } from '../stores/weatherStore';
import { buildPagePath } from '../utils/cityRoute';
import { GitCompareArrows, LayoutDashboard, Map } from 'lucide-react';

const Navigation = () => {
  const location = useWeatherStore((state) => state.location);

  return (
    <nav className="navigation">
      <NavLink
        to={buildPagePath('dashboard', location)}
        end
        className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}
      >
        <LayoutDashboard size={18} />
        <p>Dashboard</p>
      </NavLink>

      <NavLink
        to={buildPagePath('map', location)}
        end
        className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}
      >
        <Map size={18} />
        <p>Weather Map</p>
      </NavLink>

      <NavLink
        to={buildPagePath('compare', location)}
        end
        className={({ isActive }) => `nav-link ${isActive ? 'active-nav' : ''}`}
      >
        <GitCompareArrows size={18} />
        <p>Compare cities</p>
      </NavLink>
    </nav>
  );
};

export default Navigation;
