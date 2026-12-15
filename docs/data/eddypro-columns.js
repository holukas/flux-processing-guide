// Table of the columns of the EddyPro FLUXNET output file (data/EddyPro_FLUXNET_Columns.qmd).
// Reads eddypro_fluxnet_columns.csv and builds the table, the quantity filter, the search,
// copy and CSV export. The filters are kept in the query string of the page.
(() => {
  const $ = id => document.getElementById(id);
  const root = $('epc');
  if (!root) return;

  // Quantities in a fixed order, each with its colour class (styles.css, .q-*)
  const QUANT = [['co2', 'CO2'], ['h2o', 'H2O, LE, ET'], ['ch4', 'CH4'], ['n2o', 'N2O'], ['cos', 'COS'],
    ['heat', 'Heat, H, T_SONIC'], ['wind', 'Wind, momentum'], ['stab', 'Stability, footprint'],
    ['air', 'Air, radiation'], ['time', 'Time, file, records'], ['meta', 'Site, instruments'],
    ['set', 'Processing settings'], ['custom', 'Custom'], ['bio', 'Biomet']];
  const KEY = Object.fromEntries(QUANT.map(([k, l]) => [l, k]));
  const HEAD = ['Col.', 'Column', 'Meaning', 'Unit', 'Quantity', 'Kind'];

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

  fetch(root.dataset.src).then(r => r.text()).then(text => {
    const data = parseCsv(text);
    const tbody = $('epc-rows'), chips = $('epc-chips'), kindSel = $('epc-kind'), search = $('epc-q');
    const state = { quant: '', kind: '', q: '' };

    // Rows
    const rows = data.map(d => {
      const qs = d.quantity.split('; ');
      const tr = el('tr', { 'data-q': qs.map(q => KEY[q]).join(' '), 'data-k': d.kind });
      tr._d = d;
      tr.append(
        el('td', { class: 'n', 'data-l': 'Col.' }, d.position),
        el('td', { class: 'c' }, el('button', { type: 'button', title: 'Copy the name' }, ...d.column.split('_').flatMap((p, i) => i ? ['_', el('wbr'), p] : [p]))),
        el('td', { class: 'm' }, d.meaning),
        el('td', { class: 'u', 'data-l': 'Unit' }, d.unit),
        el('td', { class: 'g', 'data-l': 'Quantity' }, ...qs.map(q => el('span', { class: 'tag q-' + KEY[q] }, q))),
        el('td', { class: 'k', 'data-l': 'Kind' }, d.kind));
      return tr;
    });
    tbody.replaceChildren(...rows);

    // Filters
    QUANT.forEach(([k, l]) => chips.append(el('button', { type: 'button', class: 'q-' + k, 'data-q': k, 'aria-pressed': 'false' }, l)));
    [...new Set(data.map(d => d.kind))].forEach(k => kindSel.append(el('option', { value: k }, k)));

    const visible = () => rows.filter(r => !r.hidden);
    function apply() {
      let n = 0;
      for (const r of rows) {
        const d = r._d;
        const ok = (!state.quant || r.dataset.q.split(' ').includes(state.quant)) &&
          (!state.kind || d.kind === state.kind) &&
          (!state.q || [d.column, d.meaning, d.unit].some(v => v.toLowerCase().includes(state.q)));
        r.hidden = !ok; n += ok;
      }
      chips.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.q === state.quant)));
      kindSel.value = state.kind;
      $('epc-count').textContent = n === rows.length ? `${n} columns` : `${n} of ${rows.length} columns`;
      $('epc-none').hidden = n > 0;
      const p = new URLSearchParams(Object.entries(state).filter(([, v]) => v));
      history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : '') + location.hash);
    }
    chips.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      state.quant = state.quant === b.dataset.q ? '' : b.dataset.q; apply();
    });
    kindSel.onchange = () => { state.kind = kindSel.value; apply(); };
    search.oninput = () => { state.q = search.value.trim().toLowerCase(); apply(); };
    $('epc-reset').onclick = () => { Object.assign(state, { quant: '', kind: '', q: '' }); search.value = ''; apply(); };

    // Sorting: a click on a header sorts by that column, a second click reverses
    const fields = ['position', 'column', 'meaning', 'unit', 'quantity', 'kind'];
    let sortBy = 0, asc = true;
    const ths = [...root.querySelectorAll('thead th')];
    ths.forEach((th, i) => th.addEventListener('click', () => {
      asc = sortBy === i ? !asc : true; sortBy = i;
      const f = fields[i];
      const val = d => f === 'position' ? (d.position === '' ? Infinity : +d.position) : d[f].toLowerCase();
      rows.sort((a, b) => (val(a._d) < val(b._d) ? -1 : val(a._d) > val(b._d) ? 1 : 0) * (asc ? 1 : -1));
      tbody.replaceChildren(...rows);
      ths.forEach((h, j) => h.setAttribute('aria-sort', j === i ? (asc ? 'ascending' : 'descending') : 'none'));
    }));

    // Copy and export the rows that the filters show
    const cells = r => { const d = r._d; return [d.position, d.column, d.meaning, d.unit, d.quantity, d.kind]; };
    const toCsv = R => R.map(r => r.map(v => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v).join(',')).join('\n') + '\n';
    $('epc-copy').onclick = () => copy([HEAD, ...visible().map(cells)].map(r => r.join('\t')).join('\n'), `${visible().length} rows, for a spreadsheet`);
    $('epc-csv').onclick = () => {
      const a = el('a', { href: URL.createObjectURL(new Blob([toCsv([HEAD, ...visible().map(cells)])], { type: 'text/csv;charset=utf-8' })),
        download: `eddypro_fluxnet_columns_${state.quant || 'all'}.csv` });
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
