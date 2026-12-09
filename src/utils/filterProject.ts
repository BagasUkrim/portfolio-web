import type {
  ProjectItem,
  ProjectRole,
  ProjectRoleFilter,
} from '../types/portofolio.ts';

export interface ProjectFilterOptions {
  role?: ProjectRoleFilter;
  includeDrafts?: boolean;
  searchQuery?: string;
}

const ALL_PROJECT_ROLES: ProjectRole[] = [
  'Frontend',
  'AI Integration',
  'Data & Modeling',
];

/**
 * Mengurutkan proyek dengan prioritas: featured terlebih dahulu,
 * lalu status 'final' sebelum 'draft'.
 */
export function sortProjects(projects: ProjectItem[]): ProjectItem[] {
  return [...projects].sort((a, b) => {
    const featuredDiff = Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    if (featuredDiff !== 0) return featuredDiff;

    if (a.status !== b.status) {
      return a.status === 'final' ? -1 : 1;
    }

    return 0;
  });
}

/**
 * Menyaring daftar proyek berdasarkan kategori peran, status draft/final,
 * serta kata kunci pencarian (judul, subjudul, atau tech stack).
 */
export function filterProjects(
  projects: ProjectItem[],
  options: ProjectFilterOptions = {}
): ProjectItem[] {
  const {
    role = 'All',
    includeDrafts = true,
    searchQuery = '',
  } = options;

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filtered = projects.filter((project) => {
    if (!includeDrafts && project.status === 'draft') {
      return false;
    }

    if (role !== 'All' && !project.roles.includes(role)) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchableText = [
        project.title,
        project.subtitle,
        project.problem,
        project.solution,
        ...project.techStack,
      ]
        .join(' ')
        .toLowerCase();

      if (!searchableText.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  return sortProjects(filtered);
}

/**
 * Menghitung jumlah proyek per kategori filter untuk ditampilkan pada tombol tab/badge.
 */
export function getProjectRoleCounts(
  projects: ProjectItem[],
  includeDrafts = true
): Record<ProjectRoleFilter, number> {
  const visibleProjects = includeDrafts
    ? projects
    : projects.filter((project) => project.status === 'final');

  const counts: Record<ProjectRoleFilter, number> = {
    All: visibleProjects.length,
    Frontend: 0,
    'AI Integration': 0,
    'Data & Modeling': 0,
  };

  for (const project of visibleProjects) {
    for (const role of ALL_PROJECT_ROLES) {
      if (project.roles.includes(role)) {
        counts[role] += 1;
      }
    }
  }

  return counts;
}

/**
 * Mencari satu studi kasus proyek berdasarkan slug URL atau ID.
 */
export function findProjectBySlug(
  projects: ProjectItem[],
  slugOrId: string
): ProjectItem | undefined {
  return projects.find(
    (project) => project.slug === slugOrId || project.id === slugOrId
  );
}