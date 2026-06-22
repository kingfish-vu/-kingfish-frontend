import React, { useId, useState } from 'react';

export type XintraTone = 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info';

function cx(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ');
}

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ children, className, fullWidth = false, icon, size = 'md', type = 'button', variant = 'primary', ...props }, ref) => (
    <button
      ref={ref}
      className={cx(
        'xn-button',
        `xn-button--${variant}`,
        size !== 'md' && `xn-button--${size}`,
        fullWidth && 'xn-button--full',
        className,
      )}
      type={type}
      {...props}
    >
      {icon}
      {children}
    </button>
  ),
);

Button.displayName = 'Button';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  tone?: XintraTone;
}

export const Badge: React.FC<BadgeProps> = ({ children, className, tone = 'primary', ...props }) => (
  <span className={cx('xn-badge', `xn-badge--${tone}`, className)} {...props}>
    {children}
  </span>
);

export interface CardProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
  actions?: React.ReactNode;
  bodyClassName?: string;
}

export const Card: React.FC<CardProps> = ({ actions, bodyClassName, children, className, title, ...props }) => (
  <section className={cx('xn-card', className)} {...props}>
    {(title || actions) && (
      <header className="xn-card__header">
        {title && <h3 className="xn-card__title">{title}</h3>}
        {actions}
      </header>
    )}
    <div className={cx('xn-card__body', bodyClassName)}>{children}</div>
  </section>
);

export interface AvatarProps extends React.HTMLAttributes<HTMLSpanElement> {
  alt?: string;
  initials?: string;
  size?: 'sm' | 'md' | 'lg';
  src?: string;
}

export const Avatar: React.FC<AvatarProps> = ({ alt = '', className, initials, size = 'md', src, ...props }) => (
  <span className={cx('xn-avatar', size !== 'md' && `xn-avatar--${size}`, className)} {...props}>
    {src ? <img alt={alt} src={src} /> : initials}
  </span>
);

export type InputProps = React.InputHTMLAttributes<HTMLInputElement>;

export const Input = React.forwardRef<HTMLInputElement, InputProps>(({ className, ...props }, ref) => (
  <input ref={ref} className={cx('xn-input', className)} {...props} />
));

Input.displayName = 'Input';

export interface SelectOption {
  disabled?: boolean;
  label: string;
  value: string;
}

export interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'children'> {
  options: SelectOption[];
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(({ className, options, ...props }, ref) => (
  <select ref={ref} className={cx('xn-select', className)} {...props}>
    {options.map((option) => (
      <option key={option.value} disabled={option.disabled} value={option.value}>
        {option.label}
      </option>
    ))}
  </select>
));

Select.displayName = 'Select';

export interface FormFieldProps extends InputProps {
  error?: React.ReactNode;
  hint?: React.ReactNode;
  label: React.ReactNode;
}

export const FormField: React.FC<FormFieldProps> = ({ error, hint, id, label, ...inputProps }) => {
  const generatedId = useId();
  const inputId = id ?? generatedId;

  return (
    <div className="xn-form-field">
      <label className="xn-form-field__label" htmlFor={inputId}>
        {label}
      </label>
      <Input aria-invalid={Boolean(error) || undefined} id={inputId} {...inputProps} />
      {hint && !error && <p className="xn-form-field__hint">{hint}</p>}
      {error && <p className="xn-form-field__error">{error}</p>}
    </div>
  );
};

export interface DataTableColumn<T extends object> {
  align?: 'start' | 'center' | 'end';
  header: React.ReactNode;
  key: Extract<keyof T, string> | string;
  render?: (row: T) => React.ReactNode;
}

export interface DataTableProps<T extends object> {
  columns: Array<DataTableColumn<T>>;
  data: T[];
  emptyState?: React.ReactNode;
  rowKey: (row: T) => React.Key;
}

export function DataTable<T extends object>({ columns, data, emptyState = 'No records found', rowKey }: DataTableProps<T>) {
  return (
    <div className="xn-data-table">
      <table>
        <thead>
          <tr>
            {columns.map((column) => (
              <th key={column.key} style={{ textAlign: column.align }}>
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr>
              <td colSpan={columns.length}>{emptyState}</td>
            </tr>
          ) : (
            data.map((row) => (
              <tr key={rowKey(row)}>
                {columns.map((column) => {
                  const value = row[column.key as keyof T];
                  return (
                    <td key={column.key} style={{ textAlign: column.align }}>
                      {column.render ? column.render(row) : value == null ? null : String(value)}
                    </td>
                  );
                })}
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}

export interface ContentGridProps extends React.HTMLAttributes<HTMLDivElement> {
  columns?: {
    base?: number;
    md?: number;
    xl?: number;
  };
}

type GridStyle = React.CSSProperties & {
  '--xn-grid-base': number;
  '--xn-grid-md': number;
  '--xn-grid-xl': number;
};

export const ContentGrid: React.FC<ContentGridProps> = ({
  children,
  className,
  columns = { base: 1, md: 2, xl: 3 },
  style,
  ...props
}) => {
  const gridStyle: GridStyle = {
    '--xn-grid-base': columns.base ?? 1,
    '--xn-grid-md': columns.md ?? columns.base ?? 1,
    '--xn-grid-xl': columns.xl ?? columns.md ?? columns.base ?? 1,
    ...style,
  };

  return (
    <div className={cx('xn-content-grid', className)} style={gridStyle} {...props}>
      {children}
    </div>
  );
};

export interface ChartFrameProps extends Omit<React.HTMLAttributes<HTMLDivElement>, 'title'> {
  title?: React.ReactNode;
}

export const ChartFrame: React.FC<ChartFrameProps> = ({ children, className, title, ...props }) => (
  <Card className={className} title={title} {...props}>
    <div className="xn-chart-frame">{children}</div>
  </Card>
);

export interface DropdownProps {
  children: React.ReactNode;
  label: React.ReactNode;
}

export const Dropdown: React.FC<DropdownProps> = ({ children, label }) => {
  const [open, setOpen] = useState(false);

  return (
    <div className="xn-dropdown">
      <Button aria-expanded={open} aria-haspopup="menu" onClick={() => setOpen((value) => !value)} variant="outline">
        {label}
      </Button>
      {open && (
        <div className="xn-dropdown__menu" role="menu">
          {children}
        </div>
      )}
    </div>
  );
};

export interface TabItem {
  content: React.ReactNode;
  id: string;
  label: React.ReactNode;
}

export interface TabsProps {
  defaultValue?: string;
  items: TabItem[];
}

export const Tabs: React.FC<TabsProps> = ({ defaultValue, items }) => {
  const [activeId, setActiveId] = useState(defaultValue ?? items[0]?.id);
  const activeItem = items.find((item) => item.id === activeId);

  return (
    <div className="xn-tabs">
      <div className="xn-tabs__list" role="tablist">
        {items.map((item) => (
          <button
            aria-selected={item.id === activeId}
            className="xn-tabs__tab"
            key={item.id}
            onClick={() => setActiveId(item.id)}
            role="tab"
            type="button"
          >
            {item.label}
          </button>
        ))}
      </div>
      <div className="xn-tabs__panel" role="tabpanel">
        {activeItem?.content}
      </div>
    </div>
  );
};

export interface ModalProps {
  children: React.ReactNode;
  onClose: () => void;
  open: boolean;
  title: React.ReactNode;
}

export const Modal: React.FC<ModalProps> = ({ children, onClose, open, title }) => {
  if (!open) return null;

  return (
    <div className="xn-modal" role="presentation">
      <section aria-modal="true" className="xn-modal__panel" role="dialog">
        <header className="xn-modal__header">
          <h2 className="xn-card__title">{title}</h2>
          <Button onClick={onClose} variant="ghost">
            Close
          </Button>
        </header>
        <div className="xn-modal__body">{children}</div>
      </section>
    </div>
  );
};
