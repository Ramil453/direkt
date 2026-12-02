import type { Competency } from '@/features/bitrix/types';
import { directions as sharedDirections } from '../amocrm/content';

export { principles, stages } from '../amocrm/content';

export const directions = sharedDirections.map((direction) => ({
  ...direction,
  ...(direction.title === 'CRM' ? { href: '/system/amocrm' } : {}),
}));

export const packages = [
  {
    id: 'crm-start',
    title: 'CRM Start',
    description: '1-2 воронка продаж, Настройка CRM, Карточки лидов, сделок, контактов и компаний, Подключение телефонии или канала коммуникации',
    features: [
      'Настройка CRM', '1-2 воронки продаж', 'Карточки лидов, сделок, контактов и компаний',
      'Базовые поля и стадии', 'Подключение почты', 'Подключение телефонии или канала коммуникации',
      'Настройка прав доступа', 'Обучение пользователей', 'Запуск по чек-листу',
    ],
    price: '150 000 р.',
  },
  {
    id: 'store-crm',
    title: 'Интернет-магазин + CRM',
    description: 'Запуск интернет-магазина на 1С-Битрикс, Настройка CRM для обработки заказов, Карточки клиентов и заказов',
    features: [
      'Запуск интернет-магазина на 1С-Битрикс', 'Настройка CRM для обработки заказов',
      'Карточки клиентов и заказов', 'Статусы обработки заявок', 'Формы обратной связи',
      'Базовая логика передачи данных', 'Настройка уведомлений', 'Роли и права доступа',
      'Обучение сотрудников', 'Тестирование сценариев продаж',
    ],
    price: 'от 99 000 р.',
    mobilePrice: '99 000 р.',
  },
  {
    id: 'corporate-portal',
    title: 'Корпоративный портал',
    description: 'Корпоративный портал, CRM и направления работы, Задачи и проекты, Документы и согласования, Рабочие группы',
    features: [
      'Корпоративный портал', 'CRM и направления работы', 'Задачи и проекты', 'Рабочие группы',
      'Документы и согласования', 'База знаний', 'Внутренняя коммуникация', 'Права и роли',
      'Структура подразделений', 'Обучение команды', 'Сопровождение запуска',
    ],
    price: 'от 180 000 р.',
    highlighted: true,
  },
];

export const competencies: readonly Competency[] = [
  { title: 'Битрикс 24', note: 'Золотой партнер', icon: 'cloud' },
  { title: '1С-Битрикс', note: 'Золотой сертифицированный партнер', icon: 'bitrix' },
  { title: 'Интеграция с 1С', icon: 'cloud' },
  { title: 'Композитный сайт', icon: 'bitrix' },
  { title: 'Коробочная версия', icon: 'cloud' },
  { title: 'CRM', icon: 'cloud' },
];

export const mobileCompetencies: readonly Competency[] = [
  competencies[0],
  competencies[1],
  { title: 'Битрикс 24', icon: 'bitrix' },
  competencies[4],
  competencies[2],
  competencies[3],
  competencies[5],
];
