<p align="center">
  <img src="docs/logo.svg" alt="SIPE 0601005 - C1 · Intoxicación por Picadura de Alacrán" width="128">
</p>

<h1 align="center">Intoxicación por Picadura de Alacrán · SIPE C1</h1>

<p align="center">
  <a href="LICENSE"><img src="https://img.shields.io/badge/licencia-MIT-15784F" alt="Licencia MIT"></a>
</p>

<p align="center">
  Llena el formato <strong>SIPE 0601005 - C1, Estudio Epidemiológico del Caso de Intoxicación por Picadura de Alacrán</strong>
  desde la computadora o el celular. Revisa el resumen, confirma y obtén las 2 hojas tamaño carta
  idénticas al formato oficial, listas para imprimir o guardar en PDF.
</p>

<p align="center">
  <a href="https://davmz86.github.io/formato-intoxicacion-ponzonosos/"><strong>Abrir la aplicación →</strong></a>
</p>

<p align="center">
  <a href="https://davmz86.github.io/formato-intoxicacion-ponzonosos/"><img src="docs/portada.png" alt="Intoxicación por Picadura de Alacrán: captura en computadora y celular, y formato impreso" width="820"></a>
</p>

---

Herramienta web gratuita y de uso libre para el personal de salud de **cualquier unidad médica**
que notifica casos de picadura de alacrán con el formato **SIPE 0601005 - C1** de la Secretaría de Salud.
En lugar de llenar el formato a mano, capturas el caso con botones y listas rápidas. La app calcula
la edad y la clave del estado, clasifica el grado de intoxicación según los signos marcados, avisa lo que
falta y acomoda cada dato en su línea, casilla o círculo del formato oficial de 2 hojas.

> [!NOTE]
> Es un proyecto independiente. **No es una herramienta oficial**
> del IMSS ni de la Secretaría de Salud, y no sustituye la notificación en los sistemas institucionales
> ni el juicio clínico. Los logotipos del encabezado del formato pertenecen a sus instituciones.

## Qué incluye

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/iconos/formato.svg" width="48" height="48" alt=""><br>
      <b>El formato completo</b><br>
      Todos los recuadros del SIPE C1: caso, institución, PDSS, domicilio de la agresión, ocupación, lugar, sitio, actividad, datos de la agresión, 40 signos y síntomas por grado, antecedentes, tratamiento faboterápico (10 frascos), hospitalización, evolución y el médico que elabora, que se imprime en la firma final.
    </td>
    <td width="50%" valign="top">
      <img src="docs/iconos/curp.svg" width="48" height="48" alt=""><br>
      <b>Cálculos automáticos</b><br>
      La edad sale de la fecha de nacimiento y la fecha de la agresión, y la clave INEGI del estado se llena al escribir el estado. Los signos marcados indican el grado de intoxicación: 1 leve, 2 moderado o 3 grave.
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
      2 hojas tamaño carta trazadas a partir del PDF oficial: mismos textos, recuadros, casillas de códigos y círculos, con los datos en su lugar.
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <img src="docs/iconos/pdf.svg" width="48" height="48" alt=""><br>
      <b>PDF en un clic</b><br>
      Se descarga con el nombre del paciente y la fecha, por ejemplo <code>SIPE_C1_Alacran_PEREZ_LOPEZ_ANA_SOFIA_20261207.pdf</code>.
    </td>
    <td width="50%" valign="top">
      <img src="docs/iconos/guardado.svg" width="48" height="48" alt=""><br>
      <b>Guardado automático</b><br>
      Si cierras la pestaña, el caso sigue ahí. <b>Nuevo formato</b> borra al paciente y conserva la UMF, la institución y el nombre y matrícula del médico.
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
Las pestañas de arriba (Caso, Agresión, Síntomas, Antecedentes, Tratamiento y POSS) te llevan a cada grupo de secciones.

<p align="center"><img src="docs/capturas/1-inicio.png" alt="Pantalla inicial con el avance del llenado y la sección 1" width="880"></p>

