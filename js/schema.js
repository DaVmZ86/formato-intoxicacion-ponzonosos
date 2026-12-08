/* =========================================================================
   Definición de campos del formato
   "Intoxicación por Animales Ponzoñosos" (Reporte epidemiológico).
   Cada campo: { id, type, label, w (columnas de 12), when(g), req, def, ... }
   g(id) devuelve el valor del campo solo si está visible (si no, '' o []).
   ========================================================================= */

const SI_NO = ['Sí', 'No'];
const SI_NO_IG = ['Sí', 'No', 'Se ignora'];

const CAT = {
  estados: ['Aguascalientes', 'Baja California', 'Baja California Sur', 'Campeche', 'Chiapas',
    'Chihuahua', 'Ciudad de México', 'Coahuila', 'Colima', 'Durango', 'Estado de México',
    'Guanajuato', 'Guerrero', 'Hidalgo', 'Jalisco', 'Michoacán', 'Morelos', 'Nayarit',
    'Nuevo León', 'Oaxaca', 'Puebla', 'Querétaro', 'Quintana Roo', 'San Luis Potosí',
    'Sinaloa', 'Sonora', 'Tabasco', 'Tamaulipas', 'Tlaxcala', 'Veracruz', 'Yucatán',
    'Zacatecas', 'Extranjero'],

  instituciones: ['SSA', 'IMSS', 'IMSS Bienestar', 'ISSSTE', 'SEDENA', 'DIF', 'Cruz Roja',
    'SEMAR', 'PEMEX', 'Servicios Médicos Estatales', 'Institución Privada', 'Otro'],

  escolaridad: ['Sabe leer y escribir', 'Primaria incompleta', 'Primaria completa',
    'Secundaria incompleta', 'Secundaria completa', 'Bachillerato o Preparatoria incompleta',
    'Bachillerato o Preparatoria completa', 'Carrera técnica', 'Licenciatura incompleta',
    'Licenciatura completa', 'Posgrado', 'Ninguna', 'Se ignora'],

  ocupacion: ['Ama de casa', 'Estudiante', 'Obrero', 'Campesino', 'Ganadero', 'Comerciante',
    'Profesionista', 'Desempleado', 'Otra ocupación'],

  comorbilidades: ['Diabetes Mellitus', 'Hipertensión Arterial', 'Insuficiencia Cardiaca Congestiva',
    'Enfermedad Renal Crónica', 'Enfermedad Pulmonar Obstructiva Crónica', 'Asma', 'Otra'],

  agentes: ['Alacrán', 'Serpiente de cascabel', 'Serpiente de Coral', 'Araña Latrodectus (Viuda Negra)',
    'Araña Loxosceles (Violinista)', 'Abeja Melífera (Común)', 'Avispa', 'Otro'],

  momento: ['Mañana', 'Tarde', 'Noche'],
  sitio: ['Vivienda', 'Campo', 'Oficina', 'Escuela', 'Otro'],
  intra: ['Recámara', 'Cocina', 'Baño', 'Estancia', 'Sala', 'Otro'],
  peri: ['Baño o Letrina', 'Patio', 'Cocina', 'Barda', 'Anexo', 'Otro'],
  actividad: ['Trabajo', 'Reposo', 'Alimentación', 'Esparcimiento', 'Otro'],
  agenteSitio: ['Piso', 'Pared', 'Techo', 'Ropa y/o zapatos', 'Muebles', 'Cuadro', 'Maleza',
    'Árboles y/o palmas', 'Granos y/o alimentos', 'Leña y/o madera', 'Basura y/o cacharros',
    'Materiales de construcción', 'Otro'],

  interrogatorio: ['Directo', 'Indirecto', 'Otro'],
  cct: ['Cabeza', 'Cuello', 'Cara', 'Tórax', 'Espalda', 'Abdomen'],
  ms: ['Hombro', 'Brazo', 'Codo', 'Antebrazo', 'Muñeca', 'Palma', 'Dedos'],
  mi: ['Pelvis', 'Nalga', 'Muslo', 'Rodilla', 'Pierna', 'Tobillo', 'Talón', 'Pie', 'Dedos'],

  /* Cuadro clínico: [letra, signo/síntoma] en el orden del formato */
  sintomas: [
    ['A', 'Amaurosis (Ceguera)'], ['', 'Ampolla'], ['', 'Ansiedad (Angustia)'], ['', 'Ardor en la piel'],
    ['', 'Arritmias cardiacas'], ['', 'Artralgias (Dolor articular)'], ['', 'Astenia (Debilidad)'],
    ['B', 'Boca y/o lengua reseca'], ['', 'Bradicardia (Frecuencia cardiaca baja)'], ['', 'Broncoespasmos'],
    ['C', 'Calambres'], ['', 'Cambios en el color de la Piel'], ['', 'Cefalea (Dolor de cabeza)'],
    ['', 'Cianosis peribucal (Boca azulada)'], ['', 'Coma (Pérdida de la conciencia)'],
    ['', 'Conjuntivitis (Ojos rosados)'], ['', 'Convulsiones'],
    ['D', 'Daño tisular en la herida'], ['', 'Debilidad'], ['', 'Diaforesis (Exceso de sudoración)'],
    ['', 'Diarrea'], ['', 'Disfagia (Dificultad para tragar)'], ['', 'Disfonía (Voz ronca)'],
    ['', 'Dislalia (Dificultad al hablar)'], ['', 'Disminución de temperatura en el sitio de la picadura'],
    ['', 'Disnea (Dificultad para respirar)'], ['', 'Distensión Abdominal'], ['', 'Dolor Local'],
    ['', 'Dolor intenso en el lugar de la agresión'], ['', 'Dolor retroesternal'], ['', 'Dolor abdominal'],
    ['E', 'Edema agudo pulmonar'], ['', 'Edema de glotis'], ['', 'Edema de párpados y miembros'],
    ['', 'Epífora (Lagrimeo)'], ['', 'Equimosis (Mancha violácea en la piel)'], ['', 'Eritema'],
    ['', 'Escalofrío'], ['', 'Estornudos'],
    ['F', 'Falla orgánica múltiple'], ['', 'Fasciculaciones Linguales'], ['', 'Fiebre'],
    ['', 'Fotofobia (Sensibilidad a la luz)'],
    ['H', 'Hiperemia facial'], ['', 'Hipertensión Arterial'], ['', 'Hipotensión Arterial'],
    ['I', 'Inflamación de la Lengua'],
    ['LL', 'Llanto en menores de 5 años'],
    ['M', 'Marca de colmillos en la piel'], ['', 'Marcha atáxica (torpe)'], ['', 'Mareo'],
    ['', 'Mialgias (Dolor muscular)'], ['', 'Midriasis (Pupilas dilatadas)'], ['', 'Miosis (Contracción de pupilas)'],
    ['N', 'Náusea'], ['', 'Nistagmus (Movimiento ocular involuntario)'],
    ['O', 'Oliguria (Baja producción de orina)'],
    ['P', 'Parálisis'], ['', 'Parálisis ocular'], ['', 'Parestesia local (Sensación de hormigueo)'],
    ['', 'Piloerección (Piel de Gallina)'], ['', 'Polidipsia (Excesiva sed)'],
    ['', 'Priapismo (Erección prolongada del miembro masculino)'], ['', 'Prurito vulvar (Comezón vulvar)'],
    ['', 'Prurito (Comezón área afectada)'],
    ['R', 'Rigidez muscular'], ['', 'Rinorrea (Excreción abundante de moco)'],
    ['S', 'Sangrado en la herida'], ['', 'Shock'], ['', 'Sialorrea (Exceso de producción de saliva)'],
    ['', 'Somnolencia'],
    ['T', 'Taquicardia (Frecuencia cardiaca elevada)'],
    ['V', 'Visión borrosa'], ['', 'Vómito'],
    ['', 'Otro'],
  ],

  tipoAtencion: ['Ambulatorio', 'Hospitalización', 'Continúa Hospitalizado'],
  egreso: ['Mejoría', 'Alta voluntaria', 'Traslado a otra unidad', 'Defunción'],
  antidotos: ['Anti Alacrán', 'Anti Arácnido', 'Anti Loxosceles', 'Anti Viperino', 'Anti Coralillo'],
  otrosMed: ['Analgésicos', 'Antibióticos', 'Antihistamínicos', 'Corticoesteroides', 'Benzodiazepinas',
    'Digitálicos', 'Gluconato de calcio', 'Soluciones Parenterales', 'Oxígeno', 'Otro'],
  animalEstado: ['Vivo', 'Muerto', 'Conservado', 'Machacado'],
  evidencia: ['Foto del agente involucrado', 'Otro archivo adjunto'],
  laboratorios: ['InDRE', 'LESP'],
};

