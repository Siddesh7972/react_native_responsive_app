import React from 'react';
import { View, ViewStyle } from 'react-native';
import { useResponsive } from '../hooks/useResponsive';
import { getResponsiveStyle } from '../utils/responsiveUtils';

interface ResponsiveContainerProps {
  children: React.ReactNode;
  style?: ViewStyle;
  responsiveStyles?: Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', ViewStyle>>;
  testID?: string;
}

export const ResponsiveContainer: React.FC<ResponsiveContainerProps> = ({
  children,
  style,
  responsiveStyles,
  testID,
}) => {
  const { screenSize } = useResponsive();
  
  const containerStyle = getResponsiveStyle(
    responsiveStyles || {},
    screenSize,
    style
  );

  return (
    <View style={containerStyle} testID={testID}>
      {children}
    </View>
  );
};
