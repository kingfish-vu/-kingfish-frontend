# Design System Rules

## Core Principles

1. **Token-first**: Every visual property must come from a design token.
2. **Theme-integrated**: MUI theme must read from CSS custom properties.
3. **Business-agnostic**: Design system contains NO business logic.
4. **Composable**: Pages are built by composing patterns, not writing CSS.

## Color Rules

- ❌ NEVER hardcode colors: `color: '#5c67f7'`
- ✅ Use CSS variables: `color: rgb(var(--xn-primary))`
- ✅ Use MUI theme: `color: theme.palette.primary.main`
- ✅ Use sx prop: `sx={{ color: 'primary.main' }}`

## Spacing Rules

- ❌ NEVER use magic numbers: `padding: '13px'`
- ✅ Use MUI spacing: `sx={{ p: 2 }}` (= 16px with 8px scale)
- ✅ Use CSS variables: `padding: var(--xn-space-4)`

## Typography Rules

- ❌ NEVER hardcode font sizes or weights
- ✅ Use MUI Typography component with variant prop
- ✅ Use CSS variables: `font-size: var(--xn-fs-base)`

## Border Radius Rules

- ❌ NEVER hardcode: `borderRadius: '8px'`
- ✅ Use theme: `sx={{ borderRadius: 2 }}`
- ✅ Use CSS variables: `border-radius: var(--xn-radius-lg)`

## Shadow Rules

- ❌ NEVER hardcode box-shadow values
- ✅ Use MUI elevation: `<Paper elevation={2}>`
- ✅ Use CSS variables: `box-shadow: var(--xn-shadow-md)`

## Component Rules

1. Every base component wraps MUI with Xintra-specific defaults
2. Components accept MUI's sx prop for overrides
3. Components use forwardRef when wrapping MUI components
4. Components export both named and default exports
5. Each component has its own directory with: Component.tsx, index.ts

## Pattern Rules

1. Patterns compose base components into reusable layouts
2. Patterns accept children and render props for customization
3. Patterns handle loading, error, and empty states
4. Patterns use design tokens, never page-specific CSS

## Dark Mode Rules

1. Dark mode toggles `.dark` class on `<html>`
2. CSS variables change values in `.dark` context
3. MUI theme switches via `createXintraTheme('dark')`
4. Components must look correct in both modes without extra code
