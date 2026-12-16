/**
 * Fluid tabs: a pill slides under the selected tab. Arrow keys, Home and End move between tabs.
 * Markup: [data-tabs] > [role=tablist] > button[role=tab][aria-controls], plus [role=tabpanel] elements.
 */
export function initTabs() {
  document.querySelectorAll<HTMLElement>('[data-tabs]').forEach((root) => {
    const list = root.querySelector<HTMLElement>('[role="tablist"]');
    const tabs = [...root.querySelectorAll<HTMLButtonElement>('[role="tab"]')];
    if (!list || !tabs.length) return;

    const movePill = (tab: HTMLElement) => {
      list.style.setProperty('--pill-x', `${tab.offsetLeft}px`);
      list.style.setProperty('--pill-w', `${tab.offsetWidth}px`);
    };

    const select = (tab: HTMLButtonElement, focus = false) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.getAttribute('aria-controls') ?? '');
        if (panel) panel.hidden = !on;
      });
      movePill(tab);
      if (focus) tab.focus();
    };

    tabs.forEach((tab, i) => {
      tab.addEventListener('click', () => select(tab));
      tab.addEventListener('keydown', (event) => {
        const next =
          event.key === 'ArrowRight' ? tabs[(i + 1) % tabs.length]
          : event.key === 'ArrowLeft' ? tabs[(i - 1 + tabs.length) % tabs.length]
          : event.key === 'Home' ? tabs[0]
          : event.key === 'End' ? tabs[tabs.length - 1]
          : null;
        if (!next) return;
        event.preventDefault();
        select(next, true);
      });
    });

    const current = () => tabs.find((t) => t.getAttribute('aria-selected') === 'true') ?? tabs[0];
    select(current());
    window.addEventListener('resize', () => movePill(current()));
    document.fonts?.ready.then(() => movePill(current()));
  });
}
