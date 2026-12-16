import { z } from "zod";

const key = z.string().max(100).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
const label = z.string().trim().min(1);
const asset = z.strictObject({
  src: z.union([
    z.string().regex(/^\/media\/[0-9a-f-]{36}\.webp$/),
    z.string().regex(/^\/media\/images\/PROYECTO\/[0-9]{4}\/[a-z0-9-]+\/[a-z0-9-]+\.(?:avif|webp)$/),
    z.string().regex(/^\/projects\/[a-z0-9-]+\/[a-z0-9-]+\.(?:avif|webp)$/),
  ]),
  alt: label,
  width: z.int().positive(),
  height: z.int().positive(),
});

const project = z.strictObject({
  id: key,
  slug: key,
  title: label,
  text: label,
  year: z.int().min(2000).max(2100).optional(),
  kind: z.enum(["house", "apartment", "commercial", "urban"]).optional(),
  floors: z.int().positive(),
  color: z.string().regex(/^#[0-9a-f]{6}$/i),
  plot: z.strictObject({ x: z.int(), y: z.int() }),
  status: z.enum(["draft", "demo", "published"]),
  assets: z.array(asset),
}).refine(p => p.status !== "published" || p.assets.length > 0, {
  path: ["assets"], message: "Una obra pública requiere al menos una imagen.",
});

export type Project = z.infer<typeof project>;
type Plot = Project["plot"];
const plotKey = ({ x, y }: Plot) => `${x},${y}`;

export const catalog = z.array(project).superRefine((rows, ctx) => {
  for (const field of ["id", "slug", "plot"] as const) {
    const seen = new Set<string>();
    rows.forEach((row, index) => {
      const value = field === "plot" ? plotKey(row.plot) : row[field];
      if (seen.has(value)) {
        ctx.addIssue({ code: "custom", path: [index, field], message: `${field} duplicado: ${value}` });
      }
      seen.add(value);
    });
  }
});

export function publishedProjects(data: unknown) {
  return catalog.parse(data).filter(p => p.status === "published");
}

// Explora el borde de cada cuadrado sin recalcular parcelas existentes.
export function nextPlot(rows: readonly Pick<Project, "plot">[]): Plot {
  const used = new Set(rows.map(row => plotKey(row.plot)));
  for (let edge = 0; ; edge++) {
    for (let i = 0; i <= edge; i++) {
      for (const plot of [{ x: edge, y: i }, { x: i, y: edge }]) {
        if (!used.has(plotKey(plot))) return plot;
      }
    }
  }
}
