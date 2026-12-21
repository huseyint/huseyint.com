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

// CSS eases the lines into place and does no animation work while idle.
const waves = document.querySelector('.waves');
const motion = matchMedia('(min-width: 920px) and (any-hover: hover) and (prefers-reduced-motion: no-preference)');

function moveWaves(event) {
  if (event.pointerType !== 'mouse') return;
  waves.style.setProperty('--drift-x', (event.clientX / innerWidth - 0.5) * 44 + 'px');
  waves.style.setProperty('--drift-y', (event.clientY / innerHeight - 0.5) * 68 + 'px');
}

function resetWaves() {
  waves.style.removeProperty('--drift-x');
  waves.style.removeProperty('--drift-y');
}

function updateMotion() {
  if (motion.matches) {
    window.addEventListener('pointermove', moveWaves);
    root.addEventListener('pointerleave', resetWaves);
  } else {
    window.removeEventListener('pointermove', moveWaves);
    root.removeEventListener('pointerleave', resetWaves);
    resetWaves();
  }
}

motion.addEventListener('change', updateMotion);
updateMotion();
