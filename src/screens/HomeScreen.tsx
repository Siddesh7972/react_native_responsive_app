import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  TouchableOpacity,
  Dimensions as RNDimensions,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ResponsiveContainer } from '../components/ResponsiveContainer';
import { ResponsiveText } from '../components/ResponsiveText';
import { ResponsiveGrid } from '../components/ResponsiveGrid';
import { ResponsiveCard } from '../components/ResponsiveCard';
import { ResponsiveDemo } from '../components/ResponsiveDemo';
import { OrientationIndicator } from '../components/OrientationIndicator';
import { useResponsive } from '../hooks/useResponsive';

interface DemoItem {
  id: string;
  title: string;
  description: string;
  color: string;
}

const demoData: DemoItem[] = [
  {
    id: '1',
    title: 'Responsive Design',
    description: 'Adapts to different screen sizes and orientations',
    color: '#4CAF50',
  },
  {
    id: '2',
    title: 'Orientation Handling',
    description: 'Smooth transitions between portrait and landscape',
    color: '#2196F3',
  },
  {
    id: '3',
    title: 'Dynamic Layouts',
    description: 'Grid columns adjust based on screen size',
    color: '#FF9800',
  },
  {
    id: '4',
    title: 'Flexible Typography',
    description: 'Font sizes scale with screen dimensions',
    color: '#9C27B0',
  },
  {
    id: '5',
    title: 'Touch Interactions',
    description: 'Optimized for different device types',
    color: '#F44336',
  },
  {
    id: '6',
    title: 'Performance',
    description: 'Efficient rendering across all devices',
    color: '#607D8B',
  },
];

