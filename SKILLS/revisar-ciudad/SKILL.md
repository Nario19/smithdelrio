---
name: revisar-ciudad
description: Comprueba la navegación, selección, crecimiento y modos Plano, Maqueta y Materiales de Smithdelrio. Úsala después de cambiar el mapa, los filtros o el catálogo.
---

1. Abre el [prototipo](../../index.html) o la versión local vigente. Cuenta las entradas antes de probar. Trabaja con una copia temporal para cambios simulados.
2. En escritorio y móvil, compara número de proyectos, edificios e ítems del índice. En el MVP usa .plot, #catalog button y #count. Prueba pulsación, teclado y las dos flechas.
3. Selecciona una obra y cambia las tres vistas de #views. Verifica que se conserva la ficha y que solo un botón anuncia aria-pressed=true. Cambia la portada y comprueba que la ciudad conserva su modo.
4. Simula una nueva entrada. Verifica acceso al último edificio y registra si cambian parcelas previas. Prueba catálogo vacío cuando cambie la lógica de distribución. Consulta [límites conocidos](../../CALIDAD_DE_SOFTWARE/ESCALABILIDAD.md).
5. Comprueba errores de consola, desbordamiento horizontal y movimiento reducido. Recupera el catálogo inicial y confirma que no dejaste registros temporales.
6. Entrega resultados según [la matriz de pruebas](../../CALIDAD_DE_SOFTWARE/PRUEBAS.md). Distingue las comprobaciones visuales de las automatizadas.
