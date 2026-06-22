/**
 * Xintra Design System — MUI Palette
 *
 * Reads CSS custom properties at runtime so the palette stays in sync with
 * the token layer.  Call `createXintraPalette(mode)` to build either variant.
 */
import type { PaletteOptions } from '@mui/material/styles';

/* --------------------------------------------------------------------------
   Helpers
   -------------------------------------------------------------------------- */

/**
 * Read a CSS custom property from :root and convert space-separated RGB values
 * into an `rgb()` or `rgba()` string.
 *
 * Falls back to `fallback` when running outside a browser (SSR / tests).
 */
function cssVar(name: string, fallback: string): string {
  if (typeof document === 'undefined') return fallback;
  const raw = getComputedStyle(document.documentElement)
    .getPropertyValue(name)
    .trim();
  if (!raw) return fallback;
  // If the value already looks like a hex/rgb/rgba string, return it as-is
  if (raw.startsWith('#') || raw.startsWith('rgb')) return raw;
  // Space-separated RGB → rgb()
  const parts = raw.split(/\s+/);
  if (parts.length === 3) return `rgb(${parts.join(', ')})`;
  return fallback;
}

/* --------------------------------------------------------------------------
   Palette Factory
   -------------------------------------------------------------------------- */

export function createXintraPalette(mode: 'light' | 'dark'): PaletteOptions {
  const isLight = mode === 'light';

  return {
    mode,

    primary: {
      main: cssVar('--xn-primary', '#5c67f7'),
      contrastText: '#ffffff',
    },
    secondary: {
      main: cssVar('--xn-secondary', '#9e5cf7'),
      contrastText: '#ffffff',
    },
    success: {
      main: cssVar('--xn-success', '#21ce9e'),
      contrastText: '#ffffff',
    },
    error: {
      main: cssVar('--xn-danger', '#fb4242'),
      contrastText: '#ffffff',
    },
    warning: {
      main: cssVar('--xn-warning', '#ffc658'),
      contrastText: '#ffffff',
    },
    info: {
      main: cssVar('--xn-info', '#0ea5e8'),
      contrastText: '#ffffff',
    },

    background: {
      default: isLight
        ? cssVar('--xn-body-bg', '#f9fafc')
        : cssVar('--xn-body-bg', '#19191c'),
      paper: isLight
        ? cssVar('--xn-custom-white', '#ffffff')
        : cssVar('--xn-custom-white', '#19191c'),
    },

    text: {
      primary: isLight
        ? cssVar('--xn-default-text-color', '#212b37')
        : cssVar('--xn-default-text-color', '#ffffff'),
      secondary: isLight
        ? cssVar('--xn-text-muted', '#6e829f')
        : cssVar('--xn-text-muted', '#ffffff'),
      disabled: isLight
        ? 'rgba(33, 43, 55, 0.38)'
        : 'rgba(255, 255, 255, 0.38)',
    },

    divider: isLight
      ? cssVar('--xn-default-border', '#ecf3fb')
      : 'rgba(255, 255, 255, 0.1)',

    action: {
      hover: isLight
        ? 'rgba(92, 103, 247, 0.04)'
        : 'rgba(92, 103, 247, 0.08)',
      selected: isLight
        ? 'rgba(92, 103, 247, 0.08)'
        : 'rgba(92, 103, 247, 0.16)',
      focus: isLight
        ? 'rgba(92, 103, 247, 0.12)'
        : 'rgba(92, 103, 247, 0.12)',
    },
  };
}
