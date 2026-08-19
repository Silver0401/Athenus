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
      "Lo mínimo para encender tu primer LED y no quedarte a media práctica: placa, protoboard y los pasivos que siempre faltan.",
    contents: [
      "Placa compatible Arduino UNO R3",
      "Protoboard de 830 puntos",
      "65 jumpers macho-macho",
      "Resistencias surtidas (1/4 W)",
      "LEDs, botones y potenciómetro",
      "Cable USB y guía de 10 prácticas",
    ],
    notes: ["Ideal para empezar de cero", "Garantía de 3 meses"],
  },
  {
    id: "avanzado",
    name: "Kit Avanzado",
    tier: "Componentes mayores",
    price: 1899,
    recommended: true,
    summary:
      "El salto de la práctica al proyecto: sensores, actuadores y comunicación para que la placa deje de vivir en la protoboard.",
    contents: [
      "Todo el Kit Esencial",
      "Sensores: ultrasónico, DHT11, PIR, LDR",
      "Servomotor y motor DC con driver L298N",
      "Módulos Bluetooth HC-05 y RTC",
      "Pantalla LCD 16x2 con I2C",
      "Fuente de 9 V y organizador rígido",
    ],
    notes: ["Para proyectos de escuela y prototipos", "Garantía de 6 meses"],
  },
  {
    id: "taller",
    name: "Kit Taller",
    tier: "Componentes y piezas",
    price: 3499,
    summary:
      "Componentes más la parte mecánica y las herramientas: para armar el proyecto completo, no sólo el circuito.",
    contents: [
      "Todo el Kit Avanzado",
      "Piezas mecánicas: chasis, ruedas y acrílicos",
      "Herrajes, tornillería y separadores",
      "Cautín, soldadura y desoldador",
      "Multímetro digital y pinzas de corte",
      "ESP32 con WiFi para proyectos IoT",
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
    feature: "Placa de desarrollo",
    values: ["UNO R3", "UNO R3", "UNO R3 + ESP32"],
  },
  {
    feature: "Protoboard, jumpers y pasivos",
    values: ["Incluido", "Incluido", "Incluido"],
  },
  {
    feature: "Sensores",
    values: ["No incluido", "4 sensores", "4 sensores"],
  },
  {
    feature: "Actuadores y drivers",
    values: ["No incluido", "Servo + motor DC", "Servo + motor DC"],
  },
  {
    feature: "Módulos de comunicación",
    values: ["No incluido", "Bluetooth + RTC", "Bluetooth + RTC + WiFi"],
  },
  {
    feature: "Pantalla",
    values: ["No incluido", "LCD 16x2 I2C", "LCD 16x2 I2C"],
  },
  {
    feature: "Piezas mecánicas y herrajes",
    values: ["No incluido", "No incluido", "Incluido"],
  },
  {
    feature: "Herramienta (cautín y multímetro)",
    values: ["No incluido", "No incluido", "Incluido"],
  },
  {
    feature: "Guía de prácticas",
    values: ["10 prácticas", "25 prácticas", "40 prácticas"],
  },
  {
    feature: "Garantía",
    values: ["3 meses", "6 meses", "6 meses"],
  },
] as const;
