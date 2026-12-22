const themeButton = document.querySelector('#theme');
const root = document.documentElement;
themeButton.hidden = false;
themeButton.setAttribute('aria-pressed', root.dataset.theme === 'dark');
themeButton.addEventListener('click', () => {
  const dark = root.dataset.theme !== 'dark';
  root.dataset.theme = dark ? 'dark' : 'light';
  themeButton.setAttribute('aria-pressed', dark);
  try {
    localStorage.setItem('theme', root.dataset.theme);
  } catch {
    // The switch still works when storage is disabled.
  }
});
