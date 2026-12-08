import { Calendar, Heart, Users } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { formatEpisodeSeason } from '../../utils/helpers';
import styles from './EpisodeCard.module.css';

export function EpisodeCard({ episode, onSelect }) {
  const { isEpisodeFavorite, toggleEpisodeFavorite } = useFavorites();
  const favorite = isEpisodeFavorite(episode.id);

  const handleFavClick = (e) => {
    e.stopPropagation();
    toggleEpisodeFavorite(episode);
  };

  return (
    <article
      className={styles.card}
      onClick={() => onSelect(episode)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(episode);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalles del episodio ${episode.name}`}
    >
      <div className={styles.top}>
        <div className={styles.badges}>
          <span className={styles.code}>{episode.episode}</span>
          <span className={styles.season}>{formatEpisodeSeason(episode.episode)}</span>
        </div>

        <button
          type="button"
          className={`${styles.favBtn} ${favorite ? styles.favActive : ''}`}
          onClick={handleFavClick}
          aria-label={
            favorite
              ? `Quitar episodio ${episode.name} de favoritos`
              : `Guardar episodio ${episode.name} en favoritos`
          }
          aria-pressed={favorite}
        >
          <Heart size={16} fill={favorite ? 'currentColor' : 'none'} />
        </button>
      </div>

      <h3 className={styles.title}>{episode.name}</h3>

      <div className={styles.footer}>
        <span className={styles.meta}>
          <Calendar size={14} className={styles.icon} />
          {episode.air_date}
        </span>
        <span className={styles.meta}>
          <Users size={14} className={styles.icon} />
          {episode.characters?.length || 0} personajes
        </span>
      </div>
    </article>
  );
}
