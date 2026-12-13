# Inventario de obras · 13 de diciembre de 2026

[Catálogo](../web/src/data/projects.json) · [Plan](PLAN.md) · [Ejemplos de prueba](../web/tests/fixtures/demos.json)

| ID y parcela | Referencia recibida | Pendiente de confirmar |
| --- | --- | --- |
| sdr-001 (0, 0) | Vivienda multifamiliar. Dos vistas aparentemente del mismo edificio, con marcos negros y balcones. | Nombre oficial, correspondencia entre vistas y ficha de obra. |
| sdr-002 (1, 0) | Residencial Las Colinas. Una vista con celosía de ladrillo. | Nombre del rótulo, autoría y ficha de obra. |

Ambas entradas están en borrador. Las plantas y los colores reproducen los parámetros gráficos del MVP. Las parcelas son virtuales. No se han asignado ubicaciones, superficies o fechas reales.

## Antes de publicar

- Confirmar con el estudio los nombres, descripciones, número de niveles y ubicaciones que se pueden mostrar.
- Obtener originales autorizados y créditos. Registrar el permiso fuera del repositorio público. Verificar también logotipo, correo, teléfono y sedes.
- Preparar WebP o AVIF en web/public/projects/<slug>/ únicamente cuando sean públicos. Añadir a assets la ruta desde /projects/, dimensiones y texto alternativo. La imagen generada de portada contiene cotas ilustrativas y debe sustituirse antes del lanzamiento.
- Textos alternativos propuestos para las vistas recibidas, sujetos al encuadre final.
  - Vivienda frontal — Balcones con barandas negras y paños terracota entre dos grandes marcos.
  - Vivienda lateral — Fachada con balcones y volumen posterior de ladrillo visto desde la esquina.
  - Las Colinas — Celosía vertical de ladrillo junto a balcones con vegetación y muros blancos.
- Validar localmente, revisar la ficha y cambiar a published solo con aprobación. Un recurso en public es accesible por URL aunque la obra siga en borrador. Tampoco guardar información privada en el JSON de este repositorio público.
