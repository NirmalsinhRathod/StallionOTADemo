export const theme = {
  colors: {
    background: '#F7FAFC', // light gray
    surface: '#FFFFFF', // white cards
    textPrimary: '#1A202C', // slate-900
    textSecondary: '#4A5568', // slate-600
    primary: '#2563EB', // blue-600
    primaryDark: '#1E40AF', // blue-800
    border: '#E2E8F0', // slate-200
    overlay: 'rgba(0,0,0,0.25)',
    track: '#EDF2F7',
    progress: '#10B981', // emerald-500
    danger: '#DC2626',
  },
  spacing: {
    xs: 6,
    sm: 10,
    md: 14,
    lg: 18,
    xl: 24,
    '2xl': 32,
  },
  radius: {
    sm: 6,
    md: 10,
    lg: 14,
    xl: 18,
  },
  typography: {
    title: 28,
    subtitle: 14,
    body: 15,
    button: 16,
    label: 13,
  },
} as const;

export type AppTheme = typeof theme;

