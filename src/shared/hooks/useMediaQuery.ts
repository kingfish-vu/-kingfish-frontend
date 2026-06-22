import { useSyncExternalStore } from 'react';

/**
 * Subscribe to a CSS media query and get a boolean match state.
 *
 * @param query - CSS media query string (e.g. '(min-width: 768px)')
 * @returns Whether the media query currently matches
 *
 * @example
 * const isMobile = useMediaQuery('(max-width: 899px)');
 * const isDesktop = useMediaQuery('(min-width: 1200px)');
 * const prefersDark = useMediaQuery('(prefers-color-scheme: dark)');
 */
export function useMediaQuery(query: string): boolean {
  return useSyncExternalStore(
    (onStoreChange) => {
      if (typeof window === 'undefined') return () => undefined;

      const mediaQuery = window.matchMedia(query);
      mediaQuery.addEventListener('change', onStoreChange);
      return () => mediaQuery.removeEventListener('change', onStoreChange);
    },
    () => {
      if (typeof window === 'undefined') return false;
      return window.matchMedia(query).matches;
    },
    () => false,
  );
}

/** Pre-built breakpoint hooks matching MUI breakpoints */
export function useIsMobile(): boolean {
  return useMediaQuery('(max-width: 899px)');
}

export function useIsTablet(): boolean {
  return useMediaQuery('(min-width: 600px) and (max-width: 1199px)');
}

export function useIsDesktop(): boolean {
  return useMediaQuery('(min-width: 1200px)');
}
