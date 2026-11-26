import type { ArticleDto } from './dto';
import type { Article } from './types';

export function mapArticle(dto: ArticleDto): Article {
  return {
    id: dto.id,
    slug: dto.slug,
    title: dto.title,
    category: dto.category,
    publishedAt: dto.publishedAt,
    blocks: dto.blocks,
  };
}