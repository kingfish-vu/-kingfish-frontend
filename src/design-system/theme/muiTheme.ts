/**
 * Xintra Design System — MUI Theme
 *
 * Composes palette + typography + component overrides into a single theme.
 * Exports pre-built light/dark instances and a factory for runtime creation.
 */
import { createTheme, type Theme, type ThemeOptions } from '@mui/material/styles';

import { createXintraPalette } from './palette';
import { xintraTypography } from './typography';
import { xintraComponents } from './components';

/* --------------------------------------------------------------------------
   Breakpoints — match Xintra's grid
   -------------------------------------------------------------------------- */
const breakpoints = {
  values: {
    xs: 0,
    sm: 576,
    md: 768,
    lg: 992,
    xl: 1200,
  },
} as const;

/* --------------------------------------------------------------------------
   Shape
   -------------------------------------------------------------------------- */
const shape = {
  borderRadius: 6, // 0.375rem — Xintra default
} as const;

/* --------------------------------------------------------------------------
   Factory
   -------------------------------------------------------------------------- */
export function createXintraTheme(mode: 'light' | 'dark'): Theme {
  const options: ThemeOptions = {
    palette: createXintraPalette(mode),
    typography: xintraTypography,
    breakpoints,
    shape,
    components: xintraComponents,
    cssVariables: false, // we manage CSS vars ourselves in tokens/index.css
  };

  return createTheme(options);
}

/* --------------------------------------------------------------------------
   Pre-built instances (tree-shakeable if unused)
   -------------------------------------------------------------------------- */
export const xintraLightTheme: Theme = createXintraTheme('light');
export const xintraDarkTheme: Theme = createXintraTheme('dark');
