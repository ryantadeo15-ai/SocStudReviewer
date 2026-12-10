(() => {
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  let preference;
  try { preference = localStorage.getItem('socstud-theme'); } catch {}
  function applyTheme() {
    const mode = preference || (system.matches ? 'dark' : 'light');
    document.documentElement.dataset.theme = mode;
    document.querySelector('meta[name="theme-color"]').content = mode === 'dark' ? '#131513' : '#fafbf8';
    const button = document.getElementById('theme');
    if (button) button.setAttribute('aria-pressed', String(mode === 'dark'));
  }
  applyTheme();
  system.addEventListener('change', applyTheme);
  document.addEventListener('DOMContentLoaded', () => {
    applyTheme();
    document.getElementById('theme').addEventListener('click', () => {
      preference = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
      try { localStorage.setItem('socstud-theme', preference); } catch {}
      applyTheme();
    });
  });
})();
