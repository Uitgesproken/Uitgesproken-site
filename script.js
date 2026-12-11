const GA_MEASUREMENT_ID = 'G-C4QCK07N6P';

const SUPABASE_URL = 'https://pzkueizrfuvhogwbhqhc.supabase.co';
const SUPABASE_KEY = 'sb_publishable_TdozvjZ7LI8IVN2VKsKHnA_C9zmfJ4N';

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

const CONSENT_KEY = 'uitgesproken_cookie_consent';

// Zet Google Analytics uit en wis de _ga-cookies na het intrekken van toestemming.
function disableGoogleAnalytics() {
  window[`ga-disable-${GA_MEASUREMENT_ID}`] = true;
  const host = location.hostname;
  const domains = ['', host, `.${host}`, `.${host.replace(/^www\./, '')}`];
  document.cookie.split(';').forEach((cookie) => {
    const name = cookie.split('=')[0].trim();
    if (!name.startsWith('_ga')) return;
    domains.forEach((domain) => {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/${domain ? `; domain=${domain}` : ''}`;
    });
  });
}

function showCookieBanner() {
  if (document.querySelector('.cookie-banner')) return;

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
    localStorage.setItem(CONSENT_KEY, 'accepted');
    window[`ga-disable-${GA_MEASUREMENT_ID}`] = false;
    loadGoogleAnalytics();
    banner.remove();
  });

  banner.querySelector('.cookie-decline').addEventListener('click', () => {
    localStorage.setItem(CONSENT_KEY, 'declined');
    disableGoogleAnalytics();
    banner.remove();
  });
}

function initCookieConsent() {
  const consent = localStorage.getItem(CONSENT_KEY);

  if (consent === 'accepted') {
    loadGoogleAnalytics();
  } else if (consent !== 'declined') {
    showCookieBanner();
  }

  // Links "Cookie-instellingen" openen de banner opnieuw, zodat je je keuze kunt wijzigen.
  document.querySelectorAll('[data-cookie-settings]').forEach((link) => {
    link.addEventListener('click', (event) => {
      event.preventDefault();
      showCookieBanner();
    });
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

function initNewsletterForm() {
  const form = document.querySelector('.newsletter-form');
  if (!form) return;

  form.addEventListener('submit', (event) => {
    event.preventDefault();

    const wrapper = form.parentElement;
    const email = form.querySelector('input[type="email"]').value;
    const submitButton = form.querySelector('button[type="submit"]');
    submitButton.disabled = true;

    fetch(`${SUPABASE_URL}/rest/v1/waitlist`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        apikey: SUPABASE_KEY,
        Authorization: `Bearer ${SUPABASE_KEY}`,
        Prefer: 'return=minimal',
      },
      body: JSON.stringify({ email }),
    })
      .then((response) => {
        if (response.ok || response.status === 409) {
          wrapper.innerHTML = '<p class="newsletter-success">Bedankt! We laten je weten zodra Uitgesproken live is.</p>';
        } else {
          throw new Error('Aanmelding mislukt');
        }
      })
      .catch(() => {
        submitButton.disabled = false;
      });
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initCookieConsent();
  initLogoAnimation();
  initNewsletterForm();
});
