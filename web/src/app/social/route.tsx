import { ImageResponse } from "next/og";

export const dynamic = "force-static";

export function GET() {
  return new ImageResponse(
    <div style={{background:"#f6eee6",color:"#191815",width:"100%",height:"100%",display:"flex",flexDirection:"column",padding:72,justifyContent:"space-between"}}>
      <div style={{display:"flex",fontSize:32,letterSpacing:10}}>SMITHDELRIO</div>
      <div style={{display:"flex",fontSize:104,letterSpacing:-6,lineHeight:1,flexDirection:"column"}}>
        <div>Cada metro</div>
        <div style={{display:"flex"}}>tiene propósito<span style={{color:"#b64c28"}}>.</span></div>
      </div>
      <div style={{display:"flex",justifyContent:"space-between",fontSize:29,borderTop:"2px solid #b64c28",paddingTop:24}}>
        <div>Arquitectura y estructuras</div>
        <div>Huancayo · Chachapoyas</div>
      </div>
    </div>,{width:1200,height:630}
  );
}
