# Xintra Enterprise Admin - Frontend Architecture

## Overview

This is a React + Vite + TypeScript Enterprise Admin Design System converted from the Xintra Tailwind CSS Admin Template.

## Architecture Layers

```
src/
├── app/              → Application shell, providers, routing, guards
├── design-system/    → Foundational UI: tokens, theme, base components, patterns
├── shared/           → Reusable cross-feature: API, stores, hooks, types, utils
├── features/         → Business modules: auth, dashboard, crm, ecommerce, etc.
├── pages/            → Route-level compositions (thin wrappers)
└── mocks/            → MSW mock API handlers
```

### Layer Rules

1. **`design-system`** — Business-agnostic. Contains ONLY foundational UI.
   - ❌ No business logic, no API calls, no feature-specific code
   - ✅ Tokens, theme, base components, layout patterns, icons

2. **`shared`** — Cross-feature utilities. Imported by features and pages.
   - ❌ No UI components, no feature-specific logic
   - ✅ API client, query client, Zustand stores, hooks, types, formatters

3. **`features`** — Business modules. Self-contained with components, hooks, api, schemas.
   - ❌ No direct imports between features
   - ✅ Each feature is a mini-app: components, hooks, api, schemas

4. **`pages`** — Route-level compositions. Thin wrappers.
   - ❌ No heavy styling, no duplicated business logic
   - ✅ Compose layouts + feature components + hooks + patterns

5. **`app`** — Application shell.
   - ❌ No business logic
   - ✅ Providers, routing, guards, error boundaries

## Technology Stack

| Layer | Technology |
|-------|-----------|
| Framework | React 19 + Vite |
| Language | TypeScript (strict) |
| UI Library | MUI v6 |
| Design Tokens | CSS Custom Properties |
| Server State | TanStack Query v5 |
| Client State | Zustand |
| Forms | React Hook Form + Zod |
| Routing | React Router v7 (lazy) |
| Charts | ApexCharts, Chart.js |
| Tables | TanStack Table |
| Icons | RemixIcon |
| Testing | Vitest + RTL + Playwright |
| Mock API | MSW |
| Docs | Storybook |

## Dependency Graph

```
pages → features → shared → design-system
                ↘ shared
app → all layers
```

## Key Patterns

- **Design Tokens**: All colors, spacing, radii, shadows via CSS variables
- **MUI Theme**: Reads from CSS custom properties, never hardcoded
- **AppShell**: Sidebar + Header + Content (dashboard pages)
- **AuthLayout**: Standalone pages (auth, errors)
- **ListPageTemplate**: PageHeader + FilterBar + DataTablePanel
- **Query Key Factory**: Standardized TanStack Query keys
- **AuthGuard / PermissionGuard**: Route and action protection
- **ErrorBoundary**: Route-level error handling
