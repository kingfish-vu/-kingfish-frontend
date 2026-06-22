/**
 * Xintra Design System — MUI Component Overrides
 *
 * Every override references the CSS-variable design tokens so that light/dark
 * mode is handled automatically by the token layer.
 */
import type { Components, Theme } from '@mui/material/styles';

export const xintraComponents: Components<Theme> = {
  /* ====================================================================
     MuiCssBaseline — global resets handled in global.css; nothing extra
     ==================================================================== */
  MuiCssBaseline: {
    styleOverrides: {
      body: {
        fontFamily: "'Poppins', sans-serif",
      },
    },
  },

  /* ====================================================================
     Cards
     ==================================================================== */
  MuiCard: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        borderRadius: '0.5rem',
        border: '1px solid rgb(var(--xn-default-border))',
        backgroundColor: 'rgb(var(--xn-custom-white))',
        boxShadow: 'var(--xn-shadow-sm)',
        transition: 'box-shadow var(--xn-duration-normal) var(--xn-easing-default)',
      },
    },
  },
  MuiCardHeader: {
    styleOverrides: {
      root: {
        padding: '1rem 1.25rem',
        borderBottom: '1px solid rgb(var(--xn-default-border))',
      },
      title: {
        fontSize: '0.9375rem',
        fontWeight: 600,
        color: 'rgb(var(--xn-default-text-color))',
      },
      subheader: {
        fontSize: '0.75rem',
        color: 'rgb(var(--xn-text-muted))',
      },
    },
  },
  MuiCardContent: {
    styleOverrides: {
      root: {
        padding: '1.25rem',
        '&:last-child': {
          paddingBottom: '1.25rem',
        },
      },
    },
  },
  MuiCardActions: {
    styleOverrides: {
      root: {
        padding: '0.75rem 1.25rem',
        borderTop: '1px solid rgb(var(--xn-default-border))',
      },
    },
  },

  /* ====================================================================
     Buttons
     ==================================================================== */
  MuiButton: {
    defaultProps: {
      disableElevation: true,
    },
    styleOverrides: {
      root: {
        borderRadius: '0.375rem',
        textTransform: 'none' as const,
        fontWeight: 500,
        fontSize: '0.8125rem',
        padding: '0.375rem 0.875rem',
        lineHeight: 1.5,
        transition: `all var(--xn-duration-fast) var(--xn-easing-default)`,
        '&.MuiButton-containedPrimary': {
          backgroundColor: 'rgb(var(--xn-primary))',
          '&:hover': {
            backgroundColor: 'rgb(var(--xn-primary) / 0.9)',
          },
        },
        '&.MuiButton-outlinedPrimary': {
          borderColor: 'rgb(var(--xn-primary))',
          color: 'rgb(var(--xn-primary))',
          '&:hover': {
            backgroundColor: 'rgb(var(--xn-primary) / 0.04)',
            borderColor: 'rgb(var(--xn-primary))',
          },
        },
        '&.MuiButton-textPrimary': {
          color: 'rgb(var(--xn-primary))',
          '&:hover': {
            backgroundColor: 'rgb(var(--xn-primary) / 0.04)',
          },
        },
      },
      sizeSmall: {
        padding: '0.25rem 0.625rem',
        fontSize: '0.75rem',
        borderRadius: '0.3rem',
      },
      sizeLarge: {
        padding: '0.5rem 1.25rem',
        fontSize: '0.875rem',
        borderRadius: '0.4rem',
      },
    },
  },
  MuiIconButton: {
    styleOverrides: {
      root: {
        borderRadius: '0.375rem',
        transition: `all var(--xn-duration-fast) var(--xn-easing-default)`,
      },
    },
  },

  /* ====================================================================
     Badges
     ==================================================================== */
  MuiBadge: {
    styleOverrides: {
      badge: {
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 500,
        fontSize: '0.6875rem',
        minWidth: '18px',
        height: '18px',
        borderRadius: '0.25rem',
      },
    },
  },

  /* ====================================================================
     Chips
     ==================================================================== */
  MuiChip: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 500,
        fontSize: '0.75rem',
        borderRadius: '0.25rem',
        height: '24px',
      },
      sizeSmall: {
        height: '20px',
        fontSize: '0.6875rem',
      },
      colorPrimary: {
        backgroundColor: 'rgb(var(--xn-primary) / 0.1)',
        color: 'rgb(var(--xn-primary))',
      },
      colorSuccess: {
        backgroundColor: 'rgb(var(--xn-success) / 0.1)',
        color: 'rgb(var(--xn-success))',
      },
      colorError: {
        backgroundColor: 'rgb(var(--xn-danger) / 0.1)',
        color: 'rgb(var(--xn-danger))',
      },
      colorWarning: {
        backgroundColor: 'rgb(var(--xn-warning) / 0.1)',
        color: 'rgb(var(--xn-warning))',
      },
      colorInfo: {
        backgroundColor: 'rgb(var(--xn-info) / 0.1)',
        color: 'rgb(var(--xn-info))',
      },
    },
  },

  /* ====================================================================
     Alerts
     ==================================================================== */
  MuiAlert: {
    styleOverrides: {
      root: {
        borderRadius: '0.375rem',
        fontSize: '0.8125rem',
        fontWeight: 400,
        alignItems: 'center',
        '&.MuiAlert-standardSuccess': {
          backgroundColor: 'rgb(var(--xn-success) / 0.1)',
          color: 'rgb(var(--xn-success))',
          '& .MuiAlert-icon': { color: 'rgb(var(--xn-success))' },
        },
        '&.MuiAlert-standardError': {
          backgroundColor: 'rgb(var(--xn-danger) / 0.1)',
          color: 'rgb(var(--xn-danger))',
          '& .MuiAlert-icon': { color: 'rgb(var(--xn-danger))' },
        },
        '&.MuiAlert-standardWarning': {
          backgroundColor: 'rgb(var(--xn-warning) / 0.1)',
          color: 'rgb(var(--xn-warning))',
          '& .MuiAlert-icon': { color: 'rgb(var(--xn-warning))' },
        },
        '&.MuiAlert-standardInfo': {
          backgroundColor: 'rgb(var(--xn-info) / 0.1)',
          color: 'rgb(var(--xn-info))',
          '& .MuiAlert-icon': { color: 'rgb(var(--xn-info))' },
        },
      },
    },
  },

  /* ====================================================================
     Inputs / TextFields
     ==================================================================== */
  MuiOutlinedInput: {
    styleOverrides: {
      root: {
        borderRadius: '0.375rem',
        fontSize: '0.875rem',
        fontFamily: "'Poppins', sans-serif",
        backgroundColor: 'rgb(var(--xn-form-control-bg))',
        '& .MuiOutlinedInput-notchedOutline': {
          borderColor: 'rgb(var(--xn-input-border))',
          transition: `border-color var(--xn-duration-fast) var(--xn-easing-default)`,
        },
        '&:hover .MuiOutlinedInput-notchedOutline': {
          borderColor: 'rgb(var(--xn-primary) / 0.5)',
        },
        '&.Mui-focused .MuiOutlinedInput-notchedOutline': {
          borderColor: 'rgb(var(--xn-primary))',
          borderWidth: '1px',
          boxShadow: '0 0 0 3px rgb(var(--xn-primary) / 0.1)',
        },
      },
      input: {
        padding: '0.5rem 0.75rem',
      },
      sizeSmall: {
        '& .MuiOutlinedInput-input': {
          padding: '0.375rem 0.625rem',
          fontSize: '0.8125rem',
        },
      },
    },
  },
  MuiInputLabel: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.875rem',
        fontWeight: 400,
        color: 'rgb(var(--xn-text-muted))',
        '&.Mui-focused': {
          color: 'rgb(var(--xn-primary))',
        },
      },
    },
  },
  MuiFormHelperText: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.75rem',
      },
    },
  },

  /* ====================================================================
     Select
     ==================================================================== */
  MuiSelect: {
    styleOverrides: {
      select: {
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.875rem',
      },
    },
  },

  /* ====================================================================
     Tables
     ==================================================================== */
  MuiTableContainer: {
    styleOverrides: {
      root: {
        borderRadius: '0.5rem',
        border: '1px solid rgb(var(--xn-default-border))',
      },
    },
  },
  MuiTableHead: {
    styleOverrides: {
      root: {
        backgroundColor: 'rgb(var(--xn-default-background))',
      },
    },
  },
  MuiTableCell: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.8125rem',
        borderBottom: '1px solid rgb(var(--xn-default-border))',
        padding: '0.625rem 0.875rem',
        color: 'rgb(var(--xn-default-text-color))',
      },
      head: {
        fontWeight: 600,
        fontSize: '0.75rem',
        color: 'rgb(var(--xn-text-muted))',
        textTransform: 'uppercase' as const,
        letterSpacing: '0.04em',
      },
    },
  },
  MuiTableRow: {
    styleOverrides: {
      root: {
        '&:last-child td': {
          borderBottom: 0,
        },
        '&:hover': {
          backgroundColor: 'rgb(var(--xn-primary) / 0.02)',
        },
      },
    },
  },

  /* ====================================================================
     Dialogs
     ==================================================================== */
  MuiDialog: {
    styleOverrides: {
      paper: {
        borderRadius: '0.5rem',
        boxShadow: 'var(--xn-shadow-xl)',
        border: '1px solid rgb(var(--xn-default-border))',
        backgroundColor: 'rgb(var(--xn-custom-white))',
      },
    },
  },
  MuiDialogTitle: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 600,
        fontSize: '1rem',
        padding: '1rem 1.25rem',
        borderBottom: '1px solid rgb(var(--xn-default-border))',
        color: 'rgb(var(--xn-default-text-color))',
      },
    },
  },
  MuiDialogContent: {
    styleOverrides: {
      root: {
        padding: '1.25rem',
      },
    },
  },
  MuiDialogActions: {
    styleOverrides: {
      root: {
        padding: '0.75rem 1.25rem',
        borderTop: '1px solid rgb(var(--xn-default-border))',
      },
    },
  },

  /* ====================================================================
     Paper (generic surfaces)
     ==================================================================== */
  MuiPaper: {
    defaultProps: {
      elevation: 0,
    },
    styleOverrides: {
      root: {
        backgroundImage: 'none',
      },
      rounded: {
        borderRadius: '0.5rem',
      },
    },
  },

  /* ====================================================================
     Tooltip
     ==================================================================== */
  MuiTooltip: {
    styleOverrides: {
      tooltip: {
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.75rem',
        fontWeight: 400,
        borderRadius: '0.25rem',
        backgroundColor: 'rgb(var(--xn-dark))',
        padding: '0.25rem 0.5rem',
      },
      arrow: {
        color: 'rgb(var(--xn-dark))',
      },
    },
  },

  /* ====================================================================
     Menu / Popover
     ==================================================================== */
  MuiMenu: {
    styleOverrides: {
      paper: {
        borderRadius: '0.375rem',
        boxShadow: 'var(--xn-shadow-lg)',
        border: '1px solid rgb(var(--xn-default-border))',
        marginTop: '0.25rem',
      },
    },
  },
  MuiMenuItem: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.8125rem',
        padding: '0.5rem 0.875rem',
        borderRadius: '0.25rem',
        margin: '0.125rem 0.375rem',
        '&:hover': {
          backgroundColor: 'rgb(var(--xn-primary) / 0.04)',
        },
        '&.Mui-selected': {
          backgroundColor: 'rgb(var(--xn-primary) / 0.08)',
          '&:hover': {
            backgroundColor: 'rgb(var(--xn-primary) / 0.12)',
          },
        },
      },
    },
  },

  /* ====================================================================
     Divider
     ==================================================================== */
  MuiDivider: {
    styleOverrides: {
      root: {
        borderColor: 'rgb(var(--xn-default-border))',
      },
    },
  },

  /* ====================================================================
     Avatar
     ==================================================================== */
  MuiAvatar: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 500,
        fontSize: '0.875rem',
      },
    },
  },

  /* ====================================================================
     List
     ==================================================================== */
  MuiListItemButton: {
    styleOverrides: {
      root: {
        borderRadius: '0.375rem',
        '&:hover': {
          backgroundColor: 'rgb(var(--xn-primary) / 0.04)',
        },
        '&.Mui-selected': {
          backgroundColor: 'rgb(var(--xn-primary) / 0.08)',
          '&:hover': {
            backgroundColor: 'rgb(var(--xn-primary) / 0.12)',
          },
        },
      },
    },
  },

  /* ====================================================================
     Tabs
     ==================================================================== */
  MuiTab: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 500,
        fontSize: '0.8125rem',
        textTransform: 'none' as const,
        minHeight: '40px',
      },
    },
  },

  /* ====================================================================
     Breadcrumbs
     ==================================================================== */
  MuiBreadcrumbs: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontSize: '0.8125rem',
      },
    },
  },

  /* ====================================================================
     Pagination
     ==================================================================== */
  MuiPaginationItem: {
    styleOverrides: {
      root: {
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 500,
        fontSize: '0.8125rem',
        borderRadius: '0.375rem',
        minWidth: '32px',
        height: '32px',
        '&.Mui-selected': {
          backgroundColor: 'rgb(var(--xn-primary))',
          color: '#ffffff',
          '&:hover': {
            backgroundColor: 'rgb(var(--xn-primary) / 0.9)',
          },
        },
      },
    },
  },

  /* ====================================================================
     Switch
     ==================================================================== */
  MuiSwitch: {
    styleOverrides: {
      switchBase: {
        '&.Mui-checked': {
          color: 'rgb(var(--xn-primary))',
          '& + .MuiSwitch-track': {
            backgroundColor: 'rgb(var(--xn-primary))',
          },
        },
      },
    },
  },
};
