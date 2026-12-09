type Theme = 'light' | 'dark';

const STORAGE_KEY = 'ds-theme';

function currentTheme(): Theme {
  return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
}

function applyTheme(theme: Theme, buttons: NodeListOf<HTMLButtonElement>) {
  document.documentElement.dataset.theme = theme;
  buttons.forEach((button) => {
    button.setAttribute('aria-pressed', String(theme === 'dark'));
  });
}

export function initThemeToggle() {
  const buttons = document.querySelectorAll<HTMLButtonElement>('[data-theme-toggle]');
  applyTheme(currentTheme(), buttons);

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      const next: Theme = currentTheme() === 'dark' ? 'light' : 'dark';
      applyTheme(next, buttons);
      try {
        localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // Storage can be unavailable (private mode); the theme still applies for this visit.
      }
    });
  });
}
