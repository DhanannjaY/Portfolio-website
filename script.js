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

function revealWithObserver() {
  document.documentElement.classList.add('js');
  if (!('IntersectionObserver' in window)) {
    document.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-visible'));
    return;
  }

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      entry.target.classList.add('is-visible');
      observer.unobserve(entry.target);
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

  document.querySelectorAll('[data-reveal]').forEach((element) => observer.observe(element));
}

function initializeGsapMotion() {
  document.documentElement.classList.add('js');
  gsap.registerPlugin(ScrollTrigger);
  const lenis = window.Lenis
    ? new Lenis({ lerp: 0.1, smoothWheel: true, syncTouch: false, anchors: true })
    : null;

  if (lenis) {
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  const heroItems = document.querySelectorAll(
    '.hero-eyebrow, .hero-title .ht-line, .hero-sub, .hero-actions, .hero-stat-stack'
  );
  gsap.fromTo(heroItems, { y: 24, autoAlpha: 0 }, {
    y: 0,
    autoAlpha: 1,
    duration: 0.65,
    stagger: 0.08,
    ease: 'power3.out'
  });

  document.querySelectorAll('section:not(.hero) [data-reveal]:not(.project-row)').forEach((element) => {
    gsap.fromTo(element, { y: 24, autoAlpha: 0 }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.65,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 85%',
        once: true
      }
    });
  });

  const projectList = document.querySelector('.project-list');
  if (projectList) {
    gsap.fromTo(projectList.querySelectorAll('.project-row'), { y: 24, autoAlpha: 0 }, {
      y: 0,
      autoAlpha: 1,
      duration: 0.65,
      stagger: 0.06,
      ease: 'power3.out',
      scrollTrigger: { trigger: projectList, start: 'top 85%', once: true }
    });
  }

  const chart = document.querySelector('.chart-preview');
  if (chart) {
    gsap.fromTo(chart.querySelectorAll('.chart-bar'), { scaleY: 0 }, {
      scaleY: 1,
      duration: 0.65,
      stagger: 0.06,
      ease: 'power3.out',
      scrollTrigger: { trigger: chart, start: 'top 85%', once: true }
    });
  }

  const progress = document.getElementById('sprogress');
  if (progress) {
    gsap.to(progress, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: {
        trigger: document.documentElement,
        start: 'top top',
        end: 'bottom bottom',
        scrub: true
      }
    });
  }

  document.querySelectorAll('section[id]').forEach((section) => {
    ScrollTrigger.create({
      trigger: section,
      start: 'top center',
      end: 'bottom center',
      onToggle: ({ isActive }) => {
        if (!isActive) return;
        document.querySelectorAll('.nl[data-s]').forEach((link) => {
          link.classList.toggle('active', link.dataset.s === section.id);
        });
      }
    });
  });

  let previousScroll = 0;
  const updateNavigation = (scroll) => {
    const navigation = document.getElementById('nav');
    if (!navigation) return;
    if (scroll < 40 || scroll < previousScroll) {
      navigation.classList.remove('nav-hidden');
    } else if (scroll > previousScroll) {
      navigation.classList.add('nav-hidden');
    }
    previousScroll = scroll;
  };

  if (lenis) {
    lenis.on('scroll', ({ scroll }) => updateNavigation(scroll));
  } else {
    window.addEventListener('scroll', () => updateNavigation(window.scrollY), { passive: true });
  }
}

function loadScript(src) {
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = src;
    script.onload = resolve;
    script.onerror = () => reject(new Error(`Unable to load motion library: ${src}`));
    document.head.appendChild(script);
  });
}

if (reducedMotion) {
  document.documentElement.classList.add('js');
  document.querySelectorAll('[data-reveal]').forEach((element) => element.classList.add('is-visible'));
} else if (window.matchMedia('(min-width: 961px)').matches) {
  loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/gsap.min.js')
    .then(() => loadScript('https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.5/ScrollTrigger.min.js'))
    .then(() => loadScript('https://cdn.jsdelivr.net/npm/lenis@1.1.13/dist/lenis.min.js'))
    .then(initializeGsapMotion)
    .catch((error) => {
      console.error(error);
      revealWithObserver();
    });
} else {
  revealWithObserver();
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

