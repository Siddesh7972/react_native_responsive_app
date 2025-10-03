import { useState, useEffect } from 'react';
import { Dimensions as RNDimensions } from 'react-native';
import Orientation from 'react-native-orientation-locker';
import {
  Dimensions,
  OrientationInfo,
  ScreenSize,
  ResponsiveConfig,
} from '../types';

const breakpoints = {
  xs: 0,
  sm: 576,
  md: 768,
  lg: 992,
  xl: 1200,
};

export const useResponsive = (): ResponsiveConfig => {
  const [dimensions, setDimensions] = useState<Dimensions>(() => {
    const { width, height } = RNDimensions.get('window');
    return { width, height };
  });

  const [orientation, setOrientation] = useState<OrientationInfo>(() => {
    const { width, height } = RNDimensions.get('window');
    const isPortrait = height > width;
    return {
      isPortrait,
      isLandscape: !isPortrait,
      orientation: isPortrait ? 'portrait' : 'landscape',
    };
  });

  const getScreenSize = (width: number): ScreenSize => {
    if (width >= breakpoints.xl) return 'xl';
    if (width >= breakpoints.lg) return 'lg';
    if (width >= breakpoints.md) return 'md';
    if (width >= breakpoints.sm) return 'sm';
    return 'xs';
  };

  useEffect(() => {
    const updateDimensions = () => {
      const { width, height } = RNDimensions.get('window');
      setDimensions({ width, height });

      const isPortrait = height > width;
      setOrientation({
        isPortrait,
        isLandscape: !isPortrait,
        orientation: isPortrait ? 'portrait' : 'landscape',
      });
    };

    // Listen to dimension changes
    const subscription = RNDimensions.addEventListener(
      'change',
      updateDimensions,
    );

    // Listen to orientation changes
    const orientationListener =
      Orientation.addOrientationListener(updateDimensions);

    return () => {
      subscription?.remove();
      orientationListener?.remove();
    };
  }, []);

  return {
    breakpoints,
    orientation,
    screenSize: getScreenSize(dimensions.width),
    dimensions,
  };
};
