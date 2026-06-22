# Agent Rules

These rules MUST be followed by any AI agent working on this codebase.

## Architecture Rules

1. **Follow the layer architecture**: app → pages → features → shared → design-system
2. **Never import upward**: design-system cannot import from shared, features, or pages
3. **Features are isolated**: Feature A cannot import from Feature B
4. **Pages are thin**: Pages compose layouts + features, no business logic
5. **design-system is business-agnostic**: No API calls, no business types

## Code Style Rules

1. **TypeScript strict**: All files must be TypeScript with strict mode
2. **No `any` type**: Use proper types, generics, or `unknown`
3. **Functional components only**: No class components (except ErrorBoundary)
4. **Named exports**: Prefer named exports, use barrel files (index.ts)
5. **Path aliases**: Always use `@app/`, `@design-system/`, `@shared/`, `@features/`, `@pages/`

## Styling Rules

1. **No hardcoded colors**: Use CSS variables or MUI theme
2. **No inline styles**: Use MUI's sx prop or CSS modules
3. **No new CSS files for pages**: Pages use design system patterns
4. **Token-first**: Every visual value from design tokens

## State Management Rules

1. **Server state**: TanStack Query (API data, caching, loading, errors)
2. **Client state**: Zustand (UI state, auth, sidebar, theme)
3. **Form state**: React Hook Form + Zod (validation)
4. **No useState for API data**: Use TanStack Query
5. **No prop drilling**: Use Zustand stores or React Context

## Component Creation Rules

1. **Check existing components first**: Don't create duplicates
2. **Base components in design-system**: Generic, reusable UI
3. **Feature components in features/**: Business-specific UI
4. **Pattern components in design-system/patterns**: Reusable layouts
5. **Every component needs**: TypeScript types, proper exports, barrel file

## Testing Rules

1. **Unit tests**: Vitest + React Testing Library
2. **E2E tests**: Playwright
3. **Mock API**: MSW handlers for all API endpoints
4. **Test file location**: Adjacent to component (Component.test.tsx)

## Git Rules

1. **Husky pre-commit**: Lint + format + typecheck
2. **lint-staged**: Only check staged files
3. **Conventional commits**: feat:, fix:, chore:, docs:, refactor:, test:
