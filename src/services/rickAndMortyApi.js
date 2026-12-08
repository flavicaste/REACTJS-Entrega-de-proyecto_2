const BASE_URL = 'https://rickandmortyapi.com/api';

class ApiError extends Error {
  constructor(message, status, isNotFound = false) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
    this.isNotFound = isNotFound;
  }
}

async function request(endpoint, { signal } = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${endpoint}`, { signal });
  } catch (err) {
    if (err.name === 'AbortError') {
      throw err;
    }
    throw new ApiError(
      'No se pudo conectar con la API de Rick and Morty. Verifica tu conexión a internet.',
      0,
      false
    );
  }

  if (response.status === 404) {
    throw new ApiError('No se encontraron resultados con esos criterios.', 404, true);
  }

  if (!response.ok) {
    throw new ApiError(
      `Error del servidor (${response.status}). Inténtalo de nuevo en unos momentos.`,
      response.status,
      false
    );
  }

  return response.json();
}

function buildQuery(params) {
  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && String(value).trim() !== '') {
      searchParams.set(key, String(value).trim());
    }
  });
  const qs = searchParams.toString();
  return qs ? `?${qs}` : '';
}

export async function getCharacters(
  { page = 1, name = '', status = '', species = '', gender = '' } = {},
  options = {}
) {
  const query = buildQuery({ page, name, status, species, gender });
  return request(`/character${query}`, options);
}

export async function getCharacterById(id, options = {}) {
  return request(`/character/${id}`, options);
}

export async function getCharactersByIds(ids = [], options = {}) {
  if (!ids.length) return [];
  const data = await request(`/character/${ids.join(',')}`, options);
  return Array.isArray(data) ? data : [data];
}

export async function getEpisodes(
  { page = 1, name = '', episode = '' } = {},
  options = {}
) {
  const query = buildQuery({ page, name, episode });
  return request(`/episode${query}`, options);
}

export async function getEpisodesByIds(ids = [], options = {}) {
  if (!ids.length) return [];
  const data = await request(`/episode/${ids.join(',')}`, options);
  return Array.isArray(data) ? data : [data];
}

export async function getLocations(
  { page = 1, name = '', type = '', dimension = '' } = {},
  options = {}
) {
  const query = buildQuery({ page, name, type, dimension });
  return request(`/location${query}`, options);
}

export { ApiError };
