import { useState } from 'react';
import { FavoritesProvider } from './context/FavoritesContext';
import { CharacterDetailModal } from './components/characters/CharacterDetailModal';
import { CharacterList } from './components/characters/CharacterList';
import { EpisodeDetailModal } from './components/episodes/EpisodeDetailModal';
import { EpisodeList } from './components/episodes/EpisodeList';
import { FavoritesView } from './components/favorites/FavoritesView';
import { Footer } from './components/layout/Footer';
import { Header } from './components/layout/Header';
import { Hero } from './components/layout/Hero';
import { LocationDetailModal } from './components/locations/LocationDetailModal';
import { LocationList } from './components/locations/LocationList';
import styles from './App.module.css';

export function App() {
  const [activeTab, setActiveTab] = useState('characters');
  const [selectedCharacter, setSelectedCharacter] = useState(null);
  const [selectedEpisode, setSelectedEpisode] = useState(null);
  const [selectedLocation, setSelectedLocation] = useState(null);

  const openCharacter = (character) => {
    setSelectedEpisode(null);
    setSelectedLocation(null);
    setSelectedCharacter(character);
  };

  const openEpisode = (episode) => {
    setSelectedCharacter(null);
    setSelectedLocation(null);
    setSelectedEpisode(episode);
  };

  const openLocation = (location) => {
    setSelectedCharacter(null);
    setSelectedEpisode(null);
    setSelectedLocation(location);
  };

  return (
    <FavoritesProvider>
      <div className={styles.layout}>
        <Header activeTab={activeTab} onTabChange={setActiveTab} />

        <Hero activeTab={activeTab} />

        <main className={`container ${styles.main}`}>
          {activeTab === 'characters' && (
            <CharacterList onSelectCharacter={openCharacter} />
          )}

          {activeTab === 'episodes' && (
            <EpisodeList onSelectEpisode={openEpisode} />
          )}

          {activeTab === 'locations' && (
            <LocationList onSelectLocation={openLocation} />
          )}

          {activeTab === 'favorites' && (
            <FavoritesView
              onSelectCharacter={openCharacter}
              onSelectEpisode={openEpisode}
              onExplore={setActiveTab}
            />
          )}
        </main>

        <Footer />

        <CharacterDetailModal
          character={selectedCharacter}
          onClose={() => setSelectedCharacter(null)}
          onSelectEpisode={openEpisode}
        />

        <EpisodeDetailModal
          episode={selectedEpisode}
          onClose={() => setSelectedEpisode(null)}
          onSelectCharacter={openCharacter}
        />

        <LocationDetailModal
          location={selectedLocation}
          onClose={() => setSelectedLocation(null)}
          onSelectCharacter={openCharacter}
        />
      </div>
    </FavoritesProvider>
  );
}

export default App;
