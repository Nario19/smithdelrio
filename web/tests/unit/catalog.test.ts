import { expect, test } from "vitest";
import { existsSync } from "node:fs";
import projects from "../../src/data/projects.json";
import demos from "../fixtures/demos.json";
import { catalog, nextPlot, publishedProjects } from "../../src/lib/catalog";

const rows = [0, 1].map(x => ({ plot: { x, y: 0 } })).concat(demos);
const photo = { src: "/projects/casa/fachada.webp", width: 900, height: 700, alt: "Fachada sobre el patio" };
const live = { ...demos[0], status: "published", assets: [photo] };

test("los recursos de producción existen y el catálogo real no contiene ejemplos", () => {
  for (const p of catalog.parse(projects)) {
    expect(p.status).not.toBe("demo");
    for (const asset of p.assets) expect(existsSync("public" + asset.src)).toBe(true);
  }
});

test("solo entrega obras publicadas", () => {
  expect(publishedProjects([])).toEqual([]);
  expect(publishedProjects([live, demos[1], { ...live, id: "draft-one", slug: "draft-one", plot: { x: 0, y: 0 }, status: "draft" }])).toEqual([live]);
});

test.each(["id", "slug", "plot"] as const)("rechaza %s repetido", field => {
  expect(catalog.safeParse([live, { ...demos[1], [field]: live[field] }]).success).toBe(false);
});

test.each([
  { floors: 0 }, { floors: 1.5 }, { title: " " }, { status: "hidden" },
  { assets: [] }, { color: "red" }, { plot: { x: 0.5, y: 0 } },
  { assets: [{ ...photo, src: "/projects/../privado.webp" }] },
  { assets: [{ ...photo, alt: "" }] }, { slug: "../ruta" },
])("rechaza datos inválidos %j", change => {
  expect(catalog.safeParse([{ ...live, ...change }]).success).toBe(false);
});

test("mantiene las parcelas iniciales al agregar hasta 50 edificios", () => {
  const plots = rows.map(({ plot }) => ({ plot }));
  const original = structuredClone(plots);
  expect(nextPlot([])).toEqual({ x: 0, y: 0 });
  while (plots.length < 50) {
    const plot = nextPlot(plots);
    expect(plot).toEqual(nextPlot([...plots].reverse()));
    expect(plots).not.toContainEqual({ plot });
    plots.push({ plot });
  }
  expect(plots.slice(0, original.length)).toEqual(original);
});
