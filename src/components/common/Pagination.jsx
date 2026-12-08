import { ChevronLeft, ChevronRight } from 'lucide-react';
import styles from './Pagination.module.css';

function buildPageNumbers(currentPage, totalPages) {
  if (totalPages <= 7) {
    return Array.from({ length: totalPages }, (_, i) => i + 1);
  }

  const pages = [1];
  const start = Math.max(2, currentPage - 1);
  const end = Math.min(totalPages - 1, currentPage + 1);

  if (start > 2) pages.push('...');
  for (let p = start; p <= end; p += 1) {
    pages.push(p);
  }
  if (end < totalPages - 1) pages.push('...');
  pages.push(totalPages);

  return pages;
}

export function Pagination({ currentPage, totalPages, totalCount, onPageChange }) {
  if (!totalPages || totalPages <= 1) return null;

  const pages = buildPageNumbers(currentPage, totalPages);

  const handleSelect = (page) => {
    if (page < 1 || page > totalPages || page === currentPage) return;
    onPageChange(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className={styles.nav} aria-label="Paginación de resultados">
      <div className={styles.info}>
        Página <strong>{currentPage}</strong> de <strong>{totalPages}</strong>
        {typeof totalCount === 'number' && (
          <span className={styles.total}> · {totalCount} resultados</span>
        )}
      </div>

      <div className={styles.controls}>
        <button
          type="button"
          className={styles.arrowBtn}
          onClick={() => handleSelect(currentPage - 1)}
          disabled={currentPage === 1}
          aria-label="Página anterior"
        >
          <ChevronLeft size={18} />
          <span className={styles.arrowLabel}>Anterior</span>
        </button>

        <div className={styles.pages}>
          {pages.map((item, idx) =>
            item === '...' ? (
              <span key={`ellipsis-${idx}`} className={styles.ellipsis} aria-hidden="true">
                …
              </span>
            ) : (
              <button
                key={item}
                type="button"
                className={`${styles.pageBtn} ${item === currentPage ? styles.active : ''}`}
                onClick={() => handleSelect(item)}
                aria-current={item === currentPage ? 'page' : undefined}
              >
                {item}
              </button>
            )
          )}
        </div>

        <button
          type="button"
          className={styles.arrowBtn}
          onClick={() => handleSelect(currentPage + 1)}
          disabled={currentPage === totalPages}
          aria-label="Página siguiente"
        >
          <span className={styles.arrowLabel}>Siguiente</span>
          <ChevronRight size={18} />
        </button>
      </div>
    </nav>
  );
}
