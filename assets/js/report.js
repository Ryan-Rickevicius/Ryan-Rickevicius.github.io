(() => {
  const report = document.querySelector('.report');
  if (!report) return;

  // Every view is readable before enhancement, with scripts disabled, and in print.
  for (const group of report.querySelectorAll('[data-switcher]')) {
    const controls = group.querySelector('.report-switch');
    if (!controls) continue;
    const buttons = [...controls.querySelectorAll('button')];
    const views = [...group.querySelectorAll(':scope > [data-view]')];
    if (!views.length || views.length !== buttons.length) continue;
    const show = index => {
      buttons.forEach((button, i) => button.setAttribute('aria-pressed', String(i === index)));
      views.forEach((view, i) => { view.hidden = i !== index; });
    };
    buttons.forEach((button, i) => button.addEventListener('click', () => show(i)));
    const initial = Number(group.dataset.default || 1) - 1;
    show(views[initial] ? initial : 0);
    controls.hidden = false;
    group.setAttribute('aria-live','polite');
  }

  const printButton = document.querySelector('[data-print]');
  printButton.hidden = false;
  printButton.addEventListener('click', () => window.print());
  let closed = [];
  window.addEventListener('beforeprint', () => {
    closed = [...report.querySelectorAll('details:not([open])')];
    for (const detail of closed) detail.open = true;
  });
  window.addEventListener('afterprint', () => {
    for (const detail of closed) detail.open = false;
  });

  const bar = document.querySelector('.report-progress');
  const links = [...report.querySelectorAll('.report-rail nav > a[href^="#"]')];
  const targets = links.map(link => document.getElementById(link.hash.slice(1)));
  let pending = false;
  const refresh = () => {
    pending = false;
    const end = Math.max(1, report.getBoundingClientRect().bottom + scrollY - innerHeight);
    const progress = Math.max(0, Math.min(1, scrollY / end));
    bar.style.transform = 'scaleX(' + progress + ')';
    let current = 0;
    targets.forEach((node, i) => {
      if (node && (node.getBoundingClientRect().top < innerHeight * .32 || progress === 1)) current = i;
    });
    links.forEach((link, i) => {
      if (i === current) link.setAttribute('aria-current', 'location');
      else link.removeAttribute('aria-current');
    });
  };
  const queue = () => {
    if (!pending) requestAnimationFrame(refresh);
    pending = true;
  };
  window.addEventListener('scroll', queue, {passive: true});
  window.addEventListener('resize', queue);
  if ('ResizeObserver' in window) new ResizeObserver(queue).observe(report);
  const expandAnchor = () => {
    const target = document.getElementById(location.hash.slice(1));
    if (target && target.matches('details.report-detail')) target.open = true;
  };
  window.addEventListener('hashchange', expandAnchor);
  expandAnchor();
  refresh();
})();
