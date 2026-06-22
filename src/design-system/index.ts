/**
 * Xintra Design System — Public API
 *
 * CSS entry points (import in your app's root):
 *   import './design-system/global.css';
 *
 * This barrel re-exports all JS/TS modules.
 */

/* ---- Theme ---- */
export {
  createXintraPalette,
  xintraTypography,
  xintraComponents,
  createXintraTheme,
  xintraLightTheme,
  xintraDarkTheme,
} from './theme';

/* ---- Icons ---- */
export { Icon } from './icons';
export type { IconProps } from './icons';

/* ---- Primitives ---- */
export {
  Avatar,
  Badge,
  Button,
  Card,
  ChartFrame,
  ContentGrid,
  DataTable,
  Dropdown,
  FormField,
  Input,
  Modal,
  Select,
  Tabs,
} from './components/primitives';
export type {
  AvatarProps,
  BadgeProps,
  ButtonProps,
  CardProps,
  ChartFrameProps,
  ContentGridProps,
  DataTableColumn,
  DataTableProps,
  DropdownProps,
  FormFieldProps,
  InputProps,
  ModalProps,
  SelectOption,
  SelectProps,
  TabItem,
  TabsProps,
  XintraTone,
} from './components/primitives';

/* ---- Layout ---- */
export { AppShell } from './patterns/AppShell';
export { AuthLayout, ErrorLayout, Footer, Header, PageHeader, Sidebar } from './layout';
export type { AuthLayoutProps, ErrorLayoutProps } from './layout';

/* ---- Recipes ---- */
export {
  DashboardRecipe,
  DetailPageRecipe,
  FormPageRecipe,
  ListPageRecipe,
  SettingsRecipe,
} from './patterns/recipes';
export type {
  DashboardPanel,
  DashboardRecipeProps,
  DetailPageRecipeProps,
  FormPageRecipeProps,
  ListPageRecipeProps,
  MetricCard,
  SettingsRecipeProps,
} from './patterns/recipes';
