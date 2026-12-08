import { RotateCcw, Search, Tv } from 'lucide-react';
import { SEASON_OPTIONS } from '../../utils/helpers';
import styles from './EpisodeFilters.module.css';

export function EpisodeFilters({ filters, onChange, onReset, totalCount }) {
  const hasActiveFilters = Boolean(filters.name || filters.episode);

  return (
    <section className={styles.panel} aria-label="Filtros de episodios">
      <div className={styles.searchWrap}>
        <Search size={18} className={styles.searchIcon} aria-hidden="true" />
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Buscar episodio por título (ej. Pilot, Pickle Rick)..."
          value={filters.name}
          onChange={(e) => onChange('name', e.target.value)}
          aria-label="Buscar episodio por título"
        />
      </div>

      <div className={styles.controlsRow}>
        <select
          className={styles.select}
          value={filters.episode}
          onChange={(e) => onChange('episode', e.target.value)}
          aria-label="Filtrar por temporada"
        >
          {SEASON_OPTIONS.map((opt) => (
            <option key={opt.value || 'all'} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>

        {typeof totalCount === 'number' && (
          <span className={styles.counter}>
            <Tv size={14} />
            {totalCount} episodios
          </span>
        )}

        {hasActiveFilters && (
          <button type="button" className={styles.resetBtn} onClick={onReset}>
            <RotateCcw size={15} />
            <span>Limpiar</span>
          </button>
        )}
      </div>
    </section>
  );
}
