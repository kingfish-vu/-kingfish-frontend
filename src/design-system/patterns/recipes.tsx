import React from 'react';

import type { BreadcrumbItem } from '@shared/types/common.types';
import { PageHeader } from '@design-system/layout';
import type { DataTableColumn, DataTableProps, XintraTone } from '@design-system/components/primitives';
import { Badge, Card, ContentGrid, DataTable } from '@design-system/components/primitives';

export interface MetricCard {
  change?: string;
  label: string;
  tone?: XintraTone;
  value: React.ReactNode;
}

export interface DashboardPanel {
  actions?: React.ReactNode;
  content: React.ReactNode;
  title: React.ReactNode;
}

export interface DashboardRecipeProps {
  breadcrumbs: BreadcrumbItem[];
  metrics?: MetricCard[];
  panels?: DashboardPanel[];
  title: string;
}

export const DashboardRecipe: React.FC<DashboardRecipeProps> = ({ breadcrumbs, metrics = [], panels = [], title }) => (
  <div className="xn-recipe">
    <PageHeader breadcrumbs={breadcrumbs} title={title} />
    {metrics.length > 0 && (
      <ContentGrid columns={{ base: 1, md: 2, xl: 4 }}>
        {metrics.map((metric) => (
          <Card key={metric.label}>
            <div className="xn-metric">
              <span className="xn-metric__label">{metric.label}</span>
              <strong className="xn-metric__value">{metric.value}</strong>
              {metric.change && <Badge tone={metric.tone ?? 'primary'}>{metric.change}</Badge>}
            </div>
          </Card>
        ))}
      </ContentGrid>
    )}
    {panels.length > 0 && (
      <ContentGrid columns={{ base: 1, xl: panels.length > 1 ? 2 : 1 }}>
        {panels.map((panel) => (
          <Card actions={panel.actions} key={String(panel.title)} title={panel.title}>
            {panel.content}
          </Card>
        ))}
      </ContentGrid>
    )}
  </div>
);

export interface ListPageRecipeProps<T extends object> extends DataTableProps<T> {
  actions?: React.ReactNode;
  breadcrumbs: BreadcrumbItem[];
  filters?: React.ReactNode;
  title: string;
}

export function ListPageRecipe<T extends object>({
  actions,
  breadcrumbs,
  columns,
  data,
  emptyState,
  filters,
  rowKey,
  title,
}: ListPageRecipeProps<T>) {
  return (
    <section aria-label={`${title} list`} className="xn-recipe">
      <PageHeader actions={actions} breadcrumbs={breadcrumbs} title={title} />
      {(filters || actions) && <div className="xn-list-page__toolbar">{filters}</div>}
      <DataTable columns={columns} data={data} emptyState={emptyState} rowKey={rowKey} />
    </section>
  );
}

export interface FormPageRecipeProps {
  actions?: React.ReactNode;
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
  title: string;
}

export const FormPageRecipe: React.FC<FormPageRecipeProps> = ({ actions, breadcrumbs, children, title }) => (
  <div className="xn-recipe">
    <PageHeader actions={actions} breadcrumbs={breadcrumbs} title={title} />
    <Card>{children}</Card>
  </div>
);

export interface DetailPageRecipeProps {
  actions?: React.ReactNode;
  breadcrumbs: BreadcrumbItem[];
  children: React.ReactNode;
  title: string;
}

export const DetailPageRecipe: React.FC<DetailPageRecipeProps> = ({ actions, breadcrumbs, children, title }) => (
  <div className="xn-recipe">
    <PageHeader actions={actions} breadcrumbs={breadcrumbs} title={title} />
    {children}
  </div>
);

export interface SettingsRecipeProps {
  breadcrumbs: BreadcrumbItem[];
  sections: Array<{
    content: React.ReactNode;
    title: string;
  }>;
  title: string;
}

export const SettingsRecipe: React.FC<SettingsRecipeProps> = ({ breadcrumbs, sections, title }) => (
  <div className="xn-recipe">
    <PageHeader breadcrumbs={breadcrumbs} title={title} />
    <ContentGrid columns={{ base: 1, xl: 2 }}>
      {sections.map((section) => (
        <Card key={section.title} title={section.title}>
          {section.content}
        </Card>
      ))}
    </ContentGrid>
  </div>
);

export type { DataTableColumn };
