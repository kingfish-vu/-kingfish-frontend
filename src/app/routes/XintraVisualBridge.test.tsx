import { render, screen } from '@testing-library/react';
import '@testing-library/jest-dom/vitest';
import { describe, expect, it } from 'vitest';
import { MemoryRouter } from 'react-router-dom';

import { XintraVisualBridge } from './XintraVisualBridge';
import { htmlReferenceFromHref } from './xintraBridgeLinks';

describe('XintraVisualBridge', () => {
  it('renders the raw Xintra HTML page as the visual contract', () => {
    render(
      <MemoryRouter>
        <XintraVisualBridge htmlReference="crm-contacts.html" title="Contacts" />
      </MemoryRouter>,
    );

    const frame = screen.getByTitle('Xintra visual contract: Contacts');

    expect(frame).toHaveAttribute('src', '/html/crm-contacts.html');
    expect(frame).toHaveClass('xn-visual-bridge__frame');
    expect(frame.parentElement).toHaveClass('xn-visual-bridge');
  });

  it('extracts Xintra HTML references from template links', () => {
    expect(htmlReferenceFromHref('crm-contacts.html')).toBe('crm-contacts.html');
    expect(htmlReferenceFromHref('../html/products.html')).toBe('products.html');
    expect(htmlReferenceFromHref('javascript:void(0)')).toBeUndefined();
    expect(htmlReferenceFromHref('#')).toBeUndefined();
  });
});
