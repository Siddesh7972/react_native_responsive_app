import React from 'react';
import { Text, TextStyle } from 'react-native';
import { useResponsive } from '../hooks/useResponsive';
import { getResponsiveValue, getFontSize } from '../utils/responsiveUtils';

interface ResponsiveTextProps {
  children: React.ReactNode;
  style?: TextStyle;
  responsiveStyles?: Partial<Record<'xs' | 'sm' | 'md' | 'lg' | 'xl', TextStyle>>;
  fontSize?: number;
  testID?: string;
}

export const ResponsiveText: React.FC<ResponsiveTextProps> = ({
  children,
  style,
  responsiveStyles,
  fontSize = 16,
  testID,
}) => {
  const { screenSize } = useResponsive();
  
  const responsiveFontSize = getFontSize(screenSize, fontSize);
  const responsiveStyle = getResponsiveValue(responsiveStyles || {}, screenSize, {});
  
  const textStyle = {
    ...style,
    ...responsiveStyle,
    fontSize: responsiveFontSize,
  };

  return (
    <Text style={textStyle} testID={testID}>
      {children}
    </Text>
  );
};
