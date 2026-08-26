import { useQuery } from '@tanstack/react-query';
import { musicService } from '../services/musicService';

export const useMusic = () => {
  return useQuery({
    queryKey: ['songsList'],
    queryFn: musicService.getSongs,
  });
};