import { create } from 'zustand';
import { Episode, CheckIn } from '../types';

interface EpisodeState {
  episodes: Episode[];
  checkIns: CheckIn[];
  isLoading: boolean;
  error: string | null;
  addEpisode: (episode: Episode) => void;
  addCheckIn: (checkIn: CheckIn) => void;
  setEpisodes: (episodes: Episode[]) => void;
  setCheckIns: (checkIns: CheckIn[]) => void;
  setLoading: (isLoading: boolean) => void;
  setError: (error: string | null) => void;
}

export const useEpisodeStore = create<EpisodeState>((set) => ({
  episodes: [],
  checkIns: [],
  isLoading: false,
  error: null,

  addEpisode: (episode) =>
    set((state) => ({
      episodes: [episode, ...state.episodes],
    })),

  addCheckIn: (checkIn) =>
    set((state) => ({
      checkIns: [checkIn, ...state.checkIns],
    })),

  setEpisodes: (episodes) => set({ episodes }),

  setCheckIns: (checkIns) => set({ checkIns }),

  setLoading: (isLoading) => set({ isLoading }),

  setError: (error) => set({ error }),
}));
