import { directions as sharedDirections } from '../amocrm/content';

export { principles, stages } from '../amocrm/content';
export { mobileCompetencies } from '../xrm/content';

export const directions = sharedDirections.map((direction) => {
  if (direction.title === 'CRM') return { ...direction, href: '/system/amocrm' };
  if (direction.title === 'XRM') {
    return {
      ...direction,
      href: '/system/xrm',
      description: 'Единая система для управления клиентами, задачами, коммуникациями, документами, сервисом и внутренними процессами компании',
      mobileDescription: direction.description,
    };
  }
  return direction;
});

export const packages = [
  {
    id: 'start',
    title: 'Start',
    description: 'Анализ процесса, Описание маршрута, Проектирование формы заявки, Настройка ролей',
    features: [
      'Анализ процесса', 'Описание маршрута', 'Проектирование формы заявки', 'Настройка ролей',
      'Настройка прав', 'Уведомления', 'Базовая отчётность', 'Обучение пользователей', 'Запуск процесса',
    ],
    price: 'от 600 000 р.',
    mobilePrice: '600 000 р.',
  },
  {
    id: 'pro',
    title: 'Pro',
    description: 'Описание нескольких процессов, Проектирование маршрутов, Настройка форм, Согласования, SLA',
    features: [
      'Описание нескольких процессов', 'Проектирование маршрутов', 'Настройка форм', 'Согласования',
      'SLA', 'Сервисные сценарии', 'Аналитика исполнения', 'Обучение ключевых пользователей', 'Запуск процессов',
    ],
    price: 'от 990 000 р.',
    mobilePrice: '990 000 р.',
  },
  {
    id: 'max',
    title: 'Max',
    description: 'Архитектура BPM-системы, Набор маршрутов, ЭДО, Service Desk, SLA и контроль исполнения, Роли и права, Отчёты и аналитика',
    features: [
      'Архитектура BPM-системы', 'Набор маршрутов', 'ЭДО', 'Service Desk', 'SLA и контроль исполнения',
      'Роли и права', 'Отчёты и аналитика', 'Масштабирование по подразделениям',
      'Обучение пользователей', 'Сопровождение запуска',
    ],
    price: 'от 1 600 000 р.',
    mobilePrice: 'от 180 000 р.',
    highlighted: true,
  },
];

export const competencies = [
  'Авторизованный партнёр',
  'Проектирование маршрутов',
  'Сервис-деск (IT, HR, АХО)',
  'SLA и эскалации',
  'Интеграции (1С, AD, API)',
  'On-Prem внедрения',
  'Аналитика процессов',
  'Обучение по ролям',
  'Согласования и документооборот',
];
