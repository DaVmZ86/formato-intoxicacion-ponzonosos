/* =========================================================================
   Definición de campos del formato SIPE 0601005 - C1
   "Intoxicación por Picadura de Alacrán · Estudio Epidemiológico del Caso".
   Cada campo: { id, type, label, w (columnas de 12), when(g), req, def, ... }
   g(id) devuelve el valor del campo solo si está visible (si no, '' o []).
   ========================================================================= */

const SI_NO = ['Sí', 'No'];

const CAT = {
  estados: ['Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Coahuila',
    'Colima', 'Chiapas', 'Chihuahua', 'Ciudad de México', 'Durango', 'Guanajuato', 'Guerrero',
    'Hidalgo', 'Jalisco', 'Estado de México', 'Michoacán', 'Morelos', 'Nayarit', 'Nuevo León',
    'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí', 'Sinaloa', 'Sonora',
    'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán', 'Zacatecas'],

  instituciones: ['SSA', 'IMSS', 'ISSSTE', 'DIF', 'SEDENA', 'PEMEX', 'SECMAR', 'Notificante voluntario', 'Otra'],
  ocupacion: ['Ama de casa', 'Estudiante', 'Obrero', 'Comerciante', 'Profesionista', 'Desempleado', 'Otra'],
  lugar: ['Vivienda', 'Campo', 'Fábrica', 'Oficina', 'Escuela', 'Otra'],
  sitio: ['Intradomiciliar', 'Peridomiciliar'],
  intra: ['Recámara', 'Cocina', 'Baño', 'Estancia', 'Otro'],
  peri: ['Patio', 'Anexo', 'Barda', 'Otro'],
  actividad: ['Trabajo', 'Reposo', 'Alimentación', 'Esparcimiento', 'Otro'],
  alacranSitio: ['Piso', 'Pared', 'Techo', 'Ropa y/o zapatos', 'Muebles', 'Cuadros', 'Maleza',
    'Árboles y/o plantas', 'Granos o alimentos', 'Leña o madera', 'Basura y/o cacharros', 'Materiales de construcción'],
  region: ['Cabeza', 'Cuello', 'Tronco', 'Miembro Sup. Izq.', 'Miembro Sup. Der.', 'Miembro Inf. Izq.', 'Miembro Inf. Der.'],

  /* Signos y síntomas: [grado, signo/síntoma] en el orden del formato */
  sintomas: [
    ['1', 'Dolor local'], ['1', 'Parestesias locales (hormigueo)'], ['1', 'Prurito (Comezón en el área)'], ['1', 'Inquietud leve'],
    ['2', 'Llanto en menores de 5 años'], ['2', 'Angustia'], ['2', 'Cefalea (Dolor de cabeza)'], ['2', 'Epífora (Lagrimeo)'],
    ['2', 'Enrojecimiento ocular'], ['2', 'Prurito en nariz, boca y garganta'], ['2', 'Estornudos'],
    ['2', 'Rinorrea (Hipersecreción nasal)'], ['2', 'Sialorrea (Hipersecreción salival)'],
    ['2', 'Sensación de cuerpo extraño en faringe'], ['2', 'Disfagia (Dificultad para tragar)'],
    ['2', 'Fasciculaciones (Temblor en la lengua)'], ['2', 'Sensación de sequedad de boca'], ['2', 'Taquicardia'],
    ['2', 'Disnea (Dificultad para respirar)'], ['2', 'Distensión abdominal'], ['2', 'Dolores abdominales y musculares'],
    ['2', 'Priapismo (Erección involuntaria del pene)'], ['2', 'Prurito vulvar (Comezón genitales femeninos)'],
    ['3', 'Hipertensión arterial'], ['3', 'Fiebre o hipotermia'], ['3', 'Miosis (pupilas pequeñas)'],
    ['3', 'Midriasis (pupilas grandes)'], ['3', 'Fotofobia (Rechazo a la luz)'],
    ['3', 'Nistagmus (Movimientos rápidos de los ojos)'], ['3', 'Dislalia (Dificultad para hablar)'],
    ['3', 'Cianosis peribucal'], ['3', 'Convulsiones'], ['3', 'Amaurosis (Ceguera) temporal'],
    ['3', 'Bradicardia (Disminución de frecuencia cardiaca)'], ['3', 'Arritmias cardiacas'], ['3', 'Dolor retroesternal'],
    ['3', 'Oliguria (Disminución de la orina)'], ['3', 'Inconciencia'], ['3', 'Falla orgánica múltiple'], ['3', 'Coma'],
  ],

  medicamentos: ['Analgésicos', 'Antihistamínicos', 'Corticosteroides', 'Otro'],
  veces: ['1', '2', '3', '4', '5', 'Más de 5'],
  evolucion: ['Recuperación', 'Defunción'],
  supervision: ['Directa', 'Indirecta'],
};

