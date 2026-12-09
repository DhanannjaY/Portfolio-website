/** Header border on scroll, current-section highlighting and the mobile menu dialog. */
export function initHeader() {
  const header = document.querySelector<HTMLElement>('[data-site-header]');
  if (!header) return;

  // Border once the page has scrolled.
  const sentinel = document.querySelector('[data-header-sentinel]');
  if (sentinel) {
    new IntersectionObserver(([entry]) => {
      header.toggleAttribute('data-scrolled', !entry.isIntersecting);
    }).observe(sentinel);
  }

  // Mark the nav link for the section in view.
  const links = [...header.querySelectorAll<HTMLAnchorElement>('[data-nav-link]')];
  const sections = links
    .map((link) => document.querySelector<HTMLElement>(link.hash))
    .filter((section): section is HTMLElement => section !== null);

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'true');
          else link.removeAttribute('aria-current');
        });
      });
    },
    { rootMargin: '-45% 0px -50% 0px' },
  );
  sections.forEach((section) => spy.observe(section));

  // Mobile menu: a native <dialog> handles focus trapping and Escape.
  const dialog = document.querySelector<HTMLDialogElement>('[data-menu]');
  const openButton = header.querySelector<HTMLButtonElement>('[data-menu-open]');
  if (!dialog || !openButton) return;

  openButton.addEventListener('click', () => {
    dialog.showModal();
    openButton.setAttribute('aria-expanded', 'true');
    window.dispatchEvent(new Event('scroll-lock'));
  });

  dialog.addEventListener('close', () => {
    openButton.setAttribute('aria-expanded', 'false');
    window.dispatchEvent(new Event('scroll-unlock'));
  });

  dialog.querySelectorAll('[data-menu-close], a[href^="#"]').forEach((element) => {
    element.addEventListener('click', () => dialog.close());
  });

  // Close when the backdrop is clicked.
  dialog.addEventListener('click', (event) => {
    if (event.target === dialog) dialog.close();
  });
}
