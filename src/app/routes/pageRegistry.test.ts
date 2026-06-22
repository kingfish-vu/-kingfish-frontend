import { describe, expect, it } from 'vitest';

import {
  appMenuSections,
  getPageByHtmlReference,
  getPageByPath,
  pageDefinitions,
  productArchitecture,
  visualContract,
} from './pageRegistry';

describe('pageRegistry architecture contract', () => {
  it('keeps Xintra as the visual contract and React design system as the product architecture', () => {
    expect(visualContract.name).toBe('Xintra');
    expect(visualContract.role).toBe('visual-contract');
    expect(productArchitecture.name).toBe('React Design System');
    expect(productArchitecture.role).toBe('product-architecture');
  });

  it('defines stable product routes with legacy aliases only for migration', () => {
    const salesDashboard = getPageByPath('/dashboard/sales');

    expect(salesDashboard?.id).toBe('dashboard-sales');
    expect(salesDashboard?.htmlReference).toBe('index.html');
    expect(salesDashboard?.legacyPaths).toContain('/dashboard');
    expect(getPageByPath('/dashboard')?.id).toBe('dashboard-sales');
    expect(getPageByPath('/crm-contacts')?.path).toBe('/crm/contacts');
    expect(getPageByPath('/products')?.htmlReference).toBe('products.html');
  });

  it('keeps raw Xintra HTML as the runtime visual bridge until a page is explicitly migrated', () => {
    expect(getPageByPath('/dashboard/sales')?.renderMode).toBe('xintra-html');
    expect(getPageByPath('/crm/contacts')?.renderMode).toBe('xintra-html');
    expect(getPageByPath('/auth/sign-in/basic')?.renderMode).toBe('xintra-html');
  });

  it('maps Xintra HTML filenames back to canonical React routes for bridge navigation', () => {
    expect(getPageByHtmlReference('index.html')?.path).toBe('/dashboard/sales');
    expect(getPageByHtmlReference('crm-contacts.html')?.path).toBe('/crm/contacts');
    expect(getPageByHtmlReference('products.html')?.path).toBe('/ecommerce/products');
  });

  it('does not duplicate canonical product paths', () => {
    const paths = pageDefinitions.map((page) => page.path);
    const uniquePaths = new Set(paths);

    expect(uniquePaths.size).toBe(paths.length);
  });

  it('registers every React page module while keeping tests out of production route discovery', () => {
    const pageModules = import.meta.glob([
      '../../pages/**/*.tsx',
      '!../../pages/**/*.test.tsx',
      '!../../pages/**/*.spec.tsx',
    ]);
    const modulePaths = Object.keys(pageModules).sort();
    const registeredImportPaths = pageDefinitions.map((page) => page.importPath).sort();

    expect(registeredImportPaths).toEqual(modulePaths);
    expect(pageDefinitions).toHaveLength(181);
  });

  it('keeps legacy aliases distinct from canonical paths', () => {
    for (const page of pageDefinitions) {
      expect(page.legacyPaths ?? []).not.toContain(page.path);
    }
  });

  it('links every registered page to an existing Xintra HTML visual reference', () => {
    const htmlFiles = import.meta.glob('../../../../preview.sprukomarket.com/html/tailwind/xintra/dist/html/*.html');
    const htmlReferences = new Set(
      Object.keys(htmlFiles).map((file) => {
        const parts = file.split('/');
        return parts[parts.length - 1];
      }),
    );

    for (const page of pageDefinitions) {
      expect(htmlReferences.has(page.htmlReference), page.id).toBe(true);
    }
  });

  it('drives the app shell menu from typed registry metadata', () => {
    expect(appMenuSections.length).toBeGreaterThan(3);
    expect(appMenuSections[0]?.title).toBe('MAIN');
    expect(appMenuSections[0]?.items[0]?.path).toBe('/dashboard/sales');
    expect(appMenuSections.some((section) => section.title === 'CRM')).toBe(true);
  });
});
