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
    {/* Set the status bar appearance to light mode */}
    <StatusBar style="light" />

    {/* Display the splash screen while the application is loading */}
    {isLoading ? (
      <SplashScreen
        // Update the loading state when the splash screen finishes
        onFinish={() => setIsLoading(false)}
      />
    ) : (
      // Once loading is complete, render the main application navigator
      <AppNavigator />
    )}
  </>
);
}


