import { lazy, type ComponentType, type LazyExoticComponent } from 'react';

import type { MenuSection } from '@design-system/layout/Sidebar';

export const visualContract = {
  name: 'Xintra',
  role: 'visual-contract',
  source: 'preview.sprukomarket.com/html/tailwind/xintra/dist/html',
} as const;

export const productArchitecture = {
  name: 'React Design System',
  role: 'product-architecture',
  source: 'frontend/src/design-system',
} as const;

export type PageLayout = 'app' | 'standalone';
export type PageRenderMode = 'xintra-html' | 'react';

export interface PageDefinition {
  breadcrumbs: string[];
  component: LazyExoticComponent<ComponentType>;
  htmlReference: string;
  id: string;
  importPath: string;
  layout: PageLayout;
  legacyPaths?: string[];
  menu?: {
    icon?: string;
    section: string;
  };
  path: string;
  renderMode: PageRenderMode;
  title: string;
}

type PageModule = {
  default: ComponentType;
};

type RawPageDefinition = Omit<PageDefinition, 'component' | 'renderMode'> & {
  renderMode?: PageRenderMode;
};
type NormalizedPageDefinition = Omit<PageDefinition, 'component'>;

const pageModules = import.meta.glob([
  '../../pages/**/*.tsx',
  '!../../pages/**/*.test.tsx',
  '!../../pages/**/*.spec.tsx',
]) as Record<string, () => Promise<PageModule>>;

function lazyPage(importPath: string): LazyExoticComponent<ComponentType> {
  const loader = pageModules[importPath];
  if (!loader) {
    throw new Error(`Page module not found for ${importPath}`);
  }
  return lazy(loader);
}

const htmlReferenceByImportPath: Record<string, string> = {
  '../../pages/auth/TwoStepBasicPage.tsx': 'two-step-verification-basic.html',
  '../../pages/auth/TwoStepCoverPage.tsx': 'two-step-verification-cover.html',
  '../../pages/crypto/BuySellPage.tsx': 'crypto-buy-sell.html',
  '../../pages/crypto/ExchangePage.tsx': 'crypto-currency-exchange.html',
  '../../pages/crypto/MarketcapPage.tsx': 'crypto-marketcap.html',
  '../../pages/crypto/TransactionsPage.tsx': 'crypto-transactions.html',
  '../../pages/crypto/WalletPage.tsx': 'crypto-wallet.html',
  '../../pages/elements/AccordionsPage.tsx': 'accordions-collpase.html',
  '../../pages/elements/ButtonGroupPage.tsx': 'buttongroup.html',
  '../../pages/elements/ListGroupPage.tsx': 'listgroup.html',
  '../../pages/elements/ModalsPage.tsx': 'modals-closes.html',
  '../../pages/error/Error401Page.tsx': '401-error.html',
  '../../pages/forms/AdvancedSelectPage.tsx': 'advanced_select.html',
  '../../pages/forms/CountersPage.tsx': 'counters_markup.html',
  '../../pages/forms/FormDateTimePickersPage.tsx': 'form-dateTime-pickers.html',
  '../../pages/forms/FormWizardPage.tsx': 'form_wizard.html',
  '../../pages/forms/InputNumberPage.tsx': 'input_number.html',
  '../../pages/jobs/JobCandidateDetailPage.tsx': 'job-candidate-details.html',
  '../../pages/jobs/JobDetailPage.tsx': 'job-details.html',
  '../../pages/misc/TermsPage.tsx': 'terms-conditions.html',
  '../../pages/nft/CreatePage.tsx': 'nft-create.html',
  '../../pages/nft/DetailPage.tsx': 'nft-details.html',
  '../../pages/nft/LiveAuctionPage.tsx': 'nft-live-auction.html',
  '../../pages/nft/MarketplacePage.tsx': 'nft-marketplace.html',
  '../../pages/nft/WalletPage.tsx': 'nft-wallet-integration.html',
};

const groupTitleByDirectory: Record<string, string> = {
  auth: 'Authentication',
  blog: 'Blog',
  charts: 'Charts',
  communication: 'Apps',
  crm: 'CRM',
  crypto: 'Crypto',
  dashboard: 'Dashboards',
  ecommerce: 'Ecommerce',
  elements: 'UI Elements',
  error: 'Errors',
  forms: 'Forms',
  icons: 'Icons',
  invoices: 'Invoices',
  jobs: 'Jobs',
  maps: 'Maps',
  misc: 'Pages',
  nft: 'NFT',
  projects: 'Projects',
  tables: 'Tables',
  tasks: 'Tasks',
  users: 'Pages',
  utilities: 'Utilities',
};

