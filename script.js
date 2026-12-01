'use strict';

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const themeButton = document.getElementById('theme-btn');
const mobileMenu = document.getElementById('mob-menu');
const menuButton = document.getElementById('burger');
const menuClose = document.getElementById('mob-close');
const backToTop = document.getElementById('btt');
const contactForm = document.getElementById('cf');

function showToast(message, type = 'ok') {
  const zone = document.getElementById('toast-zone');
  if (!zone) return;

  const toast = document.createElement('div');
  toast.className = `toast ${type}`;
  toast.textContent = message;
  zone.appendChild(toast);
  requestAnimationFrame(() => toast.classList.add('show'));
  window.setTimeout(() => {
    toast.classList.remove('show');
    window.setTimeout(() => toast.remove(), 220);
  }, 3000);
}
if (themeButton) {
  themeButton.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark');
    themeButton.setAttribute('aria-pressed', String(isDark));
  });
}

if (mobileMenu && menuButton) {
  const openMenu = () => {
    mobileMenu.removeAttribute('inert');
    mobileMenu.setAttribute('aria-hidden', 'false');
    mobileMenu.classList.add('open');
    menuButton.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
    menuClose?.focus();
  };

  const closeMenu = () => {
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    mobileMenu.setAttribute('inert', '');
    menuButton.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
    menuButton.focus();
  };

  menuButton.addEventListener('click', openMenu);
  menuClose?.addEventListener('click', closeMenu);
  mobileMenu.querySelectorAll('.mml').forEach((link) => {
    link.addEventListener('click', closeMenu);
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
  });
}

const hero = document.getElementById('hero');
let heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 0;
const updateHeroBottom = () => {
  heroBottom = hero ? hero.offsetTop + hero.offsetHeight : 0;
};

window.addEventListener('resize', updateHeroBottom, { passive: true });

if (backToTop) {
  const updateBackToTop = () => {
    backToTop.style.display = window.scrollY >= heroBottom ? 'inline-flex' : 'none';
  };
  window.addEventListener('scroll', updateBackToTop, { passive: true });
  window.addEventListener('resize', updateBackToTop, { passive: true });
  updateBackToTop();
  backToTop.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: reducedMotion ? 'auto' : 'smooth' });
  });
}

const messageField = document.getElementById('cf-msg');
const characterCount = document.querySelector('.cf-count');
if (messageField && characterCount) {
  messageField.addEventListener('input', () => {
    characterCount.textContent = `${messageField.value.length} / 500`;
  });
}

if (contactForm) {
  const output = document.getElementById('cf-msg-out');
  const submitButton = document.getElementById('cf-submit');
  const submitLabel = document.getElementById('cf-label');
  const honeypot = document.getElementById('hp');
  let lastSubmitAt = 0;

  contactForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    if (!contactForm.reportValidity()) return;

    if (Date.now() - lastSubmitAt < 5000) {
      if (output) {
        output.textContent = 'Please wait a moment before sending another message.';
        output.className = 'err';
      }
      return;
    }

    if (honeypot?.value.trim()) {
      if (output) {
        output.textContent = 'Unable to send this message.';
        output.className = 'err';
      }
      return;
    }

    lastSubmitAt = Date.now();
    if (submitButton) submitButton.disabled = true;
    if (submitLabel) submitLabel.textContent = 'Sending…';
    if (output) {
      output.textContent = '';
      output.className = '';
    }

    const formData = new FormData(contactForm);
    formData.set('botcheck', honeypot?.value || '');

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: formData
      });
      if (!response.ok) throw new Error(`Contact service returned HTTP ${response.status}`);

      const result = await response.json();
      if (!result.success) throw new Error(result.message || 'Contact service rejected the message');

      contactForm.reset();
      if (characterCount) characterCount.textContent = '0 / 500';
      if (output) {
        output.textContent = 'Message sent successfully.';
        output.className = 'ok';
      }
    } catch (error) {
      console.error('Contact form submission failed:', error);
      if (output) {
        output.textContent = 'Message could not be sent. Please try again or email me directly.';
        output.className = 'err';
      }
    } finally {
      if (submitButton) submitButton.disabled = false;
      if (submitLabel) submitLabel.textContent = 'Send Message';
    }
  });
}

