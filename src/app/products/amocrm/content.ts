import { reviews as clientReviews } from '@/features/bitrix/content';

export const heroHighlights = [
  {
    icon: 'check',
    title: 'Официальный партнер AmoCRM',
    description: 'Сертифицированная команда',
  },
  {
    icon: 'lightning',
    title: 'Современный подход',
    description: 'Интеграции, автоматизация и индивидуальные решения',
  },
  {
    icon: 'cube',
    title: 'Экспертиза и опыт',
    description: '180+ проектов различной сложности',
  },
] as const;

export const capabilities = [
  {
    title: 'Воронка продаж',
    description: 'Прозрачные этапы продаж и полный контроль над сделками на каждом этапе.',
    features: ['Сделки и лиды', 'Этапы и статусы', 'Контроль конверсии'],
  },
  {
    title: 'Коммуникации',
    description: 'Все каналы общения с клиентами в одном месте: почта, мессенджеры, телефония.',
    features: ['Мессенджеры и чаты', 'Почта', 'Телефон'],
  },
  {
    title: 'Digital-воронка',
    description: 'Автоматизированный сбор заявок из digital-каналов и работа с лидами.',
    features: ['Автосбор заявок', 'Триггеры и роботы'],
  },
  {
    title: 'Интеграция с сайтом',
    description:
      'Формы, виджеты и интеграция с сайтом для автоматической передачи заявок в amoCRM.',
    features: ['Формы и виджеты', 'Онлайн-чат', 'Передача лидов в CRM'],
  },
  {
    title: 'API и виджеты',
    description:
      'Расширение возможностей amoCRM через интеграции с внешними сервисами и готовыми виджетами.',
    features: ['Качественные интеграции', 'Расширение по задачам'],
  },
] as const;

export const expertise = [
  { value: '10+ лет', description: 'на рынке цифровых решений' },
  { value: '180+', description: 'проектов внедрения amoCRM' },
  { value: '35+', description: 'специалистов в команде' },
  { value: '50+', description: 'технологий и интеграций' },
  { value: '24/7', description: 'поддержка и сопровождение' },
] as const;

export const expertiseLead =
  'Мы не просто настраиваем CRM, мы помогаем вашему бизнесу расти. Глубокая экспертиза, опыт и понимание процессов.';

export const reviews = clientReviews.map((review, index) => ({
  ...review,
  mobileMore: index === clientReviews.length - 1,
}));

export const contactBenefits = [
  {
    icon: 'clock',
    title: 'Расчёт за 24 часа',
    description: 'Ответим с предварительной оценкой стоимости и сроков',
  },
  {
    icon: 'leaf',
    title: 'Бесплатная консультация',
    description: 'Первый созвон — без оплаты и обязательств',
  },
  {
    icon: 'star',
    title: 'Любим сложные проекты',
    description: 'Нестандартная задача? Расскажите — разберёмся вместе',
  },
] as const;
