# Seguridad y privacidad

Controles de revisión para cada entrega. Registrar qué controles se han aplicado y cuáles dependen de servicios futuros.

## Catálogo y recursos

- Validar que el título y la descripción sean texto, que floors sea entero positivo y que color coincida con ^#[0-9A-Fa-f]{6}$. Rechazar entradas incompletas antes de generar la ciudad.
- El prototipo construye SVG mediante innerHTML. Antes de consumir datos externos, crear nodos con createElementNS y asignar atributos validados. Usar textContent para textos. Probar que los caracteres de marcado se muestran como texto.
- Verificar procedencia y permiso de publicación de cada imagen. Excluir planos privados, datos de clientes, coordenadas de viviendas y metadatos GPS. Revisar SVG externos y referencias remotas antes de incorporarlos.
- Publicar únicamente los artefactos de la web. Excluir memoria interna, documentación, plantillas, archivos de entorno y borradores.

## Si se incorporan servicios

- Mantener claves privadas fuera del navegador y del control de versiones. Separar entornos y limitar permisos de lectura, edición y publicación. Comprobar que una sesión sin privilegios no pueda modificar obras.
- En un CMS, validar archivos y tamaños en servidor. Separar borradores de recursos publicados. Probar restauración antes de una migración.
- Si se añade formulario, recoger solo datos necesarios, limitar envíos y excluir mensajes de los registros técnicos. Hoy se usan enlaces de contacto.
- En alojamiento, comprobar HTTPS y ensayar una política de seguridad de contenido en preproducción. El HTML actual incluye scripts, estilos e imágenes incrustados. Verificar compatibilidad antes de activar restricciones.

## Incidentes

Ante una exposición, limitar el acceso con autorización, notificar al responsable, revocar las credenciales afectadas y revisar el alcance sin copiar secretos al informe. Registrar causa, corrección y prueba de regresión.
