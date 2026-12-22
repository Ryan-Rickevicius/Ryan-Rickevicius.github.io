(() => {
  const root = document.querySelector('[data-collection]');
  if (!root?.querySelector('form')) return;
  const form = root.querySelector('form');
  const results = root.querySelector('[data-results]');
  const items = [...results.querySelectorAll('[data-item]')];
  const count = root.querySelector('[data-result-count]');
  const empty = root.querySelector('[data-empty]');
  const facets = ['category', 'career', 'industry', 'method', 'type', 'status', 'sport'];
  const normalize = value => value.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().trim();
  const values = (item, key) => (item.dataset[key] || '').split('|').filter(Boolean);
  facets.forEach(key => {
    const select = form.elements.namedItem(key);
    if (!select) return;
    [...new Set(items.flatMap(item => values(item, key)))].sort((a, b) => a.localeCompare(b)).forEach(value => select.add(new Option(value, value)));
  });
  const details = form.querySelector('details');
  const roleButtons = [...form.querySelectorAll('[data-career]')];
  const searchText = new Map(items.map(item => [item, normalize(item.dataset.search)]));
  roleButtons.forEach(button => button.addEventListener('click', () => {
    form.elements.career.value = button.dataset.career;
    render();
  }));
  function restore() {
    form.querySelectorAll('option[data-unknown]').forEach(option => option.remove());
    form.reset();
    const params = new URLSearchParams(location.search);
    ['q', 'sort', ...facets].forEach(key => {
      const field = form.elements.namedItem(key), value = params.get(key);
      if (!field || value === null) return;
      if (field.tagName === 'SELECT' && ![...field.options].some(o => o.value === value)) {
        if (key === 'sort') return;
        const option = new Option(`${value} (no published work)`, value); option.dataset.unknown = 'true'; field.add(option);
      }
      field.value = value;
    });
    details.open = facets.some(key => form.elements.namedItem(key)?.value) || params.has('sort');
    // A single entry needs search only. Still expose controls for shared filters.
    details.hidden = items.length < 2 && !details.open;
    render(false);
  }
  function render(updateURL = true) {
    const query = normalize(form.elements.q.value).split(/\s+/).filter(Boolean);
    const active = facets.filter(key => form.elements.namedItem(key)?.value);
    roleButtons.forEach(button => {
      button.setAttribute('aria-pressed', String(button.dataset.career === form.elements.career.value));
    });
    // Use either the role shortcuts or the select, including for old shared links.
    if (roleButtons.length) {
      const career = form.elements.career;
      career.closest('label').hidden = roleButtons.some(button => button.dataset.career === career.value);
    }
    form.classList.toggle('filtered', !!(active.length || query.length || form.elements.sort.selectedIndex));
    let visible = 0;
    items.forEach(item => {
      const matches = query.every(term => searchText.get(item).includes(term)) && active.every(key => values(item, key).includes(form.elements.namedItem(key).value));
      item.hidden = !matches; visible += Number(matches);
    });
    const sort = form.elements.sort.value;
    const ordered = [...items].sort((a, b) => {
      if (sort === 'az') return a.dataset.title.localeCompare(b.dataset.title);
      if (sort === 'recent') return Number(b.dataset.published) - Number(a.dataset.published) || a.dataset.title.localeCompare(b.dataset.title);
      if (sort === 'updated') return Number(b.dataset.updated) - Number(a.dataset.updated) || a.dataset.title.localeCompare(b.dataset.title);
      return Number(b.dataset.featured === 'true') - Number(a.dataset.featured === 'true') || Number(a.dataset.weight) - Number(b.dataset.weight) || a.dataset.title.localeCompare(b.dataset.title);
    });
    ordered.forEach(item => results.append(item));
    count.textContent = `${visible} of ${items.length} ${items.length === 1 ? 'entry' : 'entries'}${active.length || query.length ? ' · Filters active' : ''}`;
    empty.hidden = visible > 0;
    if (updateURL) {
      const url = new URL(location.href);
      ['q', 'sort', ...facets].forEach(key => {
        const value = form.elements.namedItem(key)?.value || '';
        if (value && !(key === 'sort' && value === form.elements.sort.options[0].value)) url.searchParams.set(key, value); else url.searchParams.delete(key);
      });
      // file:// previews cannot always use the History API.
      try { history.replaceState(null, '', url); } catch (_) { /* Filtering still works offline. */ }
    }
  }
  function clear(event) {
    form.reset();
    if (!form.contains(event.currentTarget)) details.open = false;
    details.hidden = items.length < 2 && !details.open;
    render();
    form.elements.q.focus();
  }
  form.addEventListener('submit', event => { event.preventDefault(); render(); });
  form.elements.q.addEventListener('input', () => render());
  form.addEventListener('change', event => { if (event.target.tagName === 'SELECT') render(); });
  root.querySelectorAll('[data-clear]').forEach(button => button.addEventListener('click', clear));
  form.querySelector('[data-share]').addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(location.href); count.textContent = 'Filtered link copied.'; }
    catch (_) { count.textContent = 'Copy the current address from your browser to share these filters.'; }
  });
  addEventListener('popstate', restore);
  form.hidden = false;
  restore();
})();
