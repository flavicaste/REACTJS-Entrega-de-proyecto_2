import { Globe2, Heart, Tv, Users } from 'lucide-react';
import { useFavorites } from '../../context/FavoritesContext';
import styles from './Header.module.css';

const NAV_ITEMS = [
  { id: 'characters', label: 'Personajes', icon: Users },
  { id: 'episodes', label: 'Episodios', icon: Tv },
  { id: 'locations', label: 'Localizaciones', icon: Globe2 },
  { id: 'favorites', label: 'Favoritos', icon: Heart },
];

export function Header({ activeTab, onTabChange }) {
  const { totalFavorites } = useFavorites();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <button
          type="button"
          className={styles.brand}
          onClick={() => onTabChange('characters')}
          aria-label="Ir al inicio de Rick and Morty Explorer"
        >
          <span className={styles.portalDot} aria-hidden="true" />
          <span className={styles.brandText}>
            Rick <span className={styles.amp}>&amp;</span> Morty
            <small className={styles.brandSub}>Explorer</small>
          </span>
        </button>

        <nav className={styles.nav} aria-label="Navegación principal">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => {
            const isActive = activeTab === id;
            return (
              <button
                key={id}
                type="button"
                className={`${styles.navBtn} ${isActive ? styles.active : ''}`}
                onClick={() => onTabChange(id)}
                aria-current={isActive ? 'page' : undefined}
              >
                <Icon size={17} />
                <span>{label}</span>
                {id === 'favorites' && totalFavorites > 0 && (
                  <span className={styles.favBadge}>{totalFavorites}</span>
                )}
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
