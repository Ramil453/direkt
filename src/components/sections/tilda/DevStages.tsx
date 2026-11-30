import { stages } from '@/features/tilda/content';
import Stages from '../Stages';
import styles from './DevStages.module.scss';

export default function DevStages() {
  return <Stages stages={stages} classes={styles} highlightFirst />;
}
