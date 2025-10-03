import { Breakpoints, ScreenSize } from '../types';

export const RESPONSIVE_CONFIG = {
  breakpoints: {
    xs: 0,
    sm: 576,
    md: 768,
    lg: 992,
    xl: 1200,
  } as Breakpoints,

  // Font size multipliers for different screen sizes
  fontMultipliers: {
    xs: 0.9,
    sm: 1.0,
    md: 1.1,
    lg: 1.2,
    xl: 1.3,
  } as Record<ScreenSize, number>,

  // Spacing values for different screen sizes
  spacing: {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
  } as Record<ScreenSize, number>,

  // Grid column counts for different screen sizes and orientations
  gridColumns: {
    portrait: {
      xs: 1,
      sm: 2,
      md: 3,
      lg: 4,
      xl: 5,
    } as Record<ScreenSize, number>,
    landscape: {
      xs: 2,
      sm: 3,
      md: 4,
      lg: 5,
      xl: 6,
    } as Record<ScreenSize, number>,
  },

  // Animation durations for orientation changes
  animations: {
    orientationChange: 300,
    layoutTransition: 200,
  },

  // Touch target minimum sizes
  touchTargets: {
    minimum: 44, // iOS HIG minimum
    recommended: 48, // Material Design recommended
  },
};

export const getResponsiveValue = <T>(
  values: Partial<Record<ScreenSize, T>>,
  screenSize: ScreenSize,
  defaultValue: T,
): T => {
  return values[screenSize] ?? defaultValue;
};

export const getGridColumns = (
  screenSize: ScreenSize,
  orientation: 'portrait' | 'landscape',
): number => {
  return RESPONSIVE_CONFIG.gridColumns[orientation][screenSize];
};

export const getSpacing = (screenSize: ScreenSize): number => {
  return RESPONSIVE_CONFIG.spacing[screenSize];
};

export const getFontMultiplier = (screenSize: ScreenSize): number => {
  return RESPONSIVE_CONFIG.fontMultipliers[screenSize];
};
