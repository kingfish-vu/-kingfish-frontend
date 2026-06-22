/**
 * Query Key Factory
 *
 * Provides a standardized, hierarchical approach to TanStack Query keys.
 * Usage:
 *   queryKeys.users.all          → ['users']
 *   queryKeys.users.lists()      → ['users', 'list']
 *   queryKeys.users.list(params) → ['users', 'list', { ...params }]
 *   queryKeys.users.details()    → ['users', 'detail']
 *   queryKeys.users.detail(id)   → ['users', 'detail', id]
 */

function createQueryKeys<T extends string>(scope: T) {
  return {
    all: [scope] as const,
    lists: () => [scope, 'list'] as const,
    list: (params?: Record<string, unknown>) =>
      params ? ([scope, 'list', params] as const) : ([scope, 'list'] as const),
    details: () => [scope, 'detail'] as const,
    detail: (id: string | number) => [scope, 'detail', id] as const,
  };
}

export const queryKeys = {
  // Auth
  auth: {
    all: ['auth'] as const,
    user: () => ['auth', 'user'] as const,
    session: () => ['auth', 'session'] as const,
  },

  // Users
  users: createQueryKeys('users'),

  // Dashboards
  dashboards: {
    all: ['dashboards'] as const,
    analytics: () => ['dashboards', 'analytics'] as const,
    crm: () => ['dashboards', 'crm'] as const,
    ecommerce: () => ['dashboards', 'ecommerce'] as const,
    crypto: () => ['dashboards', 'crypto'] as const,
    jobs: () => ['dashboards', 'jobs'] as const,
    nft: () => ['dashboards', 'nft'] as const,
    projects: () => ['dashboards', 'projects'] as const,
    hrm: () => ['dashboards', 'hrm'] as const,
  },

  // E-commerce
  products: createQueryKeys('products'),
  orders: createQueryKeys('orders'),
  cart: {
    all: ['cart'] as const,
    items: () => ['cart', 'items'] as const,
  },
  wishlist: {
    all: ['wishlist'] as const,
    items: () => ['wishlist', 'items'] as const,
  },

  // CRM
  contacts: createQueryKeys('contacts'),
  companies: createQueryKeys('companies'),
  deals: createQueryKeys('deals'),
  leads: createQueryKeys('leads'),

  // Crypto
  transactions: createQueryKeys('transactions'),
  wallets: createQueryKeys('wallets'),
  marketcap: {
    all: ['marketcap'] as const,
    list: (params?: Record<string, unknown>) =>
      params ? (['marketcap', 'list', params] as const) : (['marketcap', 'list'] as const),
  },

  // NFT
  nft: createQueryKeys('nft'),
  auctions: createQueryKeys('auctions'),

  // Jobs
  jobs: createQueryKeys('jobs'),
  candidates: createQueryKeys('candidates'),
  jobCompanies: createQueryKeys('job-companies'),

  // Projects
  projects: createQueryKeys('projects'),

  // Communication
  chat: {
    all: ['chat'] as const,
    conversations: () => ['chat', 'conversations'] as const,
    conversation: (id: string | number) => ['chat', 'conversations', id] as const,
    messages: (conversationId: string | number) => ['chat', 'messages', conversationId] as const,
  },
  mail: {
    all: ['mail'] as const,
    folders: () => ['mail', 'folders'] as const,
    folder: (name: string) => ['mail', 'folders', name] as const,
    message: (id: string | number) => ['mail', 'message', id] as const,
  },

  // Notifications
  notifications: {
    all: ['notifications'] as const,
    unread: () => ['notifications', 'unread'] as const,
    list: (params?: Record<string, unknown>) =>
      params
        ? (['notifications', 'list', params] as const)
        : (['notifications', 'list'] as const),
  },
} as const;
