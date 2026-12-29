/* =========================================================================
   Formato de impresión: reproduce la distribución del formato original
   "INTOXICACION POR ANIMALES PONZOÑOSOS" (2 hojas tamaño carta).
   renderFormato(g) recibe el lector de valores visibles y devuelve el HTML.
   ========================================================================= */

function renderFormato(g) {
  const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const on = (id, opt) => { const v = g(id); return Array.isArray(v) ? v.includes(opt) : v === opt; };

  /* --- piezas básicas --- */
  const X = (id, opt, w) => `<span class="bx"${w ? ` style="width:${w}"` : ''}>${on(id, opt) ? 'X' : ''}</span>`;
  const XB = cond => `<span class="bx">${cond ? 'X' : ''}</span>`;
  const BV = (val, w) => `<span class="bx bv"${w ? ` style="width:${w}"` : ''}>${esc(val)}</span>`;
  const LN = (val, w) => `<span class="ln" style="${w === 'flex' ? 'flex:1' : `width:${w}`}">${esc(val)}</span>`;
  const LB = (t, cls = '') => `<span class="lb ${cls}">${t}</span>`;
  /* etiqueta + casilla con X */
  const I = (label, id, opt, cls = '') => `<span class="it ${cls}">${LB(label)}${X(id, opt ?? label)}</span>`;
  /* etiqueta + línea con texto */
  const F = (label, val, w, cls = '') => `<span class="it ${cls}${w === 'flex' ? ' grow' : ''}">${LB(label)}${LN(val, w)}</span>`;
  /* etiqueta + casilla con texto */
  const FB = (label, val, w, cls = '') => `<span class="it ${cls}">${LB(label)}${BV(val, w)}</span>`;
  const R = (...p) => `<div class="r">${p.join('')}</div>`;
  const RL = (...p) => `<div class="r left">${p.join('')}</div>`;
  const SH = t => `<span class="sh">${t}</span>`;
  const B = t => `<b>${t}</b>`;

  const dp = id => {
    const v = g(id);
    if (!v) return { d: '', m: '', y: '' };
    if (typeof v === 'object') return { d: v.d || '', m: v.m || '', y: v.y || '' };
    const [y, m, d] = v.split('-');
    return { d: d || '', m: m || '', y: y || '' };
  };
  const tp = id => { const v = g(id) || ''; const [h, m] = v.split(':'); return { h: h || '', m: m || '' }; };
  const DMY = (id, wy = '.62in', label = true) => {
    const f = dp(id);
    return FB(label ? 'Día' : '', f.d, '.36in') + FB('Mes', f.m, '.36in') + FB('Año', f.y, wy);
  };
  /* texto de "Otro": si se marcó pero sin especificar, se pone X */
  const otroTxt = (id, opt, txtId) => on(id, opt) ? (g(txtId) || 'X') : '';

  /* ===================== HOJA 1 ===================== */
  const unidad = (pre, titulo, marque) => [
    R(SH(titulo), F('Estado:', g(pre + '_estado'), '.9in'), F('Municipio:', g(pre + '_municipio'), '1.05in'),
      F('Localidad:', g(pre + '_localidad'), '1.0in'), F('Jurisdicción:', g(pre + '_jurisdiccion'), '.6in')),
    R(B(marque), I('SSA', pre + '_inst'), I('IMSS', pre + '_inst'), I('IMSS Bienestar', pre + '_inst'),
      I('ISSSTE', pre + '_inst'), I('SEDENA', pre + '_inst'), I('DIF', pre + '_inst'), I('Cruz Roja', pre + '_inst')),
    R(I('SEMAR', pre + '_inst', null, 'pl'), I('PEMEX', pre + '_inst'), I('Servicios Médicos Estatales', pre + '_inst'),
      I('Institución Privada', pre + '_inst'), F('Otro', otroTxt(pre + '_inst', 'Otro', pre + '_inst_otro'), '2.3in')),
  ].join('');

  const fn = dp('fn_fecha'), fh = tp('fn_hora');
  const box1 = `<section class="bxs">
    ${R(B('<span class="big">I&nbsp;&nbsp;Fecha de notificación:</span>'), FB('Día', fn.d, '.4in'), FB('Mes', fn.m, '.4in'),
      FB('Año', fn.y, '.8in'), FB('Hora:', fh.h, '.55in'), FB('Min.:', fh.m, '.55in'), FB('Folio:', g('folio'), '1.2in'))}
    ${unidad('un', 'I. Unidad Notificante:', 'Marque la Institución Notificante')}
    ${unidad('ut', 'II. Unidad Tratante:', 'Marque la Institución Tratante')}
  </section>`;

  const fnac = dp('fnac');
  const box3 = `<section class="bxs">
    ${R(SH('III. Ficha de Identificación:'), B('¿Cuenta con Seguridad Social?:'), I('Sí', 'ss'), I('No', 'ss'), I('Se ignora', 'ss'),
      F('Especifique', g('ss_esp'), '1.6in'))}
    ${R(F('NSS/No. Filiación', g('nss'), '.95in'), F('Primer Apellido', g('ap1'), '1.1in'),
      F('Segundo Apellido', g('ap2'), '1.1in'), F('Nombre (s)', g('nombre'), '1.25in'))}
    ${R(B('Fecha Nacimiento:'), FB('Día', fnac.d, '.36in'), FB('Mes', fnac.m, '.36in'), FB('Año', fnac.y, '.55in'),
      F('Estado de Nacimiento', g('edo_nac'), '1.35in'), I('Masculino', 'sexo'), I('Femenino', 'sexo'))}
    ${R(F('Peso (Kg)', g('peso'), '.7in'), F('Talla (Cm)', g('talla'), '.7in'), F('RFC', g('rfc'), '1.45in'),
      F('CURP', g('curp'), '2.1in'))}
    ${R(F('Entidad de Residencia', g('res_entidad'), '1.3in'), F('Municipio Residencia', g('res_municipio'), '1.4in'),
      F('Localidad', g('res_localidad'), '1.6in'))}
    ${R(FB('C.P.', g('res_cp'), '.6in'), F('Colonia residencia', g('res_colonia'), '1.45in'),
      F('Calle o referencia', g('res_calle'), '1.7in'), FB('Numero Exterior', g('res_next'), '.42in'))}
    ${R(FB('Numero Interior', g('res_nint'), '.42in'), F('Sector', g('res_sector'), '.45in'), F('Manzana', g('res_manzana'), '.45in'),
      F('Teléfono', g('telefono'), '1.0in'), LB('Embarazo actualmente'), I('Sí', 'embarazo'), I('No', 'embarazo'))}
    ${R(I('Se ignora', 'embarazo'), F('Semana gestación', g('sem_gest'), '.5in'), F('¿Es migrante?', g('migrante'), '.55in'),
      F('País de Origen', g('pais_origen'), '1.0in'), F('Nacionalidad', g('nacionalidad'), '1.0in'))}
    ${R(B('¿Pertenece algún Pueblo Originario?:'), I('Sí', 'pueblo'), I('No', 'pueblo'), F('Pueblo y/o Etnia', g('pueblo_etnia'), '1.25in'),
      B('¿Habla lengua originaria?:'), I('Sí', 'lengua'), I('No', 'lengua'))}
    ${R(I('Se Ignora', 'lengua', 'Se ignora'), F('¿Cuál?', g('lengua_cual'), '1.2in'), B('Escolaridad:') + '&nbsp;' + I('Sabe Leer y Escribir', 'escolaridad', 'Sabe leer y escribir'),
      I('Primaria incompleta', 'escolaridad'), I('Primaria completa', 'escolaridad'))}
    ${R(I('Secundaria incompleta', 'escolaridad'), I('Secundaria completa', 'escolaridad'),
      I('Bachillerato o Preparatoria incompleta', 'escolaridad'), I('Bachillerato o Preparatoria completa', 'escolaridad'))}
    ${R(I('Carrera técnica', 'escolaridad'), I('Licenciatura incompleta', 'escolaridad'), I('Licenciatura completa', 'escolaridad'),
      I('Posgrado', 'escolaridad'), I('Ninguna', 'escolaridad'))}
    ${R(I('Se ignora', 'escolaridad'), B('Ocupación actual:'), I('Ama de casa', 'ocupacion'), I('Estudiante', 'ocupacion'),
      I('Obrero', 'ocupacion'), I('Campesino', 'ocupacion'), I('Ganadero', 'ocupacion'))}
    ${R(I('Comerciante', 'ocupacion'), I('Profesionista', 'ocupacion'), I('Desempleado', 'ocupacion'),
      I('Otra ocupación', 'ocupacion'), F('Especifique:', g('ocupacion_esp'), '1.9in'))}
  </section>`;

  const avp = dp('antiv_prev_fecha');
  const box4 = `<section class="bxs">
    ${R(SH('IV. Antecedentes de importancia:'), B('Comorbilidades:'), I('Sí', 'comorb'), I('No', 'comorb'),
      I('Diabetes Mellitus', 'comorb_list'), I('Hipertensión Arterial', 'comorb_list'))}
    ${R(I('Insuficiencia Cardiaca Congestiva', 'comorb_list'), I('Enfermedad Renal Crónica', 'comorb_list'),
      I('Enfermedad Pulmonar Obstructiva Crónica', 'comorb_list'), I('Asma', 'comorb_list'))}
    ${RL(I('Otra:', 'comorb_list', 'Otra'), F('Especifique', g('comorb_otra'), '5.2in'))}
    ${R(B('Intoxicaciones previas con animales ponzoñosos'), I('Si', 'intox_prev', 'Sí'), I('No', 'intox_prev'),
      F('Especifique cual?', g('intox_prev_cual'), '2.4in'))}
    ${R(B('Anteriormente ha recibido tratamiento con antídotos (Antivenenos)'), I('Si', 'antiv_prev', 'Sí'), I('No', 'antiv_prev'),
      F('Especifique si recuerda', g('antiv_prev_esp'), '1.9in'))}
    ${RL(LB('Fecha'), FB('Día', avp.d, '.4in'), FB('Mes', avp.m, '.4in'), FB('Año', avp.y, '.75in'))}
  </section>`;

  const fi = dp('fi_fecha');
  const box5 = `<section class="bxs">
    ${R(SH('V. Domicilio de la intoxicación:'), B('Agente involucrado:'), I('Alacrán', 'agente'),
      I('Serpiente de cascabel', 'agente'), I('Serpiente de Coral', 'agente'))}
    ${R(I('Araña Latrodectus (Viuda Negra)', 'agente'), I('Araña Loxosceles (Violinista)', 'agente'),
      I('Abeja Melífera (Común)', 'agente'), I('Avispa', 'agente'), I('Otro', 'agente'))}
    ${R(F('Especifique', g('agente_otro'), '2.6in'), F('Entidad Federativa (Estado):', g('dx_estado'), '2.2in'))}
    ${R(F('Municipio:', g('dx_municipio'), '1.25in'), F('Localidad:', g('dx_localidad'), '1.35in'), FB('C.P.', g('dx_cp'), '.6in'),
      F('Colonia:', g('dx_colonia'), '1.35in'))}
    ${R(F('Calle o Referencia', g('dx_calle'), '4.2in'), FB('Número Exterior', g('dx_next'), '.42in'))}
    ${R(FB('Número Interior', g('dx_nint'), '.42in'), F('Sector', g('dx_sector'), '.45in'), F('Manzana', g('dx_manzana'), '.45in'),
      B('Fecha de la intoxicación:'), FB('Día', fi.d, '.36in'), FB('Mes', fi.m, '.36in'), FB('Año', fi.y, '.55in'),
      F('Hora', g('fi_hora'), '.55in'))}
    ${R(B('Momento de la intoxicación:'), I('Mañana', 'momento'), I('Tarde', 'momento'), I('Noche', 'momento'),
      F('Observación', g('momento_obs'), '2.1in'))}
    ${R(B('Sitio donde ocurrió la intoxicación:'), I('Vivienda', 'sitio'), I('Campo', 'sitio'), I('Oficina', 'sitio'),
      I('Escuela', 'sitio'), I('Otro', 'sitio'), F('Especifique', g('sitio_otro'), '1.1in'))}
    ${R(B('Intradomiciliaria:'), I('Recamara', 'intra', 'Recámara'), I('Cocina', 'intra'), I('Baño', 'intra'),
      I('Estancia', 'intra'), I('Sala', 'intra'), I('Otro', 'intra'), F('Especifique', g('intra_otro'), '1.1in'))}
    ${R(B('Peridomiciliaria:'), I('Baño o Letrina', 'peri'), I('Patio', 'peri'), I('Cocina', 'peri'),
      I('Barda', 'peri'), I('Anexo', 'peri'), I('Otro', 'peri'), F('Especifique', g('peri_otro'), '1.1in'))}
    ${R(B('Actividad que estaba realizando:'), I('Trabajo', 'actividad'), I('Reposo', 'actividad'),
      I('Alimentación', 'actividad'), I('Esparcimiento', 'actividad'), I('Otro', 'actividad'))}
    ${R(F('Especifique', g('actividad_otro'), '1.9in'), B('Sitio donde se encontraba el agente involucrado:'),
      I('Piso', 'agente_sitio'), I('Pared', 'agente_sitio'), I('Techo', 'agente_sitio'))}
    ${R(I('Ropa y/o zapatos', 'agente_sitio'), I('Muebles', 'agente_sitio'), I('Cuadro', 'agente_sitio'),
      I('Maleza', 'agente_sitio'), I('Arboles y/o palmas', 'agente_sitio', 'Árboles y/o palmas'),
      I('Granos y/o alimentos', 'agente_sitio'))}
    ${R(I('Leña y/o madera', 'agente_sitio'), I('Basura y/o cacharros', 'agente_sitio'),
      I('Materiales de construcción', 'agente_sitio'), F('Otro:', otroTxt('agente_sitio', 'Otro', 'agente_sitio_otro'), '2.0in'))}
  </section>`;

  const fila = (titulo, id, ops) => R(B(titulo), ...ops.map(o => I(o, id)));
  const box6 = `<section class="bxs">
    ${RL(SH('VI. Región corporal de la picadura o mordedura:'), `<b class="sm" style="margin-left:.3in">Marque la opción deseada</b>`)}
    ${R(B('<span class="big2">Interrogatorio</span>'), I('Directo', 'interrog'), I('Indirecto', 'interrog'),
      F('Nombre:', g('interrog_nombre'), '3.6in'))}
    ${RL(I('Otro', 'interrog'), F('Especifique', g('interrog_otro'), '4.8in'))}
    ${fila('Cabeza, Cuello y Tronco:', 'reg_cct', CAT.cct)}
    ${fila('Miembro Superior Derecho:', 'reg_msd', CAT.ms)}
    ${fila('Miembro Superior Izquierdo:', 'reg_msi', CAT.ms)}
    ${fila('Miembro Inferior Derecho:', 'reg_mid', CAT.mi.slice(0, 7))}
    ${RL('<span class="ind"></span>', I('Pie', 'reg_mid'), I('Dedos', 'reg_mid'))}
    ${fila('Miembro Inferior Izquierdo:', 'reg_mii', CAT.mi.slice(0, 7))}
    ${RL('<span class="ind"></span>', I('Pie', 'reg_mii'), I('Dedos', 'reg_mii'))}
  </section>`;

  const hoja1 = `<div class="sheet">
    <div class="logos"><img src="${window.LOGOS.franja}" alt="Logotipos institucionales"></div>
    <h1 class="ttl">INTOXICACION POR ANIMALES PONZOÑOSOS</h1>
    ${box1}${box3}${box4}${box5}${box6}
  </div>`;

  /* ===================== HOJA 2 ===================== */
  const sint = CAT.sintomas.filter(s => s[1] !== 'Otro').map(([l, t]) =>
    `<span class="sc">${l ? `<span class="lt">${l}</span>` : ''}<span class="lb">${t}</span>${X('sintomas', t)}</span>`).join('');
  const box7 = `<section class="bxs">
    <div class="sgrid"><span class="sc sc-h">${SH('VII. Cuadro Clínico:')}</span>${sint}
      <span class="sc sc-otro">${LB('Otro')}${X('sintomas', 'Otro')}${F('Especifique', g('sint_otro'), 'flex')}</span>
    </div>
  </section>`;

  const ini = dp('ini_fecha'), am = dp('am_fecha'), tr = dp('tras_fecha'), eg = dp('eg_fecha');
  const box8 = `<section class="bxs">
    ${R(SH('VIII. Atención Médica y Evolución:'), B('Fecha Inicio Cuadro Clínico:'), FB('Día', ini.d, '.36in'), FB('Mes', ini.m, '.36in'),
      FB('Año', ini.y, '.62in'), F('Hora de Inicio de Síntomas', g('ini_hora'), '.6in'))}
    ${R(B('Fecha Atención Médica'), FB('Día', am.d, '.36in'), FB('Mes', am.m, '.36in'), FB('Año', am.y, '.62in'),
      B('Tipo de atención:'), I('Ambulatorio', 'tipo_at'), I('Hospitalización', 'tipo_at'), I('Continua Hospitalizado', 'tipo_at', 'Continúa Hospitalizado'))}
    ${R(F('Tiempo de hospitalización', g('hosp_horas'), '.45in') + LB('horas.'), LB('Traslado'), I('Sí', 'traslado'), I('No', 'traslado'),
      F('Lugar de traslado', g('tras_lugar'), '1.3in'), F('Motivo', g('tras_motivo'), '1.3in'))}
    ${R(LB('Fecha traslado'), FB('Día', tr.d, '.36in'), FB('Mes', tr.m, '.36in'), FB('Año', tr.y, '.62in'),
      B('Tipo egreso:'), I('Mejoría', 'egreso'), I('Alta voluntaria', 'egreso'), I('Traslado a otra unidad', 'egreso'))}
    ${R(I('Defunción', 'egreso'), B('Fecha de Egreso:'), FB('Día', eg.d, '.36in'), FB('Mes', eg.m, '.36in'), FB('Año', eg.y, '.62in'),
      FB('Horas', g('eg_hora'), '.62in'), FB('No. de Certificado de defunción', g('cert_def'), '1.25in'))}
  </section>`;

  const vat = dp('vat_fecha'), af = dp('ant_fecha');
  const rows = (g('ant_rows') || []);
  let tabla = '';
  for (let i = 0; i < 10; i++) {
    const r = rows[i] || {};
    const [cy, cm] = (r.cad || '').split('-');
    tabla += `<div class="tr">
      <span class="ln c1">${esc(r.n)}</span><span class="ln c2">${r.via === 'I.M.' ? 'X' : ''}</span>
      <span class="ln c3">${r.via === 'I.V.' ? 'X' : ''}</span><span class="ln c4">${esc(r.lote)}</span>
      <span class="c5">${LB('Mes')}${BV(cm || '', '.55in')}${LB('Año')}${BV(cy || '', '.7in')}</span>
      <span class="ln c6">${esc(r.obs)}</span></div>`;
  }
  const box9 = `<section class="bxs">
    ${R(SH('IX. Manejo y/o Tratamiento Otorgado'), B('Vacuna antitetánica: (Previamente o Actualmente)'), I('Sí', 'vat'), I('No', 'vat'),
      B('Fecha:'), FB('Día', vat.d, '.32in'), FB('Mes', vat.m, '.32in'), FB('Año', vat.y, '.45in'))}
    ${R(B('<span class="big2">Tratamiento con Antídoto (Antiveneno):</span>'), I('Sí', 'antidoto'), I('No', 'antidoto'),
      FB('Fecha: Día', af.d, '.36in'), FB('Mes', af.m, '.36in'), FB('Año', af.y, '.62in'), F('HORA:', g('ant_hora'), '.75in'))}
    ${R(I('Anti Alacrán', 'ant_tipo'), I('Anti Arácnido', 'ant_tipo'), I('Anti Loxosceles', 'ant_tipo'),
      I('Anti Viperino', 'ant_tipo'), I('Anti Coralillo', 'ant_tipo'), F('Otro: (Especies en vigilancia)', g('ant_otro'), '.95in'))}
    <div class="th"><span class="c1 hb">No. de<br>Frascos</span><span class="c2 hb">I.M.</span><span class="c3 hb">I.V.</span>
      <span class="c4 hb">Lote</span><span class="c5 hb">Caducidad</span><span class="c6 hb">Observaciones</span></div>
    ${tabla}
    ${R(B('Otros Medicamentos:'), I('Analgésicos', 'otros_med'), I('Antibióticos', 'otros_med'), I('Antihistamínicos', 'otros_med'),
      I('Corticoesteroides', 'otros_med'), I('Benzodiazepinas', 'otros_med'))}
    ${R(I('Digitálicos', 'otros_med'), I('Gluconato de calcio', 'otros_med'), I('Soluciones Parenterales', 'otros_med'),
      I('Oxigeno', 'otros_med', 'Oxígeno'), F('Otro: Especifique', otroTxt('otros_med', 'Otro', 'otros_med_otro'), '1.6in'))}
    ${RL('<span class="nota">Nota:</span>', '<b class="red">No existe contraindicación de tratamiento con antídoto en mujeres embarazadas y/o lactando</b>')}
  </section>`;

  const le = dp('lab_envio_fecha'), lf = dp('lab_fecha');
  const box11 = `<section class="bxs">
    ${R(SH('XI. La persona presenta al animal involucrado:'), I('Sí', 'presenta'), I('No', 'presenta'),
      I('Vivo?', 'animal_estado', 'Vivo'), I('Muerto', 'animal_estado'), I('Conservado', 'animal_estado'))}
    ${R(I('Machacado', 'animal_estado'), I('Presentó Foto del agente involucrado en la intoxicación', 'evidencia', 'Foto del agente involucrado'),
      I('Otro archivo adjunto', 'evidencia'))}
    ${R(LB('Se envió al laboratorio'), I('InDRE', 'lab_envio'), I('LESP', 'lab_envio'), LB('Fecha:'),
      F('Día', le.d, '.4in'), F('Mes', le.m, '.4in'), F('Año', le.y, '.6in'))}
    ${RL(SH('Llenado por el Laboratorio en caso de haber recibido el ejemplar (espécimen) o una fotografía:') )}
    ${R(LB('Reconocimiento Taxonómico'), F('Especie?', g('lab_especie'), '2.3in'), F('¿Por quien?', g('lab_por'), '2.1in'))}
    ${R(LB('Laboratorio (Identificación Taxonómica)'), FB('InDRE', on('lab_ident', 'InDRE') ? 'X' : '', '.6in'),
      FB('LESP', on('lab_ident', 'LESP') ? 'X' : '', '.6in'), FB('Fecha: Día', lf.d, '.5in'), FB('Mes', lf.m, '.36in'), FB('Año', lf.y, '.62in'))}
    <div class="r left nota-obs">${B('Nota (Observaciones):')}<span class="obs">${esc(g('lab_nota'))}</span></div>
  </section>`;

  const firma = (nombre, rol) => `<div class="fc"><div class="fval">${esc(nombre)}</div><div class="fl"></div>
    <div class="fcap">NOMBRE CARGO Y FIRMA<br>${rol}</div></div>`;
  const contacto = (em, tel, rol) => `<div class="fc"><div class="fpair">
      <div><div class="fval sm">${esc(em)}</div><div class="fl"></div><div class="fcap">EMAIL</div></div>
      <div><div class="fval sm">${esc(tel)}</div><div class="fl"></div><div class="fcap">TELÉFONO</div></div>
    </div><div class="fcap">${rol}</div></div>`;
  const R1 = 'MÉDICO TRATANTE QUE REQUISITÓ INFORMACIÓN', R2 = 'DE QUIÉN VALIDA LA INFORMACIÓN', R3 = 'DE QUIÉN CAPTURÓ LA INFORMACIÓN';
  const firmas = `<div class="firmas">
    <div class="frow">${firma(g('med_nombre'), R1)}${firma(g('val_nombre'), R2)}${firma(g('cap_nombre'), R3)}</div>
    <div class="frow">${contacto(g('med_email'), g('med_tel'), R1)}${contacto(g('val_email'), g('val_tel'), R2)}${contacto(g('cap_email'), g('cap_tel'), R3)}</div>
  </div>`;

  const hoja2 = `<div class="sheet s2">
    <div class="topline"></div>
    ${box7}${box8}${box9}${box11}${firmas}
  </div>`;

  return hoja1 + hoja2;
}

/* Reduce la letra de los valores que no caben en su casilla/línea */
function ajustarTextos(root) {
  root.querySelectorAll('.ln, .bv, .fval').forEach(el => {
    el.style.fontSize = '';
    let fs = parseFloat(getComputedStyle(el).fontSize);
    let guard = 0;
    while (el.scrollWidth > el.clientWidth + 1 && fs > 5 && guard++ < 30) {
      fs -= 0.5;
      el.style.fontSize = fs + 'px';
    }
  });
}
