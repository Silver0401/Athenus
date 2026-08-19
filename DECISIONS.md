# Athenus — Decisiones

## 2026-08-19 · Precios fuera de la landing

La landing no muestra ni un importe: sólo CTA a `/kits`. Es requisito explícito
del proyecto. Ventaja lateral: cambiar precios toca una sola página.

## 2026-08-19 · `data/kits.ts` como fuente única

Las tarjetas y la tabla comparativa se renderizan del mismo arreglo `KITS`. Se
evita el bug clásico de actualizar el precio en la tarjeta y olvidarlo en la
tabla. `KIT_COMPARISON.values` va posicionalmente en el orden de `KITS`.

## 2026-08-19 · Estructura tomada de CronosMD

`app/kits/page.tsx` reusa el patrón de `PricingSection.tsx` de CronosMD:
tarjetas con índice/tier, `data-recommended`, listilla de contenido, tabla con
`data-included` y fila final de precio. Se conservó el escape hatch
`priceLabel` (kit sin importe público) aunque hoy los tres kits tengan precio,
porque un kit "a cotizar" para escuelas es probable.

## 2026-08-19 · CSS plano, sin Tailwind ni Stylus

Proyecto chico y de una sola paleta. Variables CSS en `:root` bastan y no
agregan paso de build. Si el catálogo crece se reevalúa.

## 2026-08-19 · Kits acumulativos

Cada kit incluye al anterior ("Todo el Kit Esencial"). Simplifica la comparativa
y la decisión de compra, y hace que subir de nivel no sea pagar dos veces.

## 2026-08-19 · Precios y contenidos son propuesta

No se dieron precios reales. Los importes (749 / 1199 / 3499 MXN) y el contenido
de cada caja son una propuesta plausible para el mercado mexicano, marcada como
pendiente en STATUS.md. Cambiarlos es editar `data/kits.ts` y nada más.

## 2026-08-19 · Implementado por Claude, no por Codex

La política de The HUB delega implementación al plugin Codex. Aquí implementó
Claude directo por instrucción del usuario en esta sesión (los workers de
OpenCode quedaron sin capacidad disponible), tal como permite la excepción
documentada en CLAUDE.md.

## 2026-08-19 · Chip del hero en SVG + CSS, no en canvas ni librería

La pieza animada del hero es SVG estático con animaciones CSS. No agrega
bundle, no necesita `"use client"` y sigue funcionando con JS deshabilitado.
Un canvas o una librería 3D habrían costado más que el efecto que dan aquí.
Se apaga entero bajo `prefers-reduced-motion`.

## 2026-08-19 · Cantidades de kit en la comparativa, no "Incluido"

Donde el kit 2 duplica al 1, la tabla muestra el número (1 → 2, 40 → 80) en vez
de "Incluido". El valor del kit 2 es precisamente que viene doble; ocultarlo
detrás de un "Incluido" borra el argumento de venta.

## 2026-08-19 · Ilustraciones propias, no renders de Thingiverse

La sección de robots usa SVG dibujados aquí. La licencia Creative Commons de un
modelo cubre el STL; la fotografía del autor no siempre entra, y este es un
sitio comercial. Enlazar en caliente imágenes de Thingiverse o Printables desde
`/kits` es riesgo legal y de disponibilidad a cambio de nada. Cuando se impriman
los kits reales, la foto propia sustituye la ilustración cambiando un campo en
`data/robots.ts`.

## 2026-08-19 · Sólo modelos CC BY, CC BY-SA o CC0

Los modelos CC BY-NC prohíben uso comercial y por tanto no pueden ir en un kit
que se vende. Antes de imprimir cualquier pieza para venta hay que abrir su
ficha y leer la licencia a mano; queda documentado en `docs/modelos-3d.md`.

## 2026-08-19 · `wa.me` en vez de `whatsapp://` o la API de negocios

El enlace clásico `https://wa.me/<numero>?text=<mensaje>` abre la app en móvil y
WhatsApp Web en escritorio con el mismo href. `whatsapp://` no resuelve en
desktop y `api.whatsapp.com` redirige a `wa.me` de todos modos. El número va sin
`+`, sin espacios y con lada 52, que es el formato que exige `wa.me`.

## 2026-08-19 · El número vive en `lib/contact.ts`

Un solo módulo alimenta la nav, el footer, la página de contacto y los tres
botones de compra. Un número de contacto repetido a mano en seis lugares se
queda viejo en cinco.

## 2026-08-19 · WhatsApp sustituye al carrito, no lo pospone en silencio

La página de contacto dice explícitamente que no hay carrito todavía. Un botón
"Comprar" que abre un chat sin avisar se lee como error del sitio; decirlo de
frente convierte la limitación en trato directo.
