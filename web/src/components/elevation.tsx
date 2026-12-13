export function Elevation({ floors = 6, color = "none" }: { floors?: number; color?: string }) {
  const height = floors * 48;
  return (
    <svg className="elevation" role="img" aria-label={`Alzado conceptual de ${floors} niveles`}
      viewBox="0 0 400 360" fill="none" stroke="currentColor" strokeWidth=".85">
      <path d="M32 326H368 M75 20V340 M270 20V340 M320 20V340" opacity=".35" strokeDasharray="4 4"/>
      <g transform={`translate(75 ${326-height})`}>
        <path d="M-31 0H215 M-24 -8V296 M-29 5L-19 -5 M-29 293L-19 283" opacity=".6"/>
        {Array.from({ length: floors }, (_, i) => (
          <g key={i} transform={`translate(0 ${48*i})`}>
            <path d="M-28 4L-20 -4 M0 0H195V48H0Z M195 0H245V48H195 M204 5H236V43H204Z"/>
            <rect x="4" y="3" width="60" height="42" fill={color}/>
            <path d="M69 3H185V45H69Z M95 3V45 M103 3V45 M144 3V45 M148 3V45"/>
            {i < floors-1 && <path d="M62 30H192V46H62Z M62 33H192 M84 33V46 M126 33V46 M166 33V46"/>}
          </g>
        ))}
        {floors===6 && <path strokeWidth="4" d="M0 0H195V96H0Z M0 144H195V240H0Z"/>}
      </g>
      <path d="M72 343H323 M71 347L79 339 M316 347L324 339" />
    </svg>
  );
}
