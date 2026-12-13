# Crecimiento del catálogo y rendimiento

## Del prototipo al catálogo estable

Hoy projects contiene title, floors, color, text y demo opcional. La cuadrícula usa la raíz cuadrada del total redondeada hacia arriba. Al pasar de cuatro a cinco entradas pueden cambiar las posiciones. El índice del arreglo tampoco identifica una obra de forma permanente.

Modelo recomendado para la siguiente fase, además de los campos visibles actuales:

| Campo | Regla |
| --- | --- |
| id | Único e inmutable, independiente del título y el orden. |
| slug | Ruta pública única. Redirigir rutas antiguas si cambia. |
| plot | Par de coordenadas enteras persistentes. Evitar parcelas duplicadas. |
| status | draft, demo o published. La salida pública solo incluye published. |
| assets | Recursos con dimensiones, texto alternativo y procedencia. Guardar permisos internamente. |

Asignar la siguiente parcela libre al crear una obra. Guardarla junto con su ID. Calcular el encuadre a partir de los límites de las parcelas y alturas. Al ordenar o filtrar, preservar selección por ID. Si se retira la selección, elegir otra visible o mostrar el estado vacío.

## Pruebas de crecimiento

- 0 y 1 obras. Evitar divisiones por cero, ocultar controles que no tengan destino y ofrecer contacto.
- 4 a 5. Comparar las coordenadas de las cuatro existentes antes y después del alta.
- 10, 25 y 50. Revisar edificios ocultos, etiquetas, acceso táctil y tiempo hasta la primera selección. Si disminuye la legibilidad, probar zoom, agrupación por manzanas y búsqueda por nombre.
- Si se añade 3D, diferir su descarga, compartir geometrías y materiales repetidos, detener el renderizado fuera de pantalla y liberar recursos al desmontar.

## Medición

Tomar una referencia antes de optimizar. Registrar dispositivo, navegador, tamaño de catálogo, transferencia inicial y tiempo de interacción. Repetir tres veces en las mismas condiciones y comparar la mediana. Investigar regresiones antes de ampliar la escena. Mantener una alternativa HTML usable sin WebGL.

## Portada 3D · 13 de diciembre de 2026

Medición de producción en Windows y Chromium local. Tres contextos nuevos por tamaño, altura 850 px, catálogo público vacío, sin limitación de red. Se midió desde el inicio de la navegación hasta ver el alzado tras decodificar la imagen y pulsar Plano. Los bytes corresponden a la suma de transferSize de recursos, sin el documento principal.

| Ancho | Antes | Con acceso a 3D | Mediana antes | Mediana después |
| --- | ---: | ---: | ---: | ---: |
| 375 px | 210 464 B | 214 090 B | 133 ms | 163 ms |
| 1440 px | 283 118 B | 286 744 B | 152 ms | 166 ms |

Una carga adicional del modelo por tamaño registró unos 279 KB extra. Estas cifras locales no representan un teléfono físico ni una conexión móvil. Mantener la ciudad SVG y la descarga de la escena tras interacción explícita. Revisar en equipos móviles reales antes de ampliar WebGL al catálogo.
