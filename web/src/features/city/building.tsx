import type { CSSProperties } from "react";
import type { Project } from "@/lib/catalog";

export type BuildingKind = NonNullable<Project["kind"]>;

function Tree({ x, y }: { x: number; y: number }) {
  return (
    <g transform={`translate(${x} ${y})`}>
      <ellipse className="shade" cx="6" rx="13" ry="5" />
      <path stroke="#76614b" strokeWidth="2" d="M0 0v-19" />
      <ellipse fill="var(--leaf)" cy="-21" rx="9" ry="14" />
      <ellipse fill="var(--bud)" cx="-3" cy="-24" rx="6" ry="10" />
    </g>
  );
}

export function Parcel() {
  return (
    <>
      <path className="road" d="M0 0l-172 -86 172 -86 172 86Z" />
      <path stroke="var(--stripe)" strokeDasharray="8 8" fill="none" d="M0 0l-172 -86 172 -86 172 86Z" />
      <path fill="var(--paving)" d="M0 -12l-148 -74 148 -74 148 74Z" />
      <path fill="var(--lawn)" d="M0 -21l-130 -65 130 -65 130 65Z" />
      <path className="shade" d="M0 -33l-85 -42 60 -44 150 34Z" />
      <Tree x={-107} y={-84} />
      <Tree x={-87} y={-99} />
      <Tree x={109} y={-82} />
      <path fill="var(--paving)" d="M-44 -42l17 -9 18 9 -17 9Z" />
    </>
  );
}

/* Casa unifamiliar / residencial baja con cubierta inclinada a dos aguas */
function HouseVolume({ levels, color }: { levels: number; color: string }) {
  const h = Math.min(Math.max(levels, 2), 3) * 18;
  const w = 96;
  const d = 70;
  const ridge = 24;
  return (
    <g transform="translate(0 -40)" style={{ "--facade": color } as CSSProperties}>
      {/* Fachada frontal izquierda (planta baja con ventanal y puerta + nivel superior) */}
      <g transform="matrix(-1 -.5 0 1 0 0)">
        <rect y={-h} width={w} height={h} fill="var(--front)" />
        {/* Zócalo / acento lateral de piedra o color */}
        <rect x={w - 34} y={-h} width="34" height={h} fill="var(--wall,var(--facade))" />
        {/* Puerta principal y ventanal panorámico en planta baja */}
        <rect x="6" y="-17" width="38" height="17" fill="var(--glass)" />
        <path d="M19 -17v17M32 -17v17" stroke="var(--frame)" strokeWidth="1.5" />
        <rect x="49" y="-16" width="11" height="16" fill="var(--frame)" />
        {/* Nivel superior con balcón residencial */}
        {h >= 36 && (
          <>
            <rect x="8" y={-h + 5} width="46" height="14" fill="var(--glass)" />
            <path d={`M23 ${-h + 5}v14M38 ${-h + 5}v14`} stroke="var(--frame)" strokeWidth="1.4" />
            <rect x="6" y={-h + 15} width="50" height="5" fill="var(--rail)" />
            <rect x="6" y={-h + 15} width="50" height="1.2" fill="var(--frame)" />
            <rect x="10" y={-h + 14} width="12" height="5" fill="var(--leaf)" />
          </>
        )}
      </g>

      {/* Fachada lateral derecha con hastial triangular */}
      <g transform="skewY(-26.565)">
        <rect y={-h} width={d} height={h} fill="var(--side)" />
        <polygon points={`0,${-h} ${d / 2},${-h - ridge} ${d},${-h}`} fill="var(--side)" />
        <rect x="8" y="-16" width="22" height="14" fill="var(--glass)" />
        <rect x="38" y="-16" width="22" height="14" fill="var(--glass)" />
        {h >= 36 && <rect x="18" y={-h + 5} width="34" height="12" fill="var(--glass)" />}
        <rect x="3" y={-h} width={d - 6} height={h} className="shade" opacity="0.1" />
      </g>

      {/* Cubierta inclinada a dos aguas (dos faldones isométricos) */}
      {/* Faldón trasero */}
      <path
        d={`M ${d / 2} ${-h - ridge - d / 4} L ${d} ${-h - d / 2} L ${d - w} ${-h - d / 2 - w / 2} L ${d / 2 - w} ${-h - ridge - d / 4 - w / 2} Z`}
        fill="var(--wall,var(--facade))"
      />
      {/* Faldón frontal */}
      <path
        d={`M 0 ${-h} L ${d / 2} ${-h - ridge - d / 4} L ${d / 2 - w} ${-h - ridge - d / 4 - w / 2} L ${-w} ${-h - w / 2} Z`}
        fill="var(--roof)"
      />
      {/* Cumbrera */}
      <path
        d={`M ${d / 2} ${-h - ridge - d / 4} L ${d / 2 - w} ${-h - ridge - d / 4 - w / 2}`}
        stroke="var(--frame)"
        strokeWidth="2.2"
        fill="none"
      />
    </g>
  );
}

