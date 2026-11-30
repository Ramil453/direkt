import SharedStages from '@/components/sections/Stages';
import { stages } from './content';
import styles from './page.module.scss';

export default function Stages() {
  return (
    <SharedStages
      stages={stages.map((title) => ({ title }))}
      classes={{
        section: styles.section,
        inner: styles.container,
        title: styles.heading,
        grid: styles.stages,
      }}
      plain
    />
  );
}
