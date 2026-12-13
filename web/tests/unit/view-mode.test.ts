import { expect, test } from "vitest";
import { viewMode, viewLabels } from "../../src/lib/view-mode";

test("conserva los tres modos del MVP en orden", () => {
  expect(viewMode.options.map(mode => viewLabels[mode])).toEqual(["Plano", "Maqueta", "Materiales"]);
  expect(viewMode.safeParse("unknown").success).toBe(false);
});
