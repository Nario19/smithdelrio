# Memoria de decisiones de Smithdelrio

Registro de decisiones del usuario. Fecha de registro inicial 13 de diciembre de 2026. Los identificadores permanecen estables.

| ID | Decisión vigente | Consecuencia |
| --- | --- | --- |
| D01 | El estudio se presenta como especialista en arquitectura contemporánea y estructuras en Huancayo y Chachapoyas. | Conservar identidad, sedes y mensaje «Cada metro tiene propósito». |
| D02 | Empezar con las imágenes disponibles y permitir edificios de ejemplo. | Identificar ejemplos y tratar reconstrucciones como aproximaciones. |
| D03 | Validar primero un MVP en HTML. El usuario dio el visto bueno a la portada. | Mantener la referencia visual clara, tipografía negra y acento terracota. |
| D04 | La sección Proyectos será una ciudad que crece al añadir obras. | Cada alta genera un edificio seleccionable y una entrada en el índice. |
| D05 | Mantener Plano, Maqueta y Materiales. | Preservar las tres vistas al evolucionar la experiencia. |
| D06 | Documentar el contexto, el desarrollo por fases, las reglas, decisiones y tareas repetidas. | Mantener esta memoria desde [AGENTS.md](AGENTS.md). |
| D07 · 2026-12-13 | Mantener el [stack tecnológico](PLANIFICACION/STACK_TECNOLOGICO.md) separado del [plan](PLANIFICACION/PLAN.md) y documentar cada paso desde Git hasta el despliegue. | Registrar el avance y el siguiente paso para poder retomar el trabajo. |
| D08 · 2026-12-13 | Publicar el historial completo existente en Nario19/smithdelrio con visibilidad pública. | Revisar que los futuros cambios sean aptos para publicación. |
| D09 · 2026-12-13 | El dueño debe gestionar las obras y cargar archivos desde un panel sencillo. | [Panel](PLANIFICACION/PANEL.md) con edición, imágenes y publicación sin Git. |
| D10 · 2026-12-13 | Aún no hay dominio definitivo. | La indexación queda desactivada hasta confirmar el dominio y autorizar el lanzamiento. |
| D11 · 2026-12-13 | Render mostrará exclusivamente ejemplos del repositorio, sin altas, ediciones ni cargas. | Rama mvp-render. D09 se conserva para la versión privada fuera de Render. |
| D12 · 2026-12-13 | La maqueta 3D de portada se construye automáticamente al cargar, sin botón «Explorar 3D», con barra de navegación y botones más minimalistas y modernos conservando la identidad visual. | Ajustados portada, cabecera, controles y pruebas de navegador en web/. |
| D13 · 2026-12-13 | Nunca utilizar emojis en la web ni en futuros cambios; usar solo iconos vectoriales SVG profesionales, con diseño responsive y menú hamburguesa desplegable estilo Apple en móvil. | Regla permanente añadida en [AGENTS.md](AGENTS.md), iconos centralizados en `web/src/components/icons.tsx` y cabecera móvil tipo Apple en `header.tsx` y `globals.css`. |
| D14 · 2026-12-13 | Adoptar el diseño puro estilo MVRDV sin mezclar con el estilo anterior: portada a pantalla completa (100svh) con cabecera flotante transparente (solo logo + hamburguesa escalonada de tres barras), menú desplegable blanco centrado a pantalla completa, riel lateral vertical de cuadros por sección, secciones editoriales separadas en blanco/negro de líneas rectas e información oficial de `BROCHURE SMITH DEL RIO.pdf`. | Sustituye la paleta beige de D03 en la aplicación web (`web/`), conservando `index.html` intacto como referencia histórica. |
| D15 · 2026-12-13 | Reemplazar los ejemplos conceptuales de la ciudad por los 24 proyectos reales del estudio (2023–2026) con sus renders optimizados en WebP, ordenados por año y con filtro interactivo por año dentro de la ciudad. | Actualiza `web/src/data/projects.json`, `web/public/projects/`, `visible-projects.ts` y `city.tsx` (en modo Render sigue siendo de solo lectura con los datos reales del repositorio). |
| D16 · 2026-12-15 | Incorporar herramientas comerciales previas a la demo: cotizador rápido conectado a WhatsApp en Contacto, botón «Cotizar un proyecto similar» en cada ficha de proyecto, sección «Cómo trabajamos» en 4 pasos y enlaces de Instagram y TikTok en el footer. | Añadidos `quick-quote-form.tsx`, botón en `project-detail-view.tsx`, sección `#proceso` en `page.tsx` y redes completas en `layout.tsx`. |
| D17 · 2026-12-16 | Representar cada proyecto en la ciudad isométrica según su tipología real (casa con techo inclinado, edificio de departamentos con balcones y pérgola, local comercial acristalado y pabellón urbano). | Campo opcional `kind` en `catalog.ts` y `projects.json`, con 4 volúmenes SVG diferenciados en `web/src/features/city/building.tsx`. |
| D18 · 2026-12-16 | Convertir la sección Servicios en una fachada/corte arquitectónico interactivo donde al pasar el cursor o hacer clic en cada zona del edificio se ilumina el servicio correspondiente y permite cotizarlo directo por WhatsApp. | Nuevo componente `web/src/components/interactive-facade.tsx` integrado en `#servicios`. |
| D19 · 2026-12-16 | Convertir `/` exclusivamente en el Home a pantalla completa sin scroll, separar cada sección en su propia página (`/proyectos`, `/galeria`, `/nosotros`, `/equipo`, `/servicios`, `/contacto`) y eliminar la sección «Más proyectos». | Creadas las 6 rutas dedicadas, `SiteFooter` en páginas internas y navegación por rutas en `header.tsx`. |
| D20 · 2026-12-16 | Eliminar los puntos interactivos sobre el video del Home, ampliar ligeramente la barra superior de navegación y reemplazar el texto inferior del Home por el logotipo geométrico `SR` grande e interactivo donde cada uno de sus 5 rectángulos navega a una sección del estudio (`/proyectos`, `/galeria`, `/nosotros`, `/servicios`, `/contacto`). | Actualizados `web/src/components/hero.tsx`, `web/src/features/hero/hero.css` y `web/src/app/globals.css`. |
| D21 · 2026-12-16 | Sustituir el catálogo completo de proyectos por los 19 proyectos definitivos de `web/public/media/images/PROYECTO` (2023–2026, 132 renders optimizados en WebP) y eliminar la carpeta anterior `web/public/media/images/proyectos`. | Actualizados `web/src/data/projects.json`, `web/public/media/images/PROYECTO/` y pruebas E2E. |
| D22 · 2026-12-16 | Implementar la Opción 1 en el Home (estilo Casa Glicina): fachada real del estudio con 4 contornos SVG iluminables en perspectiva sincronizados bidireccionalmente con el panel lateral de cotización inmediata a WhatsApp, manteniendo el logo `SR` interactivo de 5 bloques y el Home sin scroll. | Actualizados `web/src/components/hero.tsx`, `web/src/features/hero/hero.css` y pruebas E2E. |

## Pendiente de decisión

La intención de incorporar animaciones 3D está confirmada. Quedan abiertos la tecnología final, el alcance del 3D en tiempo real, el alojamiento y el material autorizado para publicar. Las propuestas del [plan](PLANIFICACION/PLAN.md) siguen en evaluación.

## Cómo actualizar

Añade una entrada con ID, fecha, decisión explícita, motivo si consta, consecuencia y archivos afectados. Si reemplaza otra, marca la anterior como sustituida e indica ambos ID. Mantén las propuestas fuera del registro de decisiones vigentes. Evita transcripciones, datos personales innecesarios y secretos.
