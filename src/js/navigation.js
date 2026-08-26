const mobileNavigation = window.matchMedia('(max-width: 47.99rem)');

export function initNavigation(root = document) {
  const toggle = root.querySelector('[data-menu-toggle]');
  const panel = root.querySelector('[data-menu-panel]');

  if (!toggle || !panel) return;

  const setOpen = (open, restoreFocus = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? toggle.dataset.closeLabel : toggle.dataset.openLabel);
    panel.hidden = !open;
    root.documentElement.toggleAttribute('data-menu-open', open);

    if (open) panel.querySelector('a')?.focus();
    if (restoreFocus) toggle.focus();
  };

  const syncLayout = () => {
    if (mobileNavigation.matches) {
      toggle.hidden = false;
      setOpen(false);
      return;
    }

    toggle.hidden = true;
    panel.hidden = false;
    root.documentElement.removeAttribute('data-menu-open');
  };

  toggle.addEventListener('click', () => {
    setOpen(toggle.getAttribute('aria-expanded') !== 'true');
  });

  root.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false, true);
    }
  });

  mobileNavigation.addEventListener('change', syncLayout);
  syncLayout();
}
