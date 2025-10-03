import React from 'react';
import { View, StyleSheet, TouchableOpacity } from 'react-native';
import { ResponsiveText } from './ResponsiveText';
import { ResponsiveContainer } from './ResponsiveContainer';
import { useResponsive } from '../hooks/useResponsive';

interface ResponsiveCardProps {
  title: string;
  description: string;
  onPress?: () => void;
  testID?: string;
}

export const ResponsiveCard: React.FC<ResponsiveCardProps> = ({
  title,
  description,
  onPress,
  testID,
}) => {
  const { orientation, screenSize } = useResponsive();

  const CardComponent = onPress ? TouchableOpacity : View;

  return (
    <CardComponent
      style={[
        styles.card,
        orientation.isLandscape && styles.cardLandscape,
        screenSize === 'xs' && styles.cardSmall,
      ]}
      onPress={onPress}
      testID={testID}
    >
      <ResponsiveContainer
        style={styles.content}
        responsiveStyles={{
          xs: { padding: 12 },
          sm: { padding: 16 },
          md: { padding: 20 },
          lg: { padding: 24 },
          xl: { padding: 28 },
        }}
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
          style={styles.description}
          fontSize={orientation.isLandscape ? 14 : 12}
          responsiveStyles={{
            xs: { fontSize: 11 },
            sm: { fontSize: 12 },
            md: { fontSize: 14 },
            lg: { fontSize: 16 },
            xl: { fontSize: 18 },
          }}
        >
          {description}
        </ResponsiveText>
      </ResponsiveContainer>
    </CardComponent>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    borderRadius: 12,
    margin: 8,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardLandscape: {
    marginHorizontal: 4,
    marginVertical: 8,
  },
  cardSmall: {
    margin: 4,
  },
  content: {
    padding: 16,
  },
  title: {
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 8,
  },
  description: {
    color: '#666',
    lineHeight: 20,
  },
});
