import React, { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { createStackNavigator } from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { OnboardingScreen } from '../screens/OnboardingScreen';
import { AuthScreen } from '../screens/AuthScreen';
import { BottomTabNavigator } from './BottomTabNavigator';
import { TopAppBar } from '../components/TopAppBar';
import { supabase, supabaseConfigured } from '../utils/supabase';

/** Avoid an indefinite blank screen if getSession never resolves (bad URL, network, or firewall). */
const SESSION_BOOTSTRAP_MS = 12_000;

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T | 'timeout'> {
  return new Promise((resolve) => {
    const id = setTimeout(() => resolve('timeout'), ms);
    promise
      .then((value) => {
        clearTimeout(id);
        resolve(value);
      })
      .catch(() => {
        clearTimeout(id);
        resolve('timeout');
      });
  });
}

export type RootStackParamList = {
  Onboarding: undefined;
  Auth: undefined;
  MainTabs: undefined;
};

const RootStack = createStackNavigator<RootStackParamList>();

const MainAppWrapper = () => (
  <View style={{ flex: 1 }}>
    <TopAppBar />
    <BottomTabNavigator />
  </View>
);

export const RootNavigator = () => {
  const [initial, setInitial] = useState<'Onboarding' | 'Auth' | 'MainTabs' | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      const launched = await AsyncStorage.getItem('alreadyLaunched');

      let hasSession = false;
      if (supabaseConfigured) {
        const result = await withTimeout(supabase.auth.getSession(), SESSION_BOOTSTRAP_MS);
        if (result !== 'timeout' && result.data.session) {
          hasSession = true;
        }
      }

      if (cancelled) return;
      if (hasSession) setInitial('MainTabs');
      else if (launched !== 'true') setInitial('Onboarding');
      else setInitial('Auth');
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  if (!initial) {
    return (
      <View
        style={{
          flex: 1,
          backgroundColor: '#f3f4f5',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <ActivityIndicator size="large" color="#6C3FE8" />
      </View>
    );
  }

  return (
    <RootStack.Navigator initialRouteName={initial} screenOptions={{ headerShown: false }}>
      <RootStack.Screen name="Onboarding" component={OnboardingScreen} />
      <RootStack.Screen name="Auth" component={AuthScreen} />
      <RootStack.Screen name="MainTabs" component={MainAppWrapper} />
    </RootStack.Navigator>
  );
};
