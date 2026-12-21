import { AlertCircle, LoaderCircle } from 'lucide-react';

interface WeatherStatusProps {
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const WeatherStatus = ({ loading, error, onRetry }: WeatherStatusProps) => {
  if (loading) {
    return (
      <div className="status-panel" role="status">
        <LoaderCircle size={36} className="spin" />

        <h2>Loading weather</h2>

        <p>Getting the latest forecast...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="status-panel" role="alert">
        <AlertCircle size={36} />

        <h2>Unable to load weather</h2>

        <p>{error}</p>

        <button className="primary-button" onClick={onRetry}>
          Try again
        </button>
      </div>
    );
  }

  return null;
};

export default WeatherStatus;
