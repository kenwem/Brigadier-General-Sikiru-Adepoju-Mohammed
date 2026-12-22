import { useEffect, useState } from 'react';
import { IDLE_TIMEOUT_MS, LAST_ACTIVITY_KEY } from '../constants/siteConfig';

export function useIdleTimeout(active: boolean, onExpire: () => void) {
  const [remainingMs, setRemainingMs] = useState<number>(IDLE_TIMEOUT_MS);

  useEffect(() => {
    if (!active) return;
    const tick = () => {
      const lastRaw = localStorage.getItem(LAST_ACTIVITY_KEY);
      const last = lastRaw ? Number(lastRaw) : Date.now();
      const left = Math.max(0, IDLE_TIMEOUT_MS - (Date.now() - last));
      setRemainingMs(left);
      if (left <= 0) {
        onExpire();
      }
    };
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [active, onExpire]);

  const totalSeconds = Math.floor(remainingMs / 1000);
  const minutes = Math.floor(totalSeconds / 60);
  const seconds = totalSeconds % 60;
  const isExpiringSoon = remainingMs < 5 * 60 * 1000;

  return { minutes, seconds, isExpiringSoon };
}
