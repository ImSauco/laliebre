(() => {
  // Paste the GA4 web stream Measurement ID here to enable the consent controls.
  const measurementId = '';
  if (!/^G-[A-Z0-9]+$/.test(measurementId)) return;

  const preferenceKey = 'laliebre-analytics-v1';
  const preferenceLifetime = 180 * 24 * 60 * 60 * 1000;
  const legalUrl = new URL('legal/#cookies', document.currentScript.src);
  const disableKey = `ga-disable-${measurementId}`;
  let analyticsStarted = false;
  let preference;

  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey));
    if (saved?.expires > Date.now() && typeof saved.accepted === 'boolean') {
      preference = saved.accepted;
    }
  } catch {
    // The choice still works on this page if local storage is unavailable.
  }

  function startAnalytics() {
    if (analyticsStarted) return;
    analyticsStarted = true;
    window[disableKey] = false;
    window.dataLayer = window.dataLayer || [];
    const gtag = function () { window.dataLayer.push(arguments); };
    gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('consent', 'update', { analytics_storage: 'granted' });
    gtag('js', new Date());
    gtag('config', measurementId, {
      page_location: location.origin + location.pathname,
      cookie_expires: preferenceLifetime / 1000,
      cookie_update: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(script);
  }

  function clearAnalyticsCookies() {
    for (const cookie of document.cookie.split(';')) {
      const name = cookie.trim().split('=')[0];
      if (!/^_ga(?:_[A-Z0-9]+)?$/i.test(name)) continue;
      document.cookie = `${name}=; Max-Age=0; Path=/`;
      document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname.replace(/^www\./, '')}`;
    }
  }

  const panel = document.createElement('section');
  panel.className = 'analytics-consent';
  panel.setAttribute('aria-label', 'Preferencias de analítica');
  panel.hidden = true;
  panel.innerHTML = `
    <h2>Cookies de analítica</h2>
    <p>Con tu permiso, usamos Google Analytics para saber qué páginas se visitan y mejorar la web.</p>
    <a>Política de cookies</a>
    <div class="analytics-consent-actions">
      <button type="button">Aceptar analítica</button>
      <button type="button">Rechazar analítica</button>
    </div>`;
  panel.querySelector('a').href = legalUrl.href;
  document.body.append(panel);
  const [accept, reject] = panel.querySelectorAll('button');

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = 'Preferencias de cookies';
  settings.addEventListener('click', () => {
    panel.hidden = false;
    accept.focus();
  });
  (document.querySelector('.footer-inner') || document.body).append(settings);

  function savePreference(accepted) {
    preference = accepted;
    try {
      localStorage.setItem(preferenceKey, JSON.stringify({
        accepted,
        expires: Date.now() + preferenceLifetime
      }));
    } catch {
      // Saving the choice is optional for applying it on the current page.
    }
    panel.hidden = true;
    settings.focus();
    if (accepted) {
      startAnalytics();
    } else {
      window[disableKey] = true;
      clearAnalyticsCookies();
    }
  }

  accept.addEventListener('click', () => savePreference(true));
  reject.addEventListener('click', () => savePreference(false));
  if (preference === true) startAnalytics();
  else {
    clearAnalyticsCookies();
    panel.hidden = preference === false;
  }
})();
