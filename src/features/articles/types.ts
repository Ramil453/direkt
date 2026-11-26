// Типы блоков контента статьи (заготовка под Gutenberg-подобные блоки).
// Список расширяем, когда согласуем формат с бэкендером
export type ArticleBlock =
  | { type: 'paragraph'; text: string }
  | { type: 'heading'; level: 2 | 3 | 4; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'list'; ordered: boolean; items: string[] }
  | { type: 'quote'; text: string; author?: string };

export type Article = {
  id: number;
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  blocks: ArticleBlock[];
};
