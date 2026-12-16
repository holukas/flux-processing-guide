// Table of the variable names of FLUXNET, ICOS, EddyPro (FLUXNET file and full_output), REddyProc and diive
// (data/EddyPro_FLUXNET_Columns.qmd).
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
  const HEAD = ['Name', 'Meaning', 'Unit', 'Quantity', 'Kind', 'Source'];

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

  // A source without a file has no rows of its own: a row joins it with the column also_in of its CSV,
  // e.g. ICOS for the names of the FLUXNET product that ICOS products use too
  const LABEL = Object.fromEntries(SOURCES.map(s => [s.key, s.label]));
  Promise.all(SOURCES.filter(s => s.file).map(s => fetch(s.file).then(r => r.text()).then(t =>
    parseCsv(t).map(d => {
      const srcs = [s.key, ...(d.also_in || '').split('; ').filter(k => LABEL[k])];
      return { ...d, source: s.key, srcs, sourceLabel: srcs.map(k => LABEL[k]).join(', ') };
    }))))
  .then(parts => {
    const data = parts.flat();
    const tbody = $('epc-rows'), srcBox = $('epc-src'), chips = $('epc-chips'), kindSel = $('epc-kind'), search = $('epc-q');
    const state = { src: '', quant: '', kind: '', q: '' };
    const URLKEY = { src: 'src', quant: 'quant', kind: 'kind', q: 'search' };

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
        el('td', { class: 's', 'data-l': 'Source' }, ...d.srcs.map(k => el('span', { class: 'src s-' + k }, LABEL[k]))));
      return tr;
    });
    tbody.replaceChildren(...rows);

    // Filters
    const count = key => data.filter(d => !key || d.srcs.includes(key)).length;
    [{ key: '', label: 'All' }, ...SOURCES].forEach(s => srcBox.append(
      el('button', { type: 'button', 'data-s': s.key, class: s.key ? 's-' + s.key : 's-all', 'aria-pressed': 'false' },
        s.label, el('span', { class: 'n' }, String(count(s.key))))));
    QUANT.forEach(([k, l]) => chips.append(el('button', { type: 'button', class: 'q-' + k, 'data-q': k, 'aria-pressed': 'false' }, l)));
    const allKinds = [...new Set(data.map(d => d.kind))];

    // Search. Text is compared without case, spaces, hyphens and underscores, and with µ as u, so
    // "gap filled" finds "gap-filled" and "umol" finds "µmol". A real name such as NEE_U50_f, RECO_DT_CUT_50
    // or SWC_1_1_1 also finds the row with placeholders (NEE_<S>_f, RECO_DT_CUT_XX, SWC).
    const norm = v => v.toLowerCase().replace(/µ/g, 'u').replace(/[\s\-_]+/g, '');
    const SYNONYMS = { soilmoisture: ['soilwater'], rain: ['precipitation'], rainfall: ['precipitation'] };
    const escRe = v => v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    for (const r of rows) {
      const d = r._d;
      d._name = norm(d.column);
      d._text = norm(d.meaning + ' ' + d.unit);
      if (/<[A-Za-z]+>|(^|_)XX(_|$)|#/.test(d.column)) {
        const re = escRe(d.column).replace(/<[A-Za-z]+>/g, '(.+?)').replace(/(^|_)XX(?=_|$)/g, '$1\\d{2}').replace(/#/g, '\\d+');
        d._re = new RegExp('^' + re + '$', 'i');
      }
      // Real names of a placeholder row, for searches with a part of a name such as CUT_50
      if (/<[A-Za-z]+>|(^|_)XX(_|$)|#/.test(d.column)) d._inst = expand(d);
      r._hit = el('span', { class: 'epc-hit' });
      r.cells[0].append(r._hit);
    }
    // Values of the placeholders, to build the real names of a row. <S> differs between REddyProc and diive.
    function expand(d) {
      const P = ['05', '16', '25', '50', '75', '84', '95'];
      const V = {
        S: d.source === 'reddyproc' ? ['uStar', 'U05', 'U50', 'U95'] : ['CUT', 'VUT'].flatMap(t => P.map(p => t + '_' + p)),
        FLUX: ['NEE', 'FC', 'FH2O', 'LE', 'ET', 'H', 'TAU', 'FCH4', 'FN2O'], GAS: ['CO2', 'H2O', 'CH4', 'N2O'],
        GF: ['gfRF', 'gfXG', 'gfXGWN', 'gfMDS'], M: ['DV', 'OF', 'RP'],
        TEST: ['ABSLIM', 'HAMPEL', 'NEGNIGHT', 'LOCALSD', 'ZSCORE', 'ZSCOREROLLING', 'INCRZ', 'LOF', 'TRIMLOW', 'MANUAL', 'NEGNIGHTS'],
      };
      let out = [d.column];
      const step = (re, vals, pre = '') => { out = out.flatMap(s => re.test(s) ? vals.map(v => s.replace(re, pre + v)) : [s]); };
      for (const [k, vals] of Object.entries(V)) step(new RegExp('<' + k + '>'), vals);
      step(/(^|_)XX(?=_|$)/, P, '$1');
      step(/#/, ['1', '2', '3']);
      return out.filter(s => !/<[A-Za-z]+>/.test(s));
    }
    // Score of a row for the search: lower is better, null is no match
    function score(d, q) {
      const cands = [q];
      if (!/\s/.test(q)) {
        for (const re of [/_\d+_\d+_\d+$/, /_\d+$/]) { const c = q.replace(re, ''); if (c !== q && c) cands.push(c); }
      }
      const lower = d.column.toLowerCase();
      if (lower === q.toLowerCase()) return [0];
      const viaPattern = d._re && cands.find(c => d._re.test(c));
      if (viaPattern || cands.slice(1).some(c => lower === c.toLowerCase())) return [1, 'matches ' + q];
      // A search with an underscore is a name: it keeps its underscores and is not searched in the meanings
      if (q.includes('_')) {
        const ql = q.toLowerCase();
        if (lower.startsWith(ql)) return [2];
        if (lower.includes(ql)) return [3];
        const inst = d._inst && d._inst.find(s => s.toLowerCase().includes(ql));
        return inst ? [3.5, 'e.g. ' + inst] : null;
      }
      const qn = norm(q);
      if (!qn) return [5];
      if (d._name.startsWith(qn)) return [2];
      if (d._name.includes(qn)) return [3];
      const inst = d._inst && qn.length > 1 && d._inst.find(s => norm(s).includes(qn));
      if (inst) return [3.5, 'e.g. ' + inst];
      if ([qn, ...(SYNONYMS[qn] || [])].some(t => d._text.includes(t))) return [4];
      return null;
    }

    // Name parts in the search, e.g. CUT or U50, explained with the rows of the Name parts table (#epc-parts-src)
    const PARTS = new Map(), LOWER = new Map();
    document.querySelectorAll('#epc-parts-src tbody tr').forEach(tr => {
      const text = [...tr.cells].map(c => c.textContent.trim()).join(': ');
      // Codes of the Part column, and values given in the meaning (e.g. U50, gfXG), without gas and flux names.
      // Each code is kept as written and in lower case: "f" is the REddyProc suffix, "F" the ONEFlux one.
      tr.querySelectorAll('code').forEach(c => {
        const k = c.textContent.trim().replace(/^_/, '');
        if (!k || /[<#]/.test(k) || (!tr.cells[0].contains(c) && /^(CO2|H2O|CH4|N2O|COS|FC|\d)$/.test(k))) return;
        if (!PARTS.has(k)) PARTS.set(k, text);
        if (!LOWER.has(k.toLowerCase())) LOWER.set(k.toLowerCase(), text);
      });
    });
    const partsBox = $('epc-parts');
    function showParts() {
      const toks = state.q ? state.q.split(/[\s_]+/) : [];
      const hits = [...new Set(toks.map(t => PARTS.get(t) || LOWER.get(t.toLowerCase())).filter(Boolean))].slice(0, 4);
      partsBox.replaceChildren(...hits.map(h => el('span', {}, h)));
      partsBox.hidden = !hits.length;
    }

    const visible = () => [...tbody.rows].filter(r => !r.hidden);
    function apply() {
      // Kinds of the selected source and quantity only, with their number of names. A kind that
      // does not fit the new source or quantity is dropped, so these filters never give an empty table.
      const inSrcQuant = d => (!state.src || d.srcs.includes(state.src)) &&
        (!state.quant || d.quantity.split('; ').some(q => KEY[q] === state.quant));
      const kinds = allKinds.map(k => [k, data.filter(d => d.kind === k && inSrcQuant(d)).length]).filter(([, n]) => n);
      if (state.kind && !kinds.some(([k]) => k === state.kind)) state.kind = '';
      kindSel.replaceChildren(el('option', { value: '' }, 'All kinds'), ...kinds.map(([k, n]) => el('option', { value: k }, `${k} (${n})`)));
      kindSel.value = state.kind;
      let n = 0;
      const shown = [];
      rows.forEach((r, i) => {
        const d = r._d;
        const sc = state.q ? score(d, state.q) : [0];
        const ok = !!sc && (!state.src || d.srcs.includes(state.src)) &&
          (!state.quant || r.dataset.q.split(' ').includes(state.quant)) &&
          (!state.kind || d.kind === state.kind);
        r.hidden = !ok; n += ok;
        r._hit.textContent = ok && sc[1] ? sc[1] : '';
        if (ok) shown.push([sc[0], i, r]);
      });
      // With a search, the best matches come first: exact name, real name of a placeholder row,
      // name starting with the search, name containing it, then meaning or unit. Ties keep the sort order.
      shown.sort((x, y) => x[0] - y[0] || x[1] - y[1]);
      tbody.replaceChildren(...shown.map(x => x[2]), ...rows.filter(r => r.hidden));
      srcBox.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.s === state.src)));
      chips.querySelectorAll('button').forEach(b => {
        b.setAttribute('aria-pressed', String(b.dataset.q === state.quant));
        // Quantities that the selected source does not have are dimmed
        b.disabled = !data.some(d => (!state.src || d.srcs.includes(state.src)) && d.quantity.split('; ').some(q => KEY[q] === b.dataset.q));
      });
      showParts();
      $('epc-count').textContent = n === rows.length ? `${n} names` : `${n} of ${rows.length} names`;
      $('epc-none').hidden = n > 0;
      if (!n) {
        // Name the filters that are set, so it is clear which one to change
        const set = [state.src && 'source ' + SOURCES.find(s => s.key === state.src)?.label,
          state.quant && 'quantity ' + QUANT.find(([k]) => k === state.quant)?.[1],
          state.kind && 'kind ' + state.kind, state.q && `search "${state.q}"`].filter(Boolean);
        $('epc-none-why').textContent = set.length ? ' Filters set: ' + set.join(', ') + '.' : '';
      }
      // The search is "search" in the link: Quarto's site search uses "q" for itself
      const p = new URLSearchParams(Object.entries(URLKEY).filter(([k]) => state[k]).map(([k, u]) => [u, state[k]]));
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
    const clearBtn = $('epc-q-clear');
    search.oninput = () => { state.q = search.value.trim(); clearBtn.hidden = !search.value; apply(); };
    const clearSearch = () => { search.value = ''; state.q = ''; clearBtn.hidden = true; apply(); search.focus(); };
    clearBtn.onclick = clearSearch;
    search.addEventListener('keydown', e => { if (e.key === 'Escape' && search.value) { e.preventDefault(); clearSearch(); } });
    const reset = () => { Object.assign(state, { src: '', quant: '', kind: '', q: '' }); search.value = ''; clearBtn.hidden = true; apply(); };
    $('epc-reset').onclick = reset; $('epc-none-reset').onclick = reset;

    // Sorting: by name at the start; a click on a header sorts by that column, a second click reverses
    const fields = ['column', 'meaning', 'unit', 'quantity', 'kind', 'sourceLabel'];
    let sortBy = -1, asc = true;
    const ths = [...root.querySelectorAll('thead th')];
    function sortRows(i) {
      asc = sortBy === i ? !asc : true; sortBy = i;
      const f = fields[i];
      // Placeholders such as <FLUX> sort by their name, not before all letters
      const val = d => d[f].toLowerCase().replace(/[<>]/g, '');
      rows.sort((a, b) => (val(a._d) < val(b._d) ? -1 : val(a._d) > val(b._d) ? 1 : 0) * (asc ? 1 : -1));
      ths.forEach((h, j) => h.setAttribute('aria-sort', j === i ? (asc ? 'ascending' : 'descending') : 'none'));
    }
    ths.forEach((th, i) => th.addEventListener('click', () => { sortRows(i); apply(); }));
    sortRows(0);

    // Copy and export the rows that the filters show
    const cells = r => { const d = r._d; return [d.column, d.meaning, d.unit, d.quantity, d.kind, d.sourceLabel]; };
    const toCsv = R => R.map(r => r.map(v => /[",\n]/.test(v) ? `"${v.replace(/"/g, '""')}"` : v).join(',')).join('\n') + '\n';
    $('epc-copy').onclick = () => copy([HEAD, ...visible().map(cells)].map(r => r.join('\t')).join('\n'), `${visible().length} rows, for a spreadsheet`);
    $('epc-csv').onclick = () => {
      const a = el('a', { href: URL.createObjectURL(new Blob([toCsv([HEAD, ...visible().map(cells)])], { type: 'text/csv;charset=utf-8' })),
        download: `variable_names_${state.src || 'all'}${state.quant ? '_' + state.quant : ''}.csv` });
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
    for (const [k, u] of Object.entries(URLKEY)) state[k] = p0.get(u) || '';
    search.value = state.q;
    clearBtn.hidden = !search.value;
    apply();
  });
})();
