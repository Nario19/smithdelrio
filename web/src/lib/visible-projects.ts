import { repositoryOnly } from "./site-mode";
import "server-only";
import { getPublishedProjects } from "./projects";
import { catalog } from "./catalog";
import demos from "../../tests/fixtures/demos.json";

export function visibleProjects() {
  if (repositoryOnly()) return catalog.parse(demos).filter(p => p.status === "demo");
  const published = getPublishedProjects();
  if (process.env.NODE_ENV !== "development" || published.length) return published;
  return catalog.parse(demos).filter(p => p.status === "demo");
}
