/** Un robot armable con las piezas impresas del Kit Taller. `art` selecciona
 *  la ilustración en `components/RobotArt.tsx`; cuando existan fotos reales del
 *  kit impreso, se cambia el campo por `image` y nada más se mueve. */
export interface RobotBuild {
  id: string;
  name: string;
  art: "arm" | "pantilt" | "rover" | "stepper";
  summary: string;
  /** Qué componentes del kit usa este armado. */
  uses: readonly string[];
  /** Modelo libre de referencia. Ver docs/modelos-3d.md: la licencia de cada
   *  uno debe revisarse a mano antes de imprimir para venta. */
  reference: { label: string; href: string };
}

export const ROBOT_BUILDS: readonly RobotBuild[] = [
  {
    id: "brazo",
    name: "Brazo robótico",
    art: "arm",
    summary:
      "Cuatro ejes movidos por servos y comandados desde el joystick. El armado más vistoso del kit y el que mejor explica el control por PWM.",
    uses: ["2 servos", "Joystick", "Arduino Leonardo"],
    reference: {
      label: "Easy Robot Arm · Thingiverse",
      href: "https://www.thingiverse.com/thing:4782837",
    },
  },
  {
    id: "torreta",
    name: "Torreta pan-tilt",
    art: "pantilt",
    summary:
      "Dos servos cruzados que giran e inclinan. Pocas piezas, impresión rápida y el primer proyecto que sale en una tarde.",
    uses: ["2 servos", "Joystick", "Botones"],
    reference: {
      label: "Minimal Pan-Tilt SG90 · Thingiverse",
      href: "https://www.thingiverse.com/thing:4752266",
    },
  },
  {
    id: "rover",
    name: "Rover rodante",
    art: "rover",
    summary:
      "Chasis con ruedas impresas y carcasa para la placa y el battery clip. Se maneja con el joystick y reporta ambiente con el módulo DHT.",
    uses: ["Battery clip", "Módulo DHT", "Joystick"],
    reference: {
      label: "Modelos de chasis · STLFinder",
      href: "https://www.stlfinder.com/",
    },
  },
  {
    id: "indicador",
    name: "Estación con stepper",
    art: "stepper",
    summary:
      "Base para el motor stepper y su driver, con matriz de LEDs y display al frente: un indicador físico que apunta a lo que estés midiendo.",
    uses: ["Motor stepper", "Matriz de LEDs", "Display"],
    reference: {
      label: "28BYJ-48 Stepper Mount · Printables",
      href: "https://www.printables.com/model/201405-28byj-48-stepper-motor-mount",
    },
  },
] as const;
