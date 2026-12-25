import { useState } from 'react';
import { useWeatherStore } from '../stores/weatherStore';
import { isNamedCity } from '../const/location';
import { buildCityUrl } from '../utils/cityUrl';

type ShareStatus = 'idle' | 'success' | 'error';

export function useShareCity() {
  const location = useWeatherStore((state) => state.location);

  const [feedback, setFeedback] = useState<{
    cityId: number;
    status: ShareStatus;
  } | null>(null);

  const status = feedback?.cityId === location.id ? feedback.status : 'idle';

  const canShare = isNamedCity(location.id);

  const shareUrl = canShare ? buildCityUrl(location).toString() : null;

  async function shareCity() {
    if (!shareUrl) {
      return;
    }

    try {
      await navigator.clipboard.writeText(shareUrl);

      setFeedback({
        cityId: location.id,
        status: 'success',
      });
    } catch {
      setFeedback({
        cityId: location.id,
        status: 'error',
      });
    }
  }

  return {
    shareCity,
    shareUrl,
    canShare,
    status,
  };
}
