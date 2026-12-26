(() => {
  const root = document.documentElement;
  const theme = document.querySelector('[data-theme-toggle]');
  const menu = document.querySelector('[data-menu-toggle]');
  const nav = document.querySelector('#navigation');
  const language = document.querySelector('.language');

  if (language) {
    const target = language.getAttribute('href');
    const syncAnchor = () => language.setAttribute('href', target + location.hash);
    syncAnchor();
    window.addEventListener('hashchange', syncAnchor);
  }

  theme.hidden = false;
  theme.setAttribute('aria-pressed', String(root.dataset.theme === 'dark'));
  theme.addEventListener('click', () => {
    const dark = root.dataset.theme !== 'dark';
    root.dataset.theme = dark ? 'dark' : 'light';
    theme.setAttribute('aria-pressed', String(dark));
    try { localStorage.setItem('theme', root.dataset.theme); } catch (_) {}
  });

  const mobile = window.matchMedia('(max-width: 700px)');
  function setMenu(open) {
    menu.hidden = !mobile.matches;
    menu.setAttribute('aria-expanded', String(open));
    nav.hidden = mobile.matches && !open;
  }

  setMenu(false);
  mobile.addEventListener('change', () => setMenu(false));
  menu.addEventListener('click', () => {
    setMenu(nav.hidden);
    if (!nav.hidden) nav.querySelector('a').focus();
  });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !menu.hidden && !nav.hidden) {
      setMenu(false);
      menu.focus();
    }
  });
  document.addEventListener('click', (event) => {
    if (!menu.hidden && !nav.hidden && !menu.contains(event.target)) setMenu(false);
  });

  const album = document.querySelector('[data-album]');
  const controls = album?.querySelector('.photo-controls');
  if (!controls) return;
  const photos = album.querySelectorAll('figure');
  let current = 0;
  controls.hidden = false;
  function showPhoto(step) {
    photos[current].hidden = true;
    current = (current + step + photos.length) % photos.length;
    photos[current].hidden = false;
  }
  controls.addEventListener('click', (event) => {
    const button = event.target.closest('button');
    if (button) showPhoto(Number(button.dataset.step));
  });
  controls.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft') showPhoto(-1);
    if (event.key === 'ArrowRight') showPhoto(1);
  });
})();
