import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  ActivityIndicator,
  Alert,
} from 'react-native';
import type { StackScreenProps } from '@react-navigation/stack';
import type { RootStackParamList } from '../navigation/RootNavigator';
import { supabase } from '../utils/supabase';

type Props = StackScreenProps<RootStackParamList, 'Auth'>;

export const AuthScreen = ({ navigation }: Props) => {
  const [mode, setMode] = useState<'signIn' | 'signUp'>('signIn');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [busy, setBusy] = useState(false);

  const submit = async () => {
    const em = email.trim();
    const pw = password.trim();
    if (!em || !pw) {
      Alert.alert('Missing fields', 'Enter email and password.');
      return;
    }
    if (mode === 'signUp' && !displayName.trim()) {
      Alert.alert('Missing name', 'Enter your display name for your profile.');
      return;
    }
    setBusy(true);
    try {
      if (mode === 'signIn') {
        const { error } = await supabase.auth.signInWithPassword({ email: em, password: pw });
        if (error) throw error;
        navigation.replace('MainTabs');
      } else {
        const { data, error } = await supabase.auth.signUp({
          email: em,
          password: pw,
          options: { data: { display_name: displayName.trim() } },
        });
        if (error) throw error;
        if (data.session) {
          navigation.replace('MainTabs');
        } else {
          Alert.alert(
            'Confirm your email',
            'We sent a confirmation link. After confirming, sign in with your email and password.',
          );
          setMode('signIn');
        }
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Something went wrong';
      Alert.alert('Auth', msg);
    } finally {
      setBusy(false);
    }
  };

  return (
    <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1 bg-background">
      <ScrollView contentContainerStyle={{ flexGrow: 1, paddingHorizontal: 24, paddingTop: 80, paddingBottom: 40 }}>
        <Text className="text-3xl font-headlineExtra text-on-surface mb-2">OnliGrow</Text>
        <Text className="text-on-surface-variant font-body mb-10">
          {mode === 'signIn' ? 'Sign in to continue' : 'Create your account'}
        </Text>

        {mode === 'signUp' && (
          <TextInput
            placeholder="Display name"
            placeholderTextColor="#7a7487"
            autoCapitalize="words"
            className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 font-body text-on-surface mb-4"
            value={displayName}
            onChangeText={setDisplayName}
          />
        )}
        <TextInput
          placeholder="Email"
          placeholderTextColor="#7a7487"
          autoCapitalize="none"
          keyboardType="email-address"
          className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 font-body text-on-surface mb-4"
          value={email}
          onChangeText={setEmail}
        />
        <TextInput
          placeholder="Password"
          placeholderTextColor="#7a7487"
          secureTextEntry
          className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 font-body text-on-surface mb-6"
          value={password}
          onChangeText={setPassword}
        />

        <TouchableOpacity
          onPress={() => void submit()}
          disabled={busy}
          className="bg-primary py-4 rounded-xl items-center mb-4"
        >
          {busy ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text className="font-bodyBold text-white text-base">{mode === 'signIn' ? 'Sign in' : 'Sign up'}</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => setMode(mode === 'signIn' ? 'signUp' : 'signIn')} className="py-2">
          <Text className="text-center text-primary font-bodyBold">
            {mode === 'signIn' ? 'Need an account? Sign up' : 'Already have an account? Sign in'}
          </Text>
        </TouchableOpacity>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};
