import { Dimensions, ScreenSize } from '../types';

export const getResponsiveValue = <T>(
  values: Partial<Record<ScreenSize, T>>,
  screenSize: ScreenSize,
  defaultValue: T
): T => {
  return values[screenSize] ?? defaultValue;
};

export const getResponsiveStyle = (
  styles: Partial<Record<ScreenSize, any>>,
  screenSize: ScreenSize,
  baseStyle: any = {}
) => {
  const responsiveStyle = getResponsiveValue(styles, screenSize, {});
  return { ...baseStyle, ...responsiveStyle };
};

export const isTablet = (dimensions: Dimensions): boolean => {
  const { width, height } = dimensions;
  const minDimension = Math.min(width, height);
  return minDimension >= 768;
};

export const isPhone = (dimensions: Dimensions): boolean => {
  return !isTablet(dimensions);
};

export const getColumnCount = (screenSize: ScreenSize, orientation: 'portrait' | 'landscape'): number => {
  const baseColumns = {
    xs: 1,
    sm: 2,
    md: 3,
    lg: 4,
    xl: 5,
  };

  const columns = baseColumns[screenSize];
  
  // Adjust for landscape orientation
  if (orientation === 'landscape') {
    return Math.min(columns + 1, 6);
  }
  
  return columns;
};

export const getSpacing = (screenSize: ScreenSize): number => {
  const spacing = {
    xs: 8,
    sm: 12,
    md: 16,
    lg: 20,
    xl: 24,
  };
  
  return spacing[screenSize];
};

export const getFontSize = (screenSize: ScreenSize, baseSize: number = 16): number => {
  const multipliers = {
    xs: 0.9,
    sm: 1.0,
    md: 1.1,
    lg: 1.2,
    xl: 1.3,
  };
  
  return Math.round(baseSize * multipliers[screenSize]);
};
