import { RotateCcw, Search, SlidersHorizontal } from 'lucide-react';
import { SPECIES_OPTIONS } from '../../utils/helpers';
import styles from './CharacterFilters.module.css';

export function CharacterFilters({ filters, onChange, onReset, totalCount }) {
  const hasActiveFilters = Boolean(
    filters.name || filters.status || filters.species || filters.gender
  );

  return (
    <section className={styles.panel} aria-label="Filtros de personajes">
      <div className={styles.searchWrap}>
        <Search size={18} className={styles.searchIcon} aria-hidden="true" />
        <input
          type="search"
          className={styles.searchInput}
          placeholder="Buscar personaje por nombre (ej. Rick, Morty, Summer)..."
          value={filters.name}
          onChange={(e) => onChange('name', e.target.value)}
          aria-label="Buscar personaje por nombre"
        />
      </div>

      <div className={styles.selectsRow}>
        <div className={styles.filterGroup}>
          <label htmlFor="status-filter" className={styles.label}>
            Estado
          </label>
          <select
            id="status-filter"
            className={styles.select}
            value={filters.status}
            onChange={(e) => onChange('status', e.target.value)}
          >
            <option value="">Todos los estados</option>
            <option value="alive">Vivo (Alive)</option>
            <option value="dead">Fallecido (Dead)</option>
            <option value="unknown">Desconocido (Unknown)</option>
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="species-filter" className={styles.label}>
            Especie
          </label>
          <select
            id="species-filter"
            className={styles.select}
            value={filters.species}
            onChange={(e) => onChange('species', e.target.value)}
          >
            {SPECIES_OPTIONS.map((opt) => (
              <option key={opt.value || 'all'} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div className={styles.filterGroup}>
          <label htmlFor="gender-filter" className={styles.label}>
            Género
          </label>
          <select
            id="gender-filter"
            className={styles.select}
            value={filters.gender}
            onChange={(e) => onChange('gender', e.target.value)}
          >
            <option value="">Todos los géneros</option>
            <option value="female">Femenino</option>
            <option value="male">Masculino</option>
            <option value="genderless">Sin género</option>
            <option value="unknown">Desconocido</option>
          </select>
        </div>

        <div className={styles.metaActions}>
          {typeof totalCount === 'number' && (
            <span className={styles.counter}>
              <SlidersHorizontal size={14} />
              {totalCount} personajes
            </span>
          )}
          {hasActiveFilters && (
            <button type="button" className={styles.resetBtn} onClick={onReset}>
              <RotateCcw size={15} />
              <span>Limpiar</span>
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
