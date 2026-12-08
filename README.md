<p align="center">
  <img src="docs/logo.svg" alt="Estudio Epidemiológico de Caso de Intoxicación por Animales Ponzoñosos" width="128">
</p>

<h1 align="center">Intoxicación por Animales Ponzoñosos</h1>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-MIT-15784F" alt="Licencia MIT"></a>
</p>

<p align="center">
  Llena el <strong>Estudio Epidemiológico de Caso de Intoxicación por Animales Ponzoñosos</strong>
  desde la computadora o el celular. Revisa el resumen, confirma y obtén las 2 hojas tamaño carta
  con el diseño del formato original, listas para imprimir o guardar en PDF.
</p>

<p align="center">
  <a href="https://davmz86.github.io/formato-intoxicacion-ponzonosos/"><strong>Abrir la aplicación →</strong></a>
</p>

<p align="center">
  <a href="https://davmz86.github.io/formato-intoxicacion-ponzonosos/"><img src="docs/portada.png" alt="Intoxicación por Animales Ponzoñosos: captura en computadora y celular, y formato impreso" width="820"></a>
</p>

---

Herramienta web gratuita y de uso libre para el personal de salud de **cualquier unidad médica**
que notifica casos de picadura o mordedura de alacrán, serpiente, araña, abeja o avispa.
En lugar de llenar el formato a mano, capturas el caso con botones y listas rápidas. La app calcula
la CURP y el RFC, avisa lo que falta y acomoda todo en el formato de 2 hojas, en el lugar y con el
estilo del original: recuadros rojos, encabezados de sección y casillas marcadas con **X**.

> [!NOTE]
> Es un proyecto independiente, hecho por un médico para sus compañeros. **No es una herramienta oficial**
> del IMSS ni de la Secretaría de Salud, y no sustituye la notificación en los sistemas institucionales
> ni el juicio clínico. Los logotipos del encabezado del formato pertenecen a sus instituciones.

## Qué incluye

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/iconos/formato.svg" width="48" height="48" alt=""><br>
      <b>El formato completo</b><br>
      Las secciones I a XI y los responsables del llenado, con los mismos catálogos del formato: agente, sitio, actividad, región corporal, 74 signos y síntomas, antídotos y frascos aplicados.
    </td>
    <td width="50%" valign="top">
      <img src="docs/iconos/curp.svg" width="48" height="48" alt=""><br>
      <b>CURP y RFC automáticos</b><br>
      Se calculan solos con las reglas de RENAPO y el algoritmo del SAT, homoclave incluida. Si escribes uno a mano, la app valida su dígito verificador.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/iconos/valida.svg" width="48" height="48" alt=""><br>
      <b>Revisión antes de imprimir</b><br>
      Al finalizar, la app pregunta si todo está correcto y muestra un resumen. Si falta un dato obligatorio, te lleva directo al campo.
    </td>
    <td width="50%" valign="top">
      <img src="docs/iconos/imprimir.svg" width="48" height="48" alt=""><br>
      <b>Fiel al formato original</b><br>
      2 hojas tamaño carta con los logotipos, recuadros, casillas y renglones del formato en papel.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/iconos/pdf.svg" width="48" height="48" alt=""><br>
      <b>PDF en un clic</b><br>
      Se descarga con el nombre del paciente y la fecha, por ejemplo <code>Intoxicacion_Ponzonosos_PEREZ_LOPEZ_ANA_SOFIA_20261207.pdf</code>.
    </td>
    <td width="50%" valign="top">
      <img src="docs/iconos/guardado.svg" width="48" height="48" alt=""><br>
      <b>Guardado automático</b><br>
      Si cierras la pestaña, el caso sigue ahí. <b>Nuevo formato</b> borra al paciente y conserva los datos de tu unidad y de quien valida y captura.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/iconos/movil.svg" width="48" height="48" alt=""><br>
      <b>En cualquier pantalla</b><br>
      En la computadora ves el avance por sección. En el celular, una tira de íconos te lleva a cada sección.
    </td>
    <td width="50%" valign="top">
      <img src="docs/iconos/privacidad.svg" width="48" height="48" alt=""><br>
      <b>Sin servidor ni cuentas</b><br>
      Los datos del paciente nunca salen de tu equipo.
    </td>
  </tr>
