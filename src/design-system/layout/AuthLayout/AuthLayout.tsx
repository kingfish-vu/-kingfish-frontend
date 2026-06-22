import React from 'react';

export interface AuthLayoutProps {
  children: React.ReactNode;
  eyebrow?: React.ReactNode;
  title: React.ReactNode;
}

const AuthLayout: React.FC<AuthLayoutProps> = ({ children, eyebrow, title }) => (
  <main className="xn-auth-layout">
    <section className="xn-auth-layout__panel">
      {eyebrow && <p className="xn-auth-layout__eyebrow">{eyebrow}</p>}
      <h1 className="xn-page-header__title">{title}</h1>
      {children}
    </section>
  </main>
);

export default AuthLayout;
