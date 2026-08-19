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
  Avanzado 1199 recomendado, Taller 3499 MXN) y 10 filas de comparativa.
- `app/kits/page.tsx`: tarjetas de kit + tabla comparativa, calcadas en
  estructura de `PricingSection.tsx` de CronosMD.
- `npx tsc --noEmit` y `npm run build` limpios (6 páginas estáticas).

## 2026-08-19 · Marca, chip animado y contenido real de kits

- `components/ChipLogo.tsx`: logo SVG (chip visto desde arriba con la "A"
  trazada como pista). Hereda `currentColor`; montado en Nav y Footer.
- `components/HeroChip.tsx`: placa animada a la derecha del hero. Pulsos que
  recorren las pistas (`stroke-dashoffset`), anillo que gira, LEDs
  desfasados, flotación y halo. SVG + CSS, sin JS ni librerías.
- Hero pasa a dos columnas (`.hero-grid`); bajo 960px el chip sube y el texto
  queda debajo. Respeta `prefers-reduced-motion`.
- `data/kits.ts`: contenido real de los tres kits dictado por el usuario
  (Leonardo, jumpers, protoboard, LEDs, buzzer, potenciómetro, display,
  botones, servo; el 2 duplica y suma matriz, DHT, stepper, battery clip,
  anillo RGB, joystick y keypad; el 3 agrega piezas impresas en 3D).
  Comparativa reescrita a 16 filas con esas cantidades.
- `npm run build` limpio.

## 2026-08-19 · Sección de robots del Kit Taller

- `docs/modelos-3d.md`: lista de modelos 3D libres candidatos (brazos SG90,
  torretas pan-tilt, soportes de stepper 28BYJ-48) con buscadores y la regla
  de licencias. Las licencias **no** se pudieron verificar: Thingiverse y
  Printables devuelven 403 a peticiones automatizadas.
- `data/robots.ts` + `components/RobotArt.tsx`: cuatro armados (brazo,
  torreta, rover, estación con stepper) con ilustración SVG propia, los
  componentes que usa cada uno y enlace al modelo de referencia.
- Sección "Qué puedes armar con las piezas impresas" en `/kits`, entre las
  tarjetas y la comparativa.
- `npm run build` limpio.

## 2026-08-19 · Contacto por WhatsApp

- `lib/contact.ts`: número (+52 771 221 2141), helper `whatsappLink()` que
  arma enlaces `wa.me` con el texto codificado, y los mensajes precargados.
- `components/WhatsAppIcon.tsx`: glifo SVG que hereda `currentColor`.
- `app/contacto/page.tsx`: tarjetas de WhatsApp / horario / envíos y una fila
  con los tres kits, cada uno con su mensaje ya escrito.
- Botón "Comprar este kit" de `/kits` ahora abre WhatsApp con
  "Hola, me interesa el <Kit> de Arduino. ¿Me pasas informes?".
- Enlace a WhatsApp también en la banda CTA de la landing; `/contacto` en la
  nav y el número en el footer.
- `npm run build` limpio; enlaces verificados en el HTML generado.
