export interface Song {
  id: number;
  title: string;
  artist: string;
  audioUrl: string;
  publicId: string | null;
  duration: number | null;
  createAt: string;
  updatedAt: string;
}

export interface SongsApiResponse {
  songs: Song[];
}