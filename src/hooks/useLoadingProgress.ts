import { useEffect, useState } from 'react';

export function useLoadingProgress() {
  const [loading, setLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [closing, setClosing] = useState(false);

  useEffect(() => {
    const timer = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          // Small pause at 100% so the number registers, then play the
          // "manuscript opening" exit animation, then unmount.
          setTimeout(() => setClosing(true), 400);
          setTimeout(() => setLoading(false), 400 + 950);
          return 100;
        }
        return prev + 4;
      });
    }, 180);

    return () => clearInterval(timer);
  }, []);

  return { loading, loadingProgress, closing };
}