/** Unique identifier type */
export type ID = string | number;

/** Nullable wrapper */
export type Nullable<T> = T | null;

/** Optional wrapper */
export type Optional<T> = T | undefined;

/** Make specific keys optional */
export type PartialBy<T, K extends keyof T> = Omit<T, K> & Partial<Pick<T, K>>;

/** Make specific keys required */
export type RequiredBy<T, K extends keyof T> = Omit<T, K> & Required<Pick<T, K>>;

/** Sort direction */
export type SortDirection = 'asc' | 'desc';

/** Sort configuration */
export interface SortConfig {
  field: string;
  direction: SortDirection;
}

/** Pagination parameters */
export interface PaginationParams {
  page: number;
  pageSize: number;
}

/** Paginated result metadata */
export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
  totalPages: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

/** Filter operator */
export type FilterOperator =
  | 'eq'
  | 'neq'
  | 'gt'
  | 'gte'
  | 'lt'
  | 'lte'
  | 'contains'
  | 'startsWith'
  | 'endsWith'
  | 'in'
  | 'between';

/** Single filter condition */
export interface FilterCondition {
  field: string;
  operator: FilterOperator;
  value: unknown;
}

/** Date range */
export interface DateRange {
  start: string;
  end: string;
}

/** Key-value pair */
export interface KeyValue<V = string> {
  key: string;
  value: V;
}

/** Select option for dropdowns */
export interface SelectOption<V = string> {
  label: string;
  value: V;
  disabled?: boolean;
  group?: string;
}

/** Breadcrumb item */
export interface BreadcrumbItem {
  label: string;
  path?: string;
  icon?: string;
}

/** Badge configuration */
export interface BadgeConfig {
  text: string;
  color: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';
}

/** Status with color mapping */
export type StatusType = 'active' | 'inactive' | 'pending' | 'archived' | 'draft' | 'published';

/** Theme mode */
export type ThemeMode = 'light' | 'dark';

/** Menu style */
export type MenuStyle = 'dark' | 'light' | 'color' | 'gradient' | 'transparent';

/** Header style */
export type HeaderStyle = 'light' | 'dark' | 'color' | 'gradient' | 'transparent';

/** Page style */
export type PageStyle = 'regular' | 'classic' | 'modern';

/** Layout width */
export type LayoutWidth = 'fullwidth' | 'boxed';

/** Sidebar toggled state */
export type SidebarToggledState = 'open' | 'close' | 'icon-overlay-close';

/** Vertical sidebar style */
export type VerticalStyle = 'default' | 'closed' | 'hover' | 'icon-text' | 'overlay' | 'detached' | 'double-menu';

/** Navigation direction */
export type Direction = 'ltr' | 'rtl';

/** Density setting */
export type Density = 'comfortable' | 'compact' | 'spacious';

/** Notification type */
export interface Notification {
  id: ID;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  read: boolean;
  timestamp: string;
  avatar?: string;
  link?: string;
}
