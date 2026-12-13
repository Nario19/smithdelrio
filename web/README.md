# Smithdelrio · aplicación web

Base de Next.js 16.5.1, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.3 y Zod 4.6.7. La portada provisional usa la imagen conceptual del [MVP](../index.html). Las medidas son ilustrativas. La portada ofrece Plano, Maqueta y Materiales. La ciudad SVG usa parcelas persistentes, un índice y controles de vista independientes. Para mantener legible la maqueta, se dibujan hasta siete niveles por edificio. En desarrollo, si el catálogo publicado está vacío, se muestran Casa Patio, Torre Jardín, Casa Mirador y Edificio Alameda en /#proyectos. Producción solo muestra obras publicadas.

## Desarrollo

Desde web con Node 24 y npm 11, ejecutar en PowerShell:

~~~powershell
npm.cmd ci
npx.cmd playwright install chromium --only-shell
npm.cmd run dev
~~~

Abrir http://localhost:3000 y detener con Ctrl+C. Sin variables de entorno obligatorias.

## Comprobaciones

~~~powershell
npm.cmd run lint
npm.cmd run typecheck
npm.cmd test
npm.cmd run build
npm.cmd run test:e2e
~~~

ESLint 10 usa los plugins directos de Next y TypeScript. Vitest 5 ejecuta tests/unit y Playwright 1.66 abre Chromium a 375 y 1440 px en el puerto 3197. Para probar desarrollo en el puerto 3000 (reutiliza el servidor activo) en lugar de la compilación, definir `$env:TEST_DEV='1'` antes del último comando y ejecutar `Remove-Item Env:TEST_DEV` al terminar. Para servir la compilación manualmente, usar `npm.cmd run start`.

Consultar [plan](../PLANIFICACION/PLAN.md) antes de ampliar el catálogo.

## Panel del dueño

Consulta [acceso, almacenamiento y copias](../PLANIFICACION/PANEL.md). Abre /panel para gestionar obras. Ejecuta npm run test:panel tras compilar para probar el ciclo aislado.

## Maqueta interactiva

La escena 3D se carga y construye automáticamente al abrir la portada, con respaldo estático si WebGL no está disponible. Arrastra o utiliza los botones para girar. Plano, Maqueta y Materiales funcionan con el modelo y en la portada estática. La reproducción por niveles respeta la preferencia de movimiento reducido. La geometría de src/features/hero/model.ts es ilustrativa y no representa medidas verificadas.

## Indexación

Sin configuración, las páginas llevan noindex, robots.txt bloquea el rastreo y sitemap.xml no contiene enlaces. Mantener estos valores en desarrollo y preproducción. El panel siempre lleva noindex.

En el servidor definitivo configurar SITE_URL con el origen HTTPS confirmado, sin subruta, y activar INDEX_PUBLIC_SITE=true únicamente al aprobar el lanzamiento. Reiniciar el proceso y revisar página principal, imagen /social, metadatos de una obra pública, /robots.txt y /sitemap.xml. Las fichas en borrador no se incluyen.

## Integración continua

[GitHub Actions](../.github/workflows/ci.yml) usa Node 24 y Chromium. Ejecuta pruebas de acceso público con indexación desactivada y prueba el ciclo del panel con un origen de ejemplo y datos temporales. La ejecución no publica la web.

## MVP en Render

Web Service gratuito, rama mvp-render, entorno Node 24.16.0 y raíz web. Compilar con npm ci --include=dev && npm run build. Iniciar con npm run start -- --hostname 0.0.0.0 --port $PORT. Mantener INDEX_PUBLIC_SITE=false.

En Render solo se usa tests/fixtures/demos.json. Las rutas del panel y sus cargas devuelven 404. No configurar claves, PANEL_DIR ni disco. El panel funciona en desarrollo fuera de Render. Para la versión privada de producción fuera de Render se requiere además ENABLE_OWNER_PANEL=true y el almacenamiento descrito en la guía.
