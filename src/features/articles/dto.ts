import type { ArticleBlock } from './types';

// Временная JSON-форма совпадает с текущей моделью Article до подтверждения CMS-контракта.
export type ArticleDto = {
  id: number;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  blocks: ArticleBlock[];
};