// Simple theme toggle with localStorage
(function () {
  const KEY = 'ssseeds:theme';
  const root = document.documentElement;
  const stored = localStorage.getItem(KEY);
  if (stored === 'light') root.classList.add('theme-light');
  if (stored === 'dark') root.classList.add('theme-dark');

  function setTheme(next) {
    root.classList.remove('theme-light', 'theme-dark');
    root.classList.add(next === 'light' ? 'theme-light' : 'theme-dark');
    localStorage.setItem(KEY, next);
  }

  window.Theme = {
    toggle() {
      const isLight = root.classList.contains('theme-light');
      setTheme(isLight ? 'dark' : 'light');
    }
  };
})();

