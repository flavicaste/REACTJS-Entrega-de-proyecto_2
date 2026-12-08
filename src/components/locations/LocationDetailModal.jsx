import { useEffect, useState } from 'react';
import { Globe2, Orbit, Users } from 'lucide-react';
import { getCharactersByIds } from '../../services/rickAndMortyApi';
import { extractIdsFromUrls } from '../../utils/helpers';
import { Loader } from '../common/Loader';
import { Modal } from '../common/Modal';
import styles from './LocationDetailModal.module.css';

export function LocationDetailModal({ location, onClose, onSelectCharacter }) {
  const [residents, setResidents] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!location) return undefined;

    const controller = new AbortController();
    const ids = extractIdsFromUrls(location.residents);

    async function fetchResidents() {
      if (!ids.length) {
        setResidents([]);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const list = await getCharactersByIds(ids, { signal: controller.signal });
        setResidents(list);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchResidents();
    return () => controller.abort();
  }, [location]);

  if (!location) return null;

  return (
    <Modal isOpen={Boolean(location)} onClose={onClose} title={`Localización ${location.name}`}>
      <div className={styles.header}>
        <span className={styles.typePill}>
          <Globe2 size={14} /> {location.type || 'Tipo desconocido'}
        </span>
        <h2 className={styles.title}>{location.name}</h2>
        <p className={styles.dimension}>
          <Orbit size={15} /> {location.dimension || 'Dimensión desconocida'}
        </p>
      </div>

      <div className={styles.body}>
        <div className={styles.heading}>
          <Users size={18} className={styles.icon} />
          <h3>Residentes conocidos</h3>
          <span className={styles.count}>{location.residents?.length || 0}</span>
        </div>

        {loading && <Loader message="Cargando residentes..." />}
        {!loading && error && <p className={styles.errorText}>{error}</p>}

        {!loading && !error && residents.length === 0 && (
          <p className={styles.empty}>Esta localización no tiene residentes registrados.</p>
        )}

        {!loading && !error && residents.length > 0 && (
          <div className={styles.grid}>
            {residents.map((char) => (
              <button
                key={char.id}
                type="button"
                className={styles.tile}
                onClick={() => onSelectCharacter(char)}
              >
                <img src={char.image} alt={char.name} loading="lazy" className={styles.avatar} />
                <div className={styles.info}>
                  <strong className={styles.charName}>{char.name}</strong>
                  <span className={styles.charSpecies}>{char.species}</span>
                </div>
              </button>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}
