import React from 'react';
import { ThemeProvider as MuiThemeProvider } from '@mui/material';
import { QueryClientProvider } from '@tanstack/react-query';
import { SnackbarProvider } from 'notistack';
import { useThemeStore } from '@shared/stores/themeStore';
import { createXintraTheme } from '@design-system/theme/muiTheme';
import { queryClient } from '@shared/api/queryClient';

interface AppProvidersProps {
  children: React.ReactNode;
}

const ThemeWrapper: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const mode = useThemeStore((s) => s.mode);
  const theme = React.useMemo(() => createXintraTheme(mode), [mode]);

  React.useEffect(() => {
    const html = document.documentElement;
    if (mode === 'dark') {
      html.classList.add('dark');
      html.classList.remove('light');
    } else {
      html.classList.add('light');
      html.classList.remove('dark');
    }
  }, [mode]);

  return (
    <MuiThemeProvider theme={theme}>
      {children}
    </MuiThemeProvider>
  );
};

export const AppProviders: React.FC<AppProvidersProps> = ({ children }) => {
  return (
    <QueryClientProvider client={queryClient}>
      <ThemeWrapper>
        <SnackbarProvider
          maxSnack={3}
          anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
          autoHideDuration={3000}
        >
          {children}
        </SnackbarProvider>
      </ThemeWrapper>
    </QueryClientProvider>
  );
};

export default AppProviders;
