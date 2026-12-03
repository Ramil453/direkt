import { reviews as clientReviews } from '@/features/bitrix/content';

export const heroHighlights = [
  { icon: 'cube', title: 'Внедрение и настройка' },
  { icon: 'integration', title: 'Интеграции с вашими системами' },
  { icon: 'support', title: 'Поддержка и развитие' },
] as const;

export const capabilitiesLead =
  'Pyrus — единая low-code платформа для автоматизации бизнес-процессов, работы с задачами, обращениями, документами и командой';

export const capabilities = [
  {
    title: 'Service Desk',
    description: 'Единое окно для приема и обработки обращений от внутренних заявок до запросов',
    features: ['Заявки из любых каналов', 'Контроль SLA'],
  },
  {
    title: 'BPMN и бизнес-процессы',
    description: 'Автоматизация и управление процессом любой сложности по стандарту BPMN',
    features: ['Визуальное проектирование', 'Гибкая маршрутизация'],
  },
  {
    title: 'ЭДО и КЭДО',
    description: 'Электронный документооборот и кадровые процессы в цифровом формате',
    features: ['Согласование и подписание', 'Юридические документы'],
  },
  {
    title: 'CRM и работа с клиентами',
    description: 'Управление продажами, задачами и взаимодействием в единой системе',
    features: ['Воронки и сделки', 'База клиентов', 'Документы'],
  },
  {
    title: 'ИИ и база знаний',
    description: 'Помощь команде, автоматизация рутины и единое хранилище знаний',
    features: ['ИИ-ассистенты и боты', 'База знаний'],
  },
] as const;

export const hostingLead =
  'Мы не просто настраиваем CRM, мы помогаем вашему бизнесу расти. Глубокая экспертиза, опытная команда и комплексный подход';

export const hostingOptions = [
  { title: 'Cloud', description: 'Быстрый старт и поддержка от разработчика' },
  { title: 'On-premise', description: 'Установка в контуре вашей компании' },
  { title: 'Интеграции', description: 'Готовые интеграции и API для расширения возможностей' },
  { title: '50+', description: 'Расширений в маркетплейсе' },
] as const;

export const expertise = [
  { icon: 'partner', title: 'Партнер Pyrus' },
  { icon: 'process', title: 'Проектирование процессов' },
  { icon: 'integration', title: 'Интеграция с вашими системами' },
] as const;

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
    icon: 'bag',
    title: 'Бесплатная консультация',
    description: 'Первый созвон — без оплаты и обязательств',
  },
  {
    icon: 'star',
    title: 'Любим сложные проекты',
    description: 'Нестандартная задача? Расскажите — разберёмся вместе',
  },
] as const;
