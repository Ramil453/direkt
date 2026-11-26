import { API_URL } from './config';

// Ошибка API с HTTP-статусом, чтобы страницы могли отличать 404 от остальных
export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
  ) {
    super(message);
    this.name = 'ApiError';
  }
}

type GetOptions = {
  signal?: AbortSignal;
  // Время кеширования ответа на сервере (сек). Для блога и проектов
  revalidate?: number;
};

export async function apiGet<T>(path: string, options: GetOptions = {}): Promise<T> {
  const res = await fetch(`${API_URL}${path}`, {
    signal: options.signal,
    next: { revalidate: options.revalidate ?? 300 },
  });

  if (!res.ok) {
    throw new ApiError(res.status, `API request failed: ${path} (${res.status})`);
  }
  return (await res.json()) as T;
}
