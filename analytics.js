(() => {
  const measurementId = '';
  const adsId = 'AW-18604759332';
  const lifetime = 180 * 24 * 60 * 60 * 1000;
  const preferenceKey = 'laliebre-google-consent-v1';
  const policyUrl = new URL('legal/#cookies', document.currentScript.src);
  const categories = [
    { key: 'analytics', id: measurementId, label: 'analítica', cookie: /^_ga(?:_.*)?$/i },
    { key: 'ads', id: adsId, label: 'publicidad', cookie: /^_gcl(?:_.*)?$/i }
  ].filter(({ id }) => /^(?:G-[A-Z0-9]+|AW-\d+)$/.test(id));
  if (!categories.length) return;

  let preferences = {};
  try {
    const saved = JSON.parse(localStorage.getItem(preferenceKey));
    if (saved?.expires > Date.now()) preferences = saved.choices || {};
  } catch {
    // Choices can still be applied to this page.
  }

  window.dataLayer = window.dataLayer || [];
  const gtag = function () { window.dataLayer.push(arguments); };
  let loaded = false;
  const configured = new Set();

  function consent() {
    return {
      analytics_storage: preferences.analytics === true ? 'granted' : 'denied',
      ad_storage: preferences.ads === true ? 'granted' : 'denied',
      ad_user_data: preferences.ads === true ? 'granted' : 'denied',
      ad_personalization: 'denied'
    };
  }

  function applyPreferences() {
    const accepted = categories.filter(({ key }) => preferences[key] === true);
    for (const { key, cookie } of categories) {
      if (preferences[key] === true) continue;
      for (const entry of document.cookie.split(';')) {
        const name = entry.trim().split('=')[0];
        if (!cookie.test(name)) continue;
        document.cookie = `${name}=; Max-Age=0; Path=/`;
        document.cookie = `${name}=; Max-Age=0; Path=/; Domain=${location.hostname.replace(/^www\./, '')}`;
      }
    }
    if (!loaded && accepted.length === 0) return;
    if (!loaded) {
      gtag('consent', 'default', {
        analytics_storage: 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
      });
      gtag('set', 'ads_data_redaction', true);
      gtag('js', new Date());
    }
    gtag('consent', 'update', consent());
    for (const { key, id } of categories) {
      if (key === 'analytics') window[`ga-disable-${id}`] = preferences[key] !== true;
    }
    for (const { id, key } of accepted) {
      if (configured.has(id)) continue;
      configured.add(id);
      gtag('config', id, key === 'analytics' ? {
        page_location: location.origin + location.pathname,
        cookie_expires: lifetime / 1000,
        cookie_update: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false
      } : { allow_ad_personalization_signals: false });
    }
    if (!loaded) {
      loaded = true;
      const script = document.createElement('script');
      script.async = true;
      script.src = `https://www.googletagmanager.com/gtag/js?id=${accepted[0].id}`;
      document.head.append(script);
    }
  }

  const panel = document.createElement('section');
  panel.className = 'analytics-consent';
  panel.setAttribute('aria-label', 'Preferencias de cookies');
  panel.innerHTML = `
    <h2>Preferencias de cookies</h2>
    <p>${categories.some(({ key }) => key === 'analytics') ? 'Google Analytics mide las visitas y ' : ''}Google Ads nos ayuda a medir el rendimiento de los anuncios. Puedes elegir qué cookies opcionales aceptar.</p>
    <a>Política de cookies</a>`;
  panel.querySelector('a').href = policyUrl.href;
  document.body.append(panel);

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'analytics-settings';
  settings.textContent = 'Preferencias de cookies';
  settings.addEventListener('click', () => {
    panel.hidden = false;
    panel.querySelector('button').focus();
  });
  (document.querySelector('.footer-inner') || document.body).append(settings);

  function save(key, accepted) {
    preferences[key] = accepted;
    try {
      localStorage.setItem(preferenceKey, JSON.stringify({
        choices: preferences,
        expires: Date.now() + lifetime
      }));
    } catch {
      // The choice applies to the current page if storage is unavailable.
    }
    applyPreferences();
    if (categories.every(category => typeof preferences[category.key] === 'boolean')) {
      panel.hidden = true;
      settings.focus({ preventScroll: true });
    }
  }

  for (const { key, label } of categories) {
    const actions = document.createElement('div');
    actions.className = 'analytics-consent-actions';
    for (const accepted of [true, false]) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = `${accepted ? 'Aceptar' : 'Rechazar'} ${label}`;
      button.addEventListener('click', () => save(key, accepted));
      actions.append(button);
    }
    panel.append(actions);
  }

  panel.hidden = categories.every(({ key }) => typeof preferences[key] === 'boolean');
  applyPreferences();
})();

