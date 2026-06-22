// ─── Types ──────────────────────────────────────────────────────────────────
export type {
  ID,
  Nullable,
  Optional,
  PartialBy,
  RequiredBy,
  SortDirection,
  SortConfig,
  PaginationParams,
  PaginationMeta,
  FilterOperator,
  FilterCondition,
  DateRange,
  KeyValue,
  SelectOption,
  BreadcrumbItem,
  BadgeConfig,
  StatusType,
  ThemeMode,
  MenuStyle,
  HeaderStyle,
  PageStyle,
  LayoutWidth,
  SidebarToggledState,
  VerticalStyle,
  Direction,
  Density,
  Notification,
} from './types/common.types';

export type {
  ApiResponse,
  PaginatedResponse,
  ApiError,
  ValidationError,
  ListQueryParams,
  MutationResponse,
  DeleteResponse,
  BulkOperationResponse,
  FileUploadResponse,
  HealthCheckResponse,
  RequestConfig,
} from './types/api.types';

export type {
  UserRole,
  Permission,
  User,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  ForgotPasswordRequest,
  ResetPasswordRequest,
  ChangePasswordRequest,
  RefreshTokenRequest,
  RefreshTokenResponse,
  AuthState,
  AuthActions,
} from './types/auth.types';

// ─── Stores ─────────────────────────────────────────────────────────────────
export { useAuthStore } from './stores/authStore';
export { useSidebarStore } from './stores/sidebarStore';
export { useThemeStore } from './stores/themeStore';
export { useUIStore } from './stores/uiStore';

// ─── API ────────────────────────────────────────────────────────────────────
export { default as apiClient } from './api/apiClient';
export { queryClient } from './api/queryClient';
export { queryKeys } from './api/queryKeys';

// ─── Hooks ──────────────────────────────────────────────────────────────────
export { useAuth } from './hooks/useAuth';
export { useDebounce } from './hooks/useDebounce';
export { useLocalStorage } from './hooks/useLocalStorage';
export { useMediaQuery, useIsMobile, useIsTablet, useIsDesktop } from './hooks/useMediaQuery';

// ─── Utils ──────────────────────────────────────────────────────────────────
export {
  formatDate,
  formatDateTime,
  formatTime,
  formatRelativeTime,
  formatISODate,
  formatNumber,
  formatCompactNumber,
  formatDecimal,
  formatCurrency,
  formatCompactCurrency,
  formatPercentage,
  formatPercentageRaw,
  formatFileSize,
  truncate,
  capitalize,
  titleCase,
  pluralize,
  formatFullName,
  getInitials,
} from './utils/formatters';

export {
  API_BASE_URL,
  API_TIMEOUT,
  STORAGE_KEYS,
  DEFAULT_PAGE_SIZE,
  PAGE_SIZE_OPTIONS,
  DEFAULT_PRIMARY_COLOR,
  SIDEBAR_WIDTH,
  SIDEBAR_COLLAPSED_WIDTH,
  HEADER_HEIGHT,
  FOOTER_HEIGHT,
  BREAKPOINTS,
  TRANSITIONS,
  Z_INDEX,
  DATE_FORMATS,
  LANGUAGES,
  PRIMARY_COLORS,
  ROUTES,
  HTTP_STATUS,
} from './utils/constants';
