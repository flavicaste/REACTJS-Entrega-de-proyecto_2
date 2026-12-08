import { useEffect, useState } from 'react';
import { Calendar, Compass, Heart, MapPin, Sparkles, Tv, User } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { getEpisodesByIds } from '../../services/rickAndMortyApi';
import {
  extractIdsFromUrls,
  formatEpisodeSeason,
  translateGender,
  translateStatus,
} from '../../utils/helpers';
import { Loader } from '../common/Loader';
import { Modal } from '../common/Modal';
import { StatusBadge } from '../common/StatusBadge';
import styles from './CharacterDetailModal.module.css';

export function CharacterDetailModal({ character, onClose, onSelectEpisode }) {
  const { isCharacterFavorite, toggleCharacterFavorite } = useFavorites();
  const [episodes, setEpisodes] = useState([]);
  const [loadingEpisodes, setLoadingEpisodes] = useState(false);
  const [episodesError, setEpisodesError] = useState(null);

  useEffect(() => {
    if (!character) return undefined;

    const controller = new AbortController();
    const episodeIds = extractIdsFromUrls(character.episode);

    async function fetchEpisodes() {
      if (!episodeIds.length) {
        setEpisodes([]);
        return;
      }

      setLoadingEpisodes(true);
      setEpisodesError(null);
      try {
        const list = await getEpisodesByIds(episodeIds, { signal: controller.signal });
        setEpisodes(list);
      } catch (err) {
        if (err.name === 'AbortError') return;
        setEpisodesError(err.message);
      } finally {
        if (!controller.signal.aborted) {
          setLoadingEpisodes(false);
        }
      }
    }

    fetchEpisodes();
    return () => controller.abort();
  }, [character]);

  if (!character) return null;

  const favorite = isCharacterFavorite(character.id);

  return (
    <Modal isOpen={Boolean(character)} onClose={onClose} title={`Detalle de ${character.name}`}>
      <div className={styles.headerSection}>
        <div className={styles.avatarWrap}>
          <img src={character.image} alt={character.name} className={styles.avatar} />
        </div>

        <div className={styles.headerInfo}>
          <div className={styles.badgesRow}>
            <StatusBadge status={character.status} species={character.species} />
            <span className={styles.idPill}>ID #{character.id}</span>
          </div>

          <h2 className={styles.name}>{character.name}</h2>

          <div className={styles.detailsGrid}>
            <div className={styles.detailCard}>
              <span className={styles.detailLabel}>
                <User size={14} /> Género
              </span>
              <strong className={styles.detailValue}>{translateGender(character.gender)}</strong>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.detailLabel}>
                <Sparkles size={14} /> Subtipo / Estado
              </span>
              <strong className={styles.detailValue}>
                {character.type || translateStatus(character.status)}
              </strong>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.detailLabel}>
                <Compass size={14} /> Origen
              </span>
              <strong className={styles.detailValue}>
                {character.origin?.name || 'Desconocido'}
              </strong>
            </div>

            <div className={styles.detailCard}>
              <span className={styles.detailLabel}>
                <MapPin size={14} /> Última localización
              </span>
              <strong className={styles.detailValue}>
                {character.location?.name || 'Desconocida'}
              </strong>
            </div>
          </div>

          <button
            type="button"
            className={`${styles.favBtn} ${favorite ? styles.favActive : ''}`}
            onClick={() => toggleCharacterFavorite(character)}
          >
            <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
            <span>{favorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}</span>
          </button>
        </div>
      </div>

      <div className={styles.episodesSection}>
        <div className={styles.sectionHeading}>
          <Tv size={18} className={styles.sectionIcon} />
          <h3>Episodios donde aparece</h3>
          <span className={styles.countPill}>{character.episode?.length || 0}</span>
        </div>

        {loadingEpisodes && <Loader message="Cargando episodios del personaje..." />}

        {!loadingEpisodes && episodesError && (
          <p className={styles.errorText}>{episodesError}</p>
        )}

        {!loadingEpisodes && !episodesError && (
          <div className={styles.episodesList}>
            {episodes.map((ep) => (
              <button
                key={ep.id}
                type="button"
                className={styles.episodeChip}
                onClick={() => onSelectEpisode(ep)}
              >
                <div className={styles.episodeTop}>
                  <span className={styles.epCode}>{ep.episode}</span>
                  <span className={styles.epSeason}>{formatEpisodeSeason(ep.episode)}</span>
                </div>
                <strong className={styles.epName}>{ep.name}</strong>
                <span className={styles.epDate}>
                  <Calendar size={12} /> {ep.air_date}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>
    </Modal>
  );
}
