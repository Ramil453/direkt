import { principles } from '@/features/tilda/content';
import SharedPrinciples from '../Principles';
import styles from './Principles.module.scss';

export default function Principles() {
  return <SharedPrinciples title="Принципы:" items={principles} classes={styles} appearance="tilda" />;
}
