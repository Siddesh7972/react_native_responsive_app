/**
 * React Native Responsive App POC
 * Demonstrates responsive design and orientation handling
 *
 * @format
 */

import React, { useEffect } from 'react';
import { StatusBar, useColorScheme } from 'react-native';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import Orientation from 'react-native-orientation-locker';
import { HomeScreen } from './src/screens/HomeScreen';

function App() {
  const isDarkMode = useColorScheme() === 'dark';

  useEffect(() => {
    // Unlock orientation to allow both portrait and landscape
    Orientation.unlockAllOrientations();
    
    return () => {
      // Cleanup if needed
    };
  }, []);

  return (
    <SafeAreaProvider>
      <StatusBar 
        barStyle={isDarkMode ? 'light-content' : 'dark-content'} 
        backgroundColor={isDarkMode ? '#000' : '#fff'}
      />
      <HomeScreen />
    </SafeAreaProvider>
  );
}

export default App;
