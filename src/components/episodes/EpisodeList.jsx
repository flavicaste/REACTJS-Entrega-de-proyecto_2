import { useCallback, useEffect, useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { getEpisodes } from '../../services/rickAndMortyApi';
import { ErrorState } from '../common/ErrorState';
import { Loader } from '../common/Loader';
import { Pagination } from '../common/Pagination';
import { EpisodeCard } from './EpisodeCard';
import { EpisodeFilters } from './EpisodeFilters';
import styles from './EpisodeList.module.css';

const INITIAL_FILTERS = {
  name: '',
  episode: '',
};

export function EpisodeList({ onSelectEpisode }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [episodes, setEpisodes] = useState([]);
  const [info, setInfo] = useState({ pages: 1, count: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTick, setRetryTick] = useState(0);

  const debouncedName = useDebounce(filters.name, 350);

  const handleFilterChange = useCallback((field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(1);
  }, []);

  const handleReset = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchEpisodes() {
      setLoading(true);
      setError(null);
      try {
        const data = await getEpisodes(
          { page, name: debouncedName, episode: filters.episode },
          { signal: controller.signal }
        );
        setEpisodes(data.results || []);
        setInfo(data.info || { pages: 1, count: 0 });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setEpisodes([]);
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

    fetchEpisodes();
    return () => controller.abort();
  }, [page, debouncedName, filters.episode, retryTick]);

  return (
    <div>
      <EpisodeFilters
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleReset}
        totalCount={error ? 0 : info.count}
      />

      {loading && <Loader message="Cargando episodios de la televisión interdimensional..." />}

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
            {episodes.map((episode) => (
              <EpisodeCard
                key={episode.id}
                episode={episode}
                onSelect={onSelectEpisode}
              />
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
