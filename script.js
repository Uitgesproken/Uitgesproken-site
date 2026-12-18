const GA_MEASUREMENT_ID = 'G-C4QCK07N6P';

function loadGoogleAnalytics() {
  if (window.gaLoaded) return;
  window.gaLoaded = true;

  const script = document.createElement('script');
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`;
  script.async = true;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_MEASUREMENT_ID);
}

function initCookieConsent() {
  const consent = localStorage.getItem('uitgesproken_cookie_consent');

  if (consent === 'accepted') {
    loadGoogleAnalytics();
    return;
  }
  if (consent === 'declined') return;

  const banner = document.createElement('div');
  banner.className = 'cookie-banner';
  banner.innerHTML = `
    <p>We gebruiken cookies (Google Analytics) om te zien hoe de site gebruikt wordt. Lees ons <a href="privacybeleid.html">privacybeleid</a>.</p>
    <div class="cookie-actions">
      <button type="button" class="cookie-decline">Weigeren</button>
      <button type="button" class="cookie-accept">Accepteren</button>
    </div>
  `;
  document.body.appendChild(banner);

  banner.querySelector('.cookie-accept').addEventListener('click', () => {
    localStorage.setItem('uitgesproken_cookie_consent', 'accepted');
    loadGoogleAnalytics();
    banner.remove();
  });

  banner.querySelector('.cookie-decline').addEventListener('click', () => {
    localStorage.setItem('uitgesproken_cookie_consent', 'declined');
    banner.remove();
  });
}

function initLogoAnimation() {
  const logo = document.querySelector('.logo');
  if (!logo) return;

  const text = logo.textContent;
  logo.setAttribute('aria-label', text);
  logo.innerHTML = '';

  const wrap = document.createElement('span');
  wrap.setAttribute('aria-hidden', 'true');

  [...text].forEach((char, i) => {
    const span = document.createElement('span');
    span.className = 'logo-letter';
    span.textContent = char;
    span.style.animationDelay = `${i * 40}ms`;
    wrap.appendChild(span);
  });

  logo.appendChild(wrap);
}

document.addEventListener('DOMContentLoaded', () => {
  initCookieConsent();
  initLogoAnimation();
});
