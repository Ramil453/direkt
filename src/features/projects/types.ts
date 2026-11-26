// Модель, которую знают компоненты. От формата бэка не зависит
export type Project = {
  id: number;
  slug: string;
  title: string;
  direction: 'art' | 'web' | 'system';
  tags: string[];
  previewImage: string;
  description: string;
};
