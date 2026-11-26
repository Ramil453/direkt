// ВРЕМЕННАЯ схема ответа бэка: уточнить у бэкендера.
// Менять только здесь и в mappers.ts
export type ProjectDto = {
  id: number;
  slug: string;
  title: string;
  direction: 'art' | 'web' | 'system';
  tags: string[];
  preview_image: string;
  description: string;
};
