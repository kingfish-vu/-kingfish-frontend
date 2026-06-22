import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';

import ContactsPage from './crm/ContactsPage';
import SignInBasicPage from './auth/SignInBasicPage';

describe('representative migrated pages', () => {
  it('renders CRM contacts through the list recipe', () => {
    render(<ContactsPage />);

    expect(screen.getByRole('heading', { name: 'Contacts' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add Contact' })).toBeInTheDocument();
    expect(screen.getByRole('columnheader', { name: 'Company' })).toBeInTheDocument();
    expect(screen.getByRole('cell', { name: 'Jane Cooper' })).toBeInTheDocument();
  });

  it('renders sign in through a reusable form recipe', () => {
    render(<SignInBasicPage />);

    expect(screen.getByRole('heading', { name: 'Sign In' })).toBeInTheDocument();
    expect(screen.getByLabelText('Email address')).toHaveAttribute('type', 'email');
    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password');
    expect(screen.getByRole('button', { name: 'Sign In' })).toBeInTheDocument();
  });
});
