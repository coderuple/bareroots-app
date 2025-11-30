// 🌿 Bare Roots - Nature-Inspired Color System with Dark Mode

// Base palette (shared between themes)
export const PALETTE = {
  // Primary - Sage Green (nature, healing)
  green: {
    50: '#f0f7f4',
    100: '#d1e9de',
    200: '#a3d3bd',
    300: '#75bd9c',
    400: '#4CAF50',  // Main brand color
    500: '#3d8b40',
    600: '#2e6930',
    700: '#1f4620',
    800: '#102310',
    900: '#0a1608',
  },
  
  // Secondary - Warm Earth (grounding)
  earth: {
    50: '#faf6f3',
    100: '#f0e6dc',
    200: '#e1cdb9',
    300: '#c9a882',
    400: '#b08550',
    500: '#8b6914',
  },
  
  // Accent - Soft Gold (premium, wellness)
  gold: {
    light: '#fef9e7',
    main: '#f4d03f',
    dark: '#d4ac0d',
  },
  
  // Neutrals
  neutral: {
    0: '#ffffff',
    50: '#fafafa',
    100: '#f5f5f5',
    200: '#e5e5e5',
    300: '#d4d4d4',
    400: '#a3a3a3',
    500: '#737373',
    600: '#525252',
    700: '#404040',
    800: '#262626',
    900: '#171717',
    950: '#0a0a0a',
  },
  
  // Semantic (same for both themes)
  success: '#10b981',
  successDark: '#059669',
  warning: '#f59e0b',
  warningDark: '#d97706',
  error: '#ef4444',
  errorDark: '#dc2626',
  info: '#3b82f6',
  infoDark: '#2563eb',
};

// Light Theme
export const LIGHT_THEME = {
  // Primary colors
  primary: PALETTE.green[400],
  primaryLight: PALETTE.green[100],
  primaryDark: PALETTE.green[600],
  primaryMuted: PALETTE.green[50],
  
  // Secondary
  secondary: PALETTE.earth[400],
  secondaryLight: PALETTE.earth[100],
  
  // Accent
  accent: PALETTE.gold.main,
  accentLight: PALETTE.gold.light,
  accentDark: PALETTE.gold.dark,
  
  // Backgrounds
  background: '#fafaf8',
  backgroundSecondary: '#f5f5f3',
  card: PALETTE.neutral[0],
  cardElevated: PALETTE.neutral[0],
  
  // Text
  text: PALETTE.neutral[800],
  textSecondary: PALETTE.neutral[600],
  textMuted: PALETTE.neutral[400],
  textInverse: PALETTE.neutral[0],
  
  // Borders & Dividers
  border: PALETTE.neutral[200],
  borderLight: PALETTE.neutral[100],
  divider: PALETTE.neutral[200],
  
  // Semantic
  success: PALETTE.success,
  warning: PALETTE.warning,
  error: PALETTE.error,
  info: PALETTE.info,
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.5)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
  
  // Tab bar
  tabBar: 'rgba(255, 255, 255, 0.95)',
  tabBarBorder: PALETTE.neutral[200],
};

// Dark Theme
export const DARK_THEME = {
  // Primary colors
  primary: PALETTE.green[400],
  primaryLight: PALETTE.green[700],
  primaryDark: PALETTE.green[300],
  primaryMuted: PALETTE.green[900],
  
  // Secondary
  secondary: PALETTE.earth[400],
  secondaryLight: PALETTE.earth[500],
  
  // Accent
  accent: PALETTE.gold.main,
  accentLight: PALETTE.gold.dark,
  accentDark: PALETTE.gold.light,
  
  // Backgrounds
  background: PALETTE.neutral[950],
  backgroundSecondary: PALETTE.neutral[900],
  card: PALETTE.neutral[800],
  cardElevated: PALETTE.neutral[700],
  
  // Text
  text: PALETTE.neutral[50],
  textSecondary: PALETTE.neutral[400],
  textMuted: PALETTE.neutral[500],
  textInverse: PALETTE.neutral[900],
  
  // Borders & Dividers
  border: PALETTE.neutral[700],
  borderLight: PALETTE.neutral[800],
  divider: PALETTE.neutral[700],
  
  // Semantic
  success: PALETTE.successDark,
  warning: PALETTE.warningDark,
  error: PALETTE.errorDark,
  info: PALETTE.infoDark,
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.7)',
  overlayLight: 'rgba(0, 0, 0, 0.5)',
  
  // Tab bar
  tabBar: 'rgba(10, 10, 10, 0.95)',
  tabBarBorder: PALETTE.neutral[800],
};

// Type for theme
export type Theme = typeof LIGHT_THEME;

// Helper to get theme
export const getTheme = (isDark: boolean): Theme => isDark ? DARK_THEME : LIGHT_THEME;

// Legacy support - default to light theme values
export const COLORS = {
  ...LIGHT_THEME,
  // Keep palette accessible
  primary: PALETTE.green,
  secondary: PALETTE.earth,
  accent: PALETTE.gold,
  neutral: PALETTE.neutral,
  // Common values
  white: PALETTE.neutral[0],
  black: PALETTE.neutral[900],
  transparent: 'transparent',
};

// Shadows for depth (light mode)
export const SHADOWS = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.05,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.12,
    shadowRadius: 16,
    elevation: 6,
  },
  glow: {
    shadowColor: PALETTE.green[400],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 12,
    elevation: 4,
  },
};

// Dark mode shadows (subtler)
export const SHADOWS_DARK = {
  sm: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.3,
    shadowRadius: 2,
    elevation: 1,
  },
  md: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 8,
    elevation: 3,
  },
  lg: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.5,
    shadowRadius: 16,
    elevation: 6,
  },
  glow: {
    shadowColor: PALETTE.green[400],
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 4,
  },
};

// Spacing scale
export const SPACING = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
};

// Border radius
export const RADIUS = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  full: 9999,
};
