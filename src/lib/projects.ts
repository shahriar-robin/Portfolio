/**
 * Project collection helpers, so ordering and "next project" logic live in
 * one place.
 */
import { getCollection, type CollectionEntry } from 'astro:content';

export type Project = CollectionEntry<'projects'>;

/** All projects in display order. */
export async function getProjects(): Promise<Project[]> {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

/** The project after `current`, wrapping round to the first. */
export function getNextProject(projects: Project[], current: Project): Project {
  const i = projects.findIndex((p) => p.id === current.id);
  return projects[(i + 1) % projects.length];
}
