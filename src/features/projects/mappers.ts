import type { ProjectDto } from './dto';
import type { Project } from './types';

// Единственное место, где формат бэка превращается в модель фронта
export function mapProject(dto: ProjectDto): Project {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    direction: dto.direction,
    tags: dto.tags,
    previewImage: dto.preview_image,
    description: dto.description,
  };
}
