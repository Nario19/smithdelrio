# Smithdelrio · guía de ejecución

**Última revisión del plan** 13 de diciembre de 2026 · **Próximo paso** 10.1 · **Bloqueos actuales** 04.1 y 04.3 pendientes de material autorizado. Elegido Render Free para el MVP de solo lectura. Sin dominio confirmado, la indexación sigue desactivada.

[Stack tecnológico](STACK_TECNOLOGICO.md) · [Contexto](CONTEXTO.md) · [Memoria](../MEMORY.md) · [Reglas](../AGENTS.md)

## Cómo retomar el trabajo

Marca cada casilla solo al verificar el resultado. Actualiza el próximo paso al terminar una sesión. Si falla un comando, revisa el error antes de continuar. Registra el último paso válido al final. Los comandos son para PowerShell y se ejecutan por bloques. Sustituye los valores entre signos de menor y mayor antes de usarlos.

- [x] 00.1 MVP de referencia disponible en [index.html](../index.html).
- [x] 00.2 Documentación inicial, memoria y procedimientos creados.
- [x] 00.3 Git, Node y npm detectados. Repositorio local inicializado en la fase 01.

## 01 · Preparar el equipo y el repositorio local

- [x] 01.1 Abrir la raíz y confirmar ubicación, versiones e identidad de Git.

~~~powershell
Set-Location C:\nario.dev\smithdelrio
Get-ChildItem -Force
git --version
node --version
npm.cmd --version
git config user.name
git config user.email
git rev-parse --show-toplevel
~~~

Si falta una herramienta, instalar Git para Windows y Node.js 24 con npm según el [stack](STACK_TECNOLOGICO.md), reabrir PowerShell y repetir. El último comando puede indicar que aún no hay repositorio. Si devuelve una raíz existente, identificarla antes de inicializar.

- [x] 01.2 Solo si no hay repositorio, ejecutar `git init -b main`. Si falta identidad, definirla localmente con `git config user.name "<nombre>"` y `git config user.email "<correo-de-commits>"`.
- [x] 01.3 Crear o ampliar .gitignore en la raíz con estas reglas. Preservar reglas existentes.

~~~gitignore
node_modules/
.next/
out/
coverage/
playwright-report/
test-results/
.vercel/
.env*
!.env.example
*.log
~~~

- [x] 01.4 Revisar derechos del prototipo y archivos internos. Preparar el primer commit sin credenciales ni originales privados. Revisar la lista antes de confirmar.

~~~powershell
git status --short
git add .gitignore AGENTS.md MEMORY.md PLANIFICACION CALIDAD_DE_SOFTWARE SKILLS index.html
git diff --cached --stat
git commit -m "docs: conservar MVP y planificación inicial"
git tag mvp-html
git status --short
~~~

**Salida** Se puede localizar el HTML inicial con `git show mvp-html:index.html`. Revisar cualquier archivo pendiente.

## 02 · Crear el repositorio remoto

- [x] 02.1 Confirmar propietario y permiso para subir los archivos internos. El usuario autorizó el repositorio público Nario19/smithdelrio. Si ya existe, revisar su historial antes de enlazar.
- [x] 02.2 Autenticarse mediante el gestor de credenciales de Git. Revisar `git remote -v`. Añadir origin solo si falta y publicar la rama y la etiqueta cuando esté autorizado.

~~~powershell
git remote add origin https://github.com/<propietario>/smithdelrio.git
git push -u origin main
git push origin mvp-html
git remote -v
git log -1 --oneline
~~~

- [x] 02.3 Confirmar en GitHub que coinciden el commit y la etiqueta. Si no hay acceso todavía, continuar localmente con 03 y retomar este paso antes de configurar integración continua.

## 03 · Crear e iniciar la aplicación

- [x] 03.1 Desde la raíz crear una rama. Verificar que web no exista. Si ya contiene package.json, revisar el trabajo existente y usar `npm.cmd ci` dentro de web cuando tenga lockfile. No repetir el generador.

~~~powershell
git switch -c feat/base-web
Test-Path .\web
~~~

