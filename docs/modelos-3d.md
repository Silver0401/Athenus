# Modelos 3D libres para el Kit Taller

Candidatos para las piezas impresas del Kit Taller. Todos son de descarga
gratuita. **Ninguna licencia está verificada todavía**: Thingiverse y
Printables devuelven 403 a peticiones automatizadas, así que hay que abrir cada
ficha a mano y leer su licencia antes de imprimir para venta o de publicar sus
renders.

## Por qué importa la licencia

Casi todo en Thingiverse es Creative Commons. Las variantes cambian todo:

- **CC BY** — se puede vender lo impreso, dando crédito al autor.
- **CC BY-SA** — igual, pero cualquier remix se publica con la misma licencia.
- **CC BY-NC** — **prohibido uso comercial**. Inservible para el kit.
- **CC BY-ND** — no se permiten modificaciones.

Regla para Athenus: sólo entran modelos **CC BY o CC BY-SA** (o dominio
público / CC0). Si el modelo es NC, se descarta o se rediseña desde cero.

## Candidatos

### Brazos robóticos con servo SG90

Encajan directo con los servos del kit.

| Modelo | Fuente |
|---|---|
| Easy Robot Arm (SG90 y steppers) — pocas piezas, componentes intercambiables | https://www.thingiverse.com/thing:4782837 |
| Blue SG90 mini robot arm — 4 servos, código de Arduino UNO en GitHub | https://www.thingiverse.com/thing:5683010 |
| V1 Robot Arm SG90 Servo — tornillería M3, diseñado en SolidWorks | https://www.thingiverse.com/thing:1936982 |

### Torretas pan-tilt (2 servos)

La pieza más barata de imprimir y la que mejor demuestra el kit: dos servos y
un joystick, que es exactamente lo que trae el Kit Avanzado.

| Modelo | Fuente |
|---|---|
| Minimal Pan-Tilt SG90 — dos tornillos, tiempo de impresión mínimo | https://www.thingiverse.com/thing:4752266 |
| Pan/Tilt kit para TowerPro SG90 | https://www.thingiverse.com/thing:1054939 |
| Pan tilt for SG 90 servo (Printables) | https://www.printables.com/model/465433-pan-tilt-for-sg-90-servo |
| Pan tilt para tower pro 9g SG90 | https://www.thingiverse.com/thing:887075 |

### Soportes de motor stepper 28BYJ-48

Para el stepper del Kit Avanzado.

| Modelo | Fuente |
|---|---|
| 28BYJ-48 Stepper Motor Mount | https://www.printables.com/model/201405-28byj-48-stepper-motor-mount |
| Soporte de stepper + placa driver ULN2003 | https://www.printables.com/model/169577-stepper-motor-and-driver-board-mount-for-28byj-48 |
| Actuador lineal simple con 28BYJ-48 | https://www.printables.com/model/408096-simple-28byj-48-linear-actuator |
| Etiqueta con 54 modelos gratis de 28BYJ-48 en Cults3D | https://cults3d.com/en/tags/28byj-48?only_free=true |

### Buscadores para seguir explorando

- Thingiverse, etiqueta SG90: https://www.thingiverse.com/tag:sg90
- Thingiverse, etiqueta pan tilt: https://www.thingiverse.com/tag:pan_tilt
- STLFinder (busca en varios repositorios a la vez): https://www.stlfinder.com/
- Yeggi: https://www.yeggi.com/

## Sobre las imágenes de la página

En `/kits` hay una sección "Robots del Kit Taller" con ilustraciones SVG
propias, no fotos. Es a propósito:

1. Los renders de Thingiverse/Printables son del autor y su licencia cubre el
   modelo, no siempre la fotografía. Enlazarlas en caliente desde un sitio
   comercial es pedir un problema.
2. Cuando se imprima el kit real, esas fotos son nuestras y sustituyen a las
   ilustraciones sin tocar nada más: el arte vive en `components/RobotArt.tsx`
   y la lista en `data/robots.ts`.
