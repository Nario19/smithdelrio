import type { Project } from "@/lib/catalog";

export function selectionIndex(rows: Project[], id?: string) {
  if (!rows.length) return -1;
  return Math.max(0, rows.findIndex(row => row.id === id));
}

export function cityLayout(rows: Project[]) {
  if (!rows.length) return null;
  const buildings = rows.map((project, index) => {
    const { x, y } = project.plot;
    return { project, index, x: (x-y)*172, y: (x+y)*86,
      levels: Math.min(project.floors, 7) };
  }).sort((a,b) => a.y-b.y);
  const left = Math.min(...buildings.map(b => b.x))-180;
  const right = Math.max(...buildings.map(b => b.x))+180;
  const top = Math.min(...buildings.map(b => b.y-b.levels*20))-170;
  const bottom = buildings[buildings.length-1].y+18;
  return { buildings, left, top, width: right-left, height: bottom-top };
}

export const numberLabel = (n: number) => String(n).padStart(2, "0");
