import { stages } from '@/features/bitrix/content';
import SharedStages from '../Stages';
import styles from './Stages.module.scss';

const mobileStages = [
  'Аналитика и стратегия',
  'Проектирование',
  'Прототип и дизайн',
  'Разработка',
  'Запуск и интеграция',
  'Поддержка и развитие',
];

export default function Stages() {
  return (
    <SharedStages
      stages={stages.map((title, index) => ({ title, mobileTitle: mobileStages[index] }))}
      classes={{ ...styles, desktopOnly: styles.desktopCopy, mobileOnly: styles.mobileCopy }}
    />
  );
}
