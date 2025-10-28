import { create } from 'zustand';
import { User, UserPreferences } from '../types';

interface UserState {
  user: User | null;
  preferences: UserPreferences;
  isAuthenticated: boolean;
  setUser: (user: User | null) => void;
  updatePreferences: (preferences: Partial<UserPreferences>) => void;
  logout: () => void;
}

const defaultPreferences: UserPreferences = {
  notifications: {
    checkinReminders: true,
    weeklyReport: true,
    interventionSuggestions: true,
  },
  lowStimulusMode: false,
};

export const useUserStore = create<UserState>((set) => ({
  user: null,
  preferences: defaultPreferences,
  isAuthenticated: false,

  setUser: (user) => set({ user, isAuthenticated: !!user }),

  updatePreferences: (newPreferences) =>
    set((state) => ({
      preferences: {
        ...state.preferences,
        ...newPreferences,
        notifications: {
          ...state.preferences.notifications,
          ...(newPreferences.notifications || {}),
        },
      },
    })),

  logout: () =>
    set({
      user: null,
      isAuthenticated: false,
      preferences: defaultPreferences,
    }),
}));
