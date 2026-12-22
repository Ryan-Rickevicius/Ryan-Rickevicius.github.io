(() => {
  const viewer = document.querySelector('[data-pdf-viewer]');
  if (viewer && navigator.pdfViewerEnabled === false) viewer.hidden = true;

  const toggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('#main-navigation');
  if (!toggle || !nav) return;
  toggle.hidden = false;
  document.documentElement.classList.add('navigation-ready');
  const close = () => { toggle.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') !== 'true';
    toggle.setAttribute('aria-expanded', String(open)); nav.classList.toggle('is-open', open);
  });
  toggle.closest('header').addEventListener('keydown', event => { if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') { close(); toggle.focus(); } });
  nav.addEventListener('click', event => { if (event.target.closest('a')) close(); });
  matchMedia('(min-width: 1041px)').addEventListener('change', close);
})();
