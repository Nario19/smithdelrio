import "server-only";
import { snapshot } from "./panel-store";
import { publishedProjects } from "./catalog";

export function getPublishedProjects() {
  return publishedProjects(snapshot().rows);
}

export function getProjectBySlug(slug: string) {
  return getPublishedProjects().find(project => project.slug === slug);
}
