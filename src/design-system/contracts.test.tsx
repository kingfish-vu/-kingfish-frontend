import { render, screen, within } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';

import {
  Badge,
  Button,
  Card,
  ContentGrid,
  DashboardRecipe,
  DataTable,
  FormField,
  ListPageRecipe,
  PageHeader,
} from './index';

describe('design system product architecture contracts', () => {
  it('renders primitives through Xintra-token classes instead of page-local styling', () => {
    render(
      <Card title="Revenue">
        <Button variant="primary">Create</Button>
        <Badge tone="success">Active</Badge>
      </Card>,
    );

    expect(screen.getByRole('heading', { name: 'Revenue' })).toHaveClass('xn-card__title');
    expect(screen.getByRole('button', { name: 'Create' })).toHaveClass('xn-button--primary');
    expect(screen.getByText('Active')).toHaveClass('xn-badge--success');
  });

  it('renders page headers with typed breadcrumbs and actions', () => {
    render(
      <PageHeader
        title="Contacts"
        breadcrumbs={[
          { label: 'CRM', path: '/crm/contacts' },
          { label: 'Contacts' },
        ]}
        actions={<Button variant="primary">Add Contact</Button>}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Contacts' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'CRM' })).toHaveAttribute('href', '/crm/contacts');
    expect(screen.getByRole('button', { name: 'Add Contact' })).toBeInTheDocument();
  });

  it('renders reusable table and form contracts', () => {
    render(
      <>
        <DataTable
          columns={[
            { key: 'name', header: 'Name' },
            { key: 'status', header: 'Status' },
          ]}
          data={[{ id: '1', name: 'Jane Cooper', status: 'Active' }]}
          rowKey={(row) => row.id}
        />
        <FormField id="email" label="Email" placeholder="name@example.com" />
      </>,
    );

    expect(screen.getByRole('columnheader', { name: 'Name' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Jane Cooper' })).toBeInTheDocument();
    expect(screen.getByLabelText('Email')).toHaveAttribute('placeholder', 'name@example.com');
  });

  it('renders page recipes from composed design-system sections', () => {
    render(
      <DashboardRecipe
        title="Sales Dashboard"
        breadcrumbs={[{ label: 'Dashboards' }, { label: 'Sales' }]}
        metrics={[{ label: 'Revenue', value: '$24,500', tone: 'primary' }]}
        panels={[{ title: 'Pipeline', content: <div>Chart panel</div> }]}
      />,
    );

    expect(screen.getByRole('heading', { name: 'Sales Dashboard' })).toBeInTheDocument();
    expect(screen.getByText('$24,500')).toBeInTheDocument();
    expect(screen.getByText('Chart panel')).toBeInTheDocument();

    render(
      <ListPageRecipe
        title="Contacts"
        breadcrumbs={[{ label: 'CRM' }, { label: 'Contacts' }]}
        columns={[{ key: 'name', header: 'Name' }]}
        data={[{ id: '1', name: 'Jane Cooper' }]}
        rowKey={(row) => row.id}
      />,
    );

    const contactsRegion = screen.getByRole('region', { name: 'Contacts list' });
    expect(within(contactsRegion).getByRole('cell', { name: 'Jane Cooper' })).toBeInTheDocument();
  });

  it('renders responsive content grids as architecture-owned layout', () => {
    render(
      <ContentGrid columns={{ base: 1, md: 2, xl: 4 }}>
        <div>One</div>
        <div>Two</div>
      </ContentGrid>,
    );

    expect(screen.getByText('One').parentElement).toHaveClass('xn-content-grid');
  });
});
