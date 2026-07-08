import { StyleSheet } from 'react-native';

export const Colors = {
  // Primary palette
  primary: '#9D4EDD',
  primaryLight: '#C77DFF',
  primaryDark: '#5A189A',
  
  // Backgrounds
  background: '#0F0F1A',
  backgroundLight: '#1A1A2E',
  backgroundCard: '#16213E',
  backgroundElevated: '#1E1E3F',
  
  // Accents
  accent: '#E0AAFF',
  accentGold: '#FFD700',
  accentCyan: '#00F5FF',
  accentRose: '#FF6B9D',
  
  // Text
  textPrimary: '#FFFFFF',
  textSecondary: '#B8B8D1',
  textMuted: '#6B6B8D',
  textInverse: '#0F0F1A',
  
  // Status
  success: '#4ADE80',
  warning: '#FBBF24',
  error: '#EF4444',
  info: '#60A5FA',
  
  // Borders
  border: '#2D2D44',
  borderLight: '#3D3D5C',
  
  // Gradients
  gradientStart: '#1A0A2E',
  gradientMid: '#240046',
  gradientEnd: '#3C096C',
  
  // Overlay
  overlay: 'rgba(0, 0, 0, 0.6)',
  overlayLight: 'rgba(0, 0, 0, 0.3)',
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 16,
  lg: 24,
  xl: 32,
  xxl: 48,
  xxxl: 64,
};

export const BorderRadius = {
  sm: 8,
  md: 12,
  lg: 16,
  xl: 24,
  xxl: 32,
  full: 9999,
};

export const Typography = {
  h1: {
    fontSize: 32,
    fontWeight: '700' as const,
    lineHeight: 40,
    letterSpacing: -0.5,
  },
  h2: {
    fontSize: 24,
    fontWeight: '700' as const,
    lineHeight: 32,
    letterSpacing: -0.3,
  },
  h3: {
    fontSize: 20,
    fontWeight: '600' as const,
    lineHeight: 28,
    letterSpacing: -0.2,
  },
  h4: {
    fontSize: 18,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: -0.1,
  },
  body: {
    fontSize: 16,
    fontWeight: '400' as const,
    lineHeight: 24,
    letterSpacing: 0,
  },
  bodySmall: {
    fontSize: 14,
    fontWeight: '400' as const,
    lineHeight: 20,
    letterSpacing: 0,
  },
  caption: {
    fontSize: 12,
    fontWeight: '400' as const,
    lineHeight: 16,
    letterSpacing: 0.2,
  },
  button: {
    fontSize: 16,
    fontWeight: '600' as const,
    lineHeight: 24,
    letterSpacing: 0.5,
  },
};

export const Shadows = {
  small: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 3,
  },
  medium: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 6,
  },
  large: {
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.4,
    shadowRadius: 16,
    elevation: 12,
  },
  glow: {
    shadowColor: Colors.primaryLight,
    shadowOffset: { width: 0, height: 0 },
    shadowOpacity: 0.5,
    shadowRadius: 12,
    elevation: 0,
  },
};

export const Animation = {
  fast: 150,
  normal: 300,
  slow: 500,
  verySlow: 800,
};

export const Layout = {
  screenPadding: Spacing.lg,
  maxContentWidth: 420,
  cardAspectRatio: 0.57, // Standard tarot card ratio
  headerHeight: 56,
  bottomTabHeight: 64,
};
