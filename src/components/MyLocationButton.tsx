import { LocateFixed, LoaderCircle, AlertCircle, X } from 'lucide-react';
import { useGeolocation } from '../hooks/useGeolocation';

const MyLocationButton = () => {
  const { locating, locationError, requestLocation, clearLocationError } =
    useGeolocation();

  return (
    <div className="location-control">
      <button
        className="icon-button location-button"
        onClick={requestLocation}
        disabled={locating}
        title="Use my location"
        type="button"
      >
        {locating ? (
          <LoaderCircle size={19} className="spin" />
        ) : (
          <LocateFixed size={19} />
        )}

        <p>{locating ? 'Locating...' : 'Use my location'}</p>
      </button>

      {locationError && (
        <div className="location-error" role="alert">
          <AlertCircle size={17} />

          <p>{locationError}</p>

          <button
            className="location-error-close"
            onClick={clearLocationError}
            type="button"
          >
            <X size={15} />
          </button>
        </div>
      )}
    </div>
  );
};

export default MyLocationButton;
