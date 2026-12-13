# Stack tecnológico de Smithdelrio

[Plan paso a paso](PLAN.md) · [Contexto](CONTEXTO.md) · [Decisiones](../MEMORY.md)

## Punto de partida

El MVP es un único [index.html](../index.html) con HTML, CSS, JavaScript, SVG y una imagen incrustada. Se conserva como referencia fuera de la aplicación. El 13 de diciembre de 2026 se detectaron Git 2.55.0, Node.js 24.16.0 y npm 11.13.0 en Windows. El repositorio y la aplicación están pendientes de creación.

## Base de trabajo para la primera versión

Esta selección técnica permite seguir el plan de principio a fin. GitHub privado y Vercel son recomendaciones sujetas a la elección del responsable antes de conectar cuentas. Las versiones exactas de las librerías quedarán registradas en `web/package-lock.json` al instalar.

| Área | Elección | Uso en Smithdelrio |
| --- | --- | --- |
| Control de versiones | Git y GitHub | Un repositorio, rama main y ramas cortas por cambio. |
| Entorno | Node.js 24.x y npm 11.x | Misma rama de Node en desarrollo, integración y alojamiento. Usar npm ci al reproducir el entorno. |
| Aplicación | Next.js App Router, React y TypeScript estricto | Portada y fichas prerenderizadas. Componentes cliente para selección, movimiento y WebGL. |
| Diseño | Tailwind CSS y variables CSS | Tipografía, espaciado, tonos marfil, carbón y terracota. SVG para el logo autorizado y los planos. |
| Catálogo | JSON local y Zod | Validación al compilar. Una fuente para mapa, índice, fichas y sitemap. Altas mediante cambios revisados en Git. |
| Ciudad | SVG isométrico y controles HTML | Parcelas persistentes y navegación accesible incluso sin aceleración gráfica. |
| 3D progresivo | Three.js, React Three Fiber y Drei | Primera prueba en la portada. Carga diferida y alternativa estática. Blender solo si se preparan modelos GLB. |
| Movimiento | CSS y GSAP con ScrollTrigger | CSS para cambios sencillos. GSAP para secuencias de cámara y construcción. Respetar movimiento reducido. |
| Recursos | next/image, next/font, WebP o AVIF | Imágenes adaptadas a pantalla, dimensiones explícitas y fuentes con licencia. |
| Calidad | ESLint, tsc, Vitest y Playwright | Estilo y tipos, reglas del catálogo, navegación y pruebas de navegador. |
| Integración | GitHub Actions | Ejecutar verificaciones en cada solicitud de cambios. |
| Entrega | Vercel CLI desde web/ | Vista previa y producción separadas. Despliegue manual inicial para controlar la publicación. |

## Estructura prevista

~~~text
smithdelrio/
  index.html                      referencia aprobada
  PLANIFICACION/                  decisiones técnicas y ejecución
  CALIDAD_DE_SOFTWARE/            criterios de revisión
  SKILLS/                         procedimientos repetibles
  .github/workflows/ci.yml        integración continua
  web/
    public/projects/              solo recursos públicos autorizados
    src/app/                      portada, rutas, metadatos y errores
    src/app/proyectos/[slug]/     ficha compartible
    src/components/               controles y elementos comunes
    src/features/city/            proyección, selección y vistas
    src/features/hero/            portada y escena de carga diferida
    src/data/projects.json        catálogo
    src/lib/                      validación y consultas del catálogo
    tests/unit/                   reglas y distribución
    tests/e2e/                    recorridos de navegador
    package.json
    package-lock.json
~~~

## Compatibilidad y mantenimiento

- Instalar el generador una vez. Registrar la versión resuelta de Next, React y React DOM. Con React 19 usar Fiber 9 y comprobar las dependencias pares de Drei. Si cambia React, consultar [compatibilidad de Fiber](https://r3f.docs.pmnd.rs/getting-started/installation) antes de instalar.
- Mantener un solo gestor de paquetes y un archivo de bloqueo. Revisar las actualizaciones en una rama, ejecutar pruebas y comparar el rendimiento. Evitar forzar instalaciones con incompatibilidades.
- Mantener el catálogo completo en el servidor durante la generación. Entregar al navegador solo campos y obras públicas. Guardar ejemplos de pruebas fuera de public. Excluir originales privados del repositorio.
- La primera entrega con teléfono y correo no necesita secretos de aplicación, base de datos, CMS ni formulario. Evaluar un CMS cuando el estudio necesite editar sin Git. Mantener la misma interfaz de lectura para la ciudad.
- Si el prototipo 3D empeora la navegación móvil, conservar la variante SVG y la imagen optimizada mientras se ajusta el modelo. Medir según [escalabilidad](../CALIDAD_DE_SOFTWARE/ESCALABILIDAD.md).