/* Edificio multifamiliar / departamentos con balcones y pérgola en azotea */
function ApartmentVolume({ levels, color }: { levels: number; color: string }) {
  const floors = Math.max(levels, 4);
  const width = 74;
  const depth = 68;
  return (
    <g transform="translate(0 -40)" style={{ "--facade": color } as CSSProperties}>
      <g transform="matrix(-1 -.5 0 1 0 0)">
        {/* Planta baja de ingreso y cocheras */}
        <g transform="translate(0 -20)">
          <rect width={width} height="20" fill="var(--frame)" />
          <rect x="4" y="4" width="22" height="16" fill="var(--side)" />
          <rect x="30" y="4" width="22" height="16" fill="var(--side)" />
          <rect x="56" y="3" width="14" height="17" fill="var(--glass)" />
        </g>
        {/* Pisos de departamentos repetitivos */}
        {Array.from({ length: floors - 1 }, (_, idx) => {
          const i = idx + 1;
          return (
            <g key={i} transform={`translate(0 ${-20 * (i + 1)})`}>
              <rect width={width} height="20" fill="var(--front)" />
              <rect x="3" y="2" width={width - 6} height="17" fill="var(--glass)" />
              <rect x={width - 27} y="2" width="24" height="17" fill="var(--wall,var(--facade))" />
              <path d="M16 2v17M29 2v17M42 2v17" stroke="var(--frame)" strokeWidth="1.5" />
              <rect x="3" y="12" width={width - 30} height="6" fill="var(--rail)" />
              <rect x="3" y="12" width={width - 30} height="1.2" fill="var(--frame)" />
              <rect x={i % 2 ? 6 : 24} y="11" width="13" height="6" fill="var(--leaf)" />
            </g>
          );
        })}
      </g>
      <g transform="skewY(-26.565)">
        <rect y={-floors * 20} width={depth} height={floors * 20} fill="var(--side)" />
        {Array.from({ length: floors }, (_, i) => (
          <g key={i} transform={`translate(0 ${-20 * (i + 1)})`}>
            <rect x="3" y="2" width="22" height="16" fill="var(--glass)" />
            <rect x="13" y="2" width="2" height="16" fill="var(--side)" />
            <rect x="30" y="1" width={depth - 32} height="18" fill="var(--wall,var(--facade))" />
            <rect x="30" y="1" width={depth - 32} height="18" className="shade" />
          </g>
        ))}
      </g>
      {/* Azotea con pérgola y terraza verde */}
      <g transform={`translate(0 ${-floors * 20}) matrix(-1 -.5 1 -.5 0 0)`}>
        <rect width={width} height={depth} fill="var(--roof)" />
        <rect x="5" y="5" width={width - 10} height={depth - 10} fill="var(--front)" />
        <rect x="10" y="10" width="28" height="22" fill="var(--roof)" stroke="var(--frame)" strokeWidth="1.4" />
        <path d="M10 15h28M10 20h28M10 25h28" stroke="var(--frame)" strokeWidth="1.2" />
        <rect x={width - 20} y="10" width="9" height={depth - 20} fill="var(--lawn)" />
      </g>
    </g>
  );
}