const has = (arr, v) => Array.isArray(arr) && arr.includes(v);

const SECTIONS = [
  {
    id: 's1', num: 'I', title: 'Fecha de notificación y Unidad Notificante', fields: [
      { id: 'fn_fecha', type: 'date', label: 'Fecha de notificación', w: 4, req: true, def: 'today' },
      { id: 'fn_hora', type: 'time', label: 'Hora de notificación', w: 3, def: 'now' },
      { id: 'folio', type: 'text', label: 'Folio', w: 5 },
      { type: 'sub', text: 'I. Unidad Notificante' },
      { id: 'un_estado', type: 'text', list: 'estados', label: 'Estado', w: 3, def: 'Michoacán' },
      { id: 'un_municipio', type: 'text', label: 'Municipio', w: 3, def: 'Lázaro Cárdenas' },
      { id: 'un_localidad', type: 'text', label: 'Localidad', w: 3, def: 'Lázaro Cárdenas' },
      { id: 'un_jurisdiccion', type: 'text', label: 'Jurisdicción', w: 3 },
      { id: 'un_inst', type: 'radio', label: 'Institución Notificante', options: CAT.instituciones, w: 12, def: 'IMSS' },
      { id: 'un_inst_otro', type: 'text', label: 'Otra institución (especifique)', w: 6, when: g => g('un_inst') === 'Otro' },
    ]
  },
  {
    id: 's2', num: 'II', title: 'Unidad Tratante', fields: [
      { type: 'actions', actions: [{ act: 'copyUnidad', text: 'Copiar datos de la Unidad Notificante' }] },
      { id: 'ut_estado', type: 'text', list: 'estados', label: 'Estado', w: 3, def: 'Michoacán' },
      { id: 'ut_municipio', type: 'text', label: 'Municipio', w: 3, def: 'Lázaro Cárdenas' },
      { id: 'ut_localidad', type: 'text', label: 'Localidad', w: 3, def: 'Lázaro Cárdenas' },
      { id: 'ut_jurisdiccion', type: 'text', label: 'Jurisdicción', w: 3 },
      { id: 'ut_inst', type: 'radio', label: 'Institución Tratante', options: CAT.instituciones, w: 12, def: 'IMSS' },
      { id: 'ut_inst_otro', type: 'text', label: 'Otra institución (especifique)', w: 6, when: g => g('ut_inst') === 'Otro' },
    ]
  },
  {
    id: 's3', num: 'III', title: 'Ficha de Identificación', fields: [
      { id: 'ss', type: 'radio', label: '¿Cuenta con Seguridad Social?', options: SI_NO_IG, w: 6 },
      { id: 'ss_esp', type: 'text', label: 'Especifique', w: 6, ph: 'Ej. IMSS, ISSSTE…', when: g => g('ss') === 'Sí' },
      { id: 'nss', type: 'text', label: 'NSS / No. Filiación', w: 3, upper: true },
      { id: 'ap1', type: 'text', label: 'Primer apellido', w: 3, upper: true, req: true },
      { id: 'ap2', type: 'text', label: 'Segundo apellido', w: 3, upper: true },
      { id: 'nombre', type: 'text', label: 'Nombre(s)', w: 3, upper: true, req: true },
      { id: 'fnac', type: 'date', label: 'Fecha de nacimiento', w: 3, req: true, age: true },
      { id: 'edo_nac', type: 'text', list: 'estados', label: 'Estado de nacimiento', w: 4 },
      { id: 'sexo', type: 'radio', label: 'Sexo', options: ['Masculino', 'Femenino'], w: 5, req: true },
      { id: 'peso', type: 'number', label: 'Peso (kg)', w: 2, step: '0.1', min: 0 },
      { id: 'talla', type: 'number', label: 'Talla (cm)', w: 2, step: '1', min: 0 },
      { id: 'rfc', type: 'text', label: 'RFC', w: 4, upper: true, max: 13, calc: true },
      { id: 'curp', type: 'text', label: 'CURP', w: 4, upper: true, max: 18, calc: true },
      { type: 'sub', text: 'Domicilio de residencia' },
      { id: 'res_entidad', type: 'text', list: 'estados', label: 'Entidad de residencia', w: 4, def: 'Michoacán' },
      { id: 'res_municipio', type: 'text', label: 'Municipio de residencia', w: 4, def: 'Lázaro Cárdenas' },
      { id: 'res_localidad', type: 'text', label: 'Localidad', w: 4 },
      { id: 'res_cp', type: 'text', label: 'C.P.', w: 2, inputmode: 'numeric', max: 5 },
      { id: 'res_colonia', type: 'text', label: 'Colonia', w: 4 },
      { id: 'res_calle', type: 'text', label: 'Calle o referencia', w: 4 },
      { id: 'res_next', type: 'text', label: 'Número exterior', w: 2 },
      { id: 'res_nint', type: 'text', label: 'Número interior', w: 2 },
      { id: 'res_sector', type: 'text', label: 'Sector', w: 2 },
      { id: 'res_manzana', type: 'text', label: 'Manzana', w: 2 },
      { id: 'telefono', type: 'tel', label: 'Teléfono', w: 3 },
      { type: 'sub', text: 'Datos complementarios' },
      { id: 'embarazo', type: 'radio', label: 'Embarazo actualmente', options: SI_NO_IG, w: 5, when: g => g('sexo') === 'Femenino' },
      { id: 'sem_gest', type: 'number', label: 'Semanas de gestación', w: 3, min: 1, max: 45, when: g => g('embarazo') === 'Sí' },
      { id: 'migrante', type: 'radio', label: '¿Es migrante?', options: SI_NO, w: 4 },
      { id: 'pais_origen', type: 'text', label: 'País de origen', w: 4, when: g => g('migrante') === 'Sí' },
      { id: 'nacionalidad', type: 'text', label: 'Nacionalidad', w: 4, def: 'Mexicana' },
      { id: 'pueblo', type: 'radio', label: '¿Pertenece a algún Pueblo Originario?', options: SI_NO, w: 6 },
      { id: 'pueblo_etnia', type: 'text', label: 'Pueblo y/o etnia', w: 6, when: g => g('pueblo') === 'Sí' },
      { id: 'lengua', type: 'radio', label: '¿Habla lengua originaria?', options: SI_NO_IG, w: 6 },
      { id: 'lengua_cual', type: 'text', label: '¿Cuál?', w: 6, when: g => g('lengua') === 'Sí' },
      { id: 'escolaridad', type: 'radio', label: 'Escolaridad', options: CAT.escolaridad, w: 12 },
      { id: 'ocupacion', type: 'radio', label: 'Ocupación actual', options: CAT.ocupacion, w: 12 },
      { id: 'ocupacion_esp', type: 'text', label: 'Especifique ocupación', w: 6, when: g => g('ocupacion') === 'Otra ocupación' },
    ]
  },
  {
    id: 's4', num: 'IV', title: 'Antecedentes de importancia', fields: [
      { id: 'comorb', type: 'radio', label: 'Comorbilidades', options: SI_NO, w: 12 },
      { id: 'comorb_list', type: 'check', label: 'Seleccione las comorbilidades', options: CAT.comorbilidades, w: 12, when: g => g('comorb') === 'Sí' },
      { id: 'comorb_otra', type: 'text', label: 'Otra comorbilidad (especifique)', w: 6, when: g => has(g('comorb_list'), 'Otra') },
      { id: 'intox_prev', type: 'radio', label: 'Intoxicaciones previas con animales ponzoñosos', options: SI_NO, w: 6 },
      { id: 'intox_prev_cual', type: 'text', label: 'Especifique ¿cuál?', w: 6, when: g => g('intox_prev') === 'Sí' },
      { id: 'antiv_prev', type: 'radio', label: 'Anteriormente ha recibido tratamiento con antídotos (antivenenos)', options: SI_NO, w: 6 },
      { id: 'antiv_prev_esp', type: 'text', label: 'Especifique si recuerda', w: 6, when: g => g('antiv_prev') === 'Sí' },
      { id: 'antiv_prev_fecha', type: 'dmy', label: 'Fecha (puede ser aproximada: solo mes y/o año)', w: 6, when: g => g('antiv_prev') === 'Sí' },
    ]
  },
  {
    id: 's5', num: 'V', title: 'Domicilio de la intoxicación', fields: [
      { id: 'agente', type: 'radio', label: 'Agente involucrado', options: CAT.agentes, w: 12, req: true, def: 'Alacrán' },
      { id: 'agente_otro', type: 'text', label: 'Especifique agente', w: 6, when: g => g('agente') === 'Otro' },
      { type: 'actions', actions: [{ act: 'copyDomicilio', text: 'Usar el domicilio de residencia del paciente' }] },
      { id: 'dx_estado', type: 'text', list: 'estados', label: 'Entidad Federativa (Estado)', w: 4, def: 'Michoacán' },
      { id: 'dx_municipio', type: 'text', label: 'Municipio', w: 4, def: 'Lázaro Cárdenas' },
      { id: 'dx_localidad', type: 'text', label: 'Localidad', w: 4 },
      { id: 'dx_cp', type: 'text', label: 'C.P.', w: 2, inputmode: 'numeric', max: 5 },
      { id: 'dx_colonia', type: 'text', label: 'Colonia', w: 4 },
      { id: 'dx_calle', type: 'text', label: 'Calle o referencia', w: 6 },
      { id: 'dx_next', type: 'text', label: 'Número exterior', w: 3 },
      { id: 'dx_nint', type: 'text', label: 'Número interior', w: 3 },
      { id: 'dx_sector', type: 'text', label: 'Sector', w: 3 },
      { id: 'dx_manzana', type: 'text', label: 'Manzana', w: 3 },
      { type: 'sub', text: 'Circunstancias de la intoxicación' },
      { id: 'fi_fecha', type: 'date', label: 'Fecha de la intoxicación', w: 4, req: true },
      { id: 'fi_hora', type: 'time', label: 'Hora', w: 3 },
      { id: 'momento', type: 'radio', label: 'Momento de la intoxicación', options: CAT.momento, w: 5 },
      { id: 'momento_obs', type: 'text', label: 'Observación', w: 12 },
      { id: 'sitio', type: 'radio', label: 'Sitio donde ocurrió la intoxicación', options: CAT.sitio, w: 8 },
      { id: 'sitio_otro', type: 'text', label: 'Especifique sitio', w: 4, when: g => g('sitio') === 'Otro' },
      { id: 'intra', type: 'radio', label: 'Intradomiciliaria', options: CAT.intra, w: 8, when: g => g('sitio') === 'Vivienda' },
      { id: 'intra_otro', type: 'text', label: 'Especifique (intradomiciliaria)', w: 4, when: g => g('intra') === 'Otro' },
      { id: 'peri', type: 'radio', label: 'Peridomiciliaria', options: CAT.peri, w: 8, when: g => g('sitio') === 'Vivienda' },
      { id: 'peri_otro', type: 'text', label: 'Especifique (peridomiciliaria)', w: 4, when: g => g('peri') === 'Otro' },
      { id: 'actividad', type: 'radio', label: 'Actividad que estaba realizando', options: CAT.actividad, w: 8 },
      { id: 'actividad_otro', type: 'text', label: 'Especifique actividad', w: 4, when: g => g('actividad') === 'Otro' },
      { id: 'agente_sitio', type: 'radio', label: 'Sitio donde se encontraba el agente involucrado', options: CAT.agenteSitio, w: 12 },
      { id: 'agente_sitio_otro', type: 'text', label: 'Especifique sitio del agente', w: 6, when: g => g('agente_sitio') === 'Otro' },
    ]
  },
  {
    id: 's6', num: 'VI', title: 'Región corporal de la picadura o mordedura', fields: [
      { id: 'interrog', type: 'radio', label: 'Interrogatorio', options: CAT.interrogatorio, w: 6 },
      { id: 'interrog_nombre', type: 'text', label: 'Nombre (de quien informa)', w: 6, upper: true, when: g => g('interrog') === 'Indirecto' || g('interrog') === 'Otro' },
      { id: 'interrog_otro', type: 'text', label: 'Especifique (otro interrogatorio)', w: 6, when: g => g('interrog') === 'Otro' },
      { id: 'reg_cct', type: 'check', label: 'Cabeza, cuello y tronco', options: CAT.cct, w: 12 },
      { id: 'reg_msd', type: 'check', label: 'Miembro superior derecho', options: CAT.ms, w: 6 },
      { id: 'reg_msi', type: 'check', label: 'Miembro superior izquierdo', options: CAT.ms, w: 6 },
      { id: 'reg_mid', type: 'check', label: 'Miembro inferior derecho', options: CAT.mi, w: 6 },
      { id: 'reg_mii', type: 'check', label: 'Miembro inferior izquierdo', options: CAT.mi, w: 6 },
    ]
  },
  {
    id: 's7', num: 'VII', title: 'Cuadro Clínico', fields: [
      { id: 'sintomas', type: 'symptoms', label: 'Signos y síntomas presentes', w: 12 },
      { id: 'sint_otro', type: 'text', label: 'Otro signo o síntoma (especifique)', w: 12, when: g => has(g('sintomas'), 'Otro') },
    ]
  },
  {
    id: 's8', num: 'VIII', title: 'Atención Médica y Evolución', fields: [
      { id: 'ini_fecha', type: 'date', label: 'Fecha de inicio del cuadro clínico', w: 4 },
      { id: 'ini_hora', type: 'time', label: 'Hora de inicio de síntomas', w: 3 },
      { id: 'am_fecha', type: 'date', label: 'Fecha de atención médica', w: 5 },
      { id: 'tipo_at', type: 'radio', label: 'Tipo de atención', options: CAT.tipoAtencion, w: 8 },
      { id: 'hosp_horas', type: 'number', label: 'Tiempo de hospitalización (horas)', w: 4, min: 0, when: g => g('tipo_at') === 'Hospitalización' || g('tipo_at') === 'Continúa Hospitalizado' },
      { id: 'traslado', type: 'radio', label: 'Traslado', options: SI_NO, w: 4 },
      { id: 'tras_lugar', type: 'text', label: 'Lugar de traslado', w: 4, when: g => g('traslado') === 'Sí' },
      { id: 'tras_motivo', type: 'text', label: 'Motivo', w: 4, when: g => g('traslado') === 'Sí' },
      { id: 'tras_fecha', type: 'date', label: 'Fecha de traslado', w: 4, when: g => g('traslado') === 'Sí' },
      { id: 'egreso', type: 'radio', label: 'Tipo de egreso', options: CAT.egreso, w: 12 },
      { id: 'eg_fecha', type: 'date', label: 'Fecha de egreso', w: 4 },
      { id: 'eg_hora', type: 'time', label: 'Hora de egreso', w: 3 },
      { id: 'cert_def', type: 'text', label: 'No. de certificado de defunción', w: 5, when: g => g('egreso') === 'Defunción' },
    ]
  },
  {
    id: 's9', num: 'IX', title: 'Manejo y/o Tratamiento Otorgado', fields: [
      { id: 'vat', type: 'radio', label: 'Vacuna antitetánica (previamente o actualmente)', options: SI_NO, w: 6 },
      { id: 'vat_fecha', type: 'dmy', label: 'Fecha de vacuna (puede ser aproximada)', w: 6, when: g => g('vat') === 'Sí' },
      { id: 'antidoto', type: 'radio', label: 'Tratamiento con antídoto (antiveneno)', options: SI_NO, w: 6 },
      { id: 'ant_fecha', type: 'date', label: 'Fecha de aplicación', w: 3, when: g => g('antidoto') === 'Sí' },
      { id: 'ant_hora', type: 'time', label: 'Hora', w: 3, when: g => g('antidoto') === 'Sí' },
      { id: 'ant_tipo', type: 'check', label: 'Antídoto aplicado', options: CAT.antidotos, w: 12, when: g => g('antidoto') === 'Sí' },
      { id: 'ant_otro', type: 'text', label: 'Otro (especies en vigilancia)', w: 6, when: g => g('antidoto') === 'Sí' },
      { id: 'ant_rows', type: 'rows', label: 'Frascos aplicados (máximo 10 renglones)', w: 12, when: g => g('antidoto') === 'Sí' },
      { id: 'otros_med', type: 'check', label: 'Otros medicamentos', options: CAT.otrosMed, w: 12 },
      { id: 'otros_med_otro', type: 'text', label: 'Otro medicamento (especifique)', w: 6, when: g => has(g('otros_med'), 'Otro') },
      { type: 'note', text: 'No existe contraindicación de tratamiento con antídoto en mujeres embarazadas y/o lactando.' },
    ]
  },
  {
    id: 's10', num: 'XI', title: 'La persona presenta al animal involucrado', fields: [
      { id: 'presenta', type: 'radio', label: '¿La persona presenta al animal involucrado?', options: SI_NO, w: 6 },
      { id: 'animal_estado', type: 'check', label: 'Estado del ejemplar', options: CAT.animalEstado, w: 6, when: g => g('presenta') === 'Sí' },
      { id: 'evidencia', type: 'check', label: 'Evidencia presentada', options: CAT.evidencia, w: 6 },
      { id: 'lab_envio', type: 'check', label: 'Se envió al laboratorio', options: CAT.laboratorios, w: 3 },
      { id: 'lab_envio_fecha', type: 'date', label: 'Fecha de envío', w: 3, when: g => g('lab_envio').length > 0 },
      { type: 'sub', text: 'Llenado por el Laboratorio (en caso de haber recibido el ejemplar o una fotografía)' },
      { id: 'lab_especie', type: 'text', label: 'Reconocimiento taxonómico: ¿Especie?', w: 6 },
      { id: 'lab_por', type: 'text', label: '¿Por quién?', w: 6 },
      { id: 'lab_ident', type: 'check', label: 'Laboratorio (identificación taxonómica)', options: CAT.laboratorios, w: 6 },
      { id: 'lab_fecha', type: 'date', label: 'Fecha', w: 3 },
      { id: 'lab_nota', type: 'textarea', label: 'Nota (observaciones)', w: 12, max: 260 },
    ]
  },
  {
    id: 's11', num: '✍', title: 'Responsables del llenado', fields: [
      { type: 'sub', text: 'Médico tratante que requisitó la información' },
      { id: 'med_nombre', type: 'text', label: 'Nombre y cargo', w: 6, upper: true },
      { id: 'med_email', type: 'email', label: 'Email', w: 3 },
      { id: 'med_tel', type: 'tel', label: 'Teléfono', w: 3 },
      { type: 'sub', text: 'Quien valida la información' },
      { id: 'val_nombre', type: 'text', label: 'Nombre y cargo', w: 6, upper: true },
      { id: 'val_email', type: 'email', label: 'Email', w: 3 },
      { id: 'val_tel', type: 'tel', label: 'Teléfono', w: 3 },
      { type: 'sub', text: 'Quien capturó la información' },
      { id: 'cap_nombre', type: 'text', label: 'Nombre y cargo', w: 6, upper: true },
      { id: 'cap_email', type: 'email', label: 'Email', w: 3 },
      { id: 'cap_tel', type: 'tel', label: 'Teléfono', w: 3 },
    ]
  },
];

/* Campos que se conservan al iniciar un formato nuevo */
const KEEP_ON_NEW = ['un_estado', 'un_municipio', 'un_localidad', 'un_jurisdiccion', 'un_inst', 'un_inst_otro',
  'ut_estado', 'ut_municipio', 'ut_localidad', 'ut_jurisdiccion', 'ut_inst', 'ut_inst_otro',
  'cap_nombre', 'cap_email', 'cap_tel', 'val_nombre', 'val_email', 'val_tel'];
