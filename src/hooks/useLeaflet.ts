import { useEffect, useState } from 'react';

/**
 * Loads Leaflet.js + its CSS from a CDN at runtime, once, and reports
 * when `window.L` is ready to use. Loaded as a plain script (not an
 * ES import) because Leaflet's default bundle expects to attach
 * itself to `window`, which is the simplest path in a Vite project
 * without extra bundler configuration.
 */
export function useLeaflet() {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let isMounted = true;
    if (typeof window === 'undefined') return;

    if ((window as any).L) {
      setLoaded(true);
      return;
    }

    const existingScript = document.querySelector('script[data-leaflet-loader]');
    if (existingScript) {
      existingScript.addEventListener('load', () => { if (isMounted) setLoaded(true); });
      return;
    }

    const cssLink = document.createElement('link');
    cssLink.rel = 'stylesheet';
    cssLink.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
    document.head.appendChild(cssLink);

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.setAttribute('data-leaflet-loader', 'true');
    script.onload = () => { if (isMounted) setLoaded(true); };
    document.head.appendChild(script);

    return () => { isMounted = false; };
  }, []);

  return loaded;
}