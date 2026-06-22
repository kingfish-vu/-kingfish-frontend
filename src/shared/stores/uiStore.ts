import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Density } from '../types/common.types';
import { STORAGE_KEYS } from '../utils/constants';

interface UIState {
  language: string;
  selectedModule: string;
  density: Density;
  isSearchOpen: boolean;
  isNotificationOpen: boolean;
  isFullscreen: boolean;
}

interface UIActions {
  setLanguage: (language: string) => void;
  setSelectedModule: (module: string) => void;
  setDensity: (density: Density) => void;
  toggleSearch: () => void;
  setSearchOpen: (open: boolean) => void;
  toggleNotifications: () => void;
  setNotificationOpen: (open: boolean) => void;
  toggleFullscreen: () => void;
}

type UIStore = UIState & UIActions;

export const useUIStore = create<UIStore>()(
  persist(
    (set, get) => ({
      // State
      language: 'en',
      selectedModule: 'dashboard',
      density: 'comfortable',
      isSearchOpen: false,
      isNotificationOpen: false,
      isFullscreen: false,

      // Actions
      setLanguage: (language: string) => {
        document.documentElement.lang = language;
        set({ language });
      },

      setSelectedModule: (selectedModule: string) => {
        set({ selectedModule });
      },

      setDensity: (density: Density) => {
        document.documentElement.setAttribute('data-density', density);
        set({ density });
      },

      toggleSearch: () => {
        set({ isSearchOpen: !get().isSearchOpen });
      },

      setSearchOpen: (isSearchOpen: boolean) => {
        set({ isSearchOpen });
      },

      toggleNotifications: () => {
        set({ isNotificationOpen: !get().isNotificationOpen });
      },

      setNotificationOpen: (isNotificationOpen: boolean) => {
        set({ isNotificationOpen });
      },

      toggleFullscreen: () => {
        const isFullscreen = !get().isFullscreen;
        if (isFullscreen) {
          document.documentElement.requestFullscreen?.().catch(() => {
            /* silently fail if not supported */
          });
        } else {
          document.exitFullscreen?.().catch(() => {
            /* silently fail */
          });
        }
        set({ isFullscreen });
      },
    }),
    {
      name: STORAGE_KEYS.LANGUAGE,
      partialize: (state) => ({
        language: state.language,
        selectedModule: state.selectedModule,
        density: state.density,
      }),
    },
  ),
);
