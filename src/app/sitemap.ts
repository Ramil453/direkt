import type { MetadataRoute } from 'next';
import { SITE } from '@/shared/config/site';

// Пока только главная. Динамические страницы (проекты, статьи) добавим позже
export default function sitemap(): MetadataRoute.Sitemap {
  return [{ url: SITE.url, lastModified: new Date() }];
}
