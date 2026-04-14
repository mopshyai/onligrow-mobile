import React, { useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAppGlobalState } from '../state/AppContext';
import { createCounsellingBooking } from '../services/onligrowApi';

export const CounsellingScreen = ({ navigation }: any) => {
  const { userId } = useAppGlobalState();
  const [notesAi, setNotesAi] = useState('');
  const [notesExpert, setNotesExpert] = useState('');
  const [preferredSlot, setPreferredSlot] = useState('');
  const [busy, setBusy] = useState<'ai' | 'expert' | null>(null);

  const book = async (type: 'ai_session' | 'expert_1on1') => {
    if (!userId) {
      Alert.alert('Sign in required', 'Sign in to book a session.');
      return;
    }
    const notes =
      type === 'ai_session'
        ? notesAi.trim()
        : [preferredSlot.trim() && `Preferred time: ${preferredSlot.trim()}`, notesExpert.trim()].filter(Boolean).join('\n');
    setBusy(type === 'ai_session' ? 'ai' : 'expert');
    try {
      await createCounsellingBooking(userId, type, notes || undefined, null);
      Alert.alert('Request sent', 'Your booking is pending. A counsellor will follow up in the app soon.');
      if (type === 'ai_session') setNotesAi('');
      else {
        setNotesExpert('');
        setPreferredSlot('');
      }
    } catch (e: unknown) {
      Alert.alert('Booking', e instanceof Error ? e.message : 'Could not create booking');
    } finally {
      setBusy(null);
    }
  };

  return (
    <ScrollView className="flex-1 bg-background pt-24 px-6 pb-12">
      <View className="flex-row items-center justify-between mb-8">
        <TouchableOpacity onPress={() => navigation.goBack()} className="w-10 h-10 items-center justify-center rounded-full bg-surface-container">
          <MaterialIcons name="arrow-back" size={24} color="#191c1d" />
        </TouchableOpacity>
        <Text className="font-headlineExtra text-lg text-on-surface">Counselling</Text>
        <View className="w-10 h-10" />
      </View>

      <Text className="text-3xl font-headlineExtra text-on-surface mb-2">Need Guidance?</Text>
      <Text className="text-on-surface-variant font-body mb-8">Book a session — requests are stored securely for your school team.</Text>

      <View className="gap-6">
        <View className="bg-primary-container p-6 rounded-[32px]">
          <View className="w-16 h-16 rounded-full bg-white items-center justify-center mb-4 shadow-sm elevation-1">
            <MaterialIcons name="forum" size={32} color="#531ad0" />
          </View>
          <Text className="text-2xl font-headlineExtra text-on-primary-container mb-2">AI Counsellor</Text>
          <Text className="text-on-primary-container font-body mb-4 opacity-80">Request an AI-guided session (queued for your program).</Text>
          <TextInput
            placeholder="What would you like help with?"
            placeholderTextColor="#7a7487"
            multiline
            className="bg-white/90 rounded-xl px-4 py-3 font-body text-on-surface mb-4 min-h-[80px]"
            value={notesAi}
            onChangeText={setNotesAi}
          />
          <TouchableOpacity
            onPress={() => void book('ai_session')}
            disabled={busy !== null}
            className="bg-primary py-3 rounded-xl items-center"
          >
            {busy === 'ai' ? <ActivityIndicator color="#fff" /> : <Text className="font-bodyBold text-white">Request AI session</Text>}
          </TouchableOpacity>
        </View>

        <View className="bg-surface-container-lowest p-6 rounded-[32px] border border-outline-variant">
          <View className="w-16 h-16 rounded-full bg-surface-container-high items-center justify-center mb-4 shadow-sm elevation-1">
            <MaterialIcons name="event-available" size={32} color="#191c1d" />
          </View>
          <Text className="text-2xl font-headlineExtra text-on-surface mb-2">Book an Expert</Text>
          <Text className="text-on-surface-variant font-body mb-4">Schedule a 1-on-1 with a certified counsellor.</Text>
          <TextInput
            placeholder="Preferred time (e.g. Friday 3pm)"
            placeholderTextColor="#7a7487"
            className="bg-surface-container-low rounded-xl px-4 py-3 font-body text-on-surface mb-3"
            value={preferredSlot}
            onChangeText={setPreferredSlot}
          />
          <TextInput
            placeholder="Notes for the counsellor"
            placeholderTextColor="#7a7487"
            multiline
            className="bg-surface-container-low rounded-xl px-4 py-3 font-body text-on-surface mb-4 min-h-[80px]"
            value={notesExpert}
            onChangeText={setNotesExpert}
          />
          <TouchableOpacity
            onPress={() => void book('expert_1on1')}
            disabled={busy !== null}
            className="bg-surface-container-highest py-3 rounded-xl items-center"
          >
            {busy === 'expert' ? (
              <ActivityIndicator color="#191c1d" />
            ) : (
              <Text className="font-bodyBold text-on-surface">Request expert session</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};
