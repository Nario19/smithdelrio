import type { CSSProperties } from "react";

function Tree({x,y}:{x:number;y:number}) {
  return <g transform={`translate(${x} ${y})`}>
    <ellipse className="shade" cx="6" rx="13" ry="5"/>
    <path stroke="#76614b" strokeWidth="2" d="M0 0v-19"/>
    <ellipse fill="var(--leaf)" cy="-21" rx="9" ry="14"/>
    <ellipse fill="var(--bud)" cx="-3" cy="-24" rx="6" ry="10"/>
  </g>;
}

export function Parcel() {
  return <>
    <path className="road" d="M0 0l-172 -86 172 -86 172 86Z"/>
    <path stroke="var(--stripe)" strokeDasharray="8 8" fill="none" d="M0 0l-172 -86 172 -86 172 86Z"/>
    <path fill="var(--paving)" d="M0 -12l-148 -74 148 -74 148 74Z"/>
    <path fill="var(--lawn)" d="M0 -21l-130 -65 130 -65 130 65Z"/>
    <path className="shade" d="M0 -33l-85 -42 60 -44 150 34Z"/>
    <Tree x={-107} y={-84}/><Tree x={-87} y={-99}/><Tree x={109} y={-82}/>
    <path fill="var(--paving)" d="M-44 -42l17 -9 18 9 -17 9Z"/>
  </>;
}

export function Building({levels,color}:{levels:number;color:string}) {
  const width = levels < 4 ? 94 : 74;
  const depth = levels < 4 ? 64 : 69;
  return <g transform="translate(0 -40)" style={{"--facade":color} as CSSProperties}>
    <g transform="matrix(-1 -.5 0 1 0 0)">
      {Array.from({length:levels},(_,i)=>
        <g key={i} transform={`translate(0 ${-20*(i+1)})`}>
          <rect width={width} height="20" fill="var(--front)"/>
          <rect x="3" y="2" width={width-6} height="17" fill="var(--glass)"/>
          <rect x={width-29} y="2" width="26" height="17" fill="var(--wall,var(--facade))"/>
          <path d="M16 2v17M29 2v17M42 2v17" stroke="var(--frame)" strokeWidth="1.5"/>
          {i>0 && <>
            <rect x="3" y="12" width={width-32} height="6" fill="var(--rail)"/>
            <rect x="3" y="12" width={width-32} height="1" fill="var(--frame)"/>
            <rect x={i%2 ? 6 : 24} y="11" width="13" height="6" fill="var(--leaf)"/>
          </>}
        </g>)}
    </g>
    <g transform="skewY(-26.565)">
      <rect y={-levels*20} width={depth} height={levels*20} fill="var(--side)"/>
      {Array.from({length:levels},(_,i)=>
        <g key={i} transform={`translate(0 ${-20*(i+1)})`}>
          <rect x="3" y="2" width="22" height="16" fill="var(--glass)"/>
          <rect x="13" y="2" width="2" height="16" fill="var(--side)"/>
          <rect x="30" y="1" width={depth-32} height="18" fill="var(--wall,var(--facade))"/>
          <rect x="30" y="1" width={depth-32} height="18" className="shade"/>
        </g>)}
    </g>
    <g transform={`translate(0 ${-levels*20}) matrix(-1 -.5 1 -.5 0 0)`}>
      <rect width={width} height={depth} fill="var(--roof)"/>
      <rect x="6" y="6" width={width-12} height={depth-12} fill="var(--front)"/>
      <rect x="11" y="11" width="25" height="21" fill="var(--roof)"/>
      <rect x={width-21} y="11" width="9" height={depth-23} fill="var(--lawn)"/>
    </g>
  </g>;
}
