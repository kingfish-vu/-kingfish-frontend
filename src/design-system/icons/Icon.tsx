/**
 * Xintra Design System — RemixIcon Wrapper
 *
 * Renders a RemixIcon via its CSS class name.
 * Usage:  <Icon name="dashboard-line" size="lg" color="primary" />
 */
import React from 'react';

/* --------------------------------------------------------------------------
   Size presets (px values matching Xintra's icon scale)
   -------------------------------------------------------------------------- */
const SIZE_MAP = {
  xs: '0.75rem',   // 12px
  sm: '0.875rem',  // 14px
  md: '1rem',      // 16px
  lg: '1.25rem',   // 20px
  xl: '1.5rem',    // 24px
  '2xl': '2rem',   // 32px
  '3xl': '2.5rem', // 40px
} as const;

type IconSize = keyof typeof SIZE_MAP;

/* --------------------------------------------------------------------------
   Semantic color presets
   -------------------------------------------------------------------------- */
const COLOR_MAP = {
  primary: 'rgb(var(--xn-primary))',
  secondary: 'rgb(var(--xn-secondary))',
  success: 'rgb(var(--xn-success))',
  danger: 'rgb(var(--xn-danger))',
  warning: 'rgb(var(--xn-warning))',
  info: 'rgb(var(--xn-info))',
  muted: 'rgb(var(--xn-text-muted))',
  light: 'rgb(var(--xn-light))',
  dark: 'rgb(var(--xn-dark))',
  inherit: 'inherit',
  currentColor: 'currentColor',
} as const;

type IconColor = keyof typeof COLOR_MAP;

/* --------------------------------------------------------------------------
   Props
   -------------------------------------------------------------------------- */
export interface IconProps extends React.HTMLAttributes<HTMLElement> {
  /** RemixIcon name without the `ri-` prefix, e.g. "dashboard-line" */
  name: string;
  /**
   * Preset size token or any valid CSS size string.
   * @default "md"
   */
  size?: IconSize | (string & {});
  /**
   * Semantic color token or any valid CSS color string.
   * @default "inherit"
   */
  color?: IconColor | (string & {});
  /** Additional CSS class names */
  className?: string;
}

/* --------------------------------------------------------------------------
   Component
   -------------------------------------------------------------------------- */
export const Icon: React.FC<IconProps> = ({
  name,
  size = 'md',
  color = 'inherit',
  className = '',
  style,
  ...rest
}) => {
  const resolvedSize = (SIZE_MAP as Record<string, string>)[size] ?? size;
  const resolvedColor = (COLOR_MAP as Record<string, string>)[color] ?? color;

  return (
    <i
      className={`ri-${name} ${className}`.trim()}
      style={{
        fontSize: resolvedSize,
        color: resolvedColor,
        lineHeight: 1,
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        ...style,
      }}
      aria-hidden="true"
      {...rest}
    />
  );
};

Icon.displayName = 'Icon';
