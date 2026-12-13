# Guía de trabajo de Smithdelrio

Aplica a todo el repositorio. Antes de editar, lee [MEMORY.md](MEMORY.md), el [contexto](PLANIFICACION/CONTEXTO.md) y la fase pertinente del [plan](PLANIFICACION/PLAN.md). Comprueba el estado real del código. Si una decisión nueva sustituye una anterior, conserva el historial.

## Producto y tecnología

- Hoy se abre [index.html](index.html) directamente en el navegador. Usa HTML, CSS, JavaScript y SVG isométrico. No requiere instalación ni servidor. La portada contiene una imagen incrustada.
- Consulta el [stack tecnológico](PLANIFICACION/STACK_TECNOLOGICO.md) antes de instalar dependencias. Sigue el plan desde el primer paso pendiente y actualiza sus casillas y registro al verificar cada entrega.
- Mantén el catálogo independiente de la representación gráfica. Una sola selección alimenta mapa, índice y ficha. Conserva los controles independientes de portada y ciudad.

## Convenciones

- Interfaz y documentación en español. Código nuevo en inglés. Usa camelCase para funciones y variables, PascalCase para componentes y tipos, kebab-case para rutas, recursos y clases CSS. Conserva nombres existentes cuando no sea necesario cambiarlos.
- Documentos de proyecto en MAYUSCULAS_CON_GUIONES_BAJOS.md, guardados en UTF-8. Cada skill vive en SKILLS/nombre-en-kebab-case/SKILL.md.
- En la interfaz usa «Proyectos», «Plano», «Maqueta» y «Materiales». En el MVP conserva projects, title, floors, color, demo y text. Para altas y cambios usa el [panel del dueño](PLANIFICACION/PANEL.md). El JSON inicial es una semilla. Nunca subas el volumen privado o sus claves. Consulta [escalabilidad](CALIDAD_DE_SOFTWARE/ESCALABILIDAD.md) antes de cambiar el modelo.
- Nunca utilices emojis en la interfaz ni en futuros cambios; emplea únicamente iconos vectoriales SVG profesionales y consistentes (por ejemplo desde `web/src/components/icons.tsx`) con `aria-hidden="true"` cuando sean decorativos.

## Límites

- Preserva la versión funcional de index.html durante la migración. Modifica el prototipo cuando la tarea lo pida. Evita reescribir su imagen base64 por cambios ajenos a la portada.
- Sin autorización específica, no sustituyas logo, contactos, archivos originales, decisiones del usuario ni configuración de producción. Respeta cambios de terceros. No borres datos, publiques ni cambies credenciales por iniciativa propia.
- No presentes una demostración como obra del estudio, inventes medidas ni incluyas secretos o datos privados en archivos públicos.

## Procedimientos y cierre

- Para incorporar o editar edificios sigue [agregar-proyecto](SKILLS/agregar-proyecto/SKILL.md).
- Al tocar vistas, navegación o catálogo sigue [revisar-ciudad](SKILLS/revisar-ciudad/SKILL.md).
- Aplica las guías de [seguridad](CALIDAD_DE_SOFTWARE/SEGURIDAD.md), [pruebas](CALIDAD_DE_SOFTWARE/PRUEBAS.md) y [entrega](CALIDAD_DE_SOFTWARE/ENTREGA.md) según el alcance.
- Registra en MEMORY.md cada decisión importante del usuario durante la misma tarea. Distingue sus elecciones de las recomendaciones del agente. Actualiza plan y contexto si cambia el alcance.
- Informa qué cambió, qué verificaste y qué queda pendiente. Un documento o una prueba propuesta no acredita una función implementada.
