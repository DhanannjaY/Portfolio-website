/**
 * The dock: a pill slides under the link of the section on screen,
 * and under 720px a native <dialog> is the menu (it traps focus and closes on Escape).
 */
export function initHeader() {
  initSpy();
  initMenu();
}

function initSpy() {
  const list = document.querySelector<HTMLElement>('[data-dock-links]');
  if (!list) return;

  const links = [...list.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const targets = links
    .map((link) => ({ link, section: document.getElementById(link.hash.slice(1)) }))
    .filter((t): t is { link: HTMLAnchorElement; section: HTMLElement } => t.section !== null);
  let active: HTMLAnchorElement | null = null;

  const place = () => {
    list.style.setProperty('--pill-on', active ? '1' : '0');
    if (!active) return;
    list.style.setProperty('--pill-x', `${active.offsetLeft}px`);
    list.style.setProperty('--pill-w', `${active.offsetWidth}px`);
  };

  // The current section is the last one whose top has passed 40% of the viewport height.
  const update = () => {
    const line = window.innerHeight * 0.4;
    let next: HTMLAnchorElement | null = null;
    for (const { link, section } of targets) {
      if (section.getBoundingClientRect().top <= line) next = link;
    }
    if (next === active) return;
    active?.removeAttribute('aria-current');
    active = next;
    active?.setAttribute('aria-current', 'true');
    place();
  };

  let queued = false;
  const onScroll = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => {
      queued = false;
      update();
    });
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', () => {
    update();
    place();
  });
  document.fonts?.ready.then(place);
  update();
}

function initMenu() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-menu]');
  const openButton = document.querySelector<HTMLButtonElement>('[data-menu-open]');
  if (!dialog || !openButton) return;

  openButton.addEventListener('click', () => {
    dialog.showModal();
    openButton.setAttribute('aria-expanded', 'true');
  });

  dialog.addEventListener('close', () => {
    openButton.setAttribute('aria-expanded', 'false');
  });

  // Any tap closes the sheet: a link, the close button or the backdrop.
  dialog.addEventListener('click', (event) => {
    const target = event.target as Element;
    if (target === dialog || target.closest('a, [data-menu-close]')) dialog.close();
  });
}
