/**
 * Xintra Design System — MUI Typography
 *
 * Uses the Poppins font family with Xintra's type-scale tokens.
 * Weights: 300 (Light) · 400 (Regular) · 500 (Medium) · 600 (SemiBold) · 700 (Bold)
 */
const FONT_FAMILY = "'Poppins', sans-serif";

export const xintraTypography = {
  fontFamily: FONT_FAMILY,
  fontWeightLight: 300,
  fontWeightRegular: 400,
  fontWeightMedium: 500,
  fontWeightBold: 700,

  /* ------------------------------------------------------------------
     Headings
     ---------------------------------------------------------------- */
  h1: {
    fontFamily: FONT_FAMILY,
    fontWeight: 600,
    fontSize: '2.25rem',   // 36px
    lineHeight: 1.25,
    letterSpacing: '-0.01em',
  },
  h2: {
    fontFamily: FONT_FAMILY,
    fontWeight: 600,
    fontSize: '1.875rem',  // 30px
    lineHeight: 1.3,
    letterSpacing: '-0.005em',
  },
  h3: {
    fontFamily: FONT_FAMILY,
    fontWeight: 600,
    fontSize: '1.5rem',    // 24px
    lineHeight: 1.35,
  },
  h4: {
    fontFamily: FONT_FAMILY,
    fontWeight: 600,
    fontSize: '1.25rem',   // 20px
    lineHeight: 1.4,
  },
  h5: {
    fontFamily: FONT_FAMILY,
    fontWeight: 600,
    fontSize: '1.125rem',  // 18px
    lineHeight: 1.45,
  },
  h6: {
    fontFamily: FONT_FAMILY,
    fontWeight: 600,
    fontSize: '1rem',      // 16px
    lineHeight: 1.5,
  },

  /* ------------------------------------------------------------------
     Body / Utility
     ---------------------------------------------------------------- */
  subtitle1: {
    fontFamily: FONT_FAMILY,
    fontWeight: 500,
    fontSize: '0.9375rem', // 15px
    lineHeight: 1.5,
  },
  subtitle2: {
    fontFamily: FONT_FAMILY,
    fontWeight: 500,
    fontSize: '0.875rem',  // 14px
    lineHeight: 1.5,
  },
  body1: {
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    fontSize: '0.875rem',  // 14px — Xintra base
    lineHeight: 1.5,
  },
  body2: {
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    fontSize: '0.8125rem', // 13px
    lineHeight: 1.5,
  },
  caption: {
    fontFamily: FONT_FAMILY,
    fontWeight: 400,
    fontSize: '0.75rem',   // 12px
    lineHeight: 1.5,
  },
  overline: {
    fontFamily: FONT_FAMILY,
    fontWeight: 600,
    fontSize: '0.6875rem', // 11px
    lineHeight: 1.5,
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },

  /* ------------------------------------------------------------------
     Buttons
     ---------------------------------------------------------------- */
  button: {
    fontFamily: FONT_FAMILY,
    fontWeight: 500,
    fontSize: '0.8125rem', // 13px
    lineHeight: 1.5,
    textTransform: 'none', // Xintra does NOT uppercase buttons
  },
};
