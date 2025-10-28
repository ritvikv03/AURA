/**
 * Design system for AURA
 * Based on WCAG 2.2 AA compliant colors
 */

export const lightColors = {
  primary: '#5B8DBE',
  secondary: '#7BB38C',
  accent: '#9B8DBE',
  background: '#F8F9FA',
  surface: '#FFFFFF',
  textPrimary: '#2C3E50',
  textSecondary: '#7F8C8D',
  error: '#E08283',
  warning: '#E3B865',
  success: '#82C896',
  border: '#E1E4E8',
};

export const darkColors = {
  primary: '#7DA8D0',
  secondary: '#8FC99D',
  accent: '#AB9DCF',
  background: '#1A1D2E',
  surface: '#252A3D',
  textPrimary: '#E8E9ED',
  textSecondary: '#A8AAAE',
  error: '#E89899',
  warning: '#E9C581',
  success: '#98D4A8',
  border: '#3A3F52',
};

export const typography = {
  h1: {
    fontSize: 28,
    fontWeight: '600' as const,
    lineHeight: 1.2,
  },
  h2: {
    fontSize: 22,
    fontWeight: '600' as const,
    lineHeight: 1.2,
  },
  h3: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 1.2,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 1.5,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 1.5,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 1.5,
  },
};

export const spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

export const borderRadius = {
  sm: 4,
  md: 8,
  lg: 12,
  xl: 16,
  full: 9999,
};

export const shadows = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 2,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 4,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 8,
  },
};

export const animation = {
  quick: 150,
  standard: 250,
  slow: 400,
};

// Minimum touch target size for accessibility (44x44pt)
export const minTouchTarget = 44;

// Get theme based on color scheme
export const getTheme = (scheme: 'light' | 'dark') => ({
  colors: scheme === 'light' ? lightColors : darkColors,
  typography,
  spacing,
  borderRadius,
  shadows,
  animation,
  minTouchTarget,
});

export type Theme = ReturnType<typeof getTheme>;
