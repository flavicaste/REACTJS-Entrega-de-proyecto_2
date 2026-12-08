import { useState } from 'react';
import { Heart, Trash2, Tv, Users } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import { CharacterCard } from '../characters/CharacterCard';
import { EpisodeCard } from '../episodes/EpisodeCard';
import styles from './FavoritesView.module.css';

export function FavoritesView({ onSelectCharacter, onSelectEpisode, onExplore }) {
  const {
    favoriteCharacters,
    favoriteEpisodes,
    clearFavoriteCharacters,
    clearFavoriteEpisodes,
  } = useFavorites();

  const [section, setSection] = useState('characters');

  const isCharacters = section === 'characters';
  const currentList = isCharacters ? favoriteCharacters : favoriteEpisodes;

  return (
    <section className={styles.wrapper} aria-label="Colección de favoritos">
      <div className={styles.toolbar}>
        <div className={styles.tabs} role="tablist" aria-label="Categorías de favoritos">
          <button
            type="button"
            role="tab"
            aria-selected={isCharacters}
            className={`${styles.tab} ${isCharacters ? styles.tabActive : ''}`}
            onClick={() => setSection('characters')}
          >
            <Users size={16} />
            <span>Personajes</span>
            <span className={styles.pill}>{favoriteCharacters.length}</span>
          </button>

          <button
            type="button"
            role="tab"
            aria-selected={!isCharacters}
            className={`${styles.tab} ${!isCharacters ? styles.tabActive : ''}`}
            onClick={() => setSection('episodes')}
          >
            <Tv size={16} />
            <span>Episodios</span>
            <span className={styles.pill}>{favoriteEpisodes.length}</span>
          </button>
        </div>

        {currentList.length > 0 && (
          <button
            type="button"
            className={styles.clearBtn}
            onClick={isCharacters ? clearFavoriteCharacters : clearFavoriteEpisodes}
          >
            <Trash2 size={15} />
            <span>Vaciar {isCharacters ? 'personajes' : 'episodios'}</span>
          </button>
        )}
      </div>

      {currentList.length === 0 ? (
        <div className={styles.emptyCard}>
          <div className={styles.emptyIcon}>
            <Heart size={30} />
          </div>
          <h3>
            Aún no tienes {isCharacters ? 'personajes' : 'episodios'} en favoritos
          </h3>
          <p>
            Pulsa el icono de corazón en cualquier {isCharacters ? 'personaje' : 'episodio'} para
            guardarlo aquí de forma permanente.
          </p>
          <button
            type="button"
            className={styles.exploreBtn}
            onClick={() => onExplore(isCharacters ? 'characters' : 'episodes')}
          >
            Explorar {isCharacters ? 'personajes' : 'episodios'}
          </button>
        </div>
      ) : isCharacters ? (
        <div className={styles.charGrid}>
          {favoriteCharacters.map((character) => (
            <CharacterCard
              key={character.id}
              character={character}
              onSelect={onSelectCharacter}
            />
          ))}
        </div>
      ) : (
        <div className={styles.epGrid}>
          {favoriteEpisodes.map((episode) => (
            <EpisodeCard
              key={episode.id}
              episode={episode}
              onSelect={onSelectEpisode}
            />
          ))}
        </div>
      )}
    </section>
  );
}
