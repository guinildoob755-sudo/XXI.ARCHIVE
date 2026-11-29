// import of React and other necessary components
import React, {useState} from 'react';
import { StatusBar } from 'expo-status-bar';
// import of the AppNavigator and SplashScreen components
import AppNavigator from './src/navigation/AppNavigator';
import SplashScreen from './src/screens/SplashScreen';

// definition of the main App component. This component manages the loading state and renders either the SplashScreen or the AppNavigator based on that state.
export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
     <>
      <StatusBar style="light" />
      {isLoading ? (
        <SplashScreen onFinish={() => setIsLoading(false)} />
      ) : (
        <AppNavigator />
      )}
    </>
  );
}