</table>

## El llenado, paso a paso

Las capturas muestran un caso **ficticio**.

### 1. Captura el caso

Los datos se guardan solos mientras escribes. La tarjeta verde muestra cuánto llevas y cuántos
obligatorios faltan. La barra inferior te acompaña todo el llenado con los botones **Vista previa** y **Finalizar**.
Las pestañas de arriba (Notificación, Paciente, Evento, Clínica, Tratamiento y Firmas) te llevan a cada grupo de secciones.

<p align="center"><img src="docs/capturas/1-inicio.png" alt="Pantalla inicial con el avance del llenado y la sección I" width="880"></p>

### 2. CURP y RFC se calculan solos

Al escribir apellidos, nombre, fecha de nacimiento, sexo y estado de nacimiento aparecen la CURP y el RFC
con la etiqueta **Automático**. La edad también se calcula sola.

<p align="center"><img src="docs/capturas/2-ficha-curp-rfc.png" alt="Ficha de identificación con CURP y RFC calculados" width="880"></p>

### 3. Marca el cuadro clínico

Los 74 signos y síntomas del formato están en orden alfabético, con buscador y contador de seleccionados.
Las preguntas condicionales aparecen solo cuando aplican, como las semanas de gestación, el lugar de traslado o los frascos de antiveneno.

<p align="center"><img src="docs/capturas/3-cuadro-clinico.png" alt="Cuadro clínico con signos y síntomas seleccionados" width="880"></p>

### 4. Confirma que todo esté correcto

**Finalizar** muestra el resumen del caso y pregunta: *¿Está seguro de haber llenado todo correctamente?*
Si falta algo obligatorio, la app no deja continuar y lo señala. Si hay detalles para revisar, como una
CURP con dígito verificador incorrecto, te avisa y puedes seguir.

<p align="center"><img src="docs/capturas/4-confirmacion.png" alt="Ventana de confirmación con el resumen del caso" width="880"></p>

### 5. Imprime o guarda en PDF

Si respondes **Sí, está correcto**, aparecen las 2 hojas listas con los botones **Imprimir** y **Guardar PDF**.

<p align="center"><img src="docs/capturas/5-formato-listo.png" alt="Formato listo para imprimir o guardar en PDF" width="880"></p>

<p align="center">
  <img src="docs/capturas/hoja-1.png" alt="Hoja 1 del formato llenado" width="420">
  &nbsp;
  <img src="docs/capturas/hoja-2.png" alt="Hoja 2 del formato llenado" width="420">
</p>
<p align="center"><sub>Las 2 hojas tamaño carta que se imprimen o se guardan en PDF.</sub></p>

### También en el celular

<p align="center">
  <img src="docs/capturas/movil-inicio.png" alt="Inicio en el celular" width="200">
  <img src="docs/capturas/movil-ficha.png" alt="CURP y RFC en el celular" width="200">
  <img src="docs/capturas/movil-cuadro.png" alt="Cuadro clínico en el celular" width="200">
  <img src="docs/capturas/movil-confirmar.png" alt="Confirmación en el celular" width="200">
</p>

## Cómo usarla

