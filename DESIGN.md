---
name: HuajeApps Landing
description: Un landing que es una nota de remisión: papel bond, copias de colores, tinta de imprenta, sello rojo y letra de bolígrafo.
colors:
  mesa: "#d6dde8"
  bond: "#fdfdfb"
  copia-amarilla: "#f6e27a"
  copia-rosa: "#f4b9c4"
  tinta-imprenta: "#12214a"
  tinta-suave: "#34426e"
  sello-rojo: "#c4161f"
  boli-azul: "#1c38b8"
typography:
  display:
    fontFamily: "Big Shoulders, sans-serif"
    fontSize: "clamp(2.9rem, 9.5vw, 5.75rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "-0.005em"
  headline:
    fontFamily: "Big Shoulders, sans-serif"
    fontSize: "clamp(1.9rem, 5vw, 2.75rem)"
    fontWeight: 800
    lineHeight: 1
    letterSpacing: "0.01em"
  title:
    fontFamily: "Big Shoulders, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.1
    letterSpacing: "0.01em"
  body:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.55
  label:
    fontFamily: "Hanken Grotesk, system-ui, sans-serif"
    fontSize: "0.8125rem"
    fontWeight: 700
    letterSpacing: "0.08em"
  hand:
    fontFamily: "Kalam, cursive"
    fontSize: "1.3rem"
    fontWeight: 400
    lineHeight: 1.3
rounded:
  sello: "4px"
  hoja: "0"
spacing:
  hoja-padding: "clamp(1.25rem, 4vw, 3rem)"
  hoja-gap: "clamp(1.25rem, 3vw, 2.25rem)"
  celda: "0.85rem 1rem"
components:
  sello:
    backgroundColor: "rgb(196 22 31 / 0.06)"
    textColor: "{colors.sello-rojo}"
    typography: "{typography.headline}"
    rounded: "{rounded.sello}"
    padding: "0.5rem 1.75rem"
    height: "3.5rem"
  sello-hover:
    backgroundColor: "{colors.sello-rojo}"
    textColor: "{colors.bond}"
  hoja-original:
    backgroundColor: "{colors.bond}"
    textColor: "{colors.tinta-imprenta}"
    rounded: "{rounded.hoja}"
    padding: "{spacing.hoja-padding}"
  hoja-amarilla:
    backgroundColor: "{colors.copia-amarilla}"
    textColor: "{colors.tinta-imprenta}"
    rounded: "{rounded.hoja}"
    padding: "{spacing.hoja-padding}"
  hoja-rosa:
    backgroundColor: "{colors.copia-rosa}"
    textColor: "{colors.tinta-imprenta}"
    rounded: "{rounded.hoja}"
    padding: "{spacing.hoja-padding}"
  campo:
    backgroundColor: "transparent"
    textColor: "{colors.boli-azul}"
    typography: "{typography.hand}"
    height: "3rem"
---

# Design System: HuajeApps Landing

## Overview

**Creative North Star: "El Mostrador del Estudio"**

El landing es el mostrador donde el dueño de una PyME cotiza y cierra trato con HuajeApps, y el objeto sobre ese mostrador es una nota de remisión: un talonario con original blanca y copias amarilla y rosa. Lo que HuajeApps hace se lee renglón por renglón, el importe queda "a cotizar" y la página se cierra con el sello. El sistema usa el mundo de los documentos comerciales que cualquier negocio ya conoce, no un hero de agencia con tarjetas de íconos.

El tono es sobrio y confiable. La letra a bolígrafo y el sello aportan calidez humana, pero la estructura impresa (reglas dobles, columnas, folios) manda: la información se lee primero y el oficio se nota después. Todo se explica en lenguaje llano, sin jerga técnica.

**Key Characteristics:**
- Papel plano en tres colores (original, copia amarilla, copia rosa) apilado sobre una mesa gris azulada.
- Tres tintas con papeles distintos: azul marino de imprenta, rojo de folio y sello, azul de bolígrafo para lo que "se escribe".
- Tipografía condensada en mayúsculas para lo impreso; letra manuscrita solo para lo llenado a mano.
- Una sola acción principal, el sello rojo, repetida con la misma etiqueta.

