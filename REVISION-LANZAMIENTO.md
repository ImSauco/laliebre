# Revisión para lanzamiento

Fecha: 7 de noviembre de 2026.

## Cambios realizados

- Espaciado y anchuras de contenido coherentes entre secciones y páginas.
- Títulos con interlineado legible y tamaños adaptados a móvil y escritorio.
- Mayor contraste y tamaño en textos secundarios, botones, notas y formularios.
- Hero con llamada a la acción visible antes en escritorio y sin esperas largas de animación.
- Planes en tarjetas semanales en móvil; corrección de la regla del carrusel que ocultaba esa vista.
- Navegación de ejercicios en una fila, regreso al inicio desde contacto y cierre HTML corregido.
- Formulario sin desbordamientos, email que admite salto de línea y distintivo de contacto sin recortes.
- Precios con IVA incluido indicado; enlace de suscripción que selecciona la modalidad correcta.
- Aviso del blog coherente con el estado sin artículos publicados.
- Ayuda para desplazarse por tablas de ejercicios y recursos versionados para evitar estilos antiguos en caché.

## Verificación

- Nueve páginas, incluida la plantilla de artículos, en Edge a 320, 375, 768 y 1440 px.
- 179 comprobaciones de navegador: navegación dentro del ancho, contenido sin desbordamientos fuera de los contenedores desplazables, imágenes, ausencia de errores JavaScript, selección de planes y niveles, menú con Escape, progreso guardado y contenido sin JavaScript.
- Impresión de plan y circuito generada como PDF; modo de movimiento reducido; preselección de modalidad y pack; validación de campos obligatorios.
- Estructura HTML, un H1 por página, IDs únicos, enlaces y anclas locales, UTF-8 y sintaxis JavaScript.
- `node check-packs.cjs`: 14 packs, plazos en horario de Madrid y bloqueo de solicitudes vencidas.

## Antes de publicar

- Cerrar el borrador de `legal/index.html`, ya preparado con los datos del titular y enlazado desde toda la web: confirmar proveedor de correo, garantías de proveedores y política de cancelaciones; revisar jurídicamente antes de retirar `noindex`.
- Comprobar el envío real desde una aplicación de correo: el formulario prepara un email y requiere que el visitante lo envíe. No hay un servidor de envío ni cobro integrado.
- Revisar en el alojamiento definitivo HTTPS, cabeceras, caché, dominio y vista previa social. Las pruebas realizadas son locales; no se ha publicado la web.
- Esta revisión no recertifica fechas de carreras ni sustituye una auditoría legal, de seguridad o pruebas en Safari/Firefox y dispositivos físicos.

- Definir y comunicar antes de contratar la fecha efectiva y el método de liquidación de las bajas ordinarias según las prestaciones de cada modalidad. Confirmar el teléfono de atención al cliente.
- Documentar el papel de cada proveedor, contratos de tratamiento, ubicaciones, garantías de transferencias internacionales y conservación de registros del alojamiento.
- Comprobar dónde se formaliza el contrato con Stripe y si resulta exigible la función de desistimiento en línea desde el 25 de enero de 2027.
