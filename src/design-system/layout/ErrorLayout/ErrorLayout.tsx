import React from 'react';

import { Button } from '@design-system/components/primitives';

export interface ErrorLayoutProps {
  code: string;
  description: React.ReactNode;
  title: React.ReactNode;
}

const ErrorLayout: React.FC<ErrorLayoutProps> = ({ code, description, title }) => (
  <main className="xn-error-layout">
    <section className="xn-error-layout__panel">
      <p className="xn-error-layout__code">{code}</p>
      <h1 className="xn-page-header__title">{title}</h1>
      <p className="xn-form-field__hint">{description}</p>
      <Button onClick={() => window.location.assign('/dashboard/sales')} variant="primary">
        Back to Dashboard
      </Button>
    </section>
  </main>
);

export default ErrorLayout;
