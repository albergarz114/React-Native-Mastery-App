import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import HomeScreen, { RootStackParamList } from './src/screens/HomeScreen';
import ReRenderHellScreen from './src/screens/ReRenderHellScreen';
import FlatListScreen from './src/screens/FlatListScreen';
import AnimationScreen from './src/screens/AnimationScreen';
import ExpensiveComputationScreen from './src/screens/ExpensiveComputationScreen';
import ImagePerformanceScreen from './src/screens/ImagePerformanceScreen';
import ThreadScreen from './src/screens/ThreadScreen';
import UseCallbackScreen from './src/screens/UseCallbackScreen';

const Stack = createNativeStackNavigator<RootStackParamList>();

export default function App() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        screenOptions={{
          headerStyle: { backgroundColor: '#0f0f0f' },
          headerTintColor: '#ffffff',
          headerTitleStyle: { fontWeight: 'bold' },
        }}>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Performance Lab' }}
        />
        <Stack.Screen
          name="ReRenderHell"
          component={ReRenderHellScreen}
          options={{ title: 'Re-render Hell' }}
        />
        <Stack.Screen
          name="FlatListPerformance"
          component={FlatListScreen}
          options={{ title: 'FlatList Performance' }}
        />
        <Stack.Screen
          name="AnimationPerformance"
          component={AnimationScreen}
          options={{ title: 'Janky Animations' }}
        />
        <Stack.Screen
          name="ExpensiveComputation"
          component={ExpensiveComputationScreen}
          options={{ title: 'Expensive Computation' }}
        />
        <Stack.Screen
          name="ImagePerformance"
          component={ImagePerformanceScreen}
          options={{ title: 'Image Performance' }}
        />
        <Stack.Screen
          name="JSThread"
          component={ThreadScreen}
          options={{ title: 'JS Thread vs UI Thread' }}
        />
        <Stack.Screen
          name="UseCallback"
          component={UseCallbackScreen}
          options={{ title: 'useCallback' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}
