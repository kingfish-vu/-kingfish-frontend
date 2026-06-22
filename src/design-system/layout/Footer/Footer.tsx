import React from 'react';

const footerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'space-between',
  padding: '0.75rem 1.25rem',
  fontSize: '0.8125rem',
  color: 'rgb(var(--text-muted))',
  borderBlockStart: '1px solid rgb(var(--default-border))',
  backgroundColor: 'rgb(var(--custom-white))',
  flexWrap: 'wrap',
  gap: '0.5rem',
};

const linkStyle: React.CSSProperties = {
  color: 'rgb(var(--primary))',
  textDecoration: 'none',
  fontWeight: 500,
};

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="app-footer" style={footerStyle}>
      <span>
        Copyright &copy; {currentYear}{' '}
        <a href="/" style={linkStyle}>
          Xintra
        </a>
        . All rights reserved.
      </span>
      <span>
        Designed with <i className="ri-heart-fill" style={{ color: 'rgb(var(--danger))' }} /> by{' '}
        <a href="/" style={linkStyle}>
          Spruko
        </a>
      </span>
    </footer>
  );
};

export default Footer;
