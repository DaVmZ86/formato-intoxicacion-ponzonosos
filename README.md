# Intoxicación por Animales Ponzoñosos: reporte epidemiológico (alacranismo)

Webapp estática para capturar el formato epidemiológico **"Intoxicación por Animales Ponzoñosos"** e imprimirlo o guardarlo en PDF con la misma distribución que el formato original (2 hojas, tamaño carta).

## Uso
1. Abra `index.html` en Chrome o Edge (doble clic, o publíquelo en un servidor estático o en GitHub Pages).
2. Llene las secciones I a XI. Los datos se guardan solos en el navegador de ese equipo.
3. Presione **Finalizar**. La app pregunta si está seguro de haber llenado todo correctamente.
4. Si responde **Sí**, puede **Imprimir** o **Guardar PDF**.
   - Al imprimir, use escala 100 % y márgenes "Ninguno".
   - "Guardar PDF" descarga el archivo directamente. La primera vez necesita internet para cargar las librerías. Sin conexión, se abre el diálogo de impresión: elija "Guardar como PDF".

**Nuevo formato** borra los datos del paciente. Conserva los de la unidad y los de quien valida y captura.

## Estructura
- `index.html`: página principal
- `css/app.css`: interfaz con la paleta institucional del IMSS
- `css/formato.css`: hojas del formato (pantalla, impresión y PDF)
- `js/curp-rfc.js`: cálculo automático de CURP (reglas de RENAPO) y RFC con homoclave (algoritmo del SAT)
- `js/schema.js`: catálogos y definición de los campos
- `js/formato.js`: plantilla de impresión que reproduce el formato original
- `js/app.js`: captura, validación, confirmación, impresión y PDF
- `assets/logos.js`: logotipos tomados del formato original
- `assets/img/`, `favicon.ico`, `site.webmanifest`: ícono del encabezado y favicon

## CURP y RFC automáticos
Se calculan solos al capturar nombre, apellidos, fecha de nacimiento, sexo y estado de nacimiento.
- **CURP:** la posición 17 la asigna RENAPO. Se usa `0` (nacidos antes de 2000) o `A` (desde 2000), que es lo más común. Confirme los 2 últimos caracteres con la CURP oficial.
- **RFC:** la homoclave se calcula con el algoritmo del SAT. En casos de homonimia el SAT puede asignar otra.
- Si se escribe una CURP o un RFC a mano, se respeta y se valida su dígito verificador. El botón **↻ Calcular** vuelve al cálculo automático.

---
Creado por David Merino (https://github.com/DaVmZ86/), para uso interno de HGZ 12 / Lázaro Cárdenas, Mich.
