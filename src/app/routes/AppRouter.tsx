import React, { Suspense } from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import { ErrorBoundary } from '@app/error/ErrorBoundary';
import { Box, CircularProgress } from '@mui/material';
import { AppShell } from '@design-system/patterns/AppShell';
import { appMenuSections, getPageByPath, pageDefinitions, type PageDefinition } from './pageRegistry';
import { XintraVisualBridge } from './XintraVisualBridge';

const PageLoader: React.FC = () => (
  <Box
    sx={{
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      minHeight: '100vh',
      bgcolor: 'rgb(var(--xn-body-bg))',
    }}
  >
    <CircularProgress size={40} sx={{ color: 'rgb(var(--xn-primary))' }} />
  </Box>
);

function routePath(path: string): string {
  return path.replace(/^\//, '');
}

function renderPageRoute(page: PageDefinition, path: string) {
  if (page.renderMode === 'xintra-html') {
    return (
      <Route
        element={<XintraVisualBridge htmlReference={page.htmlReference} title={page.title} />}
        key={`${page.id}-${path}`}
        path={routePath(path)}
      />
    );
  }

  const Page = page.component;
  return <Route element={<Page />} key={`${page.id}-${path}`} path={routePath(path)} />;
}

const visualBridgePages = pageDefinitions.filter((page) => page.renderMode === 'xintra-html');
const appPages = pageDefinitions.filter((page) => page.renderMode === 'react' && page.layout === 'app');
const standalonePages = pageDefinitions.filter((page) => page.renderMode === 'react' && page.layout === 'standalone');
const notFoundPage = getPageByPath('/404');
const NotFoundComponent = notFoundPage?.component;
const notFoundElement =
  notFoundPage?.renderMode === 'xintra-html' ? (
    <XintraVisualBridge htmlReference={notFoundPage.htmlReference} title={notFoundPage.title} />
  ) : NotFoundComponent ? (
    <NotFoundComponent />
  ) : undefined;

export const AppRouter: React.FC = () => {
  return (
    <BrowserRouter>
      <ErrorBoundary>
        <Suspense fallback={<PageLoader />}>
          <Routes>
            <Route index element={<Navigate replace to="/dashboard/sales" />} />

            {visualBridgePages.flatMap((page) => [
              renderPageRoute(page, page.path),
              ...(page.legacyPaths ?? []).map((legacyPath) => renderPageRoute(page, legacyPath)),
            ])}

            {standalonePages.flatMap((page) => [
              renderPageRoute(page, page.path),
              ...(page.legacyPaths ?? []).map((legacyPath) => renderPageRoute(page, legacyPath)),
            ])}

            <Route element={<AppShell menuSections={appMenuSections} />}>
              {appPages.flatMap((page) => [
                renderPageRoute(page, page.path),
                ...(page.legacyPaths ?? []).map((legacyPath) => renderPageRoute(page, legacyPath)),
              ])}
            </Route>

            {notFoundElement && <Route element={notFoundElement} path="*" />}
          </Routes>
        </Suspense>
      </ErrorBoundary>
    </BrowserRouter>
  );
};

export default AppRouter;