1. Abre **[davmz86.github.io/formato-intoxicacion-ponzonosos](https://davmz86.github.io/formato-intoxicacion-ponzonosos/)** en Chrome, Edge o Safari.
2. Llena primero los datos de tu unidad en la sección I. Para la Unidad Tratante, usa **Copiar datos de la Unidad Notificante**.
3. Captura al paciente y el evento. Si la intoxicación ocurrió en casa, **Usar el domicilio de residencia del paciente** (sección V) copia la dirección.
4. Los campos con <kbd>*</kbd> son obligatorios: fecha de notificación, primer apellido, nombre, fecha de nacimiento,
   sexo, agente involucrado y fecha de la intoxicación.
5. Pulsa **Vista previa** cuando quieras ver cómo va quedando el formato.
6. Pulsa **Finalizar**, revisa el resumen y responde **Sí, está correcto**.
7. Elige **Imprimir** o **Guardar PDF**.
8. Para el siguiente paciente pulsa **Nuevo formato**.

### Al imprimir

- Usa hoja **carta**, escala **100 %** y márgenes **Ninguno**.
- **Guardar PDF** descarga el archivo directamente. La primera vez necesita internet para cargar las librerías.
  Sin conexión, se abre el diálogo de impresión: elige **Guardar como PDF**.

## CURP y RFC automáticos

- **CURP:** la posición 17 la asigna RENAPO. La app usa `0` para nacidos antes de 2000 y `A` desde 2000, que es lo más común.
  Confirma los 2 últimos caracteres con la CURP oficial del paciente.
- **RFC:** la homoclave se calcula con el algoritmo del SAT. En casos de homonimia el SAT puede asignar otra.
- Si escribes una CURP o un RFC a mano, la app lo respeta y valida su dígito verificador. **↻ Calcular** vuelve al cálculo automático.

## Tus datos y privacidad

Todo ocurre dentro de tu navegador. La aplicación **no tiene servidor, no envía datos a ningún lado,
no usa cuentas y no tiene contadores de visitas**. El PDF se genera en tu propio equipo.

El caso en curso se guarda en el almacenamiento local del navegador (`localStorage`) para no perderlo si
cierras la pestaña. En equipos compartidos, pulsa **Nuevo formato** al terminar cada paciente.

## Problemas y sugerencias

Si algo sale encimado, cortado o fuera de su casilla, [abre un reporte](https://github.com/DaVmZ86/formato-intoxicacion-ponzonosos/issues) e incluye:

- El navegador y el equipo que usaste (por ejemplo, Chrome en Windows o Safari en iPhone).
- La sección o el campo que falla y una captura, **sin datos reales de pacientes**.

## Para desarrolladores

Es un sitio estático, sin instalación ni compilación. Abre `index.html` o publícalo en cualquier servidor estático.

| Archivo | Contenido |
|---|---|
| `index.html` | Estructura de la página |
| `css/app.css` | Interfaz: tipografía Urbanist, paleta verde institucional, tarjetas y controles segmentados |
| `css/formato.css` | Hojas del formato para pantalla, impresión y PDF |
| `js/schema.js` | Catálogos y definición de los campos |
| `js/curp-rfc.js` | Cálculo y validación de CURP (RENAPO) y RFC con homoclave (SAT) |
| `js/formato.js` | Plantilla que reproduce el formato original |
| `js/app.js` | Captura, validación, confirmación, impresión y PDF |
| `assets/` | Logotipos del formato e íconos de la app |
| `docs/` | Portada, logo, íconos y capturas de este README |

El PDF se genera con [html2canvas](https://html2canvas.hertzen.com/) y [jsPDF](https://github.com/parallax/jsPDF),
que se cargan desde cdnjs solo al pulsar **Guardar PDF**.

## Créditos y licencia

Creado por [David Merino](https://github.com/DaVmZ86/).

El código de esta aplicación se publica bajo la **licencia MIT**: puedes usarlo, copiarlo, modificarlo y
compartirlo libremente, siempre que conserves el aviso de derechos de autor. Consulta [LICENSE](LICENSE).

Componentes de terceros:

- [html2canvas](https://github.com/niklasvh/html2canvas) y [jsPDF](https://github.com/parallax/jsPDF), licencia MIT, para generar el PDF.
- Tipografía [Urbanist](https://fonts.google.com/specimen/Urbanist), licencia SIL Open Font License 1.1, servida por Google Fonts.

**Exclusiones:** el diseño del formato "Estudio Epidemiológico de Caso de Intoxicación por Animales Ponzoñosos"
y los logotipos institucionales de su encabezado (Secretaría de Salud, IMSS, ISSSTE, PEMEX, SEDENA,
IMSS-Bienestar, SEMAR, SNDIF e INPI), así como el logotipo del IMSS que usa el ícono de la app, pertenecen a
sus respectivas instituciones y no forman parte de esta licencia.
