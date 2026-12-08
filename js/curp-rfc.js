/* =========================================================================
   Cálculo de CURP y RFC (persona física) a partir de nombre, apellidos,
   fecha de nacimiento, sexo y entidad de nacimiento.

   Implementación propia basada en las reglas públicas:
   - CURP: Instructivo Normativo para la asignación de la CURP (RENAPO).
   - RFC:  Algoritmo para generar el RFC con homoclave para personas físicas (SAT).

   Limitaciones:
   - CURP: la posición 17 (diferenciador de homonimia) la asigna RENAPO.
     Aquí se usa "0" (nacidos antes de 2000) o "A" (desde 2000), que es el
     valor más frecuente; el dígito 18 se calcula sobre ese valor.
   - RFC: la homoclave se calcula con el algoritmo del SAT; en casos de
     homonimia el SAT puede asignar una diferente.
   ========================================================================= */
(function (global) {
  'use strict';

  const VOCALES = 'AEIOU';

  /* Partículas que se omiten en apellidos y nombres compuestos */
  const PARTICULAS = ['DA', 'DAS', 'DE', 'DEL', 'DER', 'DI', 'DIE', 'DD', 'EL', 'LA', 'LOS', 'LAS', 'LE', 'LES',
    'MAC', 'MC', 'VAN', 'VON', 'Y'];

  /* Nombres que se omiten cuando el nombre es compuesto (MARÍA LUISA → LUISA) */
  const NOMBRES_COMUNES = ['MARIA', 'MA', 'M', 'MX', 'JOSE', 'J'];

  /* Palabras altisonantes (CURP: se cambia la 2a letra por X) */
  const ALTISONANTES_CURP = ('BACA BAKA BUEI BUEY CACA CACO CAGA CAGO CAKA CAKO COGE COGI COJA COJE COJI COJO COLA ' +
    'CULO FALO FETO GETA GUEI GUEY JETA JOTO KACA KACO KAGA KAGO KAKA KAKO KOGE KOGI KOJA KOJE KOJI KOJO KOLA KULO ' +
    'LILO LOCA LOCO LOKA LOKO MAME MAMO MEAR MEAS MEON MIAR MION MOCO MOKO MULA MULO NACA NACO PEDA PEDO PENE PIPI ' +
    'PITO POPO PUTA PUTO QULO RATA ROBA ROBE ROBO RUIN SENO TETA VACA VAGA VAGO VAKA VUEI VUEY WUEI WUEY').split(' ');

  /* Palabras inconvenientes (RFC: se cambia la última letra por X) */
  const ALTISONANTES_RFC = ('BUEI BUEY CACA CACO CAGA CAGO CAKA CAKO COGE COJA KOGE KOJO KAKA KULO MAME MAMO MEAR ' +
    'MEAS MEON MION COJE COJI COJO CULO FETO GUEY JOTO KACA KACO KAGA KAGO MOCO MULA PEDA PEDO PENE PUTA PUTO QULO ' +
    'RATA RUIN').split(' ');

  /* Claves de entidad federativa de nacimiento (CURP) */
  const ENTIDADES = {
    'AGUASCALIENTES': 'AS', 'BAJA CALIFORNIA': 'BC', 'BAJA CALIFORNIA SUR': 'BS', 'CAMPECHE': 'CC',
    'CHIAPAS': 'CS', 'CHIHUAHUA': 'CH', 'CIUDAD DE MEXICO': 'DF', 'DISTRITO FEDERAL': 'DF', 'CDMX': 'DF',
    'COAHUILA': 'CL', 'COAHUILA DE ZARAGOZA': 'CL', 'COLIMA': 'CM', 'DURANGO': 'DG',
    'ESTADO DE MEXICO': 'MC', 'MEXICO': 'MC', 'EDOMEX': 'MC', 'GUANAJUATO': 'GT', 'GUERRERO': 'GR',
    'HIDALGO': 'HG', 'JALISCO': 'JC', 'MICHOACAN': 'MN', 'MICHOACAN DE OCAMPO': 'MN', 'MORELOS': 'MS',
    'NAYARIT': 'NT', 'NUEVO LEON': 'NL', 'OAXACA': 'OC', 'PUEBLA': 'PL', 'QUERETARO': 'QT',
    'QUINTANA ROO': 'QR', 'SAN LUIS POTOSI': 'SP', 'SINALOA': 'SL', 'SONORA': 'SR', 'TABASCO': 'TC',
    'TAMAULIPAS': 'TS', 'TLAXCALA': 'TL', 'VERACRUZ': 'VZ', 'VERACRUZ DE IGNACIO DE LA LLAVE': 'VZ',
    'YUCATAN': 'YN', 'ZACATECAS': 'ZS', 'EXTRANJERO': 'NE', 'NACIDO EN EL EXTRANJERO': 'NE',
  };

  /* Mayúsculas, sin acentos (conservando Ñ), solo letras y espacios */
  function normalizar(s) {
    return String(s || '').toUpperCase()
      .replace(/Ñ/g, '\u0001').normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/\u0001/g, 'Ñ')
      .replace(/['´`’]/g, '')
      .replace(/[^A-ZÑ ]/g, ' ')
      .replace(/\s+/g, ' ').trim();
  }

  /* Quita partículas (DE, LA, DEL…); si todo son partículas se deja como está */
  function sinParticulas(s) {
    const pal = normalizar(s).split(' ').filter(Boolean);
    const f = pal.filter(p => !PARTICULAS.includes(p));
    return (f.length ? f : pal).join(' ');
  }

  /* Nombre que se usa: si es compuesto y empieza con MARÍA/JOSÉ se toma el siguiente */
  function nombreUsado(nombre) {
    const pal = sinParticulas(nombre).split(' ').filter(Boolean);
    if (pal.length > 1 && NOMBRES_COMUNES.includes(pal[0])) return pal.slice(1).join(' ');
    return pal.join(' ');
  }

  const primeraPalabra = s => (s.split(' ')[0] || '');
  function vocalInterna(w) {
    for (let i = 1; i < w.length; i++) if (VOCALES.includes(w[i])) return w[i];
    return 'X';
  }
  function consonanteInterna(w) {
    for (let i = 1; i < w.length; i++) {
      const c = w[i];
      if (!VOCALES.includes(c) && /[A-ZÑ]/.test(c)) return c === 'Ñ' ? 'X' : c;
    }
    return 'X';
  }

  function partesFecha(iso) {
    const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(iso || '');
    return m ? { y: m[1], m: m[2], d: m[3] } : null;
  }

  function claveEntidad(estado) {
    return ENTIDADES[normalizar(estado)] || '';
  }

  /* -------------------------------- CURP -------------------------------- */
  const DIC_CURP = '0123456789ABCDEFGHIJKLMNÑOPQRSTUVWXYZ';

  function digitoCURP(curp17) {
    let suma = 0;
    for (let i = 0; i < 17; i++) suma += DIC_CURP.indexOf(curp17[i]) * (18 - i);
    return String((10 - (suma % 10)) % 10);
  }

  /**
   * @param {{ap1:string, ap2?:string, nombre:string, fnac:string (AAAA-MM-DD), sexo:'Masculino'|'Femenino', estado:string}} p
   * @returns {{valor:string}|{falta:string[]}}
   */
  function calcularCURP(p) {
    const falta = [];
    const ap1 = primeraPalabra(sinParticulas(p.ap1));
    const ap2 = primeraPalabra(sinParticulas(p.ap2));
    const nom = primeraPalabra(nombreUsado(p.nombre));
    const f = partesFecha(p.fnac);
    const sexo = p.sexo === 'Masculino' ? 'H' : p.sexo === 'Femenino' ? 'M' : '';
    const ent = claveEntidad(p.estado);
    if (!ap1) falta.push('primer apellido');
    if (!nom) falta.push('nombre');
    if (!f) falta.push('fecha de nacimiento');
    if (!sexo) falta.push('sexo');
    if (!ent) falta.push('estado de nacimiento');
    if (falta.length) return { falta };

    const x = c => (c === 'Ñ' ? 'X' : c);
    let letras = x(ap1[0]) + vocalInterna(ap1) + (ap2 ? x(ap2[0]) : 'X') + x(nom[0]);
    if (ALTISONANTES_CURP.includes(letras)) letras = letras[0] + 'X' + letras.slice(2);

    const curp16 = letras + f.y.slice(2) + f.m + f.d + sexo + ent +
      consonanteInterna(ap1) + (ap2 ? consonanteInterna(ap2) : 'X') + consonanteInterna(nom);
    const dif = +f.y < 2000 ? '0' : 'A';
    const curp17 = curp16 + dif;
    return { valor: curp17 + digitoCURP(curp17) };
  }

  function validarCURP(curp) {
    const c = String(curp || '').toUpperCase();
    if (!/^[A-Z][AEIOUX][A-Z]{2}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[HMX](AS|BC|BS|CC|CS|CH|CL|CM|DF|DG|GT|GR|HG|JC|MC|MN|MS|NT|NL|OC|PL|QT|QR|SP|SL|SR|TC|TS|TL|VZ|YN|ZS|NE)[B-DF-HJ-NP-TV-Z]{3}[A-Z\d]\d$/.test(c))
      return 'La CURP no tiene un formato válido (18 caracteres).';
    if (digitoCURP(c) !== c[17]) return 'El dígito verificador de la CURP no coincide; revise la captura.';
    return '';
  }

  /* --------------------------------- RFC -------------------------------- */
  const TABLA_HOMONIMIA = { ' ': '00', '&': '10', 'Ñ': '40' };
  '0123456789'.split('').forEach((c, i) => { TABLA_HOMONIMIA[c] = '0' + i; });
  'ABCDEFGHI'.split('').forEach((c, i) => { TABLA_HOMONIMIA[c] = String(11 + i); });
  'JKLMNOPQR'.split('').forEach((c, i) => { TABLA_HOMONIMIA[c] = String(21 + i); });
  'STUVWXYZ'.split('').forEach((c, i) => { TABLA_HOMONIMIA[c] = String(32 + i); });
  const CARACTERES_HOMOCLAVE = '123456789ABCDEFGHIJKLMNPQRSTUVWXYZ';
  const DIC_RFC = '0123456789ABCDEFGHIJKLMN&OPQRSTUVWXYZ Ñ';

  function homoclave(ap1, ap2, nombre) {
    const completo = [normalizar(ap1), normalizar(ap2), normalizar(nombre)].filter(Boolean).join(' ');
    let num = '0';
    for (const c of completo) num += TABLA_HOMONIMIA[c] || '00';
    let suma = 0;
    for (let i = 0; i < num.length - 1; i++) suma += parseInt(num.substr(i, 2), 10) * parseInt(num[i + 1], 10);
    const tres = suma % 1000;
    return CARACTERES_HOMOCLAVE[Math.floor(tres / 34)] + CARACTERES_HOMOCLAVE[tres % 34];
  }

  function digitoRFC(rfc12) {
    const r = rfc12.length === 11 ? ' ' + rfc12 : rfc12;   /* personas morales: se antepone espacio */
    let suma = 0;
    for (let i = 0; i < 12; i++) suma += DIC_RFC.indexOf(r[i]) * (13 - i);
    const res = suma % 11;
    if (res === 0) return '0';
    const d = 11 - res;
    return d === 10 ? 'A' : String(d);
  }

  /**
   * @param {{ap1:string, ap2?:string, nombre:string, fnac:string}} p
   * @returns {{valor:string}|{falta:string[]}}
   */
  function calcularRFC(p) {
    const falta = [];
    let ap1 = sinParticulas(p.ap1).replace(/ /g, '');
    let ap2 = sinParticulas(p.ap2).replace(/ /g, '');
    const nom = primeraPalabra(nombreUsado(p.nombre));
    const f = partesFecha(p.fnac);
    if (!ap1 && !ap2) falta.push('apellido');
    if (!nom) falta.push('nombre');
    if (!f) falta.push('fecha de nacimiento');
    if (falta.length) return { falta };

    if (!ap1) { ap1 = ap2; ap2 = ''; }
    let letras;
    if (!ap2) letras = ap1.slice(0, 2) + nom.slice(0, 2);                  /* un solo apellido */
    else if (ap1.length <= 2) letras = ap1[0] + ap2[0] + nom.slice(0, 2);  /* apellido paterno de 1-2 letras */
    else letras = ap1[0] + vocalInterna(ap1) + ap2[0] + nom[0];
    letras = (letras + 'XXXX').slice(0, 4);
    if (ALTISONANTES_RFC.includes(letras)) letras = letras.slice(0, 3) + 'X';

    const rfc10 = letras + f.y.slice(2) + f.m + f.d;
    const rfc12 = rfc10 + homoclave(p.ap1, p.ap2, p.nombre);
    return { valor: rfc12 + digitoRFC(rfc12) };
  }

  function validarRFC(rfc) {
    const r = String(rfc || '').toUpperCase();
    if (/^[A-ZÑ&]{4}\d{6}$/.test(r)) return '';   /* RFC sin homoclave: válido pero incompleto */
    if (!/^[A-ZÑ&]{4}\d{2}(0[1-9]|1[0-2])(0[1-9]|[12]\d|3[01])[A-Z\d]{2}[\dA]$/.test(r))
      return 'El RFC debe tener 13 caracteres (o 10 sin homoclave).';
    if (digitoRFC(r.slice(0, 12)) !== r[12]) return 'El dígito verificador del RFC no coincide; revise la captura.';
    return '';
  }

  global.CurpRfc = { calcularCURP, calcularRFC, validarCURP, validarRFC, claveEntidad, digitoCURP, digitoRFC, homoclave };
})(typeof window !== 'undefined' ? window : globalThis);
