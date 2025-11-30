import axios from 'axios';
import type { SearchResult } from '../types';
import { NOMINATIM_API } from '../constants';

export const searchLocation = async (query: string): Promise<SearchResult[]> => {
  if (!query.trim()) return [];

  try {
    const response = await axios.get(NOMINATIM_API, {
      params: {
        q: query,
        format: 'json',
        limit: 5,
      },
    });

    return response.data;
  } catch (error) {
    console.error('Geocoding error:', error);
    return [];
  }
};
