import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { SidebarToggledState, VerticalStyle } from '../types/common.types';
import { STORAGE_KEYS } from '../utils/constants';

interface SidebarState {
  isCollapsed: boolean;
  toggledState: SidebarToggledState;
  verticalStyle: VerticalStyle;
  isMobileOpen: boolean;
  hovering: boolean;
}

interface SidebarActions {
  toggleSidebar: () => void;
  setToggledState: (state: SidebarToggledState) => void;
  setVerticalStyle: (style: VerticalStyle) => void;
  setMobileOpen: (open: boolean) => void;
  setHovering: (hovering: boolean) => void;
  closeMobile: () => void;
}

type SidebarStore = SidebarState & SidebarActions;

export const useSidebarStore = create<SidebarStore>()(
  persist(
    (set, get) => ({
      // State
      isCollapsed: false,
      toggledState: 'open',
      verticalStyle: 'default',
      isMobileOpen: false,
      hovering: false,

      // Actions
      toggleSidebar: () => {
        const current = get().toggledState;
        const next: SidebarToggledState = current === 'open' ? 'close' : 'open';
        set({
          toggledState: next,
          isCollapsed: next === 'close',
        });
      },

      setToggledState: (toggledState: SidebarToggledState) => {
        set({
          toggledState,
          isCollapsed: toggledState !== 'open',
        });
      },

      setVerticalStyle: (verticalStyle: VerticalStyle) => {
        set({ verticalStyle });
      },

      setMobileOpen: (isMobileOpen: boolean) => {
        set({ isMobileOpen });
      },

      setHovering: (hovering: boolean) => {
        set({ hovering });
      },

      closeMobile: () => {
        set({ isMobileOpen: false });
      },
    }),
    {
      name: STORAGE_KEYS.SIDEBAR_STATE,
      partialize: (state) => ({
        isCollapsed: state.isCollapsed,
        toggledState: state.toggledState,
        verticalStyle: state.verticalStyle,
      }),
    },
  ),
);