export const HomeScreen: React.FC = () => {
  const { orientation, screenSize, dimensions } = useResponsive();
  const [selectedItem, setSelectedItem] = useState<string | null>(null);

  const handleCardPress = (item: DemoItem) => {
    setSelectedItem(item.id);
    Alert.alert(
      'Card Selected',
      `You selected: ${item.title}\n\n${item.description}`,
      [{ text: 'OK', onPress: () => setSelectedItem(null) }],
    );
  };

  const renderCard = ({ item }: { item: DemoItem }) => (
    <ResponsiveCard
      title={item.title}
      description={item.description}
      onPress={() => handleCardPress(item)}
      testID={`card-${item.id}`}
    />
  );

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <ResponsiveContainer
          style={styles.header}
          responsiveStyles={{
            xs: { padding: 16 },
            sm: { padding: 20 },
            md: { padding: 24 },
            lg: { padding: 28 },
            xl: { padding: 32 },
          }}
        >
          <ResponsiveText
            style={styles.title}
            fontSize={orientation.isLandscape ? 28 : 24}
            responsiveStyles={{
              xs: { fontSize: 20 },
              sm: { fontSize: 24 },
              md: { fontSize: 28 },
              lg: { fontSize: 32 },
              xl: { fontSize: 36 },
            }}
          >
            React Native Responsive POC
          </ResponsiveText>

          <ResponsiveText
            style={styles.subtitle}
            fontSize={orientation.isLandscape ? 16 : 14}
            responsiveStyles={{
              xs: { fontSize: 12 },
              sm: { fontSize: 14 },
              md: { fontSize: 16 },
              lg: { fontSize: 18 },
              xl: { fontSize: 20 },
            }}
          >
            Demonstrating responsive design and orientation handling
          </ResponsiveText>
        </ResponsiveContainer>

        {/* Orientation Indicator */}
        <OrientationIndicator />

        {/* Demo Grid */}
        <ResponsiveContainer
          style={styles.gridContainer}
          responsiveStyles={{
            xs: { padding: 8 },
            sm: { padding: 12 },
            md: { padding: 16 },
            lg: { padding: 20 },
            xl: { padding: 24 },
          }}
        >
          <ResponsiveText
            style={styles.sectionTitle}
            fontSize={orientation.isLandscape ? 20 : 18}
            responsiveStyles={{
              xs: { fontSize: 16 },
              sm: { fontSize: 18 },
              md: { fontSize: 20 },
              lg: { fontSize: 22 },
              xl: { fontSize: 24 },
            }}
          >
            Demo Cards
          </ResponsiveText>

          <ResponsiveGrid
            data={demoData}
            renderItem={renderCard}
            keyExtractor={item => item.id}
            style={styles.grid}
            testID="demo-grid"
          />
        </ResponsiveContainer>

        {/* Interactive Demo */}
        <ResponsiveContainer
          style={styles.demoContainer}
          responsiveStyles={{
            xs: { padding: 8 },
            sm: { padding: 12 },
            md: { padding: 16 },
            lg: { padding: 20 },
            xl: { padding: 24 },
          }}
        >
          <ResponsiveDemo
            title="Interactive Responsive Demo"
            testID="interactive-demo"
          >
            <ResponsiveText
              style={styles.demoText}
              fontSize={orientation.isLandscape ? 14 : 12}
              responsiveStyles={{
                xs: { fontSize: 11 },
                sm: { fontSize: 12 },
                md: { fontSize: 14 },
                lg: { fontSize: 16 },
                xl: { fontSize: 18 },
              }}
            >
              This is an interactive demo showing how components can expand and
              collapse while maintaining responsive behavior. Notice how the
              content adapts to different screen sizes and orientations.
            </ResponsiveText>

            <View style={styles.demoButtons}>
              <TouchableOpacity
                style={[
                  styles.demoButton,
                  orientation.isLandscape && styles.demoButtonLandscape,
                ]}
                onPress={() => Alert.alert('Demo', 'Button 1 pressed!')}
              >
                <ResponsiveText
                  style={styles.buttonText}
                  fontSize={orientation.isLandscape ? 14 : 12}
                >
                  Button 1
                </ResponsiveText>
              </TouchableOpacity>

              <TouchableOpacity
                style={[
                  styles.demoButton,
                  orientation.isLandscape && styles.demoButtonLandscape,
                ]}
                onPress={() => Alert.alert('Demo', 'Button 2 pressed!')}
              >
                <ResponsiveText
                  style={styles.buttonText}
                  fontSize={orientation.isLandscape ? 14 : 12}
                >
                  Button 2
                </ResponsiveText>
              </TouchableOpacity>
            </View>
          </ResponsiveDemo>
        </ResponsiveContainer>

        {/* Instructions */}
        <ResponsiveContainer
          style={styles.instructionsContainer}
          responsiveStyles={{
            xs: { padding: 16 },
            sm: { padding: 20 },
            md: { padding: 24 },
            lg: { padding: 28 },
            xl: { padding: 32 },
          }}
        >
          <ResponsiveText
            style={styles.instructionsTitle}
            fontSize={orientation.isLandscape ? 18 : 16}
            responsiveStyles={{
              xs: { fontSize: 14 },
              sm: { fontSize: 16 },
              md: { fontSize: 18 },
              lg: { fontSize: 20 },
              xl: { fontSize: 22 },
            }}
          >
            Instructions
          </ResponsiveText>

          <ResponsiveText
            style={styles.instructionsText}
            fontSize={orientation.isLandscape ? 14 : 12}
            responsiveStyles={{
              xs: { fontSize: 11 },
              sm: { fontSize: 12 },
              md: { fontSize: 14 },
              lg: { fontSize: 16 },
              xl: { fontSize: 18 },
            }}
          >
            • Rotate your device to see orientation changes{'\n'}• Notice how
            the layout adapts to different screen sizes{'\n'}• Grid columns
            adjust based on available space{'\n'}• Typography scales
            appropriately{'\n'}• Touch interactions remain consistent{'\n'}• Try
            the interactive demo above
          </ResponsiveText>
        </ResponsiveContainer>
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f8f9fa',
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    paddingBottom: 20,
  },
  header: {
    backgroundColor: '#fff',
    padding: 24,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  title: {
    fontWeight: 'bold',
    color: '#333',
    textAlign: 'center',
    marginBottom: 8,
  },
  subtitle: {
    color: '#666',
    textAlign: 'center',
    lineHeight: 20,
  },
  gridContainer: {
    padding: 16,
  },
  sectionTitle: {
    fontWeight: 'bold',
    color: '#333',
    marginBottom: 16,
    textAlign: 'center',
  },
  grid: {
    flex: 1,
  },
  instructionsContainer: {
    backgroundColor: '#e3f2fd',
    margin: 16,
    borderRadius: 12,
    padding: 20,
  },
  instructionsTitle: {
    fontWeight: 'bold',
    color: '#1976d2',
    marginBottom: 12,
  },
  instructionsText: {
    color: '#1565c0',
    lineHeight: 22,
  },
  demoContainer: {
    padding: 16,
  },
  demoText: {
    color: '#333',
    lineHeight: 20,
    marginBottom: 16,
  },
  demoButtons: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  demoButton: {
    backgroundColor: '#2196F3',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
    minWidth: 80,
    alignItems: 'center',
  },
  demoButtonLandscape: {
    paddingHorizontal: 20,
    paddingVertical: 10,
    minWidth: 100,
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
