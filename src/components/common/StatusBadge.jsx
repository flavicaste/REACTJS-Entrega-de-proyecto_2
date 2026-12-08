import { translateStatus } from '../../utils/helpers';
import styles from './StatusBadge.module.css';

export function StatusBadge({ status, species }) {
  const normalized = (status || 'unknown').toLowerCase();
  const statusClass =
    normalized === 'alive'
      ? styles.alive
      : normalized === 'dead'
        ? styles.dead
        : styles.unknown;

  return (
    <span className={`${styles.badge} ${statusClass}`}>
      <span className={styles.dot} aria-hidden="true" />
      <span>
        {translateStatus(status)}
        {species ? ` · ${species}` : ''}
      </span>
    </span>
  );
}
