/** Un kit del catálogo de Athenus. `price` en MXN; `priceLabel` sustituye al
 *  importe cuando el kit se cotiza en vez de venderse a lista. */
export interface Kit {
  id: string;
  name: string;
  tier: string;
  price?: number;
  priceLabel?: string;
  summary: string;
  recommended?: boolean;
  /** Lo que trae la caja. */
  contents: readonly string[];
  /** Letra chica: envío, garantía, a quién le sirve. */
  notes: readonly string[];
  ctaLabel?: string;
}

/** Una fila de la comparativa. `values` va en el orden de KITS. */
export interface ComparisonRow {
  feature: string;
  values: readonly string[];
}

export const KITS: readonly Kit[] = [
  {
    id: "esencial",
    name: "Kit Esencial",
    tier: "Componentes mínimos",
    price: 749,
    summary:
      "Para quien empieza de cero: la placa, la protoboard y los componentes justos para hacer las primeras prácticas sin quedarse a medias.",
    contents: [
      "1 Arduino Leonardo",
      "40 jumper cables",
      "1 protoboard pequeña",
      "1 set de LEDs en 4 colores",
      "1 buzzer",
      "1 potenciómetro",
      "1 display",
      "3 botones",
      "4 resistencias",
      "1 motor servo",
    ],
    notes: ["Ideal para empezar de cero", "Garantía de 3 meses"],
  },
  {
    id: "avanzado",
    name: "Kit Avanzado",
    tier: "Componentes mayores",
    price: 1199,
    recommended: true,
    summary:
      "Duplica el kit básico y le suma sensores, entrada y actuadores: alcanza para un proyecto completo, no sólo para la práctica.",
    contents: [
      "1 Arduino Leonardo",
      "80 jumper cables",
      "1 protoboard grande",
      "2 sets de LEDs en 4 colores",
      "2 buzzers",
      "1 potenciómetro y 1 display",
      "6 botones",
      "8 resistencias",
      "2 motores servo",
      "1 matriz de LEDs",
      "1 módulo DHT",
      "1 motor stepper",
      "1 battery clip",
      "1 anillo de LEDs RGB",
      "1 joystick y 1 keypad",
    ],
    notes: ["Para proyectos de escuela y prototipos", "Garantía de 6 meses"],
  },
  {
    id: "taller",
    name: "Kit Taller",
    tier: "Componentes y piezas",
    price: 3499,
    summary:
      "Todo el Kit Avanzado más las piezas impresas en 3D para montar robots pequeños con esos mismos componentes.",
    contents: [
      "Todo el contenido del Kit Avanzado",
      "Chasis impreso en 3D para robot rodante",
      "Soportes para servo y motor stepper",
      "Ruedas y acoples impresos",
      "Carcasa para la placa y el battery clip",
      "Tornillería y separadores de montaje",
      "Guía de armado de los robots",
    ],
    notes: [
      "Para taller, makerspace o equipo",
      "Garantía de 6 meses",
      "Envío incluido en todo México",
    ],
  },
] as const;

export const KIT_COMPARISON: readonly ComparisonRow[] = [
  {
    feature: "Arduino Leonardo",
    values: ["1", "2", "2"],
  },
  {
    feature: "Jumper cables",
    values: ["40", "80", "80"],
  },
  {
    feature: "Protoboard",
    values: ["1 pequeña", "1 grande", "1 grande"],
  },
  {
    feature: "Sets de LEDs (4 colores)",
    values: ["1", "2", "2"],
  },
  {
    feature: "Buzzer",
    values: ["1", "2", "2"],
  },
  {
    feature: "Potenciómetro y display",
    values: ["1 y 1", "1 y 1", "1 y 1"],
  },
  {
    feature: "Botones",
    values: ["3", "6", "6"],
  },
  {
    feature: "Motor servo",
    values: ["1", "2", "2"],
  },
  {
    feature: "Matriz de LEDs",
    values: ["No incluido", "Incluido", "Incluido"],
  },
  {
    feature: "Módulo DHT",
    values: ["No incluido", "Incluido", "Incluido"],
  },
  {
    feature: "Motor stepper",
    values: ["No incluido", "Incluido", "Incluido"],
  },
  {
    feature: "Battery clip",
    values: ["No incluido", "Incluido", "Incluido"],
  },
  {
    feature: "Anillo de LEDs RGB",
    values: ["No incluido", "Incluido", "Incluido"],
  },
  {
    feature: "Joystick y keypad",
    values: ["No incluido", "Incluido", "Incluido"],
  },
  {
    feature: "Piezas impresas en 3D para robot",
    values: ["No incluido", "No incluido", "Incluido"],
  },
  {
    feature: "Garantía",
    values: ["3 meses", "6 meses", "6 meses"],
  },
] as const;
