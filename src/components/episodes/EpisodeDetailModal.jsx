import { useEffect, useState } from 'react';
import { Calendar, Heart, Tv, Users } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { getCharactersByIds } from '../../services/rickAndMortyApi';
import { extractIdsFromUrls, formatEpisodeSeason } from '../../utils/helpers';
import { Loader } from '../common/Loader';
import { Modal } from '../common/Modal';
import styles from './EpisodeDetailModal.module.css';

export function EpisodeDetailModal({ episode, onClose, onSelectCharacter }) {
  const { isEpisodeFavorite, toggleEpisodeFavorite } = useFavorites();
  const [characters, setCharacters] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!episode) return undefined;

    const controller = new AbortController();
    const charIds = extractIdsFromUrls(episode.characters);

    async function fetchCast() {
      if (!charIds.length) {
        setCharacters([]);
        return;
      }

      setLoading(true);
      setError(null);
      try {
        const list = await getCharactersByIds(charIds, { signal: controller.signal });
        setCharacters(list);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchCast();
    return () => controller.abort();
  }, [episode]);

  if (!episode) return null;

  const favorite = isEpisodeFavorite(episode.id);

  return (
    <Modal isOpen={Boolean(episode)} onClose={onClose} title={`Episodio ${episode.name}`}>
      <div className={styles.header}>
        <div className={styles.topRow}>
          <span className={styles.code}>{episode.episode}</span>
          <span className={styles.season}>{formatEpisodeSeason(episode.episode)}</span>
        </div>

        <h2 className={styles.title}>{episode.name}</h2>

        <div className={styles.metaRow}>
          <span className={styles.metaItem}>
            <Calendar size={15} /> Emitido el {episode.air_date}
          </span>
          <span className={styles.metaItem}>
            <Tv size={15} /> Episodio #{episode.id}
          </span>
        </div>

        <button
          type="button"
          className={`${styles.favBtn} ${favorite ? styles.favActive : ''}`}
          onClick={() => toggleEpisodeFavorite(episode)}
        >
          <Heart size={17} fill={favorite ? 'currentColor' : 'none'} />
          <span>{favorite ? 'Quitar de favoritos' : 'Guardar episodio en favoritos'}</span>
        </button>
      </div>

      <div className={styles.castSection}>
        <div className={styles.sectionHeading}>
          <Users size={18} className={styles.icon} />
          <h3>Personajes que participan</h3>
          <span className={styles.count}>{episode.characters?.length || 0}</span>
        </div>
        <p className={styles.hint}>Haz clic en cualquier personaje para ver su ficha completa.</p>

        {loading && <Loader message="Cargando reparto del episodio..." />}
        {!loading && error && <p className={styles.errorText}>{error}</p>}

        {!loading && !error && (
          <div className={styles.castGrid}>
            {characters.map((char) => (
              <button
                key={char.id}
                type="button"
                className={styles.charTile}
                onClick={() => onSelectCharacter(char)}
              >
                <img src={char.image} alt={char.name} loading="lazy" className={styles.charImg} />
                <div className={styles.charInfo}>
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
