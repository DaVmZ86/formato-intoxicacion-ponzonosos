/* =========================================================================
   Lógica de la webapp: captura, guardado automático, validación,
   confirmación, vista previa, impresión y PDF.
   ========================================================================= */
(function () {
  'use strict';

  const STORE = 'sipe_c1_alacran_v1';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- índice de campos ---------- */
  const FIELDS = {};
  SECTIONS.forEach(s => s.fields.forEach(f => { if (f.id) { f.sec = s.id; FIELDS[f.id] = f; } }));

  const pad = n => String(n).padStart(2, '0');
  const hoyISO = () => { const d = new Date(); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
  const ahora = () => { const d = new Date(); return `${pad(d.getHours())}:${pad(d.getMinutes())}`; };

  function defaults() {
    const s = {};
    Object.values(FIELDS).forEach(f => {
      if (f.def === undefined) return;
      s[f.id] = f.def === 'today' ? hoyISO() : f.def === 'now' ? ahora() : f.def;
    });
    return s;
  }

  let state;
  try { state = JSON.parse(localStorage.getItem(STORE)) || defaults(); } catch (e) { state = defaults(); }

  /* ---------- lectura de valores ---------- */
  function raw(id) {
    const f = FIELDS[id];
    if (f.type === 'dmy') return { d: state[id + '_d'] || '', m: state[id + '_m'] || '', y: state[id + '_y'] || '' };
    const v = state[id];
    if (f.type === 'check' || f.type === 'symptoms' || f.type === 'rows') return Array.isArray(v) ? v : [];
    return v ?? '';
  }
  function visible(id) { const f = FIELDS[id]; return !f.when || !!f.when(g); }
  function empty(f) {
    if (f.type === 'dmy') return { d: '', m: '', y: '' };
    if (['check', 'symptoms', 'rows'].includes(f.type)) return [];
    return '';
  }
  /* valor solo si el campo está visible (los campos ocultos no se imprimen) */
  function g(id) {
    const f = FIELDS[id];
    if (!f) return '';
    return visible(id) ? raw(id) : empty(f);
  }
  function filled(id) {
    const f = FIELDS[id], v = g(id);
    if (f.type === 'dmy') return !!(v.d || v.m || v.y);
    if (f.type === 'rows') return v.some(filaLlena);
    if (Array.isArray(v)) return v.length > 0;
    return String(v).trim() !== '';
  }

  /* ---------- guardado ---------- */
  let saveT;
  function save() {
    clearTimeout(saveT);
    saveT = setTimeout(() => {
      try {
        localStorage.setItem(STORE, JSON.stringify(state));
        $('#savedInfo').textContent = 'Guardado ' + ahora();
      } catch (e) { $('#savedInfo').textContent = 'No se pudo guardar'; }
    }, 250);
  }

  function toast(msg) {
    const t = $('#toast'); t.textContent = msg; t.classList.add('show');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('show'), 2600);
  }

  /* ---------- construcción del formulario ---------- */
  const reqMark = f => f.req ? ' <span class="req">*</span>' : '';

  /* Opción única con pocas opciones cortas → control segmentado; si no → píldoras */
  const CK = `<span class="ck">${ICON('check')}</span>`;
  function chips(f, opts, multi) {
    const v = raw(f.id);
    const seg = !multi && opts.length <= 4 && opts.every(o => o.length <= 16);
    return `<div class="${seg ? 'seg' : 'chips'}" role="${multi ? 'group' : 'radiogroup'}" aria-label="${esc(f.label)}">` + opts.map(o => {
      const on = multi ? v.includes(o) : v === o;
      return `<button type="button" class="chip${multi ? ' multi' : ''}${on ? ' on' : ''}" data-chip="${f.id}" data-v="${esc(o)}"
        role="${multi ? 'checkbox' : 'radio'}" aria-checked="${on}">${multi ? CK : ''}${esc(o)}</button>`;
    }).join('') + '</div>';
  }

  function inputAttrs(f) {
    let a = `data-id="${f.id}" id="f_${f.id}"`;
    if (f.ph) a += ` placeholder="${esc(f.ph)}"`;
    if (f.max && f.type !== 'number') a += ` maxlength="${f.max}"`;
    if (f.type === 'number') { if (f.min !== undefined) a += ` min="${f.min}"`; if (f.max !== undefined) a += ` max="${f.max}"`; if (f.step) a += ` step="${f.step}"`; }
    if (f.inputmode) a += ` inputmode="${f.inputmode}"`;
    if (f.list) a += ` list="${f.list}"`;
    if (f.upper) a += ` class="upper"`;
    return a;
  }

  function fieldHTML(f) {
    const w = `w${f.w || 4}`;
    const hid = f.when && !visible(f.id) ? ' hidden' : '';
    const wrapAttr = `class="fld ${w}${hid}" data-field="${f.id}"`;
    switch (f.type) {
      case 'sub': return `<h3 class="sub">${esc(f.text)}</h3>`;
      case 'note': return `<div class="notice">${ICON('alert')}<span>${esc(f.text)}</span></div>`;
      case 'actions': return `<div class="actions-row">${f.actions.map(a =>
        `<button type="button" class="btn btn-soft btn-sm" data-act="${a.act}">${ICON('copy')}${esc(a.text)}</button>`).join('')}</div>`;
      case 'radio': case 'check':
        return `<div ${wrapAttr}><span class="fl-l">${esc(f.label)}${reqMark(f)}${f.type === 'check' ? '<span class="hint">(puede marcar varias)</span>' : ''}</span>${chips(f, f.options, f.type === 'check')}</div>`;
      case 'textarea':
        return `<label ${wrapAttr}><span class="fl-l">${esc(f.label)}${reqMark(f)}</span><textarea ${inputAttrs(f)}>${esc(raw(f.id))}</textarea></label>`;
      case 'dmy': {
        const v = raw(f.id);
        return `<div ${wrapAttr}><span class="fl-l">${esc(f.label)}</span><div class="dmy">
          <input type="text" inputmode="numeric" maxlength="2" placeholder="Día" data-id="${f.id}_d" value="${esc(v.d)}" aria-label="Día">
          <input type="text" inputmode="numeric" maxlength="2" placeholder="Mes" data-id="${f.id}_m" value="${esc(v.m)}" aria-label="Mes">
          <input type="text" inputmode="numeric" maxlength="4" placeholder="Año" data-id="${f.id}_y" value="${esc(v.y)}" aria-label="Año">
        </div></div>`;
      }
      case 'symptoms': return symptomsHTML(f, wrapAttr);
      case 'rows': return `<div ${wrapAttr}><span class="fl-l">${esc(f.label)}</span><div class="rows-wrap" id="rowsWrap"></div></div>`;
      default: {
        const type = f.type === 'text' ? 'text' : f.type;
        let extra = '';
        if (f.calc) extra += `<span class="calc-tag" data-calctag="${f.id}">⚙ Automático</span>
          <button type="button" class="calc-btn" data-calc="${f.id}" hidden title="Volver a calcular automáticamente">↻ Calcular</button>`;
        const calcHint = f.calc ? `<span class="calc-hint" data-calchint="${f.id}"></span>` : '';
        return `<${f.calc ? 'div' : 'label'} ${wrapAttr}><span class="fl-l">${esc(f.label)}${reqMark(f)}${extra}</span>
          <input type="${type}" ${inputAttrs(f)} value="${esc(raw(f.id))}">${calcHint}<span class="warn" data-warn="${f.id}"></span></${f.calc ? 'div' : 'label'}>`;
      }
    }
  }

  const GRADO_TXT = { 1: 'Grado 1 · leve', 2: 'Grado 2 · moderado', 3: 'Grado 3 · grave' };
  /* grado de intoxicación = el mayor grado entre los signos marcados */
  const gradoMax = () => raw('sintomas').reduce((m, t) => {
    const s = CAT.sintomas.find(x => x[1] === t); return s ? Math.max(m, +s[0]) : m;
  }, 0);

  function symptomsHTML(f, wrapAttr) {
    const groups = [];
    CAT.sintomas.forEach(([l, t]) => {
      if (!groups.length || groups[groups.length - 1].l !== l) groups.push({ l, items: [] });
      groups[groups.length - 1].items.push(t);
    });
    const v = raw(f.id);
    return `<div ${wrapAttr}>
      <div class="sym-tools"><div class="search">${ICON('search')}<input type="text" id="symFilter" placeholder="Buscar signo o síntoma" aria-label="Buscar signo o síntoma"></div>
        <span class="sym-count" id="symCount"></span></div>
      <div class="sym-grid">${groups.map(gr => `<div class="sym-grp" data-grp><span class="sym-letter g${gr.l}" title="${GRADO_TXT[gr.l]}">Grado ${gr.l}</span>
        <div class="chips">${gr.items.map(t => `<button type="button" class="chip multi${v.includes(t) ? ' on' : ''}" data-chip="${f.id}"
          data-v="${esc(t)}" role="checkbox" aria-checked="${v.includes(t)}">${CK}${esc(t)}</button>`).join('')}</div></div>`).join('')}
      </div></div>`;
  }

  /* Tabla de frascos de faboterápico */
  const VIAS = [['IM', 'Intramuscular'], ['IV', 'Intravenosa']];
  function filaLlena(r) { return !!(r && (r.n || r.hora || r.lote || r.folio || r.cad || r.via)); }
  function rowsHTML() {
    const rows = raw('frascos');
    const list = rows.length ? rows : [{}];
    let h = `<table class="rows"><thead><tr><th>No. de frasco</th><th>Hora de aplicación</th><th>Lote</th><th>Folio</th><th>Fecha de caducidad</th><th>Vía</th><th></th></tr></thead><tbody>`;
    list.forEach((r, i) => {
      h += `<tr>
        <td class="n"><input type="number" min="1" data-row="${i}" data-k="n" value="${esc(r.n)}" placeholder="${i + 1}" aria-label="Número de frasco"></td>
        <td class="hora"><input type="time" data-row="${i}" data-k="hora" value="${esc(r.hora)}" aria-label="Hora de aplicación"></td>
        <td><input type="text" class="upper" data-row="${i}" data-k="lote" value="${esc(r.lote)}" aria-label="Lote"></td>
        <td><input type="text" class="upper" data-row="${i}" data-k="folio" value="${esc(r.folio)}" aria-label="Folio"></td>
        <td class="cad"><input type="date" data-row="${i}" data-k="cad" value="${esc(r.cad)}" aria-label="Fecha de caducidad"></td>
        <td class="via"><div class="chips">${VIAS.map(([o, t]) => `<button type="button" class="chip${r.via === o ? ' on' : ''}" data-rowchip="${i}" data-v="${o}" title="${t}">${o === 'IM' ? 'I.M.' : 'I.V.'}</button>`).join('')}</div></td>
        <td class="del"><button type="button" class="btn-icon" data-delrow="${i}" title="Quitar renglón" aria-label="Quitar renglón">${ICON('x')}</button></td></tr>`;
    });
    h += `</tbody></table><button type="button" class="btn btn-soft btn-sm" data-act="addRow" ${list.length >= 10 ? 'disabled' : ''}>${ICON('plus')}Agregar frasco</button>`;
    return h;
  }

  const SEC_ICON = { s1: 'bell', s2: 'building', s3: 'idcard', s4: 'pin', s5: 'clipboard', s6: 'body',
    s7: 'pulse', s8: 'steth', s9: 'syringe', s10: 'flask', s11: 'pen' };
  const GRUPOS = [
    { t: 'Caso', s: ['s1', 's2', 's3'] }, { t: 'Agresión', s: ['s4', 's5', 's6'] }, { t: 'Síntomas', s: ['s7'] },
    { t: 'Antecedentes', s: ['s8'] }, { t: 'Tratamiento', s: ['s9', 's10'] }, { t: 'POSS', s: ['s11'] },
  ];
  const secLabel = s => `Sección ${s.num}`;

  function renderForm() {
    $('#form').innerHTML = SECTIONS.map(s => `
      <section class="card" id="${s.id}" aria-labelledby="h_${s.id}">
        <div class="card-h"><span class="sicon">${ICON(SEC_ICON[s.id])}</span>
          <div class="sp"><h2 id="h_${s.id}">${esc(s.title)}</h2><div class="smeta">${secLabel(s)} · <span data-sprog="${s.id}"></span></div></div>
          <span class="sbadge" data-sbadge="${s.id}"></span></div>
        <div class="card-b">${s.fields.map(fieldHTML).join('')}</div>
      </section>`).join('');
    $('#navList').innerHTML = SECTIONS.map(s =>
      `<a href="#${s.id}" data-nav="${s.id}" title="${esc(s.title)}"><span class="nic">${ICON(SEC_ICON[s.id])}</span>
        <span class="ntit"><small>${secLabel(s).toUpperCase()}</small>${esc(s.title)}</span>
        <span class="ncount" data-ncount="${s.id}"></span><span class="ndone">${ICON('check')}</span></a>`).join('');
    $('#tabs').innerHTML = GRUPOS.map((gr, i) => `<button type="button" data-tab="${i}">${gr.t}</button>`).join('');
    const rw = $('#rowsWrap'); if (rw) rw.innerHTML = rowsHTML();
    refresh();
  }

  /* ---------- actualización de visibilidad, avance y avisos ---------- */
  /* edad cumplida en años a la fecha de referencia */
  function edadAnios(fnac, ref) {
    if (!fnac) return '';
    const n = new Date(fnac + 'T00:00'), r = ref ? new Date(ref + 'T00:00') : new Date();
    if (isNaN(n) || isNaN(r) || n > r) return '';
    let a = r.getFullYear() - n.getFullYear();
    const m = r.getMonth() - n.getMonth();
    if (m < 0 || (m === 0 && r.getDate() < n.getDate())) a--;
    return String(a);
  }

  function warnings(id) {
    const v = g(id);
    if (!v) return '';
    const f = FIELDS[id];
    if (id === 'cp') return /^\d{5}$/.test(v) ? '' : 'El C.P. debe tener 5 dígitos.';
    if (id === 'edad' && !/^\d{1,3}$/.test(v)) return 'Escriba la edad en años, solo números.';
    if ((id === 'hosp_m' || id === 'ev_t_m') && +v > 59) return 'Los minutos van de 0 a 59.';
    if (f.type === 'date' && v > hoyISO()) return 'La fecha no puede ser posterior a hoy.';
    if (id === 'fa_fecha' && g('fs_fecha') && v > g('fs_fecha')) return 'Es posterior a la fecha del servicio.';
    if (id === 'fa_fecha' && g('fnac') && v < g('fnac')) return 'Es anterior a la fecha de nacimiento.';
    if (id === 'ev_fecha' && g('fa_fecha') && v < g('fa_fecha')) return 'Es anterior a la fecha de la agresión.';
    return '';
  }

  function sectionStats(s) {
    let tot = 0, ok = 0;
    s.fields.forEach(f => {
      if (!f.id || !visible(f.id)) return;
      tot++; if (filled(f.id)) ok++;
    });
    return { tot, ok };
  }

  /* ---------- valores automáticos: edad y clave INEGI del estado ---------- */
  const normaliza = s => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').trim().toLowerCase();
  const claveEstado = nombre => {
    const n = normaliza(nombre);
    const e = CAT.estados.find(x => normaliza(x) === n);
    return e ? CLAVE_INEGI[e] : '';
  };
  const CALCULOS = {
    edad: () => {
      const ref = state.fa_fecha || state.fs_fecha;
      const valor = edadAnios(state.fnac, ref);
      return { valor, falta: !state.fnac ? ['fecha de nacimiento'] : valor ? [] : ['una fecha de nacimiento anterior a la agresión'] };
    },
    estado_cod: () => {
      const valor = claveEstado(state.estado);
      return { valor, falta: [state.estado ? 'un estado de la lista' : 'el estado'] };
    },
  };
  const CALC_TXT = {
    edad: { ok: 'Calculada con la fecha de nacimiento y la fecha de la agresión.', btn: 'la edad' },
    estado_cod: { ok: 'Clave INEGI de la entidad federativa.', btn: 'la clave' },
  };

  function autoCalc() {
    Object.entries(CALCULOS).forEach(([id, fn]) => {
      const r = fn(), manual = !!state[id + '_manual'];
      if (!manual) {
        const v = r.valor || '';
        if (state[id] !== v) state[id] = v;
        const inp = $(`[data-id="${id}"]`);
        if (inp && inp.value !== v) inp.value = v;
      }
      const hint = $(`[data-calchint="${id}"]`), tag = $(`[data-calctag="${id}"]`), btn = $(`[data-calc="${id}"]`);
      if (tag) tag.hidden = manual;
      if (btn) btn.hidden = !manual;
      if (!hint) return;
      if (manual) hint.textContent = `Captura manual. Presione "↻ Calcular" para obtener ${CALC_TXT[id].btn} automáticamente.`;
      else if (r.valor) hint.textContent = CALC_TXT[id].ok;
      else hint.textContent = 'Se calculará al capturar ' + r.falta.join(', ') + '.';
    });
  }

  /* Título grande con el nombre del paciente y fecha de notificación */
  const tipoTitulo = s => s.toLowerCase().replace(/(^|\s)(\S)/g, (m, a, b) => a + b.toUpperCase());
  function actualizarEncabezado() {
    const n = [state.nombre, state.ap1, state.ap2].filter(Boolean).join(' ').trim();
    $('#heroTitle').innerHTML = n ? `Reporte de <span>${esc(tipoTitulo(n))}</span>` : 'Nuevo reporte, <span>sin paciente</span>';
    let txt = 'Sin fecha';
    if (state.fs_fecha) {
      const d = new Date(state.fs_fecha + 'T00:00');
      if (!isNaN(d)) txt = d.toLocaleDateString('es-MX', { day: '2-digit', month: 'short', year: 'numeric' }).replace('.', '');
    }
    $('#heroDate').innerHTML = `${ICON('calendar')}<small>Servicio</small>${esc(txt)}`;
  }

  function refresh() {
    autoCalc();
    Object.values(FIELDS).forEach(f => {
      if (!f.when) return;
      const el = $(`[data-field="${f.id}"]`);
      if (el) el.classList.toggle('hidden', !visible(f.id));
    });
    $$('[data-warn]').forEach(el => { el.textContent = warnings(el.dataset.warn); });
    const sc = $('#symCount');
    if (sc) {
      const n = raw('sintomas').length, gm = gradoMax();
      sc.textContent = n ? `${n} seleccionado${n > 1 ? 's' : ''} · ${GRADO_TXT[gm]}` : '';
      sc.className = 'sym-count' + (gm ? ' g' + gm : '');
    }

    let T = 0, O = 0;
    SECTIONS.forEach(s => {
      const { tot, ok } = sectionStats(s);
      T += tot; O += ok;
      const c = $(`[data-ncount="${s.id}"]`); if (c) c.textContent = `${ok}/${tot}`;
      const p = $(`[data-sprog="${s.id}"]`); if (p) p.textContent = `${ok} de ${tot} campos`;
      const a = $(`[data-nav="${s.id}"]`); if (a) a.classList.toggle('done', tot > 0 && ok === tot);
      const b = $(`[data-sbadge="${s.id}"]`);
      if (b) {
        const sp = tot ? Math.round(ok * 100 / tot) : 0;
        b.className = 'sbadge' + (sp === 100 ? ' full' : sp > 0 ? ' part' : '');
        b.innerHTML = sp === 100 ? `${ICON('check')}Completa` : `${sp} %`;
      }
    });
    const pct = T ? Math.round(O * 100 / T) : 0;
    const req = Object.values(FIELDS).filter(f => f.req && visible(f.id));
    const reqOk = req.filter(f => filled(f.id)).length;
    $$('[data-prog-pct]').forEach(el => { el.textContent = pct; });
    $$('[data-prog-txt]').forEach(el => { el.textContent = `${O} de ${T} campos`; });
    $$('[data-req-txt]').forEach(el => { el.textContent = `Obligatorios ${reqOk}/${req.length}`; });
    $$('[data-prog-bar]').forEach(el => { el.style.width = pct + '%'; });
    $('#ring').style.setProperty('--p', pct);
    actualizarEncabezado();
    $$('.fld.invalid').forEach(el => { const id = el.dataset.field; if (id && filled(id)) el.classList.remove('invalid'); });
  }

  /* ---------- eventos ---------- */
  const form = $('#form');

  form.addEventListener('input', e => {
    const el = e.target;
    if (el.id === 'symFilter') return filterSymptoms(el.value);
    if (el.dataset.row !== undefined) {
      const rows = raw('frascos').length ? raw('frascos') : [{}];
      const i = +el.dataset.row;
      rows[i] = rows[i] || {};
      rows[i][el.dataset.k] = el.classList.contains('upper') ? el.value.toUpperCase() : el.value;
      state.frascos = rows; save(); refresh(); return;
    }
    const id = el.dataset.id;
    if (!id) return;
    let v = el.value;
    if (el.classList.contains('upper')) {
      const p = el.selectionStart; v = v.toUpperCase();
      if (el.value !== v) { el.value = v; try { el.setSelectionRange(p, p); } catch (_) { } }
    }
    if (/_(d|m|y)$/.test(id)) { v = v.replace(/\D/g, ''); if (el.value !== v) el.value = v; }
    if (CALCULOS[id]) state[id + '_manual'] = v.trim() !== '';   /* si se borra, vuelve a ser automático */
    state[id] = v; save(); refresh();
  });

  form.addEventListener('click', e => {
    const chip = e.target.closest('[data-chip]');
    if (chip) {
      const id = chip.dataset.chip, v = chip.dataset.v, f = FIELDS[id];
      if (f.type === 'radio') {
        state[id] = state[id] === v ? '' : v;
        $$(`[data-chip="${id}"]`).forEach(c => { const on = c.dataset.v === state[id]; c.classList.toggle('on', on); c.setAttribute('aria-checked', on); });
      } else {
        const arr = raw(id).slice(); const i = arr.indexOf(v);
        i >= 0 ? arr.splice(i, 1) : arr.push(v);
        state[id] = arr;
        chip.classList.toggle('on', i < 0); chip.setAttribute('aria-checked', i < 0);
      }
      save(); refresh(); return;
    }
    const rc = e.target.closest('[data-rowchip]');
    if (rc) {
      const rows = raw('frascos').length ? raw('frascos') : [{}];
      const i = +rc.dataset.rowchip; rows[i] = rows[i] || {};
      rows[i].via = rows[i].via === rc.dataset.v ? '' : rc.dataset.v;
      state.frascos = rows; $('#rowsWrap').innerHTML = rowsHTML(); save(); refresh(); return;
    }
    const del = e.target.closest('[data-delrow]');
    if (del) {
      const rows = raw('frascos').slice(); rows.splice(+del.dataset.delrow, 1);
      state.frascos = rows; $('#rowsWrap').innerHTML = rowsHTML(); save(); refresh(); return;
    }
    const calc = e.target.closest('[data-calc]');
    if (calc) {
      e.preventDefault();
      const id = calc.dataset.calc;
      state[id + '_manual'] = false;
      save(); refresh();
      toast(state[id] ? `Se calculó ${CALC_TXT[id].btn} automáticamente.` : `Faltan datos para calcular ${CALC_TXT[id].btn}.`);
      return;
    }
    const act = e.target.closest('[data-act]');
    if (act) actions[act.dataset.act]();
  });

  const actions = {
    addRow() {
      const rows = raw('frascos').length ? raw('frascos').slice() : [{}];
      if (rows.length >= 10) return;
      rows.push({}); state.frascos = rows; $('#rowsWrap').innerHTML = rowsHTML(); save();
    },
  };

  function filterSymptoms(q) {
    const n = s => s.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    const t = n(q.trim());
    $$('.sym-grp').forEach(gr => {
      let any = false;
      $$('.chip', gr).forEach(c => { const m = !t || n(c.dataset.v).includes(t); c.style.display = m ? '' : 'none'; any = any || m; });
      gr.style.display = any ? '' : 'none';
    });
  }

  /* navegación: resalta la sección visible */
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (en.isIntersecting) {
        $$('[data-nav]').forEach(a => a.classList.toggle('active', a.dataset.nav === en.target.id));
        const gi = GRUPOS.findIndex(gr => gr.s.includes(en.target.id));
        $$('[data-tab]').forEach(b => b.classList.toggle('active', +b.dataset.tab === gi));
        const act = $(`[data-nav="${en.target.id}"]`);
        if (act && window.innerWidth <= 980) {   /* solo desplaza la tira horizontal, no la página */
          const list = $('#navList');
          list.scrollTo({ left: act.offsetLeft - list.clientWidth / 2 + act.offsetWidth / 2, behavior: 'smooth' });
        }
      }
    });
  }, { rootMargin: '-40% 0px -55% 0px' });

  /* ---------- nuevo formato ---------- */
  $('#btnNuevo').addEventListener('click', () => {
    if (!confirm('¿Desea iniciar un formato nuevo?\n\nSe borrarán los datos del paciente capturados. Se conservarán la UMF, la institución notificante y el nombre y matrícula del médico que elabora.')) return;
    const keep = {}; KEEP_ON_NEW.forEach(k => { if (state[k] !== undefined) keep[k] = state[k]; });
    state = Object.assign(defaults(), keep);
    save(); renderForm(); observe(); window.scrollTo({ top: 0 });
    toast('Formato nuevo listo para capturar.');
  });

  /* ---------- finalizar: confirmación ---------- */
  function validar() {
    const faltan = Object.values(FIELDS).filter(f => f.req && visible(f.id) && !filled(f.id));
    const avisos = [];
    Object.values(FIELDS).forEach(f => { if (visible(f.id)) { const w = warnings(f.id); if (w) avisos.push({ f, w }); } });
    if (!raw('sintomas').length) avisos.push({ f: FIELDS.sintomas, w: 'No se marcó ningún signo o síntoma.' });
    if (!filled('region')) avisos.push({ f: FIELDS.region, w: 'No se marcó la región de la picadura.' });
    if (!filled('edad')) avisos.push({ f: FIELDS.edad, w: 'Falta la edad (capture la fecha de nacimiento o escríbala).' });
    raw('frascos').forEach((r, i) => {
      if (filaLlena(r) && !r.via) avisos.push({ f: FIELDS.frascos, w: `Al frasco del renglón ${i + 1} le falta la vía (I.M. o I.V.).` });
      if (r && r.cad && g('fs_fecha') && r.cad < g('fs_fecha')) avisos.push({ f: FIELDS.frascos, w: `El frasco del renglón ${i + 1} estaba caducado en la fecha del servicio.` });
    });
    return { faltan, avisos };
  }

  const secTitle = f => { const s = SECTIONS.find(s => s.id === f.sec); return `${s.num}. ${s.title}`; };
  const link = f => `<a href="#" data-goto="${f.id}">${esc(f.label)}</a> <span style="opacity:.7">(${esc(secTitle(f))})</span>`;

  function nombreCompleto() { return [g('nombre'), g('ap1'), g('ap2')].filter(Boolean).join(' '); }
  function fmtFecha(iso) { if (!iso) return '—'; const [y, m, d] = iso.split('-'); return `${d}/${m}/${y}`; }

  $('#btnFinalizar').addEventListener('click', () => {
    const { faltan, avisos } = validar();
    let T = 0, O = 0; SECTIONS.forEach(s => { const st = sectionStats(s); T += st.tot; O += st.ok; });
    $('#dhIcon').className = 'dh-ic' + (faltan.length ? ' err' : avisos.length ? ' warn' : '');
    $('#dhIcon').innerHTML = ICON(faltan.length || avisos.length ? 'alert' : 'checkCircle');
    let h = `<p class="q-big">Revise el resumen antes de imprimir o guardar el formato en PDF.</p>
      <div class="summary">
        <div><b>Paciente</b><span>${esc(nombreCompleto() || '—')}</span></div>
        <div><b>Edad</b><span>${g('edad') ? esc(g('edad')) + ' años' : '—'}</span></div>
        <div><b>Fecha de la agresión</b><span>${fmtFecha(g('fa_fecha'))}</span></div>
        <div><b>Fecha del servicio</b><span>${fmtFecha(g('fs_fecha'))}</span></div>
        <div><b>Signos y síntomas</b><span>${raw('sintomas').length ? `${raw('sintomas').length} · ${GRADO_TXT[gradoMax()]}` : '—'}</span></div>
        <div><b>Campos llenados</b><span>${O} de ${T}</span></div>
      </div>`;
    if (faltan.length) h += `<div class="alert alert-err"><b>Faltan campos obligatorios.</b> Complételos para continuar:<ul>${faltan.map(f => `<li>${link(f)}</li>`).join('')}</ul></div>`;
    if (avisos.length) h += `<div class="alert alert-warn"><b>Revise lo siguiente</b> (puede continuar si es correcto):<ul>${avisos.map(a => `<li>${link(a.f)}: ${esc(a.w)}</li>`).join('')}</ul></div>`;
    if (!faltan.length && !avisos.length) h += `<div class="alert alert-ok">No se detectaron errores en la captura.</div>`;
    h += `<p style="font-size:13px;color:var(--ink-3);margin:6px 0 0">Si responde <b>Sí</b>, podrá imprimir el formato o guardarlo en PDF.</p>`;
    $('#confirmBody').innerHTML = h;
    $('#btnSi').disabled = faltan.length > 0;
    $('#btnSi').title = faltan.length ? 'Complete los campos obligatorios' : '';
    $('#confirmModal').classList.add('open');
    (faltan.length ? $('#btnNo') : $('#btnSi')).focus();
    $('#confirmModal')._faltan = faltan;
  });

  function irACampo(id) {
    const f = FIELDS[id];
    const el = $(`[data-field="${id}"]`) || document.getElementById(f.sec);
    el.scrollIntoView({ block: 'center' });
    el.classList.add('invalid');
    const inp = el.querySelector('input, textarea, button');
    if (inp) setTimeout(() => inp.focus({ preventScroll: true }), 300);
  }

  $('#confirmBody').addEventListener('click', e => {
    const a = e.target.closest('[data-goto]');
    if (!a) return;
    e.preventDefault();
    $('#confirmModal').classList.remove('open');
    irACampo(a.dataset.goto);
  });
  $('#btnNo').addEventListener('click', () => {
    const m = $('#confirmModal'); m.classList.remove('open');
    if (m._faltan && m._faltan.length) { m._faltan.forEach(f => { const el = $(`[data-field="${f.id}"]`); if (el) el.classList.add('invalid'); }); irACampo(m._faltan[0].id); }
  });
  $('#btnSi').addEventListener('click', () => { $('#confirmModal').classList.remove('open'); abrirVista(true); });
  $('#confirmModal').addEventListener('click', e => { if (e.target.id === 'confirmModal') e.currentTarget.classList.remove('open'); });

  /* ---------- vista previa ---------- */
  function construirHojas() {
    $('#sheets').innerHTML = renderFormato(g);
    ajustarTextos($('#sheets'));
  }
  function abrirVista(final) {
    construirHojas();
    $('#preview').classList.add('open');
    document.body.style.overflow = 'hidden';
    $('#pvTitle').textContent = final ? 'Formato listo' : 'Vista previa';
    $('#btnImprimir').style.display = $('#btnPdf').style.display = final ? '' : 'none';
    $('#pvHint').textContent = final
      ? 'Tamaño carta · 2 hojas. Al imprimir, use escala 100 % y márgenes "Ninguno". Para PDF también puede elegir "Guardar como PDF" en el diálogo de impresión.'
      : 'Vista previa de solo lectura. Para imprimir o guardar en PDF presione "Finalizar" y confirme el llenado.';
  }
  function cerrarVista() { $('#preview').classList.remove('open'); document.body.style.overflow = ''; }
  $('#btnPrevia').addEventListener('click', () => abrirVista(false));
  $('#btnEditar').addEventListener('click', cerrarVista);
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') { $('#confirmModal').classList.remove('open'); if ($('#preview').classList.contains('open')) cerrarVista(); }
  });

  function nombreArchivo() {
    const s = x => (x || '').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^A-Za-z0-9]+/g, '_').replace(/^_|_$/g, '');
    const fecha = (g('fa_fecha') || g('fs_fecha') || hoyISO()).replace(/-/g, '');
    return ['SIPE_C1_Alacran', s(g('ap1')), s(g('ap2')), s(g('nombre')), fecha].filter(Boolean).join('_');
  }

  /* imprimir: la hoja de estilos de impresión muestra solo las 2 hojas */
  $('#btnImprimir').addEventListener('click', () => {
    construirHojas();
    const t = document.title; document.title = nombreArchivo();
    window.print();
    setTimeout(() => { document.title = t; }, 1000);
  });
  window.addEventListener('beforeprint', () => { if (!$('#sheets').innerHTML) construirHojas(); });

  /* ---------- guardar PDF ---------- */
  function cargarScript(src) {
    return new Promise((ok, err) => {
      if (document.querySelector(`script[src="${src}"]`)) return ok();
      const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = err; document.head.appendChild(s);
    });
  }
  $('#btnPdf').addEventListener('click', async () => {
    const btn = $('#btnPdf'); const txt = btn.innerHTML;
    btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Generando PDF…';
    try {
      await cargarScript('https://cdnjs.cloudflare.com/ajax/libs/html2canvas/1.4.1/html2canvas.min.js');
      await cargarScript('https://cdnjs.cloudflare.com/ajax/libs/jspdf/2.5.1/jspdf.umd.min.js');
      if (document.fonts && document.fonts.ready) await document.fonts.ready;
      construirHojas();
      const { jsPDF } = window.jspdf;
      const pdf = new jsPDF({ orientation: 'portrait', unit: 'in', format: 'letter', compress: true });
      const hojas = $$('#sheets .sheet');
      for (let i = 0; i < hojas.length; i++) {
        const c = await html2canvas(hojas[i], { scale: 3, backgroundColor: '#ffffff', logging: false, useCORS: true,
          scrollX: 0, scrollY: 0, windowWidth: hojas[i].scrollWidth, windowHeight: hojas[i].scrollHeight });
        if (i) pdf.addPage('letter', 'portrait');
        pdf.addImage(c.toDataURL('image/jpeg', 0.92), 'JPEG', 0, 0, 8.5, 11, undefined, 'FAST');
      }
      pdf.setProperties({ title: 'SIPE 0601005 - C1 · Intoxicación por Picadura de Alacrán', subject: 'Estudio Epidemiológico del Caso', creator: 'Creado por David Merino' });
      pdf.save(nombreArchivo() + '.pdf');
      toast('PDF generado correctamente.');
    } catch (e) {
      console.error(e);
      alert('No fue posible generar el PDF directamente (se requiere conexión a internet la primera vez).\n\nSe abrirá el diálogo de impresión: elija "Guardar como PDF" como destino.');
      $('#btnImprimir').click();
    } finally {
      btn.disabled = false; btn.innerHTML = txt;
    }
  });

  /* ---------- inicio ---------- */
  $('#estados').innerHTML = CAT.estados.map(e => `<option value="${esc(e)}">`).join('');
  function observe() { io.disconnect(); $$('.card').forEach(c => io.observe(c)); }
  $('#btnPreviaTop').innerHTML = ICON('eye');
  $('#btnNuevo').innerHTML = ICON('plus') + 'Nuevo formato';
  $('#btnPrevia').innerHTML = ICON('eye') + '<span class="lbl">Vista previa</span>';
  $('#btnFinalizar').innerHTML = 'Finalizar<span class="bubble">' + ICON('arrowUR') + '</span>';
  $('#btnEditar').innerHTML = ICON('back') + 'Editar';
  $('#btnImprimir').innerHTML = ICON('printer') + 'Imprimir';
  $('#btnPdf').innerHTML = ICON('download') + 'Guardar PDF';
  $('#pcIcon').innerHTML = ICON('checkCircle');
  $('#btnPreviaTop').addEventListener('click', () => abrirVista(false));
  $('#tabs').addEventListener('click', e => {
    const b = e.target.closest('[data-tab]');
    if (b) document.getElementById(GRUPOS[+b.dataset.tab].s[0]).scrollIntoView();
  });

  /* altura real de la barra superior (para anclas y elementos fijos) */
  const medirBarra = () => document.documentElement.style.setProperty('--top-h', $('#topwrap').offsetHeight + 'px');
  window.addEventListener('resize', medirBarra);
  if (document.fonts) document.fonts.ready.then(medirBarra);
  medirBarra();

  renderForm();
  observe();
  save();
})();
