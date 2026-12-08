# Rick & Morty Explorer (React + Vite)

Aplicación web interactiva desarrollada en **React** y **Vite** que consume [The Rick and Morty API](https://rickandmortyapi.com/) para explorar personajes, episodios y localizaciones del multiverso, con sistema de favoritos persistente en `localStorage`.

🌐 **Demo en vivo (GitHub Pages):** https://flavicaste.github.io/REACTJS-Entrega-de-proyecto_2/

## Funcionalidades incluidas

- **Búsqueda y filtrado de personajes**: buscador con *debounce* por nombre y filtros combinables por estado (`Alive`, `Dead`, `Unknown`), especie y género, con contador de resultados y botón de reinicio.
- **Detalle completo de personaje**: modal interactivo con estado, especie, género, origen, última localización y listado navegable de todos los episodios en los que aparece.
- **Explorador de episodios**: búsqueda por título, filtro por temporada (`S01`–`S05`) y modal de detalle con el reparto completo de personajes enlazados a su ficha.
- **Explorador de localizaciones**: búsqueda por nombre, tipo y dimensión, con detalle de residentes enlazados a su ficha de personaje.
- **Favoritos con `localStorage`**: guarda personajes y episodios favoritos en un contexto global (`FavoritesContext`) persistido automáticamente entre sesiones, con sección dedicada y gestión individual o masiva.
- **Paginación, estados de carga y manejo de errores**: *skeletons* y *loader* temático, diferenciación entre búsqueda sin resultados (404) y error de red con botón de reintento.
- **Diseño responsive**: adaptado a móvil, tableta y escritorio con CSS Modules y variables CSS.

## Arquitectura del proyecto

```text
src/
├── components/
│   ├── characters/   # Filtros, tarjetas, listado y modal de detalle de personajes
│   ├── common/       # Loader, ErrorState, Pagination, StatusBadge y Modal reutilizables
│   ├── episodes/     # Filtros, tarjetas, listado y modal de detalle de episodios
│   ├── favorites/    # Vista de favoritos (personajes y episodios)
│   ├── layout/       # Header, Hero y Footer
│   └── locations/    # Listado y modal de detalle de localizaciones
├── context/          # FavoritesContext con persistencia en localStorage
├── hooks/            # useDebounce y useLocalStorage
├── services/         # Cliente centralizado para The Rick and Morty API
├── styles/           # variables.css y global.css
└── utils/            # Helpers de formato, traducciones y extracción de IDs
```

## Scripts disponibles

```bash
# Instalar dependencias
npm install

# Ejecutar servidor de desarrollo
npm run dev

# Generar build de producción
npm run build

# Previsualizar build de producción
npm run preview

# Desplegar manualmente a la rama gh-pages
npm run deploy
```

## Cómo publicar en GitHub Pages

El proyecto ya incluye `base: './'` en `vite.config.js` y dos formas listas para desplegar:

### Opción 1: Despliegue automático con GitHub Actions (recomendado)
1. Inicializa git y sube el repositorio a GitHub en la rama `main`:
   ```bash
   git init
   git add .
   git commit -m "feat: Rick and Morty Explorer en React"
   git branch -M main
   git remote add origin https://github.com/TU_USUARIO/TU_REPOSITORIO.git
   git push -u origin main
   ```
2. En tu repositorio de GitHub, ve a **Settings → Pages → Build and deployment → Source** y selecciona **GitHub Actions**.
3. En pocos segundos se ejecutará el workflow `.github/workflows/deploy.yml` y tendrás tu enlace público navegable en `https://TU_USUARIO.github.io/TU_REPOSITORIO/`.

### Opción 2: Despliegue directo con `gh-pages`
```bash
npm run deploy
```
Luego en **Settings → Pages** selecciona la rama `gh-pages` y carpeta `/ (root)`.
