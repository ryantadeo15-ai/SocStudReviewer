(() => {
  const sidebar = document.getElementById('workspace-nav');
  const toggle = document.getElementById('nav-toggle');
  const mobile = matchMedia('(max-width: 650px)');
  let desktopOpen = true;
  try { desktopOpen = localStorage.getItem('socstud-sidebar') !== 'closed'; } catch {}

  function setOpen(open) {
    if (!open && sidebar.contains(document.activeElement)) toggle.focus();
    document.body.classList.toggle('nav-closed', !open);
    sidebar.inert = !open;
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Collapse navigation' : 'Expand navigation');
  }

  function resetForViewport() { setOpen(!mobile.matches && desktopOpen); }
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    if (!mobile.matches) {
      desktopOpen = open;
      try { localStorage.setItem('socstud-sidebar', open ? 'open' : 'closed'); } catch {}
    }
    setOpen(open);
  });
  sidebar.addEventListener('click', event => {
    if (mobile.matches && event.target.closest('[data-view]')) setOpen(false);
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && mobile.matches && !document.querySelector('dialog[open]')) {
      setOpen(false);
    }
  });
  mobile.addEventListener('change', resetForViewport);
  resetForViewport();
})();
