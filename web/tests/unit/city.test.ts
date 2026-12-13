import { expect, test } from "vitest";
import { cityLayout, selectionIndex } from "../../src/features/city/geometry";
import { catalog, nextPlot, type Project } from "../../src/lib/catalog";
import demos from "../fixtures/demos.json";

const rows = catalog.parse(demos);
function grow(count: number) {
  const result: Project[] = rows.slice(0,count);
  while (result.length<count) {
    const id = "example-"+result.length;
    result.push({...rows[0], id, slug:id, plot:nextPlot(result)});
  }
  return result;
}

test.each([0,1,4,5,10,25,50])("encuadre y selección con %i obras", count=>{
  const projects = grow(count);
  const layout = cityLayout(projects);
  expect(selectionIndex(projects,"retirada")).toBe(count ? 0 : -1);
  if (!count) return expect(layout).toBeNull();
  if (!layout) throw Error("Falta el mapa");
  expect(layout.buildings).toHaveLength(count);
  const coords = new Set<string>();
  for (const b of layout.buildings) {
    expect(b.x-172).toBeGreaterThanOrEqual(layout.left);
    expect(b.x+172).toBeLessThanOrEqual(layout.left+layout.width);
    expect(b.y-140-b.levels*20).toBeGreaterThanOrEqual(layout.top);
    expect(b.y).toBeLessThanOrEqual(layout.top+layout.height);
    coords.add([b.x,b.y].join(","));
  }
  expect(coords.size).toBe(count);
});

test("un quinto edificio no mueve las parcelas",()=>{
  const first = cityLayout(grow(4))!;
  const second = cityLayout(grow(5))!;
  for(const b of first.buildings) expect(second.buildings).toContainEqual(b);
  expect(selectionIndex([...rows].reverse(),rows[0].id)).toBe(rows.length-1);
});
