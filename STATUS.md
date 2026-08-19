# Athenus — Estado

Tienda de componentes electrónicos (placas compatibles con Arduino, sensores,
piezas) con venta por kits. Next.js 14 App Router + TypeScript, CSS plano.

## Rutas

| Ruta | Qué es |
|---|---|
| `/` | Landing. Hero, catálogo por categorías, cómo funciona, banda CTA. No muestra precios: todos los botones llevan a `/kits`. |
| `/kits` | Página de kits y precios. Tres tarjetas + tabla comparativa. |

## Estado actual

- Landing y página de kits terminadas y con `npm run build` limpio.
- Contenido de los kits en `data/kits.ts` (fuente única de tarjetas y tabla).
- Paleta teal de Arduino (`#00979D`) en variables CSS de `app/globals.css`.

## Pendientes

- Precios y contenido de kits son **propuesta**, faltan los reales.
- El botón "Comprar este kit" apunta a `/kits` (sin carrito ni checkout todavía).
- Falta catálogo real de piezas sueltas, imágenes y logotipo.
