import { AlertCircle, Check, Share2 } from 'lucide-react';
import { useShareCity } from '../hooks/useShareCity';

const ShareCityButton = () => {
  const { shareCity, shareUrl, canShare, status } = useShareCity();

  if (!canShare) {
    return null;
  }

  const isCopied = status === 'success';

  return (
    <div className="share-city-control">
      <button
        type="button"
        className={`share-city-button ${isCopied ? 'share-success' : ''}`}
        onClick={shareCity}
      >
        {isCopied ? <Check size={18} /> : <Share2 size={18} />}

        <p>{isCopied ? 'Link copied!' : 'Share city'}</p>
      </button>

      {status === 'error' && shareUrl && (
        <p className="share-error" role="alert">
          <AlertCircle size={15} />

          <div>
            <p>Unable to copy. Copy the URL from your address bar instead.</p>

            <input
              type="text"
              value={shareUrl}
              readOnly
              onFocus={(event) => {
                event.currentTarget.select();
              }}
            />
          </div>
        </p>
      )}
    </div>
  );
};

export default ShareCityButton;
