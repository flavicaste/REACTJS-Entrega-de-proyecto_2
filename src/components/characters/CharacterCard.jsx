import { Heart, MapPin, Tv } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { StatusBadge } from '../common/StatusBadge';
import styles from './CharacterCard.module.css';

export function CharacterCard({ character, onSelect }) {
  const { isCharacterFavorite, toggleCharacterFavorite } = useFavorites();
  const favorite = isCharacterFavorite(character.id);

  const handleFavoriteClick = (event) => {
    event.stopPropagation();
    toggleCharacterFavorite(character);
  };

  return (
    <article
      className={styles.card}
      onClick={() => onSelect(character)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(character);
        }
      }}
      tabIndex={0}
      role="button"
      aria-label={`Ver detalles de ${character.name}`}
    >
      <div className={styles.media}>
        <img
          src={character.image}
          alt={character.name}
          loading="lazy"
          className={styles.image}
        />
        <div className={styles.topOverlay}>
          <StatusBadge status={character.status} species={character.species} />
          <button
            type="button"
            className={`${styles.favBtn} ${favorite ? styles.favActive : ''}`}
            onClick={handleFavoriteClick}
            aria-label={
              favorite
                ? `Quitar a ${character.name} de favoritos`
                : `Añadir a ${character.name} a favoritos`
            }
            aria-pressed={favorite}
          >
            <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <div className={styles.body}>
        <h3 className={styles.name}>{character.name}</h3>

        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <MapPin size={14} className={styles.icon} aria-hidden="true" />
            <span className={styles.metaText} title={character.location?.name}>
              {character.location?.name || 'Desconocida'}
            </span>
          </div>

          <div className={styles.metaItem}>
            <Tv size={14} className={styles.icon} aria-hidden="true" />
            <span className={styles.metaText}>
              {character.episode?.length || 0}{' '}
              {character.episode?.length === 1 ? 'episodio' : 'episodios'}
            </span>
          </div>
        </div>
      </div>
    </article>
  );
}
