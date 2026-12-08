import { AlertTriangle, RotateCcw, SearchX } from 'lucide-react';
import styles from './ErrorState.module.css';

export function ErrorState({
  title,
  message,
  isNotFound = false,
  onRetry,
  onReset,
  resetLabel = 'Limpiar filtros',
}) {
  return (
    <div className={styles.wrapper} role="alert">
      <div className={`${styles.iconBox} ${isNotFound ? styles.notFound : styles.danger}`}>
        {isNotFound ? <SearchX size={32} /> : <AlertTriangle size={32} />}
      </div>
      <h3 className={styles.title}>
        {title || (isNotFound ? 'Sin resultados en esta dimensión' : 'Fallo en la conexión interdimensional')}
      </h3>
      <p className={styles.message}>{message}</p>
      <div className={styles.actions}>
        {onReset && (
          <button type="button" className={styles.primaryBtn} onClick={onReset}>
            <RotateCcw size={16} />
            <span>{resetLabel}</span>
          </button>
        )}
        {onRetry && !isNotFound && (
          <button type="button" className={styles.secondaryBtn} onClick={onRetry}>
            <RotateCcw size={16} />
            <span>Reintentar</span>
          </button>
        )}
      </div>
    </div>
  );
}