const menuSectionByDirectory: Record<string, string> = {
  blog: 'BUSINESS',
  charts: 'CHARTS',
  communication: 'APPS',
  crm: 'CRM',
  crypto: 'CRYPTO',
  ecommerce: 'ECOMMERCE',
  elements: 'UI KIT',
  forms: 'FORMS',
  icons: 'UI KIT',
  invoices: 'BUSINESS',
  jobs: 'BUSINESS',
  maps: 'CHARTS',
  misc: 'PAGES',
  nft: 'CRYPTO',
  projects: 'BUSINESS',
  tables: 'TABLES',
  tasks: 'BUSINESS',
  users: 'PAGES',
  utilities: 'UI KIT',
};

const standaloneDirectories = new Set(['auth', 'error']);

const titleWordOverrides: Record<string, string> = {
  api: 'API',
  crm: 'CRM',
  css: 'CSS',
  faqs: 'FAQs',
  hrm: 'HRM',
  html: 'HTML',
  js: 'JS',
  nft: 'NFT',
  pos: 'POS',
  ui: 'UI',
};

function toKebabCase(value: string): string {
  return value
    .replace(/([A-Z]+)([A-Z][a-z])/g, '$1-$2')
    .replace(/([a-z0-9])([A-Z])/g, '$1-$2')
    .replace(/_/g, '-')
    .toLowerCase();
}

function titleFromSlug(slug: string): string {
  return slug
    .split('-')
    .filter(Boolean)
    .map((word) => titleWordOverrides[word] ?? `${word.charAt(0).toUpperCase()}${word.slice(1)}`)
    .join(' ');
}

function pageParts(importPath: string): { directory: string; fileBase: string; slug: string } {
  const match = importPath.match(/^\.\.\/\.\.\/pages\/([^/]+)\/([^/]+)Page\.tsx$/);
  if (!match) {
    throw new Error(`Page import path does not match registry convention: ${importPath}`);
  }

  const directory = match[1];
  const fileBase = match[2];
  if (!directory || !fileBase) {
    throw new Error(`Page import path is missing route parts: ${importPath}`);
  }

  return {
    directory,
    fileBase,
    slug: toKebabCase(fileBase),
  };
}

function trimGroupPrefix(directory: string, slug: string): string {
  const singularByDirectory: Record<string, string> = {
    forms: 'form',
    invoices: 'invoice',
    jobs: 'job',
    projects: 'project',
    tables: 'table',
    tasks: 'task',
  };
  const prefixes = [directory, singularByDirectory[directory]].filter((prefix): prefix is string => Boolean(prefix));

  for (const prefix of prefixes) {
    if (slug === prefix) {
      return '';
    }
    if (slug.startsWith(`${prefix}-`)) {
      return slug.slice(prefix.length + 1);
    }
  }

  return slug;
}

function authPath(slug: string): string {
  const style = slug.endsWith('-basic') ? 'basic' : slug.endsWith('-cover') ? 'cover' : undefined;
  if (!style) {
    return `/auth/${slug}`;
  }

  return `/auth/${slug.slice(0, -(style.length + 1))}/${style}`;
}

function productPathFor(directory: string, slug: string): string {
  if (directory === 'auth') {
    return authPath(slug);
  }
  if (directory === 'error') {
    return slug.startsWith('error-') ? `/${slug.slice('error-'.length)}` : `/${slug}`;
  }
  if (directory === 'communication') {
    if (slug === 'full-calendar') {
      return '/apps/calendar';
    }
    if (slug === 'mail-settings') {
      return '/apps/mail/settings';
    }
    return `/apps/${slug}`;
  }
  if (directory === 'elements') {
    return `/ui/${slug}`;
  }
  if (directory === 'icons') {
    return '/icons';
  }
  if (directory === 'misc' || directory === 'users') {
    return `/pages/${slug}`;
  }

  const pageSlug = trimGroupPrefix(directory, slug);
  return pageSlug ? `/${directory}/${pageSlug}` : `/${directory}`;
}

function htmlReferenceFor(importPath: string, slug: string): string {
  return htmlReferenceByImportPath[importPath] ?? `${slug}.html`;
}

