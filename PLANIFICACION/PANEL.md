# Panel de Smithdelrio

El MVP en Render es de solo lectura. Esta guía corresponde al entorno local y a la futura versión editable fuera de Render. Para esa producción se requiere ENABLE_OWNER_PANEL=true.

## Uso por el dueño

1. Abre /panel e introduce la clave del estudio. La sesión dura ocho horas. Cierra sesión si compartes el equipo.
2. Elige Nueva obra o Editar. Completa nombre, descripción, color y niveles. El nombre inicial genera la ruta y la parcela se asigna automáticamente. Los cambios de título conservan la dirección.
3. Añade fotografías o renders autorizados uno por uno. Se admiten JPG, PNG, WebP y AVIF estáticos de hasta 8 MB y 32 megapíxeles. Escribe el texto alternativo y revisa la vista previa. El servidor crea WebP de hasta 2400 píxeles por lado. Conserva los originales por separado.
4. Guarda el borrador. Reabre la ficha, elige Publicar en la web y revisa Simular web pública. Confirma Guardar y publicar cuando esté lista. La web del mismo servidor cambia al recargar, sin Git ni recompilación. Una ficha publicada requiere al menos una imagen.
5. Para retirar una obra, cambia su estado a Borrador y confirma Retirar de la web. Conserva sus datos y su parcela. Las fotos que no se usan en otras obras públicas dejan de servirse a visitantes. Quitar una foto de la ficha no borra el archivo del almacenamiento.

Durante el desarrollo, si no hay obras publicadas se muestran los ejemplos de prueba. La compilación de producción los excluye. La publicación local solo afecta al entorno local.

## Operación técnica

- Una sola cuenta de propietario. Los visitantes ven únicamente las obras publicadas. El panel permanece desactivado si no existe clave. No hay registro público ni recuperación por correo.
- En desarrollo, desde web ejecutar npm run panel:setup una vez. El directorio predeterminado es ~/.smithdelrio. En el equipo inicial ya se activó. Guardar la clave en un gestor de contraseñas. No incluirla en Git, documentación o mensajes. Para revocarla, npm run panel:setup -- --rotate invalida las sesiones.
- Producción requiere un proceso Node con disco privado persistente, fuera de public y del repositorio. Configurar PANEL_DIR con una ruta absoluta para la aplicación y para el comando de activación. Usar directorios y claves distintos en cada entorno. Configurar HTTPS, límite de intentos de acceso, límite de tamaño de solicitudes y conservación del encabezado Host en el proxy. No exponer el directorio como contenido estático.
- El primer guardado parte del JSON inicial. Desde ese momento, projects.json en PANEL_DIR es la fuente principal. No editar manualmente mientras haya sesiones activas. Si aparece conflicto, recargar y revisar antes de guardar. No usar varios procesos escritores.
- Cada guardado deja una copia backup-*.json de la versión anterior. Programar una copia externa cifrada del JSON y los WebP. Vigilar el espacio, las fotos huérfanas y la retención. La clave se gestiona aparte. Para restaurar, detener escrituras, respaldar el estado actual, recuperar el JSON y los archivos correspondientes, reiniciar y verificar borradores, imágenes y rutas. Ensayar en un entorno separado antes de abrir al público.
- Ejecutar npm run build y npm run test:panel para comprobar el ciclo completo con directorio y credenciales temporales. Usar npm run test:e2e para los recorridos públicos.
- Para producción sin disco persistente o con múltiples instancias, migrar primero el catálogo a una base de datos y las imágenes a almacenamiento privado de objetos. No usar la receta original de Vercel con el panel local como almacenamiento definitivo.
