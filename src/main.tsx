import {createRoot} from 'react-dom/client';
import App from './App.tsx';
import './index.css';

createRoot(document.getElementById('root')!).render(<App />);

if ('serviceWorker' in navigator) {
  if (import.meta.env.DEV) {
    // Prevent stale Service Worker caches from hiding live edits in dev preview
    navigator.serviceWorker
      .getRegistrations()
      .then((registrations) => Promise.all(registrations.map((r) => r.unregister())))
      .catch(() => undefined);
    if ('caches' in window) {
      caches
        .keys()
        .then((keys) =>
          Promise.all(keys.filter((k) => k.startsWith('khazain-')).map((k) => caches.delete(k)))
        )
        .catch(() => undefined);
    }
  } else {
    const registerSW = () => {
      navigator.serviceWorker
        .register('/pwabuilder-sw.js', {scope: '/'})
        .then((reg) => {
          reg.update().catch(() => undefined);
          navigator.serviceWorker
            .getRegistrations()
            .then((registrations) =>
              Promise.all(
                registrations
                  .filter((registration) => {
                    const scriptUrl =
                      registration.active?.scriptURL ||
                      registration.waiting?.scriptURL ||
                      registration.installing?.scriptURL ||
                      '';
                    return scriptUrl.endsWith('/sw.js');
                  })
                  .map((registration) => registration.unregister())
              )
            )
            .catch(() => undefined);
        })
        .catch((error) => {
          console.warn('Service worker registration failed:', error);
        });
    };

    if (document.readyState === 'loading') {
      window.addEventListener('DOMContentLoaded', registerSW, {once: true});
    } else {
      registerSW();
    }
  }
}
