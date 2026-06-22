/** API Configuration */
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL ?? '/api';
export const API_TIMEOUT = 30_000;

/** Storage Keys */
export const STORAGE_KEYS = {
  ACCESS_TOKEN: 'xintra_access_token',
  REFRESH_TOKEN: 'xintra_refresh_token',
  USER: 'xintra_user',
  THEME_MODE: 'xintra_theme_mode',
  MENU_STYLE: 'xintra_menu_style',
  HEADER_STYLE: 'xintra_header_style',
  SIDEBAR_STATE: 'xintra_sidebar_state',
  LANGUAGE: 'xintra_language',
  DENSITY: 'xintra_density',
  PRIMARY_COLOR: 'xintra_primary_color',
} as const;

/** Default Pagination */
export const DEFAULT_PAGE_SIZE = 10;
export const PAGE_SIZE_OPTIONS = [10, 25, 50, 100] as const;

/** Theme Defaults */
export const DEFAULT_PRIMARY_COLOR = '#5c67f7';
export const SIDEBAR_WIDTH = 250;
export const SIDEBAR_COLLAPSED_WIDTH = 80;
export const HEADER_HEIGHT = 64;
export const FOOTER_HEIGHT = 48;

/** Breakpoints matching MUI defaults */
export const BREAKPOINTS = {
  xs: 0,
  sm: 600,
  md: 900,
  lg: 1200,
  xl: 1536,
} as const;

/** Transition durations (ms) */
export const TRANSITIONS = {
  sidebar: 300,
  theme: 200,
  dropdown: 150,
  modal: 250,
} as const;

/** Z-index layers */
export const Z_INDEX = {
  sidebar: 1200,
  header: 1100,
  dropdown: 1300,
  modal: 1400,
  tooltip: 1500,
  notification: 1600,
} as const;

/** Date/Time Formats */
export const DATE_FORMATS = {
  display: 'MMM DD, YYYY',
  input: 'YYYY-MM-DD',
  datetime: 'MMM DD, YYYY HH:mm',
  time: 'HH:mm',
  relative: 'fromNow',
} as const;

/** Supported Languages */
export const LANGUAGES = [
  { code: 'en', label: 'English', flag: '🇺🇸' },
  { code: 'fr', label: 'Français', flag: '🇫🇷' },
  { code: 'de', label: 'Deutsch', flag: '🇩🇪' },
  { code: 'es', label: 'Español', flag: '🇪🇸' },
  { code: 'pt', label: 'Português', flag: '🇧🇷' },
] as const;

/** Color palette names */
export const PRIMARY_COLORS = [
  { name: 'Default', value: '#5c67f7' },
  { name: 'Teal', value: '#00d8d8' },
  { name: 'Green', value: '#21ce9e' },
  { name: 'Purple', value: '#7b76fe' },
  { name: 'Orange', value: '#fd612b' },
  { name: 'Pink', value: '#fe549b' },
  { name: 'Info', value: '#0ea5e8' },
] as const;

/** Routes */
export const ROUTES = {
  HOME: '/',
  LOGIN: '/login',
  REGISTER: '/register',
  FORGOT_PASSWORD: '/forgot-password',
  RESET_PASSWORD: '/reset-password',
  DASHBOARD: '/dashboard',
  PROFILE: '/profile',
  SETTINGS: '/settings',
} as const;

/** HTTP Status Codes */
export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  SERVER_ERROR: 500,
} as const;
