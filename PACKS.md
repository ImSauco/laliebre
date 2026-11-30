# Packs de maratón 2027

Precio con IVA incluido: 69,99 € al mes durante los dos primeros meses y 39,99 € el tercero si el cliente continúa. Total por completar los tres meses: 179,97 €. Cobro mensual sin permanencia ni renovación tras el tercer mes. El cliente puede cancelar las cuotas futuras antes del siguiente cobro, sin penalización. El alta y las fechas de cobro se confirman por email.

El inicio se calcula restando tres meses naturales a la fecha exacta de la carrera. Si ese día no existe en el mes de destino, se usa su último día. El plazo termina cinco días antes de ese inicio, incluido, en Europe/Madrid. Ejemplos: 7 de marzo de 2027 → inicio 7 de diciembre de 2026 → cierre 2 de diciembre de 2026; 29 de marzo de 2027 → inicio 29 de diciembre de 2026 → cierre 24 de diciembre de 2026. En carreras con dos jornadas se utiliza la primera como referencia para cubrir todo el evento.

`packs-2027.js` reúne las fechas y enlaces oficiales consultados el 6 de noviembre de 2026. En Londres se incluyen las dos jornadas, 24 y 25 de abril. Ciudad del Cabo forma parte de los Majors de 2027 según https://www.worldmarathonmajors.com/cape-town-major .

Málaga, Valencia y Alicante tienen fecha `null`: no se ha verificado una fecha oficial de 2027 y solo se aceptan consultas informativas. Para activarlos, confirmar primero la fecha con el organizador y actualizar el catálogo y el texto de la tarjeta en `index.html`.

La página bloquea los botones vencidos y comprueba también los enlaces directos y el envío del formulario de contacto. Esta web estática depende del reloj del navegador: no sustituye la comprobación del plazo por parte de Jaime antes de aceptar un pago por email. No hay pagos ni reserva automática de plaza en la carrera.

Comprobaciones: `node check-packs.cjs`.
