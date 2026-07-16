const shared = {
  typography: {
    fontSizeSmall: 12,
    fontSizeBase: 14,
    fontSizeMedium: 16,
    fontSizeLarge: 20,
    fontSizeXLarge: 24,
    fontSizeXXLarge: 32,
    fontWeightRegular: '400',
    fontWeightMedium: '500',
    fontWeightSemiBold: '600',
    fontWeightBold: '700',
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
  },

  borderRadius: {
    sm: 6,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },
};

const lightColors = {
  primary: '#2563EB',
  primaryDark: '#1D4ED8',
  primaryLight: '#EFF6FF',

  background: '#F8FAFC',
  surface: '#FFFFFF',
  text: '#0F172A',
  textSecondary: '#64748B',
  border: '#E2E8F0',
  divider: '#F1F5F9',

  success: '#10B981',
  successLight: '#D1FAE5',
  error: '#EF4444',
  errorLight: '#FEE2E2',
  warning: '#F59E0B',
  warningLight: '#FEF3C7',
  info: '#3B82F6',
  infoLight: '#DBEAFE',
};

const darkColors = {
  primary: '#3B82F6',
  primaryDark: '#93C5FD',
  primaryLight: '#1E3A5F',

  background: '#0F172A',
  surface: '#1E293B',
  text: '#F1F5F9',
  textSecondary: '#94A3B8',
  border: '#334155',
  divider: '#1E293B',

  success: '#34D399',
  successLight: '#064E3B',
  error: '#F87171',
  errorLight: '#7F1D1D',
  warning: '#FBBF24',
  warningLight: '#78350F',
  info: '#60A5FA',
  infoLight: '#1E3A5F',
};

const shadowsFor = (mode) => ({
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: mode === 'dark' ? 0.3 : 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: mode === 'dark' ? 0.4 : 0.08,
    shadowRadius: 10,
    elevation: 4,
  },
});

export function getTheme(mode = 'light') {
  const colors = mode === 'dark' ? darkColors : lightColors;
  return {
    mode,
    colors,
    typography: shared.typography,
    spacing: shared.spacing,
    borderRadius: shared.borderRadius,
    shadows: shadowsFor(mode),
  };
}

const theme = getTheme('light');

export default theme;
