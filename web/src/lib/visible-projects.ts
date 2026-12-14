import "server-only";
import { repositoryOnly } from "./site-mode";
import { getPublishedProjects } from "./projects";
import { publishedProjects } from "./catalog";
import seed from "@/data/projects.json";

export function visibleProjects() {
  if (repositoryOnly()) return publishedProjects(seed);
  return getPublishedProjects();
}
