# Athenus — Progreso

## 2026-08-19 · Arranque del proyecto

- Scaffold con `create-next-app@14`: TypeScript, App Router, ESLint, sin
  Tailwind, sin `src/`, alias `@/*`.
- Sistema de diseño en `app/globals.css`: variables de color con el teal de
  Arduino (`--arduino: #00979d`), fondo oscuro con halos radiales fijos,
  botones, tarjetas, tabla comparativa y footer.
- `components/Nav.tsx` y `components/Footer.tsx`, montados en `app/layout.tsx`.
- `app/page.tsx` (landing): hero con métricas, 6 categorías de catálogo,
  3 pasos de "cómo funciona" y banda CTA. Sin precios; 4 CTA a `/kits`.
- `data/kits.ts`: tipos `Kit` y `ComparisonRow`, los 3 kits (Esencial 749,
  Avanzado 1899 recomendado, Taller 3499 MXN) y 10 filas de comparativa.
- `app/kits/page.tsx`: tarjetas de kit + tabla comparativa, calcadas en
  estructura de `PricingSection.tsx` de CronosMD.
- `npx tsc --noEmit` y `npm run build` limpios (6 páginas estáticas).
