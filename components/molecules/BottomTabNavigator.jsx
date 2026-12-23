import { createBottomTabNavigator } from '@react-navigation/bottom-tabs'
import React from 'react'
import Ionicons from 'react-native-vector-icons/Ionicons';
import Home from '../../pages/Home';
import Search from '../../pages/Search';
import Library from '../../pages/Library';
import Pro from '../../pages/Pro';
import Settings from '../../pages/Settings';
import ViewAll from './ViewAll';

function BottomTabNavigator() {

  const Tab = createBottomTabNavigator();


  return (
      <Tab.Navigator
       screenOptions={({route}) =>({
        headerShown:false,
        tabBarActiveTintColor:'#3eba42',
        tabBarInactiveTintColor:'#999',
        tabBarStyle:{
          backgroundColor: '#211d1d',
          height: 65,
          paddingBottom: 8,
          paddingTop: 8,
        },
        tabBarIcon:({active,color, size}) =>{
          let iconName;

          if (route.name === 'Home') {
          iconName = active ? 'home' : 'home-outline';
         }

           else if (route.name === 'Search') {
            iconName = active ? 'search' : 'search-outline';
          }

          else if (route.name === 'Library') {
               iconName = active ? 'library' : 'library-outline';
         }

           else if (route.name === 'Pro') {
           iconName = active ? 'diamond' : 'diamond-outline';
          }
          return(
           <Ionicons
           name={iconName}
           size={size}
           color={color}
           />
          )
        }

       })}

      >

        <Tab.Screen name='Home' component={Home}/>
        <Tab.Screen name='Search' component={Search}/>
        <Tab.Screen name='Library' component={Library}/>
        <Tab.Screen name='Pro' component={Pro} />
      </Tab.Navigator>
  )
}
export default BottomTabNavigator