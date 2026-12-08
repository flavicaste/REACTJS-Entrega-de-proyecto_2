import { createContext, useCallback, useContext, useMemo } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

const FavoritesContext = createContext(null);

const STORAGE_KEYS = {
  characters: 'rm_explorer_fav_characters_v1',
  episodes: 'rm_explorer_fav_episodes_v1',
};

export function FavoritesProvider({ children }) {
  const [favoriteCharacters, setFavoriteCharacters] = useLocalStorage(
    STORAGE_KEYS.characters,
    []
  );
  const [favoriteEpisodes, setFavoriteEpisodes] = useLocalStorage(
    STORAGE_KEYS.episodes,
    []
  );

  const isCharacterFavorite = useCallback(
    (id) => favoriteCharacters.some((char) => char.id === id),
    [favoriteCharacters]
  );

  const toggleCharacterFavorite = useCallback(
    (character) => {
      setFavoriteCharacters((prev) => {
        const exists = prev.some((item) => item.id === character.id);
        if (exists) {
          return prev.filter((item) => item.id !== character.id);
        }
        return [character, ...prev];
      });
    },
    [setFavoriteCharacters]
  );

  const isEpisodeFavorite = useCallback(
    (id) => favoriteEpisodes.some((ep) => ep.id === id),
    [favoriteEpisodes]
  );

  const toggleEpisodeFavorite = useCallback(
    (episode) => {
      setFavoriteEpisodes((prev) => {
        const exists = prev.some((item) => item.id === episode.id);
        if (exists) {
          return prev.filter((item) => item.id !== episode.id);
        }
        return [episode, ...prev];
      });
    },
    [setFavoriteEpisodes]
  );

  const clearFavoriteCharacters = useCallback(
    () => setFavoriteCharacters([]),
    [setFavoriteCharacters]
  );

  const clearFavoriteEpisodes = useCallback(
    () => setFavoriteEpisodes([]),
    [setFavoriteEpisodes]
  );

  const totalFavorites = favoriteCharacters.length + favoriteEpisodes.length;

  const value = useMemo(
    () => ({
      favoriteCharacters,
      favoriteEpisodes,
      totalFavorites,
      isCharacterFavorite,
      toggleCharacterFavorite,
      isEpisodeFavorite,
      toggleEpisodeFavorite,
      clearFavoriteCharacters,
      clearFavoriteEpisodes,
    }),
    [
      favoriteCharacters,
      favoriteEpisodes,
      totalFavorites,
      isCharacterFavorite,
      toggleCharacterFavorite,
      isEpisodeFavorite,
      toggleEpisodeFavorite,
      clearFavoriteCharacters,
      clearFavoriteEpisodes,
    ]
  );

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (!context) {
    throw new Error('useFavorites debe utilizarse dentro de FavoritesProvider');
  }
  return context;
}