- [x] 03.2 Para un directorio nuevo ejecutar el [generador de Next.js](https://nextjs.org/docs/app/api-reference/cli/create-next-app). Evitar un segundo repositorio Git.

~~~powershell
npx.cmd create-next-app@latest web --ts --tailwind --eslint --app --src-dir --use-npm --disable-git --import-alias "@/*" --yes
Set-Location web
npm.cmd ls next react react-dom typescript tailwindcss
npm.cmd run
npm.cmd run dev
~~~

- [x] 03.3 Abrir la URL indicada, normalmente http://localhost:3000. Verificar que la plantilla carga, detener con Ctrl+C y comprobar que index.html en la raíz sigue intacto. Revisar cualquier AGENTS.md generado dentro de web.
- [x] 03.4 En web instalar validación y herramientas de prueba. Reservar las dependencias 3D para 08.

~~~powershell
npm.cmd install zod
npm.cmd install -D @types/node@24 vitest @playwright/test
npx.cmd playwright install chromium
npm.cmd pkg set "scripts.typecheck=tsc --noEmit" "scripts.test=vitest run" "scripts.test:e2e=playwright test" "scripts.lint=eslint ."
npm.cmd run lint
npm.cmd run typecheck
npm.cmd run build
~~~

- [x] 03.5 Verificar TypeScript estricto, alias @/*, Tailwind y package-lock.json. Documentar en web/README.md versiones resueltas y comandos. Configurar Vitest para tests/unit y Playwright para tests/e2e, sin mezclar suites. Ejecutar las suites cuando tengan casos.
- [x] 03.6 Guardar la base con el flujo siguiente. Repetirlo para cada entrega funcional, cambiando rama y mensaje. Revisar los archivos nuevos antes de añadirlos.

~~~powershell
Set-Location C:\nario.dev\smithdelrio
git status --short
git add web
git diff --cached --stat
git commit -m "feat: iniciar aplicación web"
git push -u origin feat/base-web
~~~

Abrir una solicitud de cambios hacia main, revisar y fusionar. Tras la fusión, ejecutar `git switch main` y `git pull --ff-only`. Crear la siguiente rama con `git switch -c feat/catalogo`. Si se trabaja sin remoto, guardar los commits locales y sincronizar al completar 02.

## 04 · Inventariar y validar las obras

[Inventario y pendientes](INVENTARIO.md). El JSON y los ejemplos están preparados. Faltan imágenes autorizadas. Usar getPublishedProjects para el mapa y el sitemap cuando se implementen.

- [ ] 04.1 Revisar Vivienda multifamiliar y Residencial Las Colinas con el estudio. Solicitar logo, renders originales, permisos, textos, ubicaciones publicables y contactos. Dejar sin rellenar datos desconocidos. Retirar cotas ficticias.
- [x] 04.2 Crear las carpetas del [stack](STACK_TECNOLOGICO.md). Definir esquema Zod para id, slug, title, text, floors, color, plot, status y assets según [escalabilidad](../CALIDAD_DE_SOFTWARE/ESCALABILIDAD.md).
- [ ] 04.3 Crear web/src/data/projects.json. Marcar las referencias pendientes como draft. Mantener Casa Patio y Torre Jardín como demo en datos de prueba. Preparar imágenes optimizadas y textos alternativos.
- [x] 04.4 Implementar lectura en servidor y filtrado por published antes de generar páginas, mapa y sitemap. Rechazar IDs, rutas y parcelas duplicadas. Probar con Vitest datos incorrectos y exclusión de borradores.

**Salida** Una sola fuente de datos genera el catálogo y las pruebas detectan entradas inválidas.

## 05 · Construir la web base

- [x] 05.1 Definir idioma, variables de color, tipografía, márgenes, foco y puntos de adaptación. Comparar contra el HTML inicial.
- [x] 05.2 Implementar cabecera, navegación móvil, portada «Cada metro tiene propósito» y enlace a Proyectos. Separar controles de cada escena.
- [x] 05.3 Crear índice de proyectos y ruta /proyectos/[slug] con ficha, galería, regreso al índice y página 404. Probar enlaces directos tras recargar.
- [x] 05.4 Completar Estudio, Servicios, sedes, teléfono y correo. Probar anclas y destinos sin enviar mensajes ni realizar llamadas.

**Salida** El recorrido portada → proyecto → contacto funciona con teclado y en móvil antes de cargar 3D.

## 06 · Construir la ciudad

- [x] 06.1 Separar proyección isométrica, geometría, controles y selección. Guardar coordenadas por ID. Calcular encuadre sin reasignar parcelas.
- [x] 06.2 Conectar edificio, índice, ficha, contador y flechas a la misma selección. Resolver estado vacío, una sola obra y eliminación de la seleccionada.
- [x] 06.3 Implementar Plano, Maqueta y Materiales con botones accesibles. Conservar la selección al cambiar de modo y mantener independiente la portada.
- [x] 06.4 Probar 0, 1, 4, 5, 10, 25 y 50 obras en datos temporales. Añadir el quinto edificio y comparar coordenadas de los cuatro anteriores. Revisar legibilidad, solapamiento y acceso táctil con [revisar-ciudad](../SKILLS/revisar-ciudad/SKILL.md).

**Salida** Cada obra tiene ficha y parcela estables. El índice sigue disponible aunque falle el mapa.

## 07 · Preparar el flujo de edición

- [x] 07.1 Actualizar [agregar-proyecto](../SKILLS/agregar-proyecto/SKILL.md) para el catálogo JSON. Documentar alta, validación, revisión de imágenes, asignación de parcela y cambio de estado.
- [x] 07.2 Probar en una rama el ciclo borrador → vista local → publicación simulada → retirada. Verificar que al retirar una obra desaparece de la navegación y de las páginas generadas.
- [x] 07.3 Registrar si el estudio necesita CMS. Si lo necesita, definir autenticación, roles, copias y restauración antes de habilitar edición externa.

Decisión D09. Usar el [panel del dueño](PANEL.md). Para las fases 10 a 12 se requiere almacenamiento persistente.

## 08 · Añadir movimiento y 3D progresivo

- [x] 08.1 Medir primero la portada estática. Desde web comprobar la matriz de compatibilidad de [React Three Fiber](https://r3f.docs.pmnd.rs/getting-started/installation). Ejecutar las dos líneas de instalación solo con React 19 y versiones compatibles.

~~~powershell
Set-Location C:\nario.dev\smithdelrio\web
npm.cmd ls react react-dom
npm.cmd view @react-three/fiber@9 peerDependencies
npm.cmd view @react-three/drei peerDependencies
npm.cmd install three @react-three/fiber@9 @react-three/drei gsap
npm.cmd install -D @types/three
~~~

- [x] 08.2 Modelar una fachada de referencia por plantas. Crear vista de líneas, maqueta blanca y materiales. Identificar la geometría aproximada.
- [x] 08.3 Cargar la escena bajo demanda. Conectar cámara y transiciones, liberar recursos al desmontar y respetar movimiento reducido. Probar sin WebGL.
- [x] 08.4 Comparar rendimiento y legibilidad en móvil. Mantener la ciudad SVG como alternativa. Decidir con la medición si conviene ampliar el 3D a toda la ciudad.

## 09 · Verificar calidad e integración continua

- [x] 09.1 Crear pruebas de navegación y accesibilidad según la [matriz](../CALIDAD_DE_SOFTWARE/PRUEBAS.md). Configurar Playwright con baseURL local y webServer que ejecute `npm.cmd run start` en Windows o `npm run start` en Linux después de compilar.
- [x] 09.2 Añadir títulos y descripciones únicos, imagen social, sitemap, robots y URL canónica condicional. Activar el dominio definitivo únicamente en 11.3. Verificar que las vistas previas y demos no se indexen.
- [x] 09.3 Ejecutar desde web con el servidor de desarrollo detenido. Revisar avisos de dependencias antes de cambiar versiones.

~~~powershell
npm.cmd ci
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
npm.cmd run test:panel
npm.cmd audit --omit=dev
~~~

- [x] 09.4 Crear .github/workflows/ci.yml desde la raíz. Activar en solicitudes de cambio y actualizaciones de main. Configurar checkout, Node 24, caché con web/package-lock.json y directorio de ejecución web. En Linux usar npm y ejecutar `npx playwright install --with-deps chromium` antes de las pruebas de navegador.
- [x] 09.5 Comprobar una ejecución en GitHub. Corregir fallos y revisar [seguridad](../CALIDAD_DE_SOFTWARE/SEGURIDAD.md) y [entrega](../CALIDAD_DE_SOFTWARE/ENTREGA.md). Registrar commit y evidencia.

## 10 · Desplegar una vista previa

**MVP de solo lectura (D11).** Para 10.1 a 10.3 usar Render Free, rama mvp-render y la [configuración del MVP](../web/README.md). No montar volumen ni activar el panel. En 10.4 verificar las cuatro fichas de ejemplo y el bloqueo de escrituras.

**Versión futura con panel editable.** Preparar una instancia Node con volumen persistente y PANEL_DIR separado por entorno, siguiendo [la guía](PANEL.md). Compilar y ejecutar npm run start con HTTPS en el proxy. Verificar que un reinicio conserva el catálogo. Para usar un alojamiento sin disco persistente habría que migrar antes los archivos y el catálogo.

- [ ] 10.1 Confirmar proveedor, presupuesto, cuenta y autorización para crear la vista previa. Seleccionar un servicio Node 24 con volumen privado persistente. Revisar el commit de la rama y la integración con main antes del lanzamiento.
- [ ] 10.2 Elegir web como raíz, instalar con npm ci y compilar con npm run build. Montar un volumen exclusivo de pruebas. Asignar su ruta absoluta a PANEL_DIR. Usar INDEX_PUBLIC_SITE=false sin SITE_URL. Ejecutar npm run panel:setup en el servidor y guardar la clave de manera privada.
- [ ] 10.3 Configurar npm run start con una sola instancia, HTTPS y controles del proxy. Limitar acceso a preproducción y comprobar que un reinicio conserva los archivos de una ficha de prueba.
- [ ] 10.4 Probar desde la URL de vista previa en móvil y escritorio. Comprobar carga directa de fichas, filtros, imágenes, contacto y ausencia de datos internos. Registrar URL y commit en el seguimiento interno.

## 11 · Publicar y comprobar producción

- [ ] 11.1 Confirmar aprobación de contenido, cuenta, dominio y autorización de publicación. Identificar la última versión estable si existe. En el primer lanzamiento preparar una página de mantenimiento como alternativa.
- [ ] 11.2 Desde web confirmar que main coincide con el commit revisado, que el árbol está limpio y que la configuración de producción es correcta. Si hay diferencias, repetir las pruebas y la vista previa.

~~~powershell
git branch --show-current
git status --short
git rev-parse HEAD
npm.cmd ci
npm.cmd run build
~~~

- [ ] 11.3 Desplegar el commit aprobado en una instancia con volumen y clave de producción independientes. Configurar DNS y HTTPS sin alterar los registros de correo. Tras la aprobación, configurar SITE_URL e INDEX_PUBLIC_SITE=true, reiniciar y revisar canonical y sitemap.
- [ ] 11.4 Verificar HTTPS, redirección al dominio principal, portada, fichas, página 404, mapa, contacto, robots y sitemap. Repetir desde una red móvil.
- [ ] 11.5 Registrar versión publicada, dominio, fecha, responsable y resultado. Crear etiqueta de versión única en el commit desplegado y subirla al remoto autorizado.

## 12 · Recuperación y mantenimiento

- [ ] 12.1 Ante un fallo crítico, detener escrituras, respaldar el volumen y restaurar la última versión autorizada compatible con el catálogo. En el primer lanzamiento usar la alternativa preparada en 11.1.
- [ ] 12.2 Si se revirtió, repetir 11.4, registrar el incidente y corregir en una rama con una prueba de regresión antes del siguiente despliegue.
- [ ] 12.3 Revisar tras cada alta el catálogo y las parcelas. Revisar periódicamente dependencias, rendimiento y enlaces. Actualizar la [memoria](../MEMORY.md) cuando cambien decisiones del usuario.

## Registro para continuar

| Fecha | Último paso | Evidencia | Siguiente acción |
| --- | --- | --- | --- |
| 2026-12-13 | 00.3 | HTML y documentación presentes. Git todavía sin inicializar. | 01.1 Verificar carpeta e identidad local. |
| 2026-12-13 | 01.4 | main, commit 041ee39 y etiqueta mvp-html verificada. | 02.1 Confirmar propietario del remoto o seguir localmente con 03.1. |
| 2026-12-13 | 02.3 | origin/main y mvp-html verificados en GitHub. | 03.1 Crear rama feat/base-web. |
| 2026-12-13 | 03.6 | feat/base-web. Lint, tipos, Vitest, build y Playwright verificados. Reinstalar con npm ci según [README](../web/README.md). | Revisar rama antes de fusionar y preparar inventario 04.1. |
| 2026-12-13 | 04.2 y 04.4 | feat/catalogo. 17 pruebas unitarias, 2 de navegador, compilación, tipos y lint correctos. | 05.1 manteniendo 04.1 y 04.3 abiertos. |
| 2026-12-13 | 05.4 | feat/sitio. Portada, controles, fichas, 404 y contacto. Pruebas de móvil y escritorio en desarrollo y producción. | 06.1 Ciudad SVG. Siguen pendientes originales y permisos. |
| 2026-12-13 | 06.4 | feat/ciudad. 25 pruebas unitarias con encuadres hasta 50 obras. Chromium con cuatro demos en desarrollo y catálogo vacío en producción. | 07.1 Flujo de edición. |

| 2026-12-13 | 07.3 | Panel del dueño. Ensayo aislado de publicación y retirada con imagen y dos sesiones. | 08.1 Medir la portada antes del 3D. |

| 2026-12-13 | 08.4 | Rama feat/portada-3d. 28 unitarias, 14 recorridos en cada entorno y panel aislado. [Medición](../CALIDAD_DE_SOFTWARE/ESCALABILIDAD.md). | 09.1 Calidad e integración continua. |

| 2026-12-13 | 09.5 | [GitHub Actions del commit d299805](https://github.com/Nario19/smithdelrio/actions/runs/49161033715) aprobado. 29 unitarias, 20 por entorno y un ciclo de panel. | 10.1 Seleccionar proveedor. Dominio e indexación pendientes de 11.3. |

| 2026-12-13 | 10.1 en curso | Rama mvp-render preparada y verificada en local. | Confirmar despliegue en Render y probar la URL pública. |
