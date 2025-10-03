import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useResponsive } from '../hooks/useResponsive';
import { ResponsiveText } from './ResponsiveText';

export const OrientationIndicator: React.FC = () => {
  const { orientation, dimensions, screenSize } = useResponsive();

  return (
    <View style={styles.container}>
      <ResponsiveText style={styles.title} fontSize={18}>
        Device Information
      </ResponsiveText>

      <View style={styles.infoContainer}>
        <ResponsiveText style={styles.label}>Orientation:</ResponsiveText>
        <ResponsiveText
          style={[
            styles.value,
            { color: orientation.isPortrait ? '#4CAF50' : '#FF9800' },
          ]}
        >
          {orientation.orientation.toUpperCase()}
        </ResponsiveText>
      </View>

      <View style={styles.infoContainer}>
        <ResponsiveText style={styles.label}>Screen Size:</ResponsiveText>
        <ResponsiveText style={styles.value}>
          {screenSize.toUpperCase()}
        </ResponsiveText>
      </View>

      <View style={styles.infoContainer}>
        <ResponsiveText style={styles.label}>Dimensions:</ResponsiveText>
        <ResponsiveText style={styles.value}>
          {Math.round(dimensions.width)} × {Math.round(dimensions.height)}
        </ResponsiveText>
      </View>

      <View style={styles.infoContainer}>
        <ResponsiveText style={styles.label}>Aspect Ratio:</ResponsiveText>
        <ResponsiveText style={styles.value}>
          {(dimensions.width / dimensions.height).toFixed(2)}
        </ResponsiveText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#f5f5f5',
    padding: 16,
    borderRadius: 8,
    margin: 8,
  },
  title: {
    fontWeight: 'bold',
    marginBottom: 12,
    textAlign: 'center',
  },
  infoContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  label: {
    fontWeight: '500',
    color: '#666',
  },
  value: {
    fontWeight: 'bold',
    color: '#333',
  },
});
