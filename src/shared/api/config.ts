// Базовый адрес API Битрикса и переключатель моков.
// Значения задаются в .env.local (см. .env.example).
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? '';
export const USE_MOCKS = process.env.NEXT_PUBLIC_USE_MOCKS === 'true';
