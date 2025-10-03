export interface Dimensions {
  width: number;
  height: number;
}

export interface OrientationInfo {
  isPortrait: boolean;
  isLandscape: boolean;
  orientation: 'portrait' | 'landscape';
}

export interface Breakpoints {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
}

export type ScreenSize = 'xs' | 'sm' | 'md' | 'lg' | 'xl';

export interface ResponsiveConfig {
  breakpoints: Breakpoints;
  orientation: OrientationInfo;
  screenSize: ScreenSize;
  dimensions: Dimensions;
}
