import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  TouchableOpacity,
  Animated,
  Dimensions as RNDimensions,
} from 'react-native';
import { ResponsiveText } from './ResponsiveText';
import { ResponsiveContainer } from './ResponsiveContainer';
import { useResponsive } from '../hooks/useResponsive';

interface ResponsiveDemoProps {
  title: string;
  children: React.ReactNode;
  testID?: string;
}

export const ResponsiveDemo: React.FC<ResponsiveDemoProps> = ({
  title,
  children,
  testID,
}) => {
  const { orientation, screenSize } = useResponsive();
  const [isExpanded, setIsExpanded] = useState(false);
  const [animationValue] = useState(new Animated.Value(0));

  const toggleExpanded = () => {
    const toValue = isExpanded ? 0 : 1;
    Animated.timing(animationValue, {
      toValue,
      duration: 300,
      useNativeDriver: false,
    }).start();
    setIsExpanded(!isExpanded);
  };

  const animatedHeight = animationValue.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 200],
  });

  return (
    <ResponsiveContainer
      style={[
        styles.container,
        orientation.isLandscape && styles.containerLandscape,
      ]}
      responsiveStyles={{
        xs: { margin: 4, padding: 8 },
        sm: { margin: 6, padding: 12 },
        md: { margin: 8, padding: 16 },
        lg: { margin: 10, padding: 20 },
        xl: { margin: 12, padding: 24 },
      }}
      testID={testID}
    >
      <TouchableOpacity
        style={[
          styles.header,
          orientation.isLandscape && styles.headerLandscape,
        ]}
        onPress={toggleExpanded}
        activeOpacity={0.7}
      >
        <ResponsiveText
          style={styles.title}
          fontSize={orientation.isLandscape ? 18 : 16}
          responsiveStyles={{
            xs: { fontSize: 14 },
            sm: { fontSize: 16 },
            md: { fontSize: 18 },
            lg: { fontSize: 20 },
            xl: { fontSize: 22 },
          }}
        >
          {title}
        </ResponsiveText>
        
        <ResponsiveText
          style={styles.chevron}
          fontSize={orientation.isLandscape ? 16 : 14}
        >
          {isExpanded ? '▼' : '▶'}
        </ResponsiveText>
      </TouchableOpacity>

      <Animated.View
        style={[
          styles.content,
          { height: animatedHeight },
          orientation.isLandscape && styles.contentLandscape,
        ]}
      >
        <View style={styles.innerContent}>
          {children}
        </View>
      </Animated.View>
    </ResponsiveContainer>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: 8,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  containerLandscape: {
    marginHorizontal: 4,
    marginVertical: 8,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 8,
  },
  headerLandscape: {
    paddingVertical: 12,
  },
  title: {
    fontWeight: 'bold',
    color: '#333',
    flex: 1,
  },
  chevron: {
    color: '#666',
    marginLeft: 8,
  },
  content: {
    overflow: 'hidden',
  },
  contentLandscape: {
    // Additional landscape-specific styles if needed
  },
  innerContent: {
    paddingTop: 8,
  },
});
