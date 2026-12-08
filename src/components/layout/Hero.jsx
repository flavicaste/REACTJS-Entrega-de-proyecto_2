import { Sparkles } from 'lucide-react';
import styles from './Hero.module.css';

const HERO_COPY = {
  characters: {
    pill: '826 personajes en el multiverso',
    title: 'Explora todos los',
    highlight: 'Personajes',
    description:
      'Busca por nombre, filtra por estado vital, especie o género, inspecciona sus episodios y guarda tus favoritos.',
  },
  episodes: {
    pill: '5 temporadas interdimensionales',
    title: 'Guía completa de',
    highlight: 'Episodios',
    description:
      'Recorre cada capítulo de la serie, filtra por temporada y descubre qué personajes aparecieron en cada aventura.',
  },
  locations: {
    pill: 'Planetas, estaciones y dimensiones',
    title: 'Mapa de',
    highlight: 'Localizaciones',
    description:
      'Navega por las dimensiones conocidas del multiverso y consulta la lista de residentes de cada ubicación.',
  },
  favorites: {
    pill: 'Guardado automáticamente en tu navegador',
    title: 'Tu colección de',
    highlight: 'Favoritos',
    description:
      'Accede rápidamente a los personajes y episodios que marcaste como favoritos desde cualquier sesión.',
  },
};

export function Hero({ activeTab }) {
  const copy = HERO_COPY[activeTab] || HERO_COPY.characters;

  return (
    <section className={styles.hero}>
      <div className="container">
        <div className={styles.pill}>
          <Sparkles size={14} />
          <span>{copy.pill}</span>
        </div>
        <h1 className={styles.title}>
          {copy.title} <span className={styles.highlight}>{copy.highlight}</span>
        </h1>
        <p className={styles.description}>{copy.description}</p>
      </div>
    </section>
  );
}
