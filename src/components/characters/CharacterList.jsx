import { useCallback, useEffect, useState } from 'react';
import { useDebounce } from '../../hooks/useDebounce';
import { getCharacters } from '../../services/rickAndMortyApi';
import { ErrorState } from '../common/ErrorState';
import { Loader } from '../common/Loader';
import { Pagination } from '../common/Pagination';
import { CharacterCard } from './CharacterCard';
import { CharacterFilters } from './CharacterFilters';
import styles from './CharacterList.module.css';

const INITIAL_FILTERS = {
  name: '',
  status: '',
  species: '',
  gender: '',
};

export function CharacterList({ onSelectCharacter }) {
  const [filters, setFilters] = useState(INITIAL_FILTERS);
  const [page, setPage] = useState(1);
  const [characters, setCharacters] = useState([]);
  const [info, setInfo] = useState({ pages: 1, count: 0 });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [retryTick, setRetryTick] = useState(0);

  const debouncedName = useDebounce(filters.name, 350);

  const handleFilterChange = useCallback((field, value) => {
    setFilters((prev) => ({ ...prev, [field]: value }));
    setPage(1);
  }, []);

  const handleResetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setPage(1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchCharacters() {
      setLoading(true);
      setError(null);
      try {
        const data = await getCharacters(
          {
            page,
            name: debouncedName,
            status: filters.status,
            species: filters.species,
            gender: filters.gender,
          },
          { signal: controller.signal }
        );
        setCharacters(data.results || []);
        setInfo(data.info || { pages: 1, count: 0 });
      } catch (err) {
        if (err.name === 'AbortError') return;
        setCharacters([]);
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

    fetchCharacters();
    return () => controller.abort();
  }, [page, debouncedName, filters.status, filters.species, filters.gender, retryTick]);

  return (
    <div>
      <CharacterFilters
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
        totalCount={error ? 0 : info.count}
      />

      {loading && <Loader variant="cards" message="Cargando personajes del multiverso..." />}

      {!loading && error && (
        <ErrorState
          message={error.message}
          isNotFound={error.isNotFound}
          onReset={handleResetFilters}
          onRetry={() => setRetryTick((t) => t + 1)}
        />
      )}

      {!loading && !error && (
        <>
          <div className={styles.grid}>
            {characters.map((character) => (
              <CharacterCard
                key={character.id}
                character={character}
                onSelect={onSelectCharacter}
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
