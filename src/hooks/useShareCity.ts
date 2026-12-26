import { useState } from 'react';
import { useWeatherStore } from '../stores/weatherStore';
import { isNamedCity } from '../const/location';
import { useLocation } from 'react-router';
import { buildPagePath, getRoutePage } from '../utils/cityRoute';

type ShareStatus = 'idle' | 'success' | 'error';

export function useShareCity() {
  const location = useWeatherStore((state) => state.location);

  const routerLocation = useLocation();

  const [feedback, setFeedback] = useState<{
    url: string;
    status: ShareStatus;
  } | null>(null);

  const page = getRoutePage(routerLocation.pathname);

  const params = new URLSearchParams(routerLocation.search);

  const canShare = isNamedCity(location.id);

  const shareUrl = canShare
    ? new URL(
        buildPagePath(page, location, params.get('compare')),
        window.location.origin,
      ).toString()
    : null;

  const status = feedback?.status === shareUrl ? feedback.status : 'idle';

  async function shareCity() {
    if (!shareUrl) return;

    try {
      await navigator.clipboard.writeText(shareUrl);

      setFeedback({
        url: shareUrl,
        status: 'success',
      });
    } catch {
      setFeedback({
        url: shareUrl,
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
