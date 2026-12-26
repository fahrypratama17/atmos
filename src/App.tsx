import { Route, Routes } from 'react-router';
import './App.css';
import AppLayout from './layout/AppLayout';
import DashboardPage from './pages/DashboardPage';
import MapPage from './pages/MapPage';
import ComparePage from './pages/ComparePage';
import NotFoundPage from './pages/NotFoundPage';

const App = () => {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<DashboardPage />} />

        <Route path="city/:city" element={<DashboardPage />} />

        <Route path="map" element={<MapPage />} />

        <Route path="compare" element={<ComparePage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
};
export default App;
