/** Marca de Athenus: un chip visto desde arriba, con la "A" trazada en las
 *  pistas del encapsulado. Es SVG puro y hereda `currentColor`, así que sirve
 *  igual en la nav, en el footer o en un favicon. */
export default function ChipLogo({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      fill="none"
      role="img"
      aria-label="Athenus"
    >
      {/* Patitas del encapsulado, tres por lado. */}
      <g
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.75"
      >
        <path d="M11 2v3M16 2v3M21 2v3M11 27v3M16 27v3M21 27v3" />
        <path d="M2 11h3M2 16h3M2 21h3M27 11h3M27 16h3M27 21h3" />
      </g>
      {/* Cuerpo. */}
      <rect
        x="5"
        y="5"
        width="22"
        height="22"
        rx="5"
        stroke="currentColor"
        strokeWidth="1.8"
      />
      {/* La "A" como pista de circuito, con su vía en el vértice. */}
      <path
        d="M11.5 21.5 16 10.5l4.5 11"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M13.4 18h5.2"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
      />
      <circle cx="16" cy="10.5" r="1.5" fill="currentColor" />
    </svg>
  );
}
