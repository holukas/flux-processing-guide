// Table of the variable names of FLUXNET, EddyPro, ONEFlux, REddyProc and diive (data/EddyPro_FLUXNET_Columns.qmd).
// Reads one CSV per source (data-sources on #epc) and builds the table, the source and quantity
// filters, the search, copy and CSV export. The filters are kept in the query string of the page.
(() => {
  const $ = id => document.getElementById(id);
  const root = $('epc');
  if (!root) return;

  // Sources: key, label, CSV file. The order is the order of the filter buttons.
  const SOURCES = JSON.parse(root.dataset.sources);
  // Quantities in a fixed order, each with its colour class (styles.css, .q-*)
  const QUANT = [['co2', 'CO2'], ['h2o', 'H2O, LE, ET'], ['ch4', 'CH4'], ['n2o', 'N2O'], ['cos', 'COS'],
    ['heat', 'Heat, H, T_SONIC'], ['wind', 'Wind, momentum'], ['stab', 'Stability, footprint'],
    ['air', 'Air, radiation'], ['soil', 'Soil'], ['veg', 'Vegetation'], ['other', 'Other gases'], ['time', 'Time, file, records'], ['meta', 'Site, instruments'],
    ['set', 'Processing settings'], ['custom', 'Custom'], ['bio', 'Biomet']];
  const KEY = Object.fromEntries(QUANT.map(([k, l]) => [l, k]));
  const HEAD = ['Column', 'Meaning', 'Unit', 'Quantity', 'Kind', 'Source'];

  // CSV with quoted fields (RFC 4180)
  function parseCsv(text) {
    const out = []; let row = [], field = '', q = false;
    for (let i = 0; i < text.length; i++) {
      const c = text[i];
      if (q) {
        if (c === '"') { if (text[i + 1] === '"') { field += '"'; i++; } else q = false; }
        else field += c;
      } else if (c === '"') q = true;
      else if (c === ',') { row.push(field); field = ''; }
      else if (c === '\n' || c === '\r') {
        if (c === '\r' && text[i + 1] === '\n') i++;
        row.push(field); out.push(row); row = []; field = '';
      } else field += c;
    }
    if (field !== '' || row.length) { row.push(field); out.push(row); }
    const [head, ...rows] = out.filter(r => r.length > 1);
    return rows.map(r => Object.fromEntries(head.map((h, i) => [h, r[i] ?? ''])));
  }

  const el = (tag, attrs = {}, ...kids) => {
    const e = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) k === 'class' ? (e.className = v) : e.setAttribute(k, v);
    e.append(...kids);
    return e;
  };

  let noteTime;
  function note(text) {
    const n = $('epc-note');
    n.textContent = text; n.hidden = false;
    clearTimeout(noteTime); noteTime = setTimeout(() => { n.hidden = true; }, 2000);
  }
  async function copy(text, what) {
    try { await navigator.clipboard.writeText(text); note('Copied: ' + what); }
    catch { note('The browser did not permit the copy'); }
  }

  Promise.all(SOURCES.map(s => fetch(s.file).then(r => r.text()).then(t =>
    parseCsv(t).map(d => ({ ...d, source: s.key, sourceLabel: s.label })))))
  .then(parts => {
    const data = parts.flat();
    const tbody = $('epc-rows'), srcBox = $('epc-src'), chips = $('epc-chips'), kindSel = $('epc-kind'), search = $('epc-q');
    const state = { src: '', quant: '', kind: '', q: '' };

    // Rows
    const rows = data.map(d => {
      const qs = d.quantity.split('; ');
      const tr = el('tr', { 'data-q': qs.map(q => KEY[q]).join(' '), 'data-k': d.kind, 'data-s': d.source });
      tr._d = d;
      tr.append(
        el('td', { class: 'c' }, el('button', { type: 'button', title: 'Copy the name' }, ...d.column.split('_').flatMap((p, i) => i ? ['_', el('wbr'), p] : [p]))),
        el('td', { class: 'm' }, d.meaning),
        el('td', { class: 'u', 'data-l': 'Unit' }, d.unit),
        el('td', { class: 'g', 'data-l': 'Quantity' }, ...qs.map(q => el('span', { class: 'tag q-' + KEY[q] }, q))),
        el('td', { class: 'k', 'data-l': 'Kind' }, d.kind),
        el('td', { class: 's', 'data-l': 'Source' }, el('span', { class: 'src s-' + d.source }, d.sourceLabel)));
      return tr;
    });
    tbody.replaceChildren(...rows);

    // Filters
    const count = key => data.filter(d => !key || d.source === key).length;
    [{ key: '', label: 'All' }, ...SOURCES].forEach(s => srcBox.append(
      el('button', { type: 'button', 'data-s': s.key, class: s.key ? 's-' + s.key : 's-all', 'aria-pressed': 'false' },
        s.label, el('span', { class: 'n' }, String(count(s.key))))));
    QUANT.forEach(([k, l]) => chips.append(el('button', { type: 'button', class: 'q-' + k, 'data-q': k, 'aria-pressed': 'false' }, l)));
    const allKinds = [...new Set(data.map(d => d.kind))];

    const visible = () => rows.filter(r => !r.hidden);
    function apply() {
      // Kinds of the selected source and quantity only, with their number of columns. A kind that
      // does not fit the new source or quantity is dropped, so these filters never give an empty table.
      const inSrcQuant = d => (!state.src || d.source === state.src) &&
        (!state.quant || d.quantity.split('; ').some(q => KEY[q] === state.quant));
      const kinds = allKinds.map(k => [k, data.filter(d => d.kind === k && inSrcQuant(d)).length]).filter(([, n]) => n);
      if (state.kind && !kinds.some(([k]) => k === state.kind)) state.kind = '';
      kindSel.replaceChildren(el('option', { value: '' }, 'All kinds'), ...kinds.map(([k, n]) => el('option', { value: k }, `${k} (${n})`)));
      kindSel.value = state.kind;
      let n = 0;
      for (const r of rows) {
        const d = r._d;
        const ok = (!state.src || d.source === state.src) &&
          (!state.quant || r.dataset.q.split(' ').includes(state.quant)) &&
          (!state.kind || d.kind === state.kind) &&
          (!state.q || [d.column, d.meaning, d.unit].some(v => v.toLowerCase().includes(state.q)));
        r.hidden = !ok; n += ok;
      }
      srcBox.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.s === state.src)));
      chips.querySelectorAll('button').forEach(b => {
        b.setAttribute('aria-pressed', String(b.dataset.q === state.quant));
        // Quantities that the selected source does not have are dimmed
        b.disabled = !data.some(d => (!state.src || d.source === state.src) && d.quantity.split('; ').some(q => KEY[q] === b.dataset.q));
      });
      $('epc-count').textContent = n === rows.length ? `${n} columns` : `${n} of ${rows.length} columns`;
      $('epc-none').hidden = n > 0;
      if (!n) {
        // Name the filters that are set, so it is clear which one to change
        const set = [state.src && 'source ' + SOURCES.find(s => s.key === state.src)?.label,
          state.quant && 'quantity ' + QUANT.find(([k]) => k === state.quant)?.[1],
          state.kind && 'kind ' + state.kind, state.q && `search "${state.q}"`].filter(Boolean);
        $('epc-none-why').textContent = set.length ? ' Filters set: ' + set.join(', ') + '.' : '';
      }
      const p = new URLSearchParams(Object.entries(state).filter(([, v]) => v));
      history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash);
    }
    srcBox.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      state.src = b.dataset.s; apply();
    });
    chips.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || b.disabled) return;
      state.quant = state.quant === b.dataset.q ? '' : b.dataset.q; apply();
    });
    kindSel.onchange = () => { state.kind = kindSel.value; apply(); };
    search.oninput = () => { state.q = search.value.trim().toLowerCase(); apply(); };
    const reset = () => { Object.assign(state, { src: '', quant: '', kind: '', q: '' }); search.value = ''; apply(); };
    $('epc-reset').onclick = reset; $('epc-none-reset').onclick = reset;

    // Sorting: by column name at the start; a click on a header sorts by that column, a second click reverses
    const fields = ['column', 'meaning', 'unit', 'quantity', 'kind', 'sourceLabel'];
    let sortBy = -1, asc = true;
    const ths = [...root.querySelectorAll('thead th')];
    function sortRows(i) {
      asc = sortBy === i ? !asc : true; sortBy = i;
      const f = fields[i];
      // Placeholders such as <FLUX> sort by their name, not before all letters
      const val = d => d[f].toLowerCase().replace(/[<>]/g, '');
      rows.sort((a, b) => (val(a._d) < val(b._d) ? -1 : val(a._d) > val(b._d) ? 1 : 0) * (asc ? 1 : -1));
      tbody.replaceChildren(...rows);
      ths.forEach((h, j) => h.setAttribute('aria-sort', j === i ? (asc ? 'ascending' : 'descending') : 'none'));
    }
    ths.forEach((th, i) => th.addEventListener('click', () => sortRows(i)));
    sortRows(0);

    // Copy and export the rows that the filters show
    const cells = r => { const d = r._d; return [d.column, d.meaning, d.unit, d.quantity, d.kind, d.sourceLabel]; };
    const toCsv = R => R.map(r => r.map(v => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v).join(',')).join('\n') + '\n';
    $('epc-copy').onclick = () => copy([HEAD, ...visible().map(cells)].map(r => r.join('\t')).join('\n'), `${visible().length} rows, for a spreadsheet`);
    $('epc-csv').onclick = () => {
      const a = el('a', { href: URL.createObjectURL(new Blob([toCsv([HEAD, ...visible().map(cells)])], { type: 'text/csv;charset=utf-8' })),
        download: `output_columns_${state.src || 'all'}${state.quant ? '_' + state.quant : ''}.csv` });
      document.body.append(a); a.click(); a.remove();
    };
    $('epc-link').onclick = () => copy(location.href, 'link with the filters');
    tbody.addEventListener('click', e => { const b = e.target.closest('td.c button'); if (b) copy(b.textContent, b.textContent); });

    // The header row stays below the sticky filter bar, whose height changes with the window
    const tools = root.querySelector('.epc-tools');
    const setH = () => root.style.setProperty('--epc-toolsh', tools.offsetHeight + 'px');
    new ResizeObserver(setH).observe(tools); setH();

    // Filters from the link
    const p0 = new URLSearchParams(location.search);
    for (const k of Object.keys(state)) state[k] = p0.get(k) || '';
    search.value = state.q;
    apply();
  });
})();
