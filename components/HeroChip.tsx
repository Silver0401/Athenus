/** Pieza decorativa del hero: una placa con su microcontrolador al centro,
 *  pistas por las que corre un pulso y LEDs que parpadean desfasados.
 *
 *  Todo es SVG + CSS (clases en `globals.css`), sin JS ni librerías: no cuesta
 *  bundle y sigue animando aunque el componente se renderice en el servidor.
 *  Se marca `aria-hidden` porque no comunica nada que el texto no diga ya.
 */
export default function HeroChip() {
  return (
    <div className="chip-stage" aria-hidden>
      <div className="chip-glow" />
      <svg className="chip-svg" viewBox="0 0 320 320" fill="none">
        <defs>
          <linearGradient id="chipBody" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#0f3438" />
            <stop offset="100%" stopColor="#072226" />
          </linearGradient>
          <linearGradient id="pulse" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#00c2ca" stopOpacity="0" />
            <stop offset="50%" stopColor="#7fe3e7" />
            <stop offset="100%" stopColor="#00c2ca" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Placa */}
        <rect
          x="18"
          y="18"
          width="284"
          height="284"
          rx="26"
          fill="url(#chipBody)"
          stroke="rgba(0,194,202,0.3)"
          strokeWidth="1.5"
        />

        {/* Pistas del PCB. El mismo trazo se dibuja dos veces: la base tenue y
            encima el pulso, que es un guion que recorre el path. */}
        <g
          className="chip-traces"
          stroke="rgba(0,194,202,0.22)"
          strokeWidth="2"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M44 78h48v-26h64" />
          <path d="M44 160h40v46h56" />
          <path d="M276 96h-44v-38h-52" />
          <path d="M276 214h-52v34h-58" />
          <path d="M160 44v34" />
          <path d="M160 276v-32" />
        </g>
        <g
          className="chip-pulses"
          stroke="url(#pulse)"
          strokeWidth="2.4"
          strokeLinecap="round"
          fill="none"
        >
          <path d="M44 78h48v-26h64" style={{ animationDelay: "0s" }} />
          <path d="M44 160h40v46h56" style={{ animationDelay: "0.9s" }} />
          <path d="M276 96h-44v-38h-52" style={{ animationDelay: "0.45s" }} />
          <path d="M276 214h-52v34h-58" style={{ animationDelay: "1.4s" }} />
          <path d="M160 44v34" style={{ animationDelay: "1.9s" }} />
          <path d="M160 276v-32" style={{ animationDelay: "2.4s" }} />
        </g>

        {/* Patitas del encapsulado */}
        <g
          stroke="#9db9bd"
          strokeWidth="4.5"
          strokeLinecap="round"
          opacity="0.55"
        >
          <path d="M126 104v-14M148 104v-14M172 104v-14M194 104v-14" />
          <path d="M126 216v14M148 216v14M172 216v14M194 216v14" />
          <path d="M104 126h-14M104 148h-14M104 172h-14M104 194h-14" />
          <path d="M216 126h14M216 148h14M216 172h14M216 194h14" />
        </g>

        {/* Encapsulado */}
        <rect
          x="104"
          y="104"
          width="112"
          height="112"
          rx="16"
          fill="#0a2a2e"
          stroke="rgba(0,194,202,0.55)"
          strokeWidth="2"
        />
        <circle cx="124" cy="124" r="5" fill="#00c2ca" opacity="0.5" />
        <text
          x="160"
          y="158"
          textAnchor="middle"
          fill="#7fe3e7"
          fontSize="19"
          fontWeight="600"
          letterSpacing="3"
        >
          ATHENUS
        </text>
        <text
          x="160"
          y="180"
          textAnchor="middle"
          fill="#6b8a8e"
          fontSize="12"
          letterSpacing="2.5"
        >
          ATH-32
        </text>

        {/* Anillo que barre el chip */}
        <g className="chip-scan">
          <circle
            cx="160"
            cy="160"
            r="118"
            stroke="rgba(0,194,202,0.35)"
            strokeWidth="1.5"
            strokeDasharray="8 26"
            fill="none"
          />
        </g>

        {/* LEDs de la placa, parpadeando desfasados */}
        <g className="chip-leds">
          <circle
            cx="44"
            cy="44"
            r="6"
            fill="#00c2ca"
            style={{ animationDelay: "0s" }}
          />
          <circle
            cx="276"
            cy="44"
            r="6"
            fill="#7fe3e7"
            style={{ animationDelay: "0.6s" }}
          />
          <circle
            cx="44"
            cy="276"
            r="6"
            fill="#7fe3e7"
            style={{ animationDelay: "1.2s" }}
          />
          <circle
            cx="276"
            cy="276"
            r="6"
            fill="#00c2ca"
            style={{ animationDelay: "1.8s" }}
          />
        </g>
      </svg>
    </div>
  );
}
