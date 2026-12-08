import styles from './Loader.module.css';

export function Loader({ message = 'Abriendo portal interdimensional...', variant = 'spinner' }) {
  if (variant === 'cards') {
    return (
      <div className={styles.skeletonGrid} aria-busy="true" aria-label={message}>
        {Array.from({ length: 8 }).map((_, index) => (
          <div key={index} className={styles.skeletonCard}>
            <div className={styles.skeletonMedia} />
            <div className={styles.skeletonBody}>
              <div className={styles.skeletonTitle} />
              <div className={styles.skeletonLine} />
              <div className={styles.skeletonLineShort} />
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={styles.loaderWrap} role="status" aria-live="polite">
      <div className={styles.portalRing} aria-hidden="true">
        <div className={styles.portalCore} />
      </div>
      <p className={styles.loaderText}>{message}</p>
    </div>
  );
}
