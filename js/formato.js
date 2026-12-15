/* =========================================================================
   Formato de impresión SIPE 0601005 - C1 (2 hojas tamaño carta).
   Cada hoja es la plantilla vectorial del formato oficial (js/plantilla.js)
   con los datos capturados encima, en la posición de cada línea, casilla
   o círculo. Todas las coordenadas están en puntos (1/72 de pulgada).
   renderFormato(g) recibe el lector de valores visibles y devuelve el HTML.
   ========================================================================= */

function renderFormato(g) {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const on = (id, opt) => { const v = g(id); return Array.isArray(v) ? v.includes(opt) : v === opt; };
  const n2 = v => (v === undefined || v === null) ? '' : String(v);

  /* ---------- piezas ---------- */
  /* texto sobre una línea (x0–x1) cuya raya está en y */
  const L = (x0, x1, y, val, cls = '') => {
    val = n2(val); if (!val) return '';
    return `<span class="v ${cls}" style="left:${x0 + 1.5}pt;top:${y - 9.6}pt;width:${x1 - x0 - 3}pt">${esc(val)}</span>`;
  };
  const C = (x0, x1, y, val) => L(x0, x1, y, val, 'c');
  /* texto libre (sin línea) */
  const T = (x, top, w, val) => { val = n2(val); return val ? `<span class="v" style="left:${x}pt;top:${top}pt;width:${w}pt">${esc(val)}</span>` : ''; };
  /* círculo marcado */
  const O = (cx, cy, marcado) => marcado ? `<span class="dot" style="left:${cx - 2.75}pt;top:${cy - 2.75}pt"></span>` : '';
  /* opciones: { opción: [cx, cy] } */
  const OPC = (id, mapa) => Object.entries(mapa).map(([op, [x, y]]) => O(x, y, on(id, op))).join('');
  /* casillas de un código: un carácter por casilla */
  const CB = (x0, x1, y0, y1, n, val) => {
    const s = n2(val).replace(/\s+/g, '').slice(0, n), w = (x1 - x0) / n;
    return [...s].map((c, i) => `<span class="v c cb" style="left:${x0 + i * w}pt;top:${y0 + (y1 - y0 - 8) / 2}pt;width:${w}pt">${esc(c)}</span>`).join('');
  };
  /* fecha en tres líneas: día / mes / año */
  /* fecha ISO (aaaa-mm-dd) → [día, mes, año] */
  const partes = iso => { const [y, m, d] = n2(iso).split('-'); return [d || '', m || '', y || '']; };
  const FECHA = (iso, [d0, d1], [m0, m1], [a0, a1], y) => {
    const [d, m, a] = partes(iso);
    return C(d0, d1, y, d) + C(m0, m1, y, m) + C(a0, a1, y, a);
  };
  const HORA = (hhmm, [h0, h1], [m0, m1], y) => {
    const [h, m] = n2(hhmm).split(':'); return C(h0, h1, y, h) + C(m0, m1, y, m);
  };
  /* "Otra/Otro" con línea: el texto especificado o, si no se especificó, una X */
  const otro = (id, op, txt) => on(id, op) ? (g(txt) || 'X') : '';

  /* ---------- hoja: plantilla + datos ---------- */
  const hoja = (i, datos) => {
    const p = window.PLANTILLA[i];
    const txt = p.txt.map(([x, y, s, st, t]) =>
      `<span class="t${st ? ' ' + st : ''}" style="left:${x}pt;top:${y}pt;font-size:${s}pt">${esc(t)}</span>`).join('');
    const img = p.img.map(([x, y, w, h]) =>
      `<img class="logo" src="${window.LOGOS.salud}" alt="Secretaría de Salud" style="left:${x}pt;top:${y}pt;width:${w}pt;height:${h}pt">`).join('');
    return `<div class="sheet">
      <svg class="bg" viewBox="0 0 612 792" fill="none" stroke="#000" aria-hidden="true">${p.svg}</svg>
      ${img}${txt}${datos}</div>`;
  };

  /* ===================== HOJA 1 ===================== */
  let h1 = '';
  /* Estudio Epidemiológico del Caso */
  h1 += FECHA(g('fs_fecha'), [109, 129], [138, 158], [167, 193], 118) + HORA(g('fs_hora'), [226, 245], [255, 274], 118);
  h1 += L(490, 582, 94, g('umf')) + L(421.3, 582, 108, g('folio')) + L(363.1, 582, 122, g('nss'));

  /* Institución Notificante */
  h1 += OPC('inst', { SSA: [54, 148], IMSS: [94, 148], ISSSTE: [148, 148], DIF: [184, 148], SEDENA: [242, 148],
    PEMEX: [295, 148], SECMAR: [356, 148], 'Notificante voluntario': [420, 148] });
  h1 += L(454, 580, 152, otro('inst', 'Otra', 'inst_otra'));

  /* PDSS */
  h1 += L(95.7, 207, 192, g('ap1')) + L(282.2, 395, 192, g('ap2')) + L(446, 580, 192, g('nombre'));
  h1 += FECHA(g('fnac'), [118, 138], [147, 167], [176, 202], 207);
  h1 += OPC('sexo', { Masculino: [272, 203], Femenino: [337, 203] });
  h1 += C(373.5, 409, 207, g('peso')) + C(475, 548, 207, g('edad'));

  /* Domicilio de la agresión */
  h1 += CB(119, 204, 231, 241.5, 10, g('ddss'));
  h1 += L(332, 470, 242, g('estado')) + CB(510, 546, 231, 241.5, 4, g('estado_cod'));
  h1 += L(75, 205, 256, g('municipio')) + CB(243, 279, 245, 255.5, 4, g('municipio_cod'));
  h1 += L(374.5, 470, 256, g('localidad')) + CB(510, 578, 245, 255.5, 8, g('localidad_cod'));
  h1 += L(66, 205, 270, g('colonia')) + CB(243, 295, 259, 269.5, 8, g('colonia_cod'));
  h1 += L(326.5, 470, 270, g('calle')) + CB(510, 578, 259, 269.5, 8, g('calle_cod'));
  h1 += C(81, 114, 285, g('next')) + C(171.5, 208, 285, g('nint')) + C(248.5, 281, 285, g('sector'))
    + C(330.5, 378, 285, g('manzana')) + C(448.3, 491, 285, g('cp'));

  /* Ocupación y actividades de riesgo */
  h1 += OPC('ocupacion', { 'Ama de casa': [90, 318], Estudiante: [154, 318], Obrero: [203, 318], Comerciante: [274, 318],
    Profesionista: [349, 318], Desempleado: [425, 318], Otra: [462, 318] });
  h1 += L(470, 580, 322, g('ocupacion') === 'Otra' ? g('ocupacion_otra') : '');
  h1 += T(378, 301.3, 202, g('act_riesgo'));

  /* Lugar de la agresión */
  h1 += OPC('lugar', { Vivienda: [77, 352], Campo: [132, 352], 'Fábrica': [190, 352], Oficina: [247, 352], Escuela: [306, 352], Otra: [349, 352] });
  h1 += L(358, 580, 356, g('lugar') === 'Otra' ? g('lugar_otra') : '');

  /* Sitio de la agresión */
  h1 += OPC('intra', { 'Recámara': [293, 379], Cocina: [293, 390], 'Baño': [293, 401], Estancia: [293, 412] });
  h1 += L(220.5, 293, 426, otro('intra', 'Otro', 'intra_otro'));
  h1 += OPC('peri', { Patio: [566, 379], Anexo: [566, 390], Barda: [566, 401] });
  h1 += L(479.5, 566, 426, otro('peri', 'Otro', 'peri_otro'));

  /* Actividad que realizaba */
  h1 += OPC('actividad', { Trabajo: [76, 455], Reposo: [143, 455], 'Alimentación': [237, 455], Esparcimiento: [331, 455], Otro: [376, 455] });
  h1 += L(384, 580, 459, g('actividad') === 'Otro' ? g('actividad_otro') : '');

  /* Datos de la agresión */
  h1 += FECHA(g('fa_fecha'), [119, 139], [148, 168], [177, 203], 495) + HORA(g('fa_hora'), [248, 267], [277, 296], 495);
  const col = [210, 291, 407];
  h1 += OPC('alacran_sitio', Object.fromEntries(CAT.alacranSitio.map((op, i) => [op, [col[Math.floor(i / 4)], 508 + 11 * (i % 4)]])));
  h1 += OPC('region', Object.fromEntries(CAT.region.map((op, i) => [op, [576, 488 + 9.2 * i]])));

  /* Signos y síntomas: el círculo de cada uno está a la derecha de su texto en la plantilla */
  h1 += OPC('temp_dism', { 'Sí': [475, 564], No: [515, 564] });
  const colSint = { 32: 161, 175: 354, 367: 577 };
  const txt1 = window.PLANTILLA[0].txt;
  CAT.sintomas.forEach(([, s]) => {
    const t = txt1.find(t => t[4] === s && colSint[t[0]]);
    if (t) h1 += O(colSint[t[0]], t[1] + 3.65, on('sintomas', s));
    else console.warn('Síntoma sin posición en la plantilla:', s);
  });

  /* ===================== HOJA 2 ===================== */
  let h2 = '';
  /* Antecedentes Relevantes */
  const veces = y => ({ 1: [440, y], 2: [461, y], 3: [482, y], 4: [503, y], 5: [524, y], 'Más de 5': [574, y] });
  h2 += OPC('trad', { 'Sí': [178, 51], No: [210, 51] }) + L(262.5, 580, 55, g('trad_cual'));
  h2 += OPC('med', { 'Sí': [169, 64], No: [169, 75] });
  h2 += OPC('med_list', { 'Analgésicos': [242, 64], 'Antihistamínicos': [326, 64], Corticosteroides: [411, 64] });
  h2 += L(448.4, 580, 68, otro('med_list', 'Otro', 'med_otro'));
  h2 += OPC('fab', { 'Sí': [195, 88], No: [227, 88] }) + OPC('fab_veces', veces(88));
  h2 += OPC('bh2', { 'Sí': [354, 101], No: [386, 101] });
  h2 += OPC('pic_prev', { 'Sí': [150, 114], No: [182, 114] });
  h2 += OPC('pic_prev_veces', { 1: [361, 114], 2: [382, 114], 3: [403, 114], 4: [424, 114], 5: [445, 114], 'Más de 5': [495, 114] });
  h2 += OPC('fab_prev', { 'Sí': [257, 128], No: [289, 128] }) + OPC('fab_prev_veces', veces(128));

  /* Tratamiento Faboterápico: 10 renglones de 13 pt */
  const filas = (g('frascos') || []).filter(r => r && (r.n || r.hora || r.lote || r.folio || r.cad || r.via));
  filas.slice(0, 10).forEach((r, i) => {
    const y = 218 + 13 * i, top = 208.6 + 13 * i;
    h2 += `<span class="v c" style="left:40pt;top:${top}pt;width:34pt">${esc(r.n || i + 1)}</span>`;
    h2 += HORA(r.hora, [101, 120], [130, 149], y);
    h2 += T(177, top, 104, r.lote) + T(298, top, 104, r.folio);
    h2 += FECHA(r.cad, [420, 440], [449, 469], [478, 503], y);
    h2 += O(530.5, 214 + 13 * i, r.via === 'IM') + O(560.5, 214 + 13 * i, r.via === 'IV');
  });
  /* encabezados verticales de la vía */
  h2 += `<span class="vt" style="left:529.6pt;top:182.5pt">Intramuscular</span><span class="vt" style="left:559.6pt;top:183pt">Intravenosa</span>`;

  /* Hospitalización */
  h2 += OPC('hosp', { 'Sí': [123, 376], No: [155, 376] });
  h2 += C(144, 163, 410, g('hosp_h')) + C(173, 192, 410, g('hosp_m'));
  /* Evolución */
  h2 += OPC('evolucion', { 'Recuperación': [308, 376], 'Defunción': [375, 376] });
  h2 += FECHA(g('ev_fecha'), [304, 324], [333, 353], [362, 386], 395);
  h2 += C(338, 357, 417, g('ev_t_h')) + C(367, 386, 417, g('ev_t_m'));

  /* POSS */
  const possDatos = (p, y0, xn1) =>
    CB(166, 272.6, y0, y0 + 11, 13, g(p + '_eoss')) + CB(94, 272.6, y0 + 13, y0 + 24, 20, g(p + '_poss')) +
    L(320, xn1, y0 + 11, g(p + '_eoss_nombre')) + L(320, xn1, y0 + 25, g(p + '_nombre'));
  h2 += possDatos('p1', 447, 511) + OPC('p1_superv', { Directa: [577, 454], Indirecta: [577, 468] });
  h2 += C(195, 417, 520, g('jefe_nombre'));
  h2 += possDatos('p2', 562, 580);
  h2 += possDatos('p3', 675, 580);

  return hoja(0, h1) + hoja(1, h2);
}

/* Reduce la letra de los valores que no caben en su línea o casilla */
function ajustarTextos(root) {
  root.querySelectorAll('.v').forEach(el => {
    el.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(el).fontSize);
    let guard = 0;
    while (el.scrollWidth > el.clientWidth + 1 && fs > 5 && guard++ < 30) {
      fs -= 0.5;
      el.style.fontSize = fs + 'px';
    }
  });
}