function legacyPathsFor(htmlReference: string, path: string): string[] {
  const htmlPath = `/${htmlReference.replace(/\.html$/, '')}`;
  return htmlPath === path ? [] : [htmlPath];
}

function createGeneratedPageDefinition(importPath: string): RawPageDefinition {
  const { directory, slug } = pageParts(importPath);
  const path = productPathFor(directory, slug);
  const title = titleFromSlug(trimGroupPrefix(directory, slug) || slug);
  const htmlReference = htmlReferenceFor(importPath, slug);
  const menuSection = menuSectionByDirectory[directory];

  return {
    breadcrumbs: [groupTitleByDirectory[directory] ?? titleFromSlug(directory), title],
    htmlReference,
    id: `${directory}-${slug}`,
    importPath,
    layout: standaloneDirectories.has(directory) ? 'standalone' : 'app',
    legacyPaths: legacyPathsFor(htmlReference, path),
    menu: menuSection ? { section: menuSection } : undefined,
    path,
    title,
  };
}

function normalizeRawPageDefinition(page: RawPageDefinition): NormalizedPageDefinition {
  const legacyPaths = [...new Set(page.legacyPaths ?? [])].filter((legacyPath) => legacyPath !== page.path);
  return {
    ...page,
    legacyPaths: legacyPaths.length > 0 ? legacyPaths : undefined,
    renderMode: page.renderMode ?? 'xintra-html',
  };
}

