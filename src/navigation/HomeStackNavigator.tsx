import React from 'react';
import { createStackNavigator } from '@react-navigation/stack';
import { HomeScreen } from '../screens/HomeScreen';
import { CareerGuidanceScreen } from '../screens/CareerGuidanceScreen';
import { TimetableAdminScreen } from '../screens/TimetableAdminScreen';
import { StudentTimetableScreen } from '../screens/StudentTimetableScreen';
import { ContentLibraryScreen } from '../screens/ContentLibraryScreen';
import { CounsellingScreen } from '../screens/CounsellingScreen';

const Stack = createStackNavigator();

export const HomeStackNavigator = () => {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="HomeMain" component={HomeScreen} />
      <Stack.Screen name="CareerGuidance" component={CareerGuidanceScreen} />
      <Stack.Screen name="TimetableAdmin" component={TimetableAdminScreen} />
      <Stack.Screen name="StudentTimetable" component={StudentTimetableScreen} />
      <Stack.Screen name="ContentLibrary" component={ContentLibraryScreen} />
      <Stack.Screen name="Counselling" component={CounsellingScreen} />
    </Stack.Navigator>
  );
};
