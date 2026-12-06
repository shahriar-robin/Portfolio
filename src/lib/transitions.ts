/**
 * Static view-transition names for a project's case-study hero and the
 * "Next project" link. Home-page cards get the same names just in time
 * (ViewTransitionNames.astro), so only the clicked card morphs (INST.md §6.4).
 * Names must be unique per page, hence one per part. The shared class
 * (project-card / -tile / -title) lets transitions.css style each part.
 */
export type ProjectPart = 'card' | 'tile' | 'title';

export const projectTransition = (slug: string, part: ProjectPart): string =>
  `view-transition-name: project-${slug}-${part}; view-transition-class: project-${part}`;