const rawPageDefinitions: RawPageDefinition[] = [
  {
    breadcrumbs: ['Dashboards', 'Sales'],
    htmlReference: 'index.html',
    id: 'dashboard-sales',
    importPath: '../../pages/dashboard/DashboardPage.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard', '/dashboard-1', '/index'],
    menu: { icon: 'home-8-line', section: 'MAIN' },
    path: '/dashboard/sales',
    title: 'Sales Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Analytics'],
    htmlReference: 'index2.html',
    id: 'dashboard-analytics',
    importPath: '../../pages/dashboard/Dashboard2Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-2', '/index2'],
    menu: { section: 'MAIN' },
    path: '/dashboard/analytics',
    title: 'Analytics Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Ecommerce'],
    htmlReference: 'index3.html',
    id: 'dashboard-ecommerce',
    importPath: '../../pages/dashboard/Dashboard3Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-3', '/index3'],
    menu: { section: 'MAIN' },
    path: '/dashboard/ecommerce',
    title: 'Ecommerce Dashboard',
  },
  {
    breadcrumbs: ['CRM', 'Contacts'],
    htmlReference: 'crm-contacts.html',
    id: 'crm-contacts',
    importPath: '../../pages/crm/ContactsPage.tsx',
    layout: 'app',
    legacyPaths: ['/crm-contacts'],
    menu: { icon: 'contacts-line', section: 'CRM' },
    path: '/crm/contacts',
    title: 'Contacts',
  },
  {
    breadcrumbs: ['CRM', 'Companies'],
    htmlReference: 'crm-companies.html',
    id: 'crm-companies',
    importPath: '../../pages/crm/CompaniesPage.tsx',
    layout: 'app',
    legacyPaths: ['/crm-companies'],
    menu: { icon: 'building-2-line', section: 'CRM' },
    path: '/crm/companies',
    title: 'Companies',
  },
  {
    breadcrumbs: ['CRM', 'Deals'],
    htmlReference: 'crm-deals.html',
    id: 'crm-deals',
    importPath: '../../pages/crm/DealsPage.tsx',
    layout: 'app',
    legacyPaths: ['/crm-deals'],
    menu: { icon: 'hand-coin-line', section: 'CRM' },
    path: '/crm/deals',
    title: 'Deals',
  },
  {
    breadcrumbs: ['CRM', 'Leads'],
    htmlReference: 'crm-leads.html',
    id: 'crm-leads',
    importPath: '../../pages/crm/LeadsPage.tsx',
    layout: 'app',
    legacyPaths: ['/crm-leads'],
    menu: { icon: 'user-follow-line', section: 'CRM' },
    path: '/crm/leads',
    title: 'Leads',
  },
  {
    breadcrumbs: ['Ecommerce', 'Products'],
    htmlReference: 'products.html',
    id: 'ecommerce-products',
    importPath: '../../pages/ecommerce/ProductsPage.tsx',
    layout: 'app',
    legacyPaths: ['/products'],
    menu: { icon: 'shopping-bag-line', section: 'ECOMMERCE' },
    path: '/ecommerce/products',
    title: 'Products',
  },
  {
    breadcrumbs: ['Ecommerce', 'Product List'],
    htmlReference: 'products-list.html',
    id: 'ecommerce-products-list',
    importPath: '../../pages/ecommerce/ProductsListPage.tsx',
    layout: 'app',
    legacyPaths: ['/products-list'],
    menu: { section: 'ECOMMERCE' },
    path: '/ecommerce/products-list',
    title: 'Products List',
  },
  {
    breadcrumbs: ['Ecommerce', 'Orders'],
    htmlReference: 'orders.html',
    id: 'ecommerce-orders',
    importPath: '../../pages/ecommerce/OrdersPage.tsx',
    layout: 'app',
    legacyPaths: ['/orders'],
    menu: { icon: 'shopping-cart-2-line', section: 'ECOMMERCE' },
    path: '/ecommerce/orders',
    title: 'Orders',
  },
  {
    breadcrumbs: ['Apps', 'Chat'],
    htmlReference: 'chat.html',
    id: 'app-chat',
    importPath: '../../pages/communication/ChatPage.tsx',
    layout: 'app',
    legacyPaths: ['/chat'],
    menu: { icon: 'message-3-line', section: 'APPS' },
    path: '/apps/chat',
    title: 'Chat',
  },
  {
    breadcrumbs: ['Apps', 'Mail'],
    htmlReference: 'mail.html',
    id: 'app-mail',
    importPath: '../../pages/communication/MailPage.tsx',
    layout: 'app',
    legacyPaths: ['/mail'],
    menu: { icon: 'mail-line', section: 'APPS' },
    path: '/apps/mail',
    title: 'Mail',
  },
  {
    breadcrumbs: ['Apps', 'File Manager'],
    htmlReference: 'file-manager.html',
    id: 'app-file-manager',
    importPath: '../../pages/communication/FileManagerPage.tsx',
    layout: 'app',
    legacyPaths: ['/file-manager'],
    menu: { icon: 'folder-2-line', section: 'APPS' },
    path: '/apps/file-manager',
    title: 'File Manager',
  },
  {
    breadcrumbs: ['Pages', 'Profile'],
    htmlReference: 'profile.html',
    id: 'profile',
    importPath: '../../pages/users/ProfilePage.tsx',
    layout: 'app',
    legacyPaths: ['/profile'],
    menu: { icon: 'user-line', section: 'PAGES' },
    path: '/pages/profile',
    title: 'Profile',
  },
  {
    breadcrumbs: ['Tables', 'Basic'],
    htmlReference: 'tables.html',
    id: 'tables-basic',
    importPath: '../../pages/tables/TablesPage.tsx',
    layout: 'app',
    legacyPaths: ['/tables'],
    menu: { icon: 'table-line', section: 'TABLES' },
    path: '/tables/basic',
    title: 'Tables',
  },
  {
    breadcrumbs: ['Forms', 'Inputs'],
    htmlReference: 'form-inputs.html',
    id: 'forms-inputs',
    importPath: '../../pages/forms/FormInputsPage.tsx',
    layout: 'app',
    legacyPaths: ['/forms/inputs', '/form-inputs'],
    menu: { icon: 'input-field', section: 'FORMS' },
    path: '/forms/inputs',
    title: 'Form Inputs',
  },
  {
    breadcrumbs: ['Authentication', 'Sign In'],
    htmlReference: 'sign-in-basic.html',
    id: 'auth-sign-in',
    importPath: '../../pages/auth/SignInBasicPage.tsx',
    layout: 'standalone',
    legacyPaths: ['/sign-in-basic', '/auth/sign-in'],
    path: '/auth/sign-in/basic',
    title: 'Sign In',
  },
  {
    breadcrumbs: ['Authentication', 'Sign Up'],
    htmlReference: 'sign-up-basic.html',
    id: 'auth-sign-up',
    importPath: '../../pages/auth/SignUpBasicPage.tsx',
    layout: 'standalone',
    legacyPaths: ['/sign-up-basic', '/auth/sign-up'],
    path: '/auth/sign-up/basic',
    title: 'Sign Up',
  },
  {
    breadcrumbs: ['Errors', '404'],
    htmlReference: '404-error.html',
    id: 'error-404',
    importPath: '../../pages/error/Error404Page.tsx',
    layout: 'standalone',
    legacyPaths: ['/404-error'],
    path: '/404',
    title: '404 Not Found',
  },
  {
    breadcrumbs: ['Errors', '500'],
    htmlReference: '500-error.html',
    id: 'error-500',
    importPath: '../../pages/error/Error500Page.tsx',
    layout: 'standalone',
    legacyPaths: ['/500-error'],
    path: '/500',
    title: '500 Internal Server Error',
  },
  {
    breadcrumbs: ['Dashboards', 'CRM'],
    htmlReference: 'index4.html',
    id: 'dashboard-crm',
    importPath: '../../pages/dashboard/Dashboard4Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-4', '/index4'],
    path: '/dashboard/crm',
    title: 'CRM Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Crypto'],
    htmlReference: 'index5.html',
    id: 'dashboard-crypto',
    importPath: '../../pages/dashboard/Dashboard5Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-5', '/index5'],
    path: '/dashboard/crypto',
    title: 'Crypto Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Jobs'],
    htmlReference: 'index6.html',
    id: 'dashboard-jobs',
    importPath: '../../pages/dashboard/Dashboard6Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-6', '/index6'],
    path: '/dashboard/jobs',
    title: 'Jobs Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'NFT'],
    htmlReference: 'index7.html',
    id: 'dashboard-nft',
    importPath: '../../pages/dashboard/Dashboard7Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-7', '/index7'],
    path: '/dashboard/nft',
    title: 'NFT Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Projects'],
    htmlReference: 'index8.html',
    id: 'dashboard-projects',
    importPath: '../../pages/dashboard/Dashboard8Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-8', '/index8'],
    path: '/dashboard/projects',
    title: 'Projects Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'HRM'],
    htmlReference: 'index9.html',
    id: 'dashboard-hrm',
    importPath: '../../pages/dashboard/Dashboard9Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-9', '/index9'],
    path: '/dashboard/hrm',
    title: 'HRM Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Medical'],
    htmlReference: 'index10.html',
    id: 'dashboard-medical',
    importPath: '../../pages/dashboard/Dashboard10Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-10', '/index10'],
    path: '/dashboard/medical',
    title: 'Medical Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Courses'],
    htmlReference: 'index11.html',
    id: 'dashboard-courses',
    importPath: '../../pages/dashboard/Dashboard11Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-11', '/index11'],
    path: '/dashboard/courses',
    title: 'Courses Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Social Media'],
    htmlReference: 'index12.html',
    id: 'dashboard-social-media',
    importPath: '../../pages/dashboard/Dashboard12Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-12', '/index12'],
    path: '/dashboard/social-media',
    title: 'Social Media Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Stocks'],
    htmlReference: 'index13.html',
    id: 'dashboard-stocks',
    importPath: '../../pages/dashboard/Dashboard13Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-13', '/index13'],
    path: '/dashboard/stocks',
    title: 'Stocks Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'Personal'],
    htmlReference: 'index14.html',
    id: 'dashboard-personal',
    importPath: '../../pages/dashboard/Dashboard14Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-14', '/index14'],
    path: '/dashboard/personal',
    title: 'Personal Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'School'],
    htmlReference: 'index15.html',
    id: 'dashboard-school',
    importPath: '../../pages/dashboard/Dashboard15Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-15', '/index15'],
    path: '/dashboard/school',
    title: 'School Dashboard',
  },
  {
    breadcrumbs: ['Dashboards', 'POS'],
    htmlReference: 'index16.html',
    id: 'dashboard-pos',
    importPath: '../../pages/dashboard/Dashboard16Page.tsx',
    layout: 'app',
    legacyPaths: ['/dashboard-16', '/index16'],
    path: '/dashboard/pos',
    title: 'POS Dashboard',
  },
  {
    breadcrumbs: ['Ecommerce', 'Add Product'],
    htmlReference: 'add-products.html',
    id: 'ecommerce-add-product',
    importPath: '../../pages/ecommerce/AddProductPage.tsx',
    layout: 'app',
    legacyPaths: ['/ecommerce/add-product', '/add-products'],
    path: '/ecommerce/products/add',
    title: 'Add Product',
  },
  {
    breadcrumbs: ['Ecommerce', 'Edit Product'],
    htmlReference: 'edit-products.html',
    id: 'ecommerce-edit-product',
    importPath: '../../pages/ecommerce/EditProductPage.tsx',
    layout: 'app',
    legacyPaths: ['/ecommerce/edit-product', '/edit-products'],
    path: '/ecommerce/products/edit',
    title: 'Edit Product',
  },
  {
    breadcrumbs: ['Ecommerce', 'Product Detail'],
    htmlReference: 'product-details.html',
    id: 'ecommerce-product-detail',
    importPath: '../../pages/ecommerce/ProductDetailPage.tsx',
    layout: 'app',
    legacyPaths: ['/ecommerce/product-detail', '/product-details'],
    path: '/ecommerce/products/detail',
    title: 'Product Detail',
  },
  {
    breadcrumbs: ['Ecommerce', 'Cart'],
    htmlReference: 'cart.html',
    id: 'ecommerce-cart',
    importPath: '../../pages/ecommerce/CartPage.tsx',
    layout: 'app',
    legacyPaths: ['/ecommerce/cart', '/cart'],
    path: '/ecommerce/cart',
    title: 'Cart',
  },
  {
    breadcrumbs: ['Ecommerce', 'Checkout'],
    htmlReference: 'checkout.html',
    id: 'ecommerce-checkout',
    importPath: '../../pages/ecommerce/CheckoutPage.tsx',
    layout: 'app',
    legacyPaths: ['/checkout'],
    path: '/ecommerce/checkout',
    title: 'Checkout',
  },
  {
    breadcrumbs: ['Ecommerce', 'Wishlist'],
    htmlReference: 'wishlist.html',
    id: 'ecommerce-wishlist',
    importPath: '../../pages/ecommerce/WishlistPage.tsx',
    layout: 'app',
    legacyPaths: ['/wishlist'],
    path: '/ecommerce/wishlist',
    title: 'Wishlist',
  },
  {
    breadcrumbs: ['Ecommerce', 'Order Detail'],
    htmlReference: 'order-details.html',
    id: 'ecommerce-order-detail',
    importPath: '../../pages/ecommerce/OrderDetailPage.tsx',
    layout: 'app',
    legacyPaths: ['/ecommerce/order-detail', '/order-details'],
    path: '/ecommerce/orders/detail',
    title: 'Order Detail',
  },
  {
    breadcrumbs: ['Invoices', 'List'],
    htmlReference: 'invoice-list.html',
    id: 'invoice-list',
    importPath: '../../pages/invoices/InvoiceListPage.tsx',
    layout: 'app',
    legacyPaths: ['/invoices', '/invoice-list'],
    path: '/invoices/list',
    title: 'Invoice List',
  },
  {
    breadcrumbs: ['Invoices', 'Detail'],
    htmlReference: 'invoice-details.html',
    id: 'invoice-detail',
    importPath: '../../pages/invoices/InvoiceDetailPage.tsx',
    layout: 'app',
    legacyPaths: ['/invoices/detail', '/invoice-details'],
    path: '/invoices/detail',
    title: 'Invoice Detail',
  },
  {
    breadcrumbs: ['Invoices', 'Create'],
    htmlReference: 'invoice-create.html',
    id: 'invoice-create',
    importPath: '../../pages/invoices/InvoiceCreatePage.tsx',
    layout: 'app',
    legacyPaths: ['/invoices/create', '/invoice-create'],
    path: '/invoices/create',
    title: 'Create Invoice',
  },
  {
    breadcrumbs: ['Blog', 'List'],
    htmlReference: 'blog.html',
    id: 'blog-list',
    importPath: '../../pages/blog/BlogPage.tsx',
    layout: 'app',
    legacyPaths: ['/blog'],
    path: '/blog/list',
    title: 'Blog',
  },
  {
    breadcrumbs: ['Blog', 'Detail'],
    htmlReference: 'blog-details.html',
    id: 'blog-detail',
    importPath: '../../pages/blog/BlogDetailPage.tsx',
    layout: 'app',
    legacyPaths: ['/blog/detail', '/blog-details'],
    path: '/blog/detail',
    title: 'Blog Detail',
  },
  {
    breadcrumbs: ['Blog', 'Create'],
    htmlReference: 'blog-create.html',
    id: 'blog-create',
    importPath: '../../pages/blog/BlogCreatePage.tsx',
    layout: 'app',
    legacyPaths: ['/blog/create', '/blog-create'],
    path: '/blog/create',
    title: 'Create Blog',
  },
  {
    breadcrumbs: ['Projects', 'List'],
    htmlReference: 'projects-list.html',
    id: 'projects-list',
    importPath: '../../pages/projects/ProjectsListPage.tsx',
    layout: 'app',
    legacyPaths: ['/projects', '/projects-list'],
    path: '/projects/list',
    title: 'Projects List',
  },
  {
    breadcrumbs: ['Projects', 'Overview'],
    htmlReference: 'projects-overview.html',
    id: 'projects-overview',
    importPath: '../../pages/projects/ProjectsOverviewPage.tsx',
    layout: 'app',
    legacyPaths: ['/projects/overview', '/projects-overview'],
    path: '/projects/overview',
    title: 'Project Overview',
  },
  {
    breadcrumbs: ['Projects', 'Create'],
    htmlReference: 'projects-create.html',
    id: 'projects-create',
    importPath: '../../pages/projects/ProjectsCreatePage.tsx',
    layout: 'app',
    legacyPaths: ['/projects/create', '/projects-create'],
    path: '/projects/create',
    title: 'Create Project',
  },
  {
    breadcrumbs: ['Tasks', 'Kanban'],
    htmlReference: 'task-kanban-board.html',
    id: 'tasks-kanban',
    importPath: '../../pages/tasks/TaskKanbanPage.tsx',
    layout: 'app',
    legacyPaths: ['/tasks/kanban', '/task-kanban-board'],
    path: '/tasks/kanban',
    title: 'Task Kanban',
  },
  {
    breadcrumbs: ['Tasks', 'List'],
    htmlReference: 'task-list-view.html',
    id: 'tasks-list',
    importPath: '../../pages/tasks/TaskListPage.tsx',
    layout: 'app',
    legacyPaths: ['/tasks/list', '/task-list-view'],
    path: '/tasks/list',
    title: 'Task List',
  },
  {
    breadcrumbs: ['Tasks', 'Detail'],
    htmlReference: 'task-details.html',
    id: 'tasks-detail',
    importPath: '../../pages/tasks/TaskDetailPage.tsx',
    layout: 'app',
    legacyPaths: ['/tasks/detail', '/task-details'],
    path: '/tasks/detail',
    title: 'Task Detail',
  },
  {
    breadcrumbs: ['Tasks', 'Todo'],
    htmlReference: 'to-do-list.html',
    id: 'tasks-todo',
    importPath: '../../pages/tasks/TodoListPage.tsx',
    layout: 'app',
    legacyPaths: ['/tasks/todo', '/to-do-list'],
    path: '/tasks/todo',
    title: 'Todo List',
  },
  {
    breadcrumbs: ['Apps', 'Calendar'],
    htmlReference: 'full-calendar.html',
    id: 'app-calendar',
    importPath: '../../pages/communication/FullCalendarPage.tsx',
    layout: 'app',
    legacyPaths: ['/calendar', '/full-calendar'],
    path: '/apps/calendar',
    title: 'Calendar',
  },
  {
    breadcrumbs: ['Pages', 'Profile Settings'],
    htmlReference: 'profile-settings.html',
    id: 'profile-settings',
    importPath: '../../pages/users/ProfileSettingsPage.tsx',
    layout: 'app',
    legacyPaths: ['/profile/settings', '/profile-settings'],
    path: '/pages/profile/settings',
    title: 'Profile Settings',
  },
  {
    breadcrumbs: ['Pages', 'Team'],
    htmlReference: 'team.html',
    id: 'team',
    importPath: '../../pages/users/TeamPage.tsx',
    layout: 'app',
    legacyPaths: ['/team'],
    path: '/pages/team',
    title: 'Team',
  },
  {
    breadcrumbs: ['Pages', 'Pricing'],
    htmlReference: 'pricing.html',
    id: 'pricing',
    importPath: '../../pages/misc/PricingPage.tsx',
    layout: 'app',
    legacyPaths: ['/pricing'],
    path: '/pages/pricing',
    title: 'Pricing',
  },
  {
    breadcrumbs: ['Pages', 'FAQs'],
    htmlReference: 'faqs.html',
    id: 'faqs',
    importPath: '../../pages/misc/FaqsPage.tsx',
    layout: 'app',
    legacyPaths: ['/faqs'],
    path: '/pages/faqs',
    title: 'FAQs',
  },
  {
    breadcrumbs: ['Pages', 'Widgets'],
    htmlReference: 'widgets.html',
    id: 'widgets',
    importPath: '../../pages/misc/WidgetsPage.tsx',
    layout: 'app',
    legacyPaths: ['/widgets'],
    path: '/pages/widgets',
    title: 'Widgets',
  },
  {
    breadcrumbs: ['Pages', 'Timeline'],
    htmlReference: 'timeline.html',
    id: 'timeline',
    importPath: '../../pages/misc/TimelinePage.tsx',
    layout: 'app',
    legacyPaths: ['/timeline'],
    path: '/pages/timeline',
    title: 'Timeline',
  },
  {
    breadcrumbs: ['Pages', 'Empty'],
    htmlReference: 'empty.html',
    id: 'empty',
    importPath: '../../pages/misc/EmptyPage.tsx',
    layout: 'app',
    legacyPaths: ['/empty'],
    path: '/pages/empty',
    title: 'Empty Page',
  },
];

