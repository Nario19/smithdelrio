---
name: agregar-proyecto
description: Incorpora o actualiza una obra en el catálogo y la ciudad de Smithdelrio. Úsala al recibir un render, una ficha o un pedido de añadir un edificio de ejemplo.
---

1. Lee [las reglas](../../AGENTS.md) y localiza la fuente vigente del catálogo. En el MVP busca const projects en [index.html](../../index.html). Comprueba si el edificio ya existe antes de crear otra entrada por un ángulo distinto.
2. Separa datos confirmados de aproximaciones. Conserva el carácter de ejemplo cuando falten datos de una obra real. No deduzcas ubicación ni medidas. Consulta [seguridad](../../CALIDAD_DE_SOFTWARE/SEGURIDAD.md).
3. Para el MVP, agrega una entrada al final del arreglo o corrige la existente. Ejemplo válido para pruebas:

~~~js
{ title: 'Casa de prueba', floors: 2, color: '#AD7654', demo: true, text: 'Estudio conceptual de fachada.' }
~~~

4. Valida tipos y color. Si ya existe un catálogo persistente, sigue [el esquema vigente](../../CALIDAD_DE_SOFTWARE/ESCALABILIDAD.md) y preserva los identificadores. Evita duplicar manualmente fichas y botones.
5. Ejecuta [revisar-ciudad](../revisar-ciudad/SKILL.md). Comprueba el cambio de total, la etiqueta de ejemplo y que las fichas previas sigan accesibles. Retira fixtures temporales.
6. Informa qué quedó integrado y qué información falta. La incorporación local no implica publicación.
