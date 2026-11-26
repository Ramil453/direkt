import { apiGet } from '@/shared/api/client';
import { USE_MOCKS } from '@/shared/api/config';
import mockArticles from '@/mocks/articles.json';
import { mapArticle } from './mappers';
import type { ArticleDto } from './dto';
import type { Article } from './types';

const ARTICLES_API_PATH = process.env.NEXT_PUBLIC_ARTICLES_API_PATH?.trim();

export async function getArticles(): Promise<Article[]> {
  if (!USE_MOCKS && !ARTICLES_API_PATH) return [];

  const dtos = USE_MOCKS
    ? (mockArticles as ArticleDto[])
    : await apiGet<ArticleDto[]>(ARTICLES_API_PATH!);

  return dtos.map(mapArticle);
}