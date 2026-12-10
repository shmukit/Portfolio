import { Project } from '../types/project';
import { applyIdrcDisplay } from './idrcDisplay';
import { FLAGSHIP_IDS, FLAGSHIP_TITLES, getWorkTagsForProject } from './workTags';

export function displayRole(role: string | undefined): string | undefined {
  if (role === 'Consulant') return 'Consultant';
  if (role === 'Consultant X Co-PI') return 'Consultant & Co-PI';
  return role;
}

export function pinFlagshipProjects(projects: Project[]): Project[] {
  const byId = new Map(projects.map((project) => [project.id, project]));
  const byTitle = new Map(projects.map((project) => [project.title, project]));
  const pinned = [
    ...FLAGSHIP_IDS.map((id) => byId.get(id)),
    ...FLAGSHIP_TITLES.map((title) => byTitle.get(title)),
  ].filter((project): project is Project => Boolean(project));

  const uniquePinned: Project[] = [];
  const pinnedIds = new Set<string>();
  for (const project of pinned) {
    if (pinnedIds.has(project.id)) continue;
    pinnedIds.add(project.id);
    uniquePinned.push(project);
  }

  const rest = projects.filter((project) => !pinnedIds.has(project.id));
  return [...uniquePinned, ...rest];
}

export function decorateProjects(projects: Project[]): Project[] {
  const withDisplay = projects.map((project) => {
    const withRole = {
      ...project,
      role: displayRole(project.role) ?? project.role,
    };
    const withIdrc = applyIdrcDisplay(withRole);
    return {
      ...withIdrc,
      workTags: getWorkTagsForProject(withIdrc),
    };
  });
  return pinFlagshipProjects(withDisplay);
}
