
import { NewAppScreen } from '@react-native/new-app-screen';
import { NavigationContainer } from '@react-navigation/native';
import { StatusBar, StyleSheet, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';
import BottomTabNavigator from './components/molecules/BottomTabNavigator';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import ViewAll from './components/molecules/ViewAll';
import AppNavigator from './components/AppNavigator';

function App() {



  return (
    <>
     <SafeAreaProvider>
    <NavigationContainer>
      <AppNavigator/>
    </NavigationContainer>
    </SafeAreaProvider>


    </>

  );
}





export default App;