### 2. La edad y la clave del estado se calculan solas

Al capturar la fecha de nacimiento y la fecha de la agresión aparece la edad con la etiqueta **Automático**.
Al escribir el estado se llena su clave INEGI (por ejemplo, Michoacán = 16). Si escribes otro valor a mano,
la app lo respeta; **↻ Calcular** vuelve al cálculo automático.

<p align="center"><img src="docs/capturas/2-pdss-edad.png" alt="Datos de la persona (PDSS) con la edad calculada" width="880"></p>

### 3. Marca los signos y síntomas

Los 40 signos y síntomas del formato están agrupados en Grado 1, 2 y 3, con buscador. El contador indica
cuántos marcaste y el grado de intoxicación que corresponde. Las preguntas condicionales aparecen solo cuando
aplican, como cuántas veces recibió faboterápico o el tiempo de hospitalización.

<p align="center"><img src="docs/capturas/3-signos-sintomas.png" alt="Signos y síntomas agrupados por grado, con el grado de intoxicación" width="880"></p>

### 4. Confirma que todo esté correcto

**Finalizar** muestra el resumen del caso y pregunta: *¿Está seguro de haber llenado todo correctamente?*
Si falta algo obligatorio, la app no deja continuar y lo señala. Si hay detalles para revisar, como un
frasco sin vía de aplicación o caducado, te avisa y puedes seguir.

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
  <img src="docs/capturas/movil-pdss.png" alt="Edad automática en el celular" width="200">
  <img src="docs/capturas/movil-signos.png" alt="Signos y síntomas en el celular" width="200">
  <img src="docs/capturas/movil-confirmar.png" alt="Confirmación en el celular" width="200">
</p>

## Cómo usarla

1. Abre **[davmz86.github.io/formato-intoxicacion-ponzonosos](https://davmz86.github.io/formato-intoxicacion-ponzonosos/)** en Chrome, Edge o Safari.
2. Llena la fecha del servicio, la UMF, el folio SIPE-C1 y la institución notificante.
3. Captura a la persona (PDSS), el domicilio y los datos de la agresión, los signos y síntomas, los antecedentes y el tratamiento faboterápico.
4. Los campos con <kbd>*</kbd> son obligatorios: fecha del servicio, apellido paterno, nombre(s), sexo y fecha de la agresión.
   Al final, escribe el nombre y la matrícula del médico que elabora; salen en la última línea de firma de la hoja 2.
5. Pulsa **Vista previa** cuando quieras ver cómo va quedando el formato.
6. Pulsa **Finalizar**, revisa el resumen y responde **Sí, está correcto**.
7. Elige **Imprimir** o **Guardar PDF**.
8. Para el siguiente paciente pulsa **Nuevo formato**.

### Al imprimir

- Usa hoja **carta**, escala **100 %** y márgenes **Ninguno**.
- **Guardar PDF** descarga el archivo directamente. La primera vez necesita internet para cargar las librerías.
  Sin conexión, se abre el diálogo de impresión: elige **Guardar como PDF**.

## Grado de intoxicación

El formato agrupa los signos y síntomas en 3 grados. La app toma el grado más alto entre los signos marcados:
**Grado 1 · leve**, **Grado 2 · moderado** o **Grado 3 · grave**. Es solo una ayuda en pantalla: el formato impreso
lleva los círculos marcados tal cual, sin agregar texto.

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
| `js/plantilla.js` | Trazos y textos del formato SIPE C1, extraídos del PDF oficial (coordenadas en puntos) |
| `js/formato.js` | Coloca cada dato capturado sobre la plantilla, en su línea, casilla o círculo |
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

**Exclusiones:** el diseño del formato "SIPE 0601005 - C1, Intoxicación por Picadura de Alacrán" y el logotipo
de la Secretaría de Salud de su encabezado, así como el logotipo del IMSS que usa el ícono de la app, pertenecen a
sus respectivas instituciones y no forman parte de esta licencia.
