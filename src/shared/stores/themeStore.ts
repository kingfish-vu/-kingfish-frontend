import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface ThemeState {
  mode: 'light' | 'dark';
  menuStyle: 'light' | 'dark' | 'color' | 'gradient' | 'transparent';
  headerStyle: 'light' | 'dark' | 'color' | 'gradient' | 'transparent';
  navLayout: 'vertical' | 'horizontal';
  verticalStyle: 'default' | 'closed' | 'icontext' | 'overlay' | 'detached' | 'doublemenu';
  toggled: string;
  width: 'fullwidth' | 'boxed';
  pageStyle: 'classic' | 'modern';
  // Actions
  toggleDarkMode: () => void;
  setMenuStyle: (style: ThemeState['menuStyle']) => void;
  setHeaderStyle: (style: ThemeState['headerStyle']) => void;
  setNavLayout: (layout: ThemeState['navLayout']) => void;
  setToggled: (toggled: string) => void;
  setWidth: (width: ThemeState['width']) => void;
  syncToDOM: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set, get) => ({
      mode: 'light',
      menuStyle: 'dark',
      headerStyle: 'light',
      navLayout: 'vertical',
      verticalStyle: 'default',
      toggled: 'close',
      width: 'fullwidth',
      pageStyle: 'classic',

      toggleDarkMode: () => {
        const newMode = get().mode === 'light' ? 'dark' : 'light';
        set({
          mode: newMode,
          menuStyle: newMode === 'dark' ? 'dark' : 'dark',
          headerStyle: newMode === 'dark' ? 'transparent' : 'light',
        });
        get().syncToDOM();
      },

      setMenuStyle: (menuStyle) => { set({ menuStyle }); get().syncToDOM(); },
      setHeaderStyle: (headerStyle) => { set({ headerStyle }); get().syncToDOM(); },
      setNavLayout: (navLayout) => { set({ navLayout }); get().syncToDOM(); },
      setToggled: (toggled) => { set({ toggled }); get().syncToDOM(); },
      setWidth: (width) => { set({ width }); get().syncToDOM(); },

      syncToDOM: () => {
        const state = get();
        const html = document.documentElement;
        html.setAttribute('class', state.mode);
        html.setAttribute('data-nav-layout', state.navLayout);
        html.setAttribute('data-menu-styles', state.menuStyle);
        html.setAttribute('data-header-styles', state.headerStyle);
        html.setAttribute('data-toggled', state.toggled);
        html.setAttribute('data-width', state.width);
        if (state.verticalStyle !== 'default') {
          html.setAttribute('data-vertical-style', state.verticalStyle);
        }
      },
    }),
    {
      name: 'xintra-theme',
      onRehydrateStorage: () => (state) => {
        if (state) {
          setTimeout(() => state.syncToDOM(), 0);
        }
      },
    }
  )
);
