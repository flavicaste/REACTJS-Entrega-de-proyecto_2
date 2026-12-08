export const STATUS_LABELS = {
  Alive: 'Vivo',
  Dead: 'Fallecido',
  unknown: 'Desconocido',
};

export const GENDER_LABELS = {
  Female: 'Femenino',
  Male: 'Masculino',
  Genderless: 'Sin género',
  unknown: 'Desconocido',
};

export const SPECIES_OPTIONS = [
  { value: '', label: 'Todas las especies' },
  { value: 'Human', label: 'Humano' },
  { value: 'Alien', label: 'Alienígena' },
  { value: 'Humanoid', label: 'Humanoide' },
  { value: 'Robot', label: 'Robot' },
  { value: 'Animal', label: 'Animal' },
  { value: 'Mythological Creature', label: 'Criatura mitológica' },
  { value: 'Cronenberg', label: 'Cronenberg' },
  { value: 'Poopybutthole', label: 'Poopybutthole' },
  { value: 'Disease', label: 'Enfermedad' },
];

export const SEASON_OPTIONS = [
  { value: '', label: 'Todas las temporadas' },
  { value: 'S01', label: 'Temporada 1' },
  { value: 'S02', label: 'Temporada 2' },
  { value: 'S03', label: 'Temporada 3' },
  { value: 'S04', label: 'Temporada 4' },
  { value: 'S05', label: 'Temporada 5' },
];

export function translateStatus(status) {
  return STATUS_LABELS[status] || status || 'Desconocido';
}

export function translateGender(gender) {
  return GENDER_LABELS[gender] || gender || 'Desconocido';
}

export function extractIdsFromUrls(urls = []) {
  return urls
    .map((url) => {
      const segments = String(url).split('/');
      const id = Number(segments[segments.length - 1]);
      return Number.isFinite(id) ? id : null;
    })
    .filter((id) => id !== null);
}

export function formatEpisodeSeason(episodeCode = '') {
  const match = episodeCode.match(/^S(\d+)E(\d+)$/i);
  if (!match) return episodeCode;
  return `Temp. ${Number(match[1])} · Ep. ${Number(match[2])}`;
}
