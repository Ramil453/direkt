import ServiceCard, { type Service } from './ServiceCard';
import styles from './Services.module.scss';

const services: Service[] = [
  {
    number: '01',
    category: 'ART',
    hasRocket: true,
    image: { src: '/images/art.svg', width: 350, height: 407 },
    title: 'Создаём бренды как систему',
    description:
      'От позиционирования и визуального языка до дизайн-системы. Помогаем бизнесу выглядеть понятно, узнаваемо и современно.',
    action: 'Смотреть решения ART',
    href: '#works',
    items: [
      { title: 'Айдентика', description: 'Логотип, фирменный стиль, визуальный язык' },
      {
        title: 'Бренд-платформа',
        description: 'Позиционирование, ценности, брендбук и правила',
      },
      { title: 'Дизайн-система', description: 'UI-kit, компоненты, гайдлайны' },
    ],
  },
  {
    number: '02',
    category: 'WEB',
    hasRocket: true,
    image: { src: '/images/web.svg', width: 452, height: 409 },
    title: 'Проектируем digital-продукты для бизнеса',
    description:
      'Создаём сайты, сервисы и платформы, которые решают задачи, привлекают клиентов и приносят результат.',
    action: 'Смотреть решения WEB',
    href: '#works',
    items: [
      {
        title: 'Старт',
        description:
          'Сайты для быстрого запуска: лендинги, промо-сайты, многостраничные сайты и небольшие интернет-магазины',
      },
      {
        title: 'Бизнес',
        description:
          'Корпоративные сайты, каталоги и интернет-магазины с SEO-основой, интеграциями и возможностью развития',
      },
      {
        title: 'Платформа',
        description:
          'Личные кабинеты, B2B-порталы и кастомные веб-системы под процессы и бизнес-логику компаний',
      },
    ],
  },
  {
    number: '03',
    category: 'SYSTEM',
    hasRocket: true,
    image: { src: '/images/system.svg', width: 349, height: 326 },
    title: 'Автоматизируем процессы и объединяем системы',
    description:
      'Внедряем CRM, ERP, сервис-деск, корпоративные порталы и интеграции. Соединяем технологии в единую цифровую среду вашей компании.',
    action: 'Смотреть решения SYSTEM',
    href: '#works',
    items: [
      {
        title: 'CRM системы',
        description: 'Система для управления продажами, лидами, сделками и коммуникациями с клиентами',
      },
      {
        title: 'XRM системы',
        description:
          'Битрикс24 — не только CRM: задачи, проекты, HR, документы, чат и видеосвязь в одной платформе для команды любого размера',
      },
      {
        title: 'BPM системы',
        description:
          'Встроенный движок бизнес-процессов: согласования, маршруты задач, автоматизация и роботы без программиста, настраиваются через визуальный редактор',
      },
    ],
  },
  {
    number: '04',
    category: 'SUPPORT',
    hasRocket: true,
    image: { src: '/images/support.svg', width: 296, height: 375 },
    title: 'Поддерживаем и развиваем после запуска',
    description:
      'Берём на себя техническую поддержку, развитие и мониторинг. Обеспечиваем стабильную работу и помогаем масштабироваться.',
    action: 'Подключить поддержку',
    href: '#contacts',
    items: [
      {
        title: 'Техническая поддержка и сопровождение проектов на платформе 1С-Битрикс24',
        description:
          'Анализ производительности, возможных ошибок, уязвимостей и рекомендаций по оптимизации.',
      },
      {
        title: 'Регламент технической поддержки',
        description: 'Каналы обращений, время реакции, приоритеты задач и порядок эскалации.',
      },
    ],
  },
];

export default function Services() {
  return (
    <section className={styles.services} aria-label="Услуги">
      {services.map((service) => (
        <ServiceCard key={service.number} service={service} />
      ))}
    </section>
  );
}