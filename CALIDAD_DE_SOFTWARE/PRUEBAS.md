# Pruebas funcionales y accesibilidad

Abrir [index.html](../index.html) en un navegador. El MVP no requiere compilación. Ejecutar el [procedimiento de ciudad](../SKILLS/revisar-ciudad/SKILL.md) si cambia el mapa.

| Caso | Acción | Resultado esperado |
| --- | --- | --- |
| P01 | Abrir a 375, 768 y 1440 px. Ampliar texto al 200 %. | Contenido legible, sin recortes ni desplazamiento horizontal de la página. |
| P02 | Cambiar Plano, Maqueta y Materiales en cada sección. | Una opción activa por grupo. Cambiar la portada conserva la vista de la ciudad y viceversa. |
| P03 | Elegir edificio, índice, anterior y siguiente. | Coinciden ficha, marcador, contador y selección. Los extremos permiten volver al inicio o al final. |
| P04 | Recorrer con Tab, Enter y Espacio. Probar pantalla táctil. | Foco visible, etiquetas comprensibles, selección anunciada y acceso sin depender del cursor. |
| P05 | Activar movimiento reducido. | Se evita movimiento innecesario. Los controles siguen disponibles. |
| P06 | Inspeccionar correo, teléfono y anclas sin iniciar llamadas ni mensajes. | Destinos coherentes con los datos confirmados. |
| P07 | Simular altas, duplicados, datos incompletos y catálogo vacío en copia temporal. | Errores controlados. Ver [casos de crecimiento](ESCALABILIDAD.md). |
| P08 | En producción, desactivar WebGL y simular fallo de una imagen. | Índice, ficha y contacto disponibles. |

Registrar caso, entorno, pasos, esperado, observado, evidencia y estado (aprobado, fallido, pendiente o no aplicable). Separar limitaciones conocidas del MVP y regresiones. Para el futuro código modular, automatizar primero validación de datos, asignación de parcelas y selección con pruebas unitarias. Cubrir el recorrido completo con Playwright.
