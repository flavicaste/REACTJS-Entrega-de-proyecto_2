import styles from './Footer.module.css';

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <p>
          <strong>Rick &amp; Morty Explorer</strong> · Proyecto React modularizado
        </p>
        <p className={styles.credits}>
          Datos provistos por{' '}
          <a
            href="https://rickandmortyapi.com/"
            target="_blank"
            rel="noreferrer"
            className={styles.link}
          >
            The Rick and Morty API
          </a>
        </p>
      </div>
    </footer>
  );
}