const manualImportPaths = new Set(rawPageDefinitions.map((page) => page.importPath));

const generatedPageDefinitions = Object.keys(pageModules)
  .sort()
  .filter((importPath) => !manualImportPaths.has(importPath))
  .map(createGeneratedPageDefinition);

const normalizedPageDefinitions = [...rawPageDefinitions, ...generatedPageDefinitions].map(normalizeRawPageDefinition);

export const pageDefinitions: PageDefinition[] = normalizedPageDefinitions.map((page) => ({
  ...page,
  component: lazyPage(page.importPath),
}));

const pageLookup = new Map<string, PageDefinition>();
const htmlReferenceLookup = new Map<string, PageDefinition>();

for (const page of pageDefinitions) {
  pageLookup.set(page.path, page);
  htmlReferenceLookup.set(page.htmlReference, page);
  for (const legacyPath of page.legacyPaths ?? []) {
    pageLookup.set(legacyPath, page);
  }
}

export function getPageByPath(path: string): PageDefinition | undefined {
  return pageLookup.get(path);
}

export function getPageByHtmlReference(htmlReference: string): PageDefinition | undefined {
  return htmlReferenceLookup.get(htmlReference);
}

function menuItemFor(page: PageDefinition) {
  return {
    id: page.id,
    icon: page.menu?.icon,
    label: page.title,
    path: page.path,
  };
}

