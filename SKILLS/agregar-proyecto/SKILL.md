---
name: agregar-proyecto
description: Incorporar, editar o retirar una obra de Smithdelrio con el panel del dueño y verificar la ciudad, las fotos y la ficha.
---

1. Lee [reglas](../../AGENTS.md), [panel](../../PLANIFICACION/PANEL.md) y [seguridad](../../CALIDAD_DE_SOFTWARE/SEGURIDAD.md). Identifica el entorno y distingue referencia, ejemplo y obra aprobada.
2. La fuente inicial es [projects.json](../../web/src/data/projects.json). Tras el primer guardado, el panel usa el catálogo privado de PANEL_DIR. No sobrescribas datos reales con la semilla ni guardes credenciales en Git. Los ejemplos de desarrollo viven en web/tests/fixtures/demos.json.
3. Usa /panel con autorización. Comprueba duplicados. Crea el borrador con título, descripción, niveles y color. El editor genera id, slug y la primera parcela libre mediante nextPlot. Preserva estos valores al corregir datos.
4. Verifica permisos de publicación y privacidad de imágenes. Carga archivos compatibles, añade texto alternativo y revisa la galería. Confirma que Zod acepta el catálogo y que la parcela no se repite.
5. Revisa la simulación pública. Guarda como borrador si la publicación no está autorizada. Cambiar el estado a publicado y confirmar afecta al sitio del entorno activo. Para retirar, guarda como borrador y comprueba que la ficha devuelve 404 para visitantes.
6. Sigue [revisar-ciudad](../revisar-ciudad/SKILL.md). Para pruebas usa el entorno aislado de npm run test:panel después de compilar. Informa del entorno, resultado, permisos pendientes y recursos faltantes.
