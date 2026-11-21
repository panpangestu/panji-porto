import type {
  DesignCategory,
  DesignWorkItem,
  DisciplineTrack,
  ProjectItem,
  SkillGroup,
} from '../data/cvData';

export function filterProjectsByTrack(
  projects: ProjectItem[],
  track: DisciplineTrack
): ProjectItem[] {
  if (track === 'all') {
    return projects;
  }
  return projects.filter((project) => {
    if (project.track === 'hybrid') {
      return true;
    }
    return project.track === track;
  });
}

export function filterSkillsByTrack(
  skills: SkillGroup[],
  track: DisciplineTrack
): SkillGroup[] {
  if (track === 'all') {
    return skills;
  }
  return skills.filter((skill) => skill.track === track);
}

export function filterDesignWorksByCategory(
  works: DesignWorkItem[],
  category: DesignCategory
): DesignWorkItem[] {
  if (category === 'all') {
    return works;
  }
  return works.filter((work) => work.category === category);
}

export function getTrackCounts(projects: ProjectItem[]): Record<DisciplineTrack, number> {
  return {
    all: projects.length,
    rnd: projects.filter((p) => p.track === 'rnd' || p.track === 'hybrid').length,
    tech: projects.filter((p) => p.track === 'tech' || p.track === 'hybrid').length,
  };
}

export function matchesProjectQuery(project: ProjectItem, rawQuery: string): boolean {
  const query = rawQuery.trim().toLowerCase();
  if (!query) {
    return true;
  }
  const haystack = [
    project.title,
    project.subtitle,
    project.organization,
    project.categoryLabel,
    project.summary,
    ...project.highlights,
    ...project.methodologyOrStack,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(query);
}
