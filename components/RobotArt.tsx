import type { RobotBuild } from "@/data/robots";

/** Ilustraciones de los armados del Kit Taller. Son SVG propios y no fotos de
 *  los repositorios de modelos: la licencia de un modelo cubre el STL, no
 *  siempre sus renders, y este es un sitio comercial. Cuando se impriman los
 *  kits reales, estas piezas se sustituyen por fotografía nuestra. */

const stroke = {
  stroke: "currentColor",
  strokeWidth: 3,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  fill: "none",
};

const ART: Record<RobotBuild["art"], React.ReactNode> = {
  arm: (
    <>
      <path d="M26 96h44l-6-18h-32z" {...stroke} />
      <path d="M48 78V56l30-20 22 26" {...stroke} />
      <path d="M100 62l14-22" {...stroke} />
      <path d="M114 40l-9-5M114 40l3 10" {...stroke} />
      <circle cx="48" cy="78" r="5" fill="currentColor" />
      <circle cx="78" cy="36" r="5" fill="currentColor" />
      <circle cx="100" cy="62" r="5" fill="currentColor" />
    </>
  ),
  pantilt: (
    <>
      <path d="M34 96h72" {...stroke} />
      <rect x="52" y="66" width="36" height="30" rx="5" {...stroke} />
      <path d="M70 66V50" {...stroke} />
      <rect x="48" y="24" width="44" height="26" rx="6" {...stroke} />
      <path d="M92 37h18" {...stroke} />
      <circle cx="70" cy="50" r="4.5" fill="currentColor" />
      <circle cx="112" cy="37" r="5" fill="currentColor" />
    </>
  ),
  rover: (
    <>
      <rect x="24" y="46" width="92" height="30" rx="8" {...stroke} />
      <path d="M44 46V34h24v12" {...stroke} />
      <circle cx="46" cy="86" r="13" {...stroke} />
      <circle cx="98" cy="86" r="13" {...stroke} />
      <circle cx="46" cy="86" r="3.5" fill="currentColor" />
      <circle cx="98" cy="86" r="3.5" fill="currentColor" />
      <path d="M116 58h14" {...stroke} />
      <circle cx="103" cy="61" r="3.5" fill="currentColor" />
    </>
  ),
  stepper: (
    <>
      <path d="M28 100h84" {...stroke} />
      <rect x="40" y="60" width="40" height="40" rx="6" {...stroke} />
      <circle cx="60" cy="80" r="11" {...stroke} />
      <path d="M60 80l8-9" {...stroke} />
      <rect x="86" y="34" width="34" height="34" rx="5" {...stroke} />
      <g fill="currentColor">
        <circle cx="95" cy="43" r="2.6" />
        <circle cx="103" cy="43" r="2.6" />
        <circle cx="111" cy="43" r="2.6" />
        <circle cx="95" cy="51" r="2.6" />
        <circle cx="103" cy="51" r="2.6" />
        <circle cx="111" cy="51" r="2.6" />
        <circle cx="95" cy="59" r="2.6" />
        <circle cx="103" cy="59" r="2.6" />
        <circle cx="111" cy="59" r="2.6" />
      </g>
      <path d="M103 68v6H80" {...stroke} />
    </>
  ),
};

export default function RobotArt({ art }: { art: RobotBuild["art"] }) {
  return (
    <div className="robot-art" aria-hidden>
      <svg viewBox="0 0 140 120" width="100%" height="100%">
        {ART[art]}
      </svg>
    </div>
  );
}
