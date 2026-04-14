import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { HomeStackNavigator } from './HomeStackNavigator';
import { FeedScreen } from '../screens/FeedScreen';
import { PointsScreen } from '../screens/PointsScreen';
import { ProfileStackNavigator } from './ProfileStackNavigator';
import { CommunityScreen } from '../screens/CommunityScreen';

const Tab = createBottomTabNavigator();

export const BottomTabNavigator = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarIcon: ({ focused, color, size }) => {
          let iconName;

          if (route.name === 'Home') {
            iconName = 'home';
          } else if (route.name === 'Feed') {
            iconName = 'auto-awesome';
          } else if (route.name === 'Community') {
            iconName = 'group';
          } else if (route.name === 'Points') {
            iconName = 'stars';
          } else if (route.name === 'Profile') {
            iconName = 'person';
          }

          return <MaterialIcons name={iconName as any} size={24} color={color} />;
        },
        tabBarActiveTintColor: '#6C3FE8',
        tabBarInactiveTintColor: '#94a3b8',
        tabBarStyle: {
          backgroundColor: '#f3f4f5', // surface-container-low equivalent or white
          borderTopLeftRadius: 32,
          borderTopRightRadius: 32,
          position: 'absolute',
          bottom: 0,
          left: 0,
          right: 0,
          paddingTop: 8,
          paddingBottom: 24, // adjust for safe area usually
          height: 80,
          elevation: 10,
          shadowColor: '#191c1d',
          shadowOffset: { width: 0, height: -12 },
          shadowOpacity: 0.06,
          shadowRadius: 32,
          borderTopWidth: 0,
        },
        tabBarLabelStyle: {
          fontFamily: 'PlusJakartaSans_700Bold',
          fontSize: 10,
          textTransform: 'uppercase',
          letterSpacing: 0.5,
          marginTop: 4,
        }
      })}
    >
      <Tab.Screen name="Home" component={HomeStackNavigator} />
      <Tab.Screen name="Feed" component={FeedScreen} options={{ tabBarLabel: 'Onligram' }} />
      <Tab.Screen name="Community" component={CommunityScreen} />
      <Tab.Screen name="Points" component={PointsScreen} />
      <Tab.Screen name="Profile" component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
};
