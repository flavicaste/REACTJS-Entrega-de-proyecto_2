import { useCallback, useEffect, useState } from 'react';
import { Globe2, Orbit, RotateCcw, Search, Users } from 'lucide-react';
import { useDebounce } from '../../hooks/useDebounce';
import { getLocations } from '../../services/rickAndMortyApi';
import { ErrorState } from '../common/ErrorState';
import { Loader } from '../common/Loader';
import { Pagination } from '../common/Pagination';
import styles from './LocationList.module.css';

const INITIAL_FILTERS = {
  name: '',
  type: '',
  dimension: '',
};

export function LocationList({ onSelectLocation }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [locations, setLocations] = useState([]);
  const [info, setInfo] = useState({ pages: 1, count: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTick, setRetryTick] = useState(0);

  const debouncedName = useDebounce(filters.name, 350);
  const debouncedType = useDebounce(filters.type, 350);
  const debouncedDimension = useDebounce(filters.dimension, 350);

  const handleChange = useCallback((field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(1);
  }, []);

  const handleReset = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  }, []);

  const hasActiveFilters = Boolean(filters.name || filters.type || filters.dimension);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchLocations() {
      setLoading(true);
      setError(null);
      try {
        const data = await getLocations(
          {
            page,
            name: debouncedName,
            type: debouncedType,
            dimension: debouncedDimension,
          },
          { signal: controller.signal }
        );
        setLocations(data.results || []);
        setInfo(data.info || { pages: 1, count: 0 });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setLocations([]);
        setInfo({ pages: 0, count: 0 });
        setError({
          message: err.message,
          isNotFound: Boolean(err.isNotFound),
        });
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchLocations();
    return () => controller.abort();
  }, [page, debouncedName, debouncedType, debouncedDimension, retryTick]);

  return (
    <div>
      <section className={styles.panel} aria-label="Filtros de localizaciones">
        <div className={styles.inputsGrid}>
          <div className={styles.inputWrap}>
            <Search size={17} className={styles.inputIcon} />
            <input
              type="search"
              className={styles.input}
              placeholder="Buscar localización (ej. Earth, Citadel)..."
              value={filters.name}
              onChange={(e) => handleChange('name', e.target.value)}
            />
          </div>

          <input
            type="search"
            className={styles.plainInput}
            placeholder="Tipo (ej. Planet, Space station)..."
            value={filters.type}
            onChange={(e) => handleChange('type', e.target.value)}
          />

          <input
            type="search"
            className={styles.plainInput}
            placeholder="Dimensión (ej. C-137)..."
            value={filters.dimension}
            onChange={(e) => handleChange('dimension', e.target.value)}
          />
        </div>

        <div className={styles.metaRow}>
          {!error && (
            <span className={styles.counter}>
              <Globe2 size={14} /> {info.count} localizaciones
            </span>
          )}
          {hasActiveFilters && (
            <button type="button" className={styles.resetBtn} onClick={handleReset}>
              <RotateCcw size={15} />
              <span>Limpiar</span>
            </button>
          )}
        </div>
      </section>

      {loading && <Loader message="Cartografiando dimensiones..." />}

      {!loading && error && (
        <ErrorState
          message={error.message}
          isNotFound={error.isNotFound}
          onReset={handleReset}
          onRetry={() => setRetryTick((t) => t + 1)}
        />
      )}

      {!loading && !error && (
        <>
          <div className={styles.grid}>
            {locations.map((loc) => (
              <article
                key={loc.id}
                className={styles.card}
                onClick={() => onSelectLocation(loc)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    onSelectLocation(loc);
                  }
                }}
                tabIndex={0}
                role="button"
                aria-label={`Ver residentes de ${loc.name}`}
              >
                <span className={styles.typePill}>{loc.type || 'Desconocido'}</span>
                <h3 className={styles.name}>{loc.name}</h3>
                <div className={styles.meta}>
                  <span className={styles.metaItem}>
                    <Orbit size={14} className={styles.icon} />
                    {loc.dimension || 'Dimensión desconocida'}
                  </span>
                  <span className={styles.metaItem}>
                    <Users size={14} className={styles.icon} />
                    {loc.residents?.length || 0}{' '}
                    {loc.residents?.length === 1 ? 'residente' : 'residentes'}
                  </span>
                </div>
              </article>
            ))}
          </div>

          <Pagination
            currentPage={page}
            totalPages={info.pages}
            totalCount={info.count}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  );
}