/* Clave INEGI de cada entidad (para la casilla "Código" del estado) */
const CLAVE_INEGI = Object.fromEntries(CAT.estados.map((e, i) => [e, String(i + 1).padStart(2, '0')]));

const has = (arr, v) => Array.isArray(arr) && arr.includes(v);

/* Datos de una POSS (persona operativa de los servicios de salud) */
const poss = (p, extra = []) => [
  { id: p + '_eoss', type: 'text', label: 'Código EOSS (CLUES o Brigada)', w: 5, upper: true, max: 13 },
  { id: p + '_eoss_nombre', type: 'text', label: 'Nombre de la unidad o brigada', w: 7, upper: true },
  { id: p + '_poss', type: 'text', label: 'Código POSS', w: 5, upper: true, max: 20 },
  { id: p + '_nombre', type: 'text', label: 'Nombre de la POSS', w: 7, upper: true },
  ...extra,
];

const SECTIONS = [
  {
    id: 's1', num: '1', title: 'Estudio Epidemiológico del Caso', fields: [
      { id: 'fs_fecha', type: 'date', label: 'Fecha del servicio', w: 4, req: true, def: 'today' },
      { id: 'fs_hora', type: 'time', label: 'Hora', w: 3, def: 'now' },
      { id: 'umf', type: 'text', label: 'UMF', w: 5, upper: true },
      { id: 'folio', type: 'text', label: 'Folio SIPE-C1', w: 6, upper: true },
      { id: 'nss', type: 'text', label: 'NSS', w: 6, upper: true },
    ]
  },
  {
    id: 's2', num: '2', title: 'Institución Notificante', fields: [
      { id: 'inst', type: 'radio', label: 'Institución notificante', options: CAT.instituciones, w: 12, def: 'IMSS' },
      { id: 'inst_otra', type: 'text', label: 'Otra institución (especifique)', w: 6, when: g => g('inst') === 'Otra' },
    ]
  },
  {
    id: 's3', num: '3', title: 'Persona Destinataria de los Servicios de Salud (PDSS)', fields: [
      { id: 'ap1', type: 'text', label: 'Apellido paterno', w: 4, upper: true, req: true },
      { id: 'ap2', type: 'text', label: 'Apellido materno', w: 4, upper: true },
      { id: 'nombre', type: 'text', label: 'Nombre(s)', w: 4, upper: true, req: true },
      { id: 'sexo', type: 'radio', label: 'Sexo', options: ['Masculino', 'Femenino'], w: 4, req: true },
      { id: 'fnac', type: 'date', label: 'Fecha de nacimiento', w: 4 },
      { id: 'edad', type: 'text', label: 'Edad (años)', w: 4, inputmode: 'numeric', max: 3, calc: true },
      { id: 'peso', type: 'number', label: 'Peso (kg)', w: 3, step: '0.1', min: 0 },
    ]
  },
  {
    id: 's4', num: '4', title: 'Domicilio de la agresión', fields: [
      { id: 'ddss', type: 'text', label: 'Código DDSS/CNEP', w: 4, upper: true, max: 10 },
      { type: 'sub', text: 'Ubicación' },
      { id: 'estado', type: 'text', list: 'estados', label: 'Estado', w: 8 },
      { id: 'estado_cod', type: 'text', label: 'Código', w: 4, inputmode: 'numeric', max: 4, calc: true },
      { id: 'municipio', type: 'text', label: 'Municipio', w: 8 },
      { id: 'municipio_cod', type: 'text', label: 'Código', w: 4, inputmode: 'numeric', max: 4 },
      { id: 'localidad', type: 'text', label: 'Localidad/Colonia', w: 8 },
      { id: 'localidad_cod', type: 'text', label: 'Código', w: 4, upper: true, max: 8 },
      { id: 'colonia', type: 'text', label: 'Colonia', w: 8 },
      { id: 'colonia_cod', type: 'text', label: 'Código', w: 4, upper: true, max: 8 },
      { id: 'calle', type: 'text', label: 'Calle', w: 8 },
      { id: 'calle_cod', type: 'text', label: 'Código', w: 4, upper: true, max: 8 },
      { id: 'next', type: 'text', label: 'No. exterior', w: 3 },
      { id: 'nint', type: 'text', label: 'No. interior', w: 3 },
      { id: 'sector', type: 'text', label: 'Sector', w: 2 },
      { id: 'manzana', type: 'text', label: 'Manzana', w: 2 },
      { id: 'cp', type: 'text', label: 'Código Postal', w: 2, inputmode: 'numeric', max: 5 },
    ]
  },
  {
    id: 's5', num: '5', title: 'Ocupación, lugar, sitio y actividad', fields: [
      { id: 'ocupacion', type: 'radio', label: 'Ocupación', options: CAT.ocupacion, w: 12 },
      { id: 'ocupacion_otra', type: 'text', label: 'Otra ocupación (especifique)', w: 6, when: g => g('ocupacion') === 'Otra' },
      { id: 'act_riesgo', type: 'text', label: 'Actividades de riesgo', w: 12, ph: 'Ej. trabajo en el campo, acarreo de leña, limpieza de patio…' },
      { type: 'sub', text: 'Lugar de la agresión' },
      { id: 'lugar', type: 'radio', label: 'Lugar de la agresión', options: CAT.lugar, w: 12 },
      { id: 'lugar_otra', type: 'text', label: 'Otro lugar (especifique)', w: 6, when: g => g('lugar') === 'Otra' },
      { type: 'sub', text: 'Sitio de la agresión' },
      { id: 'sitio', type: 'radio', label: 'Sitio de la agresión', options: CAT.sitio, w: 12 },
      { id: 'intra', type: 'radio', label: 'Intradomiciliar', options: CAT.intra, w: 8, when: g => g('sitio') === 'Intradomiciliar' },
      { id: 'intra_otro', type: 'text', label: 'Otro (especifique)', w: 4, when: g => g('intra') === 'Otro' },
      { id: 'peri', type: 'radio', label: 'Peridomiciliar', options: CAT.peri, w: 8, when: g => g('sitio') === 'Peridomiciliar' },
      { id: 'peri_otro', type: 'text', label: 'Otro (especifique)', w: 4, when: g => g('peri') === 'Otro' },
      { type: 'sub', text: 'Actividad que realizaba' },
      { id: 'actividad', type: 'radio', label: 'Actividad que realizaba', options: CAT.actividad, w: 12 },
      { id: 'actividad_otro', type: 'text', label: 'Otra actividad (especifique)', w: 6, when: g => g('actividad') === 'Otro' },
    ]
  },
  {
    id: 's6', num: '6', title: 'Datos de la agresión', fields: [
      { id: 'fa_fecha', type: 'date', label: 'Fecha de la agresión', w: 4, req: true },
      { id: 'fa_hora', type: 'time', label: 'Hora', w: 3 },
      { id: 'alacran_sitio', type: 'radio', label: 'Sitio donde estaba el alacrán', options: CAT.alacranSitio, w: 12 },
      { id: 'region', type: 'check', label: 'Región de la picadura', options: CAT.region, w: 12 },
    ]
  },
  {
    id: 's7', num: '7', title: 'Signos y síntomas', fields: [
      { id: 'temp_dism', type: 'radio', label: '¿Hay disminución de la temperatura en el sitio de la picadura?', options: SI_NO, w: 12 },
      { id: 'sintomas', type: 'symptoms', label: 'Signos y síntomas presentes', w: 12 },
    ]
  },
  {
    id: 's8', num: '8', title: 'Antecedentes relevantes', fields: [
      { id: 'trad', type: 'radio', label: '¿Recibió tratamiento tradicional?', options: SI_NO, w: 5 },
      { id: 'trad_cual', type: 'text', label: '¿Cuál?', w: 7, when: g => g('trad') === 'Sí' },
      { id: 'med', type: 'radio', label: '¿Recibió algún medicamento?', options: SI_NO, w: 5 },
      { id: 'med_list', type: 'check', label: 'Medicamentos', options: CAT.medicamentos, w: 7, when: g => g('med') === 'Sí' },
      { id: 'med_otro', type: 'text', label: 'Otro medicamento (especifique)', w: 6, when: g => has(g('med_list'), 'Otro') },
      { id: 'fab', type: 'radio', label: '¿Recibió tratamiento faboterápico?', options: SI_NO, w: 5 },
      { id: 'fab_veces', type: 'radio', label: '¿Cuántas veces?', options: CAT.veces, w: 7, when: g => g('fab') === 'Sí' },
      { id: 'bh2', type: 'radio', label: '¿Ha tomado o está tomando algún bloqueador H2 (bloqueadores de bomba)?', options: SI_NO, w: 12 },
      { id: 'pic_prev', type: 'radio', label: 'Picaduras anteriores', options: SI_NO, w: 5 },
      { id: 'pic_prev_veces', type: 'radio', label: '¿Cuántas veces?', options: CAT.veces, w: 7, when: g => g('pic_prev') === 'Sí' },
      { id: 'fab_prev', type: 'radio', label: '¿Recibió tratamiento faboterápico con anterioridad?', options: SI_NO, w: 5 },
      { id: 'fab_prev_veces', type: 'radio', label: '¿Cuántas veces?', options: CAT.veces, w: 7, when: g => g('fab_prev') === 'Sí' },
    ]
  },
  {
    id: 's9', num: '9', title: 'Tratamiento faboterápico', fields: [
      { type: 'note', text: 'No existe contraindicación de tratamiento faboterápico en mujeres embarazadas o lactando.' },
      { id: 'frascos', type: 'rows', label: 'Frascos aplicados (máximo 10 renglones)', w: 12 },
    ]
  },
  {
    id: 's10', num: '10', title: 'Hospitalización y evolución', fields: [
      { id: 'hosp', type: 'radio', label: 'Hospitalización', options: SI_NO, w: 4 },
      { id: 'hosp_h', type: 'number', label: 'Tiempo de hospitalización (horas)', w: 4, min: 0, when: g => g('hosp') === 'Sí' },
      { id: 'hosp_m', type: 'number', label: 'Minutos', w: 4, min: 0, max: 59, when: g => g('hosp') === 'Sí' },
      { type: 'sub', text: 'Evolución' },
      { id: 'evolucion', type: 'radio', label: 'Evolución', options: CAT.evolucion, w: 6 },
      { id: 'ev_fecha', type: 'date', label: 'Fecha', w: 6 },
      { id: 'ev_t_h', type: 'number', label: 'Tiempo estimado desde la hora de la picadura (horas)', w: 6, min: 0 },
      { id: 'ev_t_m', type: 'number', label: 'Minutos', w: 3, min: 0, max: 59 },
    ]
  },
  {
    id: 's11', num: '11', title: 'Personas Operativas de los Servicios de Salud (POSS)', fields: [
      { type: 'sub', text: 'POSS que supervisa el servicio' },
      ...poss('p1', [{ id: 'p1_superv', type: 'radio', label: 'Supervisión', options: CAT.supervision, w: 5 },
        { id: 'jefe_nombre', type: 'text', label: 'Nombre del jefe de sector', w: 7, upper: true }]),
      { type: 'sub', text: 'Segunda POSS' },
      ...poss('p2'),
      { type: 'sub', text: 'Tercera POSS' },
      ...poss('p3'),
    ]
  },
];

/* Campos que se conservan al iniciar un formato nuevo */
const KEEP_ON_NEW = ['umf', 'inst', 'inst_otra', 'jefe_nombre', 'p1_superv',
  ...['p1', 'p2', 'p3'].flatMap(p => [p + '_eoss', p + '_eoss_nombre', p + '_poss', p + '_nombre'])];
