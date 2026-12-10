/**
 * The mobile menu: a native <dialog> handles focus trapping and Escape.
 * Page scrolling is locked in CSS while it is open (html:has(.menu[open])).
 * The header itself never changes on scroll.
 */
export function initHeader() {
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
