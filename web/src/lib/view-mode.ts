import { z } from "zod";

export const viewMode = z.enum(["plan", "white", "materials"]);
export const viewLabels: Record<z.infer<typeof viewMode>, string> = {
  plan: "Plano",
  white: "Maqueta",
  materials: "Materiales",
};