const dashboardPages = pageDefinitions.filter((page) => page.id.startsWith('dashboard-'));

export const appMenuSections: MenuSection[] = [
  {
    title: 'MAIN',
    items: [
      {
        badge: { color: 'primary', text: String(dashboardPages.length) },
        children: dashboardPages.map((page) => ({
          id: page.id,
          label: page.title.replace(' Dashboard', ''),
          path: page.path,
        })),
        icon: 'home-8-line',
        id: 'dashboards',
        label: 'Dashboards',
        path: dashboardPages[0]?.path,
      },
    ],
  },
  {
    title: 'CRM',
    items: pageDefinitions.filter((page) => page.menu?.section === 'CRM').map(menuItemFor),
  },
  {
    title: 'ECOMMERCE',
    items: pageDefinitions.filter((page) => page.menu?.section === 'ECOMMERCE').map(menuItemFor),
  },
  {
    title: 'APPS',
    items: pageDefinitions.filter((page) => page.menu?.section === 'APPS').map(menuItemFor),
  },
  {
    title: 'PAGES',
    items: pageDefinitions.filter((page) => page.menu?.section === 'PAGES').map(menuItemFor),
  },
  {
    title: 'FORMS & TABLES',
    items: pageDefinitions.filter((page) => ['FORMS', 'TABLES'].includes(page.menu?.section ?? '')).map(menuItemFor),
  },
  {
    title: 'CHARTS & MAPS',
    items: pageDefinitions.filter((page) => ['CHARTS'].includes(page.menu?.section ?? '')).map(menuItemFor),
  },
  {
    title: 'UI KIT',
    items: pageDefinitions.filter((page) => ['UI KIT'].includes(page.menu?.section ?? '')).map(menuItemFor),
  },
  {
    title: 'BUSINESS',
    items: pageDefinitions.filter((page) => ['BUSINESS'].includes(page.menu?.section ?? '')).map(menuItemFor),
  },
  {
    title: 'CRYPTO & NFT',
    items: pageDefinitions.filter((page) => ['CRYPTO'].includes(page.menu?.section ?? '')).map(menuItemFor),
  },
];
