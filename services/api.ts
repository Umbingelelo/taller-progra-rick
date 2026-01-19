import { Character, CharacterResponse, Episode, FilterParams } from '../types';

const BASE_URL = 'https://rickandmortyapi.com/api';

/**
 * Helper to handle fetch responses and errors
 */
async function fetcher<T>(url: string): Promise<T> {
  const response = await fetch(url);
  if (!response.ok) {
    if (response.status === 404) {
      throw new Error('NOT_FOUND');
    }
    throw new Error(`API Error: ${response.statusText}`);
  }
  return response.json();
}

/**
 * Fetch characters with pagination and filters
 */
export const getCharacters = async (params: FilterParams): Promise<CharacterResponse> => {
  const searchParams = new URLSearchParams();
  
  if (params.page) searchParams.append('page', params.page.toString());
  if (params.name) searchParams.append('name', params.name);
  if (params.status) searchParams.append('status', params.status);
  if (params.species) searchParams.append('species', params.species);
  if (params.gender) searchParams.append('gender', params.gender);

  return fetcher<CharacterResponse>(`${BASE_URL}/character?${searchParams.toString()}`);
};

/**
 * Fetch a single character by ID
 */
export const getCharacterById = async (id: string): Promise<Character> => {
  return fetcher<Character>(`${BASE_URL}/character/${id}`);
};

/**
 * Fetch multiple episodes by extracting IDs from URLs
 * Optimization: The API supports fetching multiple episodes via comma separated IDs: /episode/1,2,3
 */
export const getEpisodesByIds = async (episodeUrls: string[]): Promise<Episode[]> => {
  if (!episodeUrls || episodeUrls.length === 0) return [];

  // Extract IDs from URLs (e.g., https://rickandmortyapi.com/api/episode/1 -> "1")
  const ids = episodeUrls.map(url => url.split('/').pop()).filter(Boolean);
  
  if (ids.length === 0) return [];

  // If there's only one episode, the API returns a single object, not an array. We must handle this.
  const url = `${BASE_URL}/episode/${ids.join(',')}`;
  
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error('Failed to fetch episodes');
    const data = await response.json();
    return Array.isArray(data) ? data : [data];
  } catch (error) {
    console.error("Error fetching episodes:", error);
    return [];
  }
};