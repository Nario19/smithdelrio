import { BoxGeometry, Color, EdgesGeometry, Float32BufferAttribute, IcosahedronGeometry, type BufferGeometry } from "three";
import { mergeGeometries } from "three/examples/jsm/utils/BufferGeometryUtils.js";

const ivory = "#f6f0e8", brick = "#ce8060", frame = "#343338", glass = "#516068";
export const storey = 2;

// Coordinates are artistic proportions. The front elevation faces positive Z.
export function buildLevel(level: number) {
  const parts: BufferGeometry[] = [];
  const outlines: BufferGeometry[] = [];
  function add(shape:BufferGeometry, tint:string, x:number,y:number,z:number, outline:boolean) {
    shape.translate(x,y,z);
    const color = new Color(tint);
    const colors = new Float32Array(shape.attributes.position.count*3);
    for(let i=0;i<colors.length;i+=3) color.toArray(colors,i);
    shape.setAttribute("color",new Float32BufferAttribute(colors,3));
    parts.push(shape);
    if(outline) outlines.push(new EdgesGeometry(shape));
  }
  function box(x:number,y:number,z:number,w:number,h:number,d:number,color:string, outline=true) {
    const base = new BoxGeometry(w,h,d);
    add(base.toNonIndexed(),color,x,y,z,outline);
    base.dispose();
  }
  function shrub(x:number,y:number,z:number,r:number) {
    for(let i=0;i<13;i++) {
      const t = i*2.4;
      add(new IcosahedronGeometry(r*(.48+.13*Math.sin(i))),["#637345","#879556","#435636"][i%3],
        x+r*.55*Math.cos(t),y+r*(i%4)*.24,z+r*.49*Math.sin(t),false);
    }
  }
  function panes(x:number,y:number,z:number,w:number,h:number) {
    box(x,y,z,w,h,.08,glass);
    for(let j=0;j<5;j++) box(x-w/2+j*w/4,y,z+.06,.05,h,.06,frame,false);
    box(x,y+h/2-.08,z+.06,w,.13,.07,"#775844",false);
  }
  if(level===0) {
    box(0,-.17,0,10,.34,10,"#ddd6cb");
    box(0,-.02,0,9.74,.1,9.74,ivory);
    for(const x of [-4.22,4.22]) {
      box(x,.65,3.5,.1,1.35,.1,"#765637");
      shrub(x,1.54,3.5,.67);
    }
  }

  box(0,1,-.45,7.7,1.98,6.8,ivory);
  box(2.73,1,2.94,2.26,2,1.08,ivory);
  box(-1.13,1,2.92,5.48,2,.17,"#a79a88");
  // Courtyard and exposed brick side with recessed vertical windows.
  for(const side of [-1,1]) {
    for(let n=0;n<3;n++) {
      box(side*3.86,.98,-2.88+1.98*n,.05,1.82,1.8,brick);
      for(let j=0;j<13;j++) box(side*3.89,.14+.14*j,-2.88+1.98*n,.01,.012,1.8,"#e6ac88",false);
    }
    box(side*3.9,1,1.18,.04,1.78,1.26,glass);
    for(const z of [1.86,2.55]) box(side*3.89,1,z,.045,1.48,.35,frame);
  }

  if(level===0) {
    box(-1.06,1,3.2,5.7,2,.35,"#daad89");
    for(const [x,w] of [[-3.23,1.03],[.17,2.51],[2.58,1.5]]) {
      box(x,.95,3.51,w,1.9,.07,frame);
      for(let i=1;i<13;i++) box(x,i*.14,3.56,w,.014,.015,"#545458",false);
    }
  } else {
    const accent = level!==3;
    const low = level===1 || level===4;
    const high = level===2 || level===5;
    box(-1.15,.05,3.36,5.7,.13,1.41,ivory);
    box(-2.99,1,3.48,1.78,1.98,.82,accent?"#d47563":ivory);
    box(-3.95,1,3.39,.12,2,1.23,accent?frame:ivory);
    box(1.65,1,3.42,.14,2,1.24,accent?frame:ivory);
    if(low) box(-1.15,.08,3.55,5.76,.17,1.19,frame);
    if(high) box(-1.15,1.92,3.55,5.76,.17,1.19,frame);
    panes(-.24,1,3.04,3.61,1.85);
    box(-.82,1,3.44,.15,2,.8,ivory);
    for(const x of [-1.93,-.82,.37,1.53]) box(x,.51,4,.036,.85,.038,frame,false);
    for(const y of [.23,.82,.91]) box(-.19,y,4,3.56,.04,.05,frame);
    for(const x of [-1.47,level%2 ? .94 : -.38]) {
      box(x,.26,3.66,.55,.32,.45,"#cda88b",false);
      shrub(x,.58,3.66,.31);
    }
    if(level===5) {
      box(0,2,-.32,7.82,.14,7.23,ivory);
      for(const x of [-3.82,3.82]) box(x,2.2,-.36,.12,.42,7.2,ivory);
      box(0,2.2,-3.91,7.74,.42,.1,ivory);
      box(.75,2.45,-1.82,2.8,.84,2,"#e6ded3");
      for(let i=0;i<7;i++) box(.2+i*.55,2.42,1.84,.075,.09,2.76,frame);
    }
  }
  const solid=mergeGeometries(parts);
  const lines=mergeGeometries(outlines);
  for(const geometry of [...parts,...outlines]) geometry.dispose();
  return {solid,lines};
}
