import { createNativeStackNavigator } from '@react-navigation/native-stack'
import React from 'react'
import BottomTabNavigator from './molecules/BottomTabNavigator'
import ViewAll from './molecules/ViewAll'
import Settings from '../pages/Settings'
import CardDetails from '../pages/CardDetails'


function AppNavigator() {

  const Stack = createNativeStackNavigator()
  return (
  <Stack.Navigator>
    <Stack.Screen
     name='Main Tabs'
     component={BottomTabNavigator}
     options={{
          headerShown: false
      }}

    />
        <Stack.Screen
         name='ViewAll' component={ViewAll}
         options={{
          headerShown:false
         }}
        />

        <Stack.Screen
        name='Settings'
        component={Settings}
        options={{
          headerShown:false
        }}
        />

        <Stack.Screen
         name='CardDetails'
         component={CardDetails}
         options={{
          headerShown:false
         }}
        />

  </Stack.Navigator>
  )
}

export default AppNavigator
