import { apiGet, ApiError } from '@/shared/api/client';
import { USE_MOCKS } from '@/shared/api/config';
import mockProjects from '@/mocks/projects.json';
import { mapProject } from './mappers';
import type { ProjectDto } from './dto';
import type { Project } from './types';

export async function getProjects(): Promise<Project[]> {
  const dtos = USE_MOCKS
    ? (mockProjects as ProjectDto[])
    : await apiGet<ProjectDto[]>('/projects');
  return dtos.map(mapProject);
}

export async function getProjectBySlug(slug: string): Promise<Project> {
  const all = await getProjects();
  const found = all.find((p) => p.slug === slug);
  // Пока у API нет отдельного эндпоинта, ищем в списке; заменим на /projects/:slug
  if (!found) throw new ApiError(404, `Project not found: ${slug}`);
  return found;
}
