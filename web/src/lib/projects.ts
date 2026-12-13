import "server-only";
import data from "@/data/projects.json";
import { publishedProjects } from "./catalog";

export function getPublishedProjects() {
  return publishedProjects(data);
}

export function getProjectBySlug(slug: string) {
  return getPublishedProjects().find(project => project.slug === slug);
}
