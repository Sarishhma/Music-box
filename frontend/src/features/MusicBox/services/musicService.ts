
import { apiClient } from '@/lib/apiCient';
import { SongsApiResponse } from '../types/music';

export const musicService = {
  // Fetch all songs
  getSongs: async (): Promise<SongsApiResponse> => {
    const response = await apiClient.get<SongsApiResponse>('/songs'); // Adjust path according to your backend route
    return response.data;
  },
};