/* Local comercial / de recepciones con planta baja acristalada y gran alero */
function CommercialVolume({ levels, color }: { levels: number; color: string }) {
  const floors = Math.min(Math.max(levels, 2), 3);
  const h = floors * 22;
  const w = 104;
  const d = 76;
  return (
    <g transform="translate(0 -40)" style={{ "--facade": color } as CSSProperties}>
      <g transform="matrix(-1 -.5 0 1 0 0)">
        <rect y={-h} width={w} height={h} fill="var(--front)" />
        {/* Gran planta baja comercial acristalada */}
        <rect x="3" y="-23" width={w - 6} height="23" fill="var(--glass)" />
        <path d="M20 -23v23M40 -23v23M60 -23v23M80 -23v23" stroke="var(--frame)" strokeWidth="2" />
        {/* Niveles superiores */}
        {floors > 1 && (
          <>
            <rect x="6" y={-h + 6} width={w - 12} height={h - 34} fill="var(--glass)" />
            <path d={`M28 ${-h + 6}v${h - 34}M52 ${-h + 6}v${h - 34}M76 ${-h + 6}v${h - 34}`} stroke="var(--front)" strokeWidth="3" />
          </>
        )}
        {/* Franja de vegetación colgante bajo alero */}
        <rect x="4" y={-h} width={w - 8} height="4" fill="var(--leaf)" />
      </g>
      <g transform="skewY(-26.565)">
        <rect y={-h} width={d} height={h} fill="var(--side)" />
        <rect x="4" y="-23" width={d - 8} height="23" fill="var(--glass)" />
        <path d="M24 -23v23M48 -23v23" stroke="var(--frame)" strokeWidth="2" />
        {floors > 1 && <rect x="8" y={-h + 7} width={d - 16} height={h - 36} fill="var(--wall,var(--facade))" />}
      </g>
      {/* Gran cubierta en voladizo */}
      <g transform={`translate(0 ${-h - 2}) matrix(-1 -.5 1 -.5 0 0)`}>
        <rect x="-6" y="-6" width={w + 12} height={d + 12} fill="var(--wall,var(--facade))" stroke="var(--frame)" strokeWidth="1.6" />
        <rect x="4" y="4" width={w - 8} height={d - 8} fill="var(--roof)" />
      </g>
    </g>
  );
}

/* Corredor / pabellón urbano abierto (Puente Urbano) */
function UrbanVolume({ color }: { color: string }) {
  const h = 38;
  const w = 112;
  const d = 58;
  return (
    <g transform="translate(0 -40)" style={{ "--facade": color } as CSSProperties}>
      <g transform="matrix(-1 -.5 0 1 0 0)">
        <rect y={-h} width={w} height={h} fill="var(--glass)" />
        <path d={`M0 ${-h}H${w} M0 -19H${w}`} stroke="var(--frame)" strokeWidth="3" />
        <path d="M16 -38v38M38 -38v38M60 -38v38M82 -38v38M100 -38v38" stroke="var(--front)" strokeWidth="2.2" />
        <rect x="0" y="-22" width={w} height="4" fill="var(--wall,var(--facade))" />
      </g>
      <g transform="skewY(-26.565)">
        <rect y={-h} width={d} height={h} fill="var(--side)" />
        <rect x="6" y="-32" width={d - 12} height="28" fill="var(--glass)" />
      </g>
      {/* Pasarela superior / cubierta ligera */}
      <g transform={`translate(0 ${-h}) matrix(-1 -.5 1 -.5 0 0)`}>
        <rect x="-4" y="-4" width={w + 8} height={d + 8} fill="var(--roof)" stroke="var(--frame)" strokeWidth="1.4" />
        <rect x="8" y="8" width={w - 16} height={d - 16} fill="var(--paving)" />
        <rect x="16" y="16" width={w - 32} height="8" fill="var(--wall,var(--facade))" />
      </g>
    </g>
  );
}

export function Building({
  levels,
  color,
  kind = "apartment",
}: {
  levels: number;
  color: string;
  kind?: BuildingKind;
}) {
  if (kind === "house") return <HouseVolume levels={levels} color={color} />;
  if (kind === "commercial") return <CommercialVolume levels={levels} color={color} />;
  if (kind === "urban") return <UrbanVolume color={color} />;
  return <ApartmentVolume levels={levels} color={color} />;
}
