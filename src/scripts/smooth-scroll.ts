import Lenis from 'lenis';

const HEADER_OFFSET = -88;

/**
 * Inertia scrolling for pointer devices. Skipped when the visitor asks for
 * reduced motion; the CSS `scroll-behavior` fallback (also motion-gated) applies then.
 */
export function initSmoothScroll() {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (reduceMotion.matches) return;

  const lenis = new Lenis({
    autoRaf: true,
    lerp: 0.12,
    anchors: { offset: HEADER_OFFSET },
  });

  reduceMotion.addEventListener('change', (event) => {
    if (event.matches) lenis.destroy();
  });

  // Other modules (the mobile menu) pause scrolling while an overlay is open.
  window.addEventListener('scroll-lock', () => lenis.stop());
  window.addEventListener('scroll-unlock', () => lenis.start());
}