## Colors

Papel claro y tres tintas con funciones separadas. El color vive en los campos de papel completos, no en acentos sueltos.

### Primary
- **Rojo de Sello** (#c4161f): folio N.º, botón-sello y su borde. Es la tinta de lo que se firma y se numera; no se usa en ningún otro lugar.

### Secondary
- **Azul de Imprenta** (#12214a): titulares, reglas, bordes de tabla, texto principal. Es la tinta del formato impreso.
- **Azul de Bolígrafo** (#1c38b8): todo lo que "se escribe a mano" (campos, cantidades, importes, marcadores, texto de inputs).

### Neutral
- **Papel Bond** (#fdfdfb): hoja original y talón de registro.
- **Copia Amarilla** (#f6e27a): hoja de "Trabajos entregados".
- **Copia Rosa** (#f4b9c4): hoja de "Lo que dicen los clientes".
- **Mesa** (#d6dde8): fondo de la página, gris azulado frío de mostrador.
- **Tinta Suave** (#34426e): texto secundario, etiquetas y párrafos de apoyo.

### Named Rules
**The Three Inks Rule.** Cada tinta tiene un único oficio: azul de imprenta para lo impreso, azul de bolígrafo para lo escrito, rojo para lo que se numera o se firma. Nunca se intercambian.

**The Red On Pink Rule.** El rojo de sello solo va sobre bond o sobre tinta en tamaño grande. Sobre la copia rosa el texto va en azul de imprenta, porque el rojo pierde contraste.

## Typography

**Display Font:** Big Shoulders (con sans-serif)
**Body Font:** Hanken Grotesk (con system-ui)
**Hand Font:** Kalam (con cursive)

**Character:** Una condensada de rótulo de imprenta para todo lo impreso, una grotesca neutra para leer sin esfuerzo y una letra de bolígrafo para lo llenado. Son tres voces de un mismo documento.

### Hierarchy
- **Display** (800, clamp(2.9rem, 9.5vw, 5.75rem), 0.95): titular de la primera hoja, en mayúsculas, con `text-wrap: balance` y ancho máximo de 20ch.
- **Headline** (800, clamp(1.9rem, 5vw, 2.75rem), 1): títulos de cada copia, con doble regla inferior.
- **Title** (700, 1.5rem, 1.1): conceptos de los renglones, en mayúsculas.
- **Body** (400, 1.0625rem, 1.55): descripciones y entradas, con medida máxima de 52 a 65ch.
- **Label** (700, 0.8125rem, 0.08em, mayúsculas): encabezados de columna, nombres de campo y notas de imprenta.
- **Hand** (400, 1.3rem, 1.3): campos llenados, cantidades, importes y marcadores. Pesa 700 en la columna de cantidad.

### Named Rules
**The Handwriting Is Data Rule.** La letra manuscrita solo contiene datos que alguien "llenó" (cliente, importe, cantidad, marcadores). Nunca se usa para titulares ni para explicar.

## Layout

Una columna de hojas apiladas (ancho máximo 62rem) centrada sobre la mesa, con separación fluida de 1.25rem a 2.25rem. Cada hoja tiene un relleno de 1.25rem a 3rem. La primera hoja se organiza como formato: membrete, campos, titular, renglones y cierre.

Los renglones son una tabla de cuatro columnas (Cant., Concepto, Detalle, Importe) con borde doble de 2px en tinta. Por debajo de 40rem la tabla se vuelve una lista de renglones apilados: la cantidad a la izquierda y concepto, detalle e importe en una columna a su derecha. El encabezado de columna se conserva solo para lectores de pantalla.

## Elevation & Depth

Híbrido sobrio: el papel es plano y la profundidad viene de una sombra suave tipo hoja sobre el mostrador. La sombra tiene desplazamiento y desenfoque (por ejemplo `0 18px 28px -18px rgb(18 33 74 / 0.45)`); nunca hay sombras duras ni halos de color.

### Shadow Vocabulary
- **Hoja** (`0 1px 0 rgb(18 33 74 / 0.18), 0 18px 28px -18px rgb(18 33 74 / 0.45), 0 2px 6px rgb(18 33 74 / 0.12)`): apoya cada hoja sobre la mesa.

### Named Rules
**The Flat Paper Rule.** Los componentes dentro de una hoja no llevan sombra. La jerarquía se marca con reglas, dobles líneas y color de papel.

## Shapes

Esquinas rectas: el papel y la tabla no tienen radio. La única forma suavizada es el sello (radio de 4px) porque es un objeto de goma y no un papel. Las separaciones usan reglas finas (1px a 32% de opacidad), doble regla (4px double) para membretes y línea punteada para los renglones por llenar. El talón de registro tiene un borde superior troquelado hecho con un degradado de puntos.

## Components

### Buttons
- **Shape:** rectángulo de esquina casi recta (4px), rotado -2° como una impresión de sello.
- **Primary (sello):** borde de 3px en Rojo de Sello, texto Headline en mayúsculas con espaciado de 0.08em, fondo rojo al 6%, altura mínima de 3.5rem.
- **Hover / Focus:** en hover (solo con puntero fino) el fondo se llena de rojo y el texto pasa a papel bond en 160ms con ease-out fuerte. Al presionar escala a 0.97. El foco es un anillo de 3px en azul de bolígrafo con 3px de separación.

### Inputs / Fields
- **Style:** sin caja; solo una línea inferior de 2px en azul de imprenta, con texto manuscrito en azul de bolígrafo.
- **Focus:** anillo de 3px en azul de bolígrafo, separado 2px. El cursor es rojo de sello.

### Cards / Containers (hojas)
- **Corner Style:** recto.
- **Background:** bond, amarilla o rosa según la copia.
- **Shadow Strategy:** la sombra de Hoja descrita arriba.
- **Internal Padding:** 1.25rem a 3rem fluido.

### Tabla de renglones (componente distintivo)
Encabezado en label sobre un fondo de tinta al 7%, borde exterior de 2px y reglas internas de 1px. El pie "Total" va en Headline alineado a la derecha con regla superior de 2px.

### Talón de registro
Zona bond dentro de la hoja rosa con borde troquelado arriba, título, dos campos en línea y el sello. Muestra un estado de texto en `role="status"` tras enviar.

### Movimiento
Un solo momento: los campos manuscritos se escriben de izquierda a derecha con `clip-path` (700ms, `cubic-bezier(0.23, 1, 0.32, 1)`) y un retardo escalonado de 90ms. Con `prefers-reduced-motion` no hay animación.

## Do's and Don'ts

### Do:
- **Do** mantener los tres papeles (bond, amarilla, rosa) como los únicos fondos de contenido.
- **Do** usar azul de bolígrafo solo para datos "llenados" y rojo solo para folio y sello.
- **Do** escribir en lenguaje llano y marcar todo contenido sin confirmar como pendiente en lugar de inventarlo.
- **Do** aplicar hover solo en dispositivos con puntero fino (`@media (hover: hover) and (pointer: fine)`) y respetar `prefers-reduced-motion`.
- **Do** mantener el texto principal sobre papel por encima de 4.5:1 de contraste.

### Don't:
- **Don't** usar el rojo de sello como texto pequeño sobre la copia rosa.
- **Don't** convertir el sistema en folklor decorativo (papel picado, lotería); la identidad es el documento comercial.
- **Don't** usar sombras duras con desplazamiento sin desenfoque ni halos de color.
- **Don't** poner letra manuscrita en titulares o en texto explicativo largo.
- **Don't** inventar clientes, cifras, precios ni citas; los marcadores deben seguir etiquetados hasta tener contenido real.
