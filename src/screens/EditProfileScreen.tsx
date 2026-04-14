import React, { useState, useEffect } from 'react';
import { View, Text, ScrollView, TouchableOpacity, TextInput, Alert, ActivityIndicator } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAppGlobalState } from '../state/AppContext';
import { updateProfileBasics } from '../services/onligrowApi';

export const EditProfileScreen = ({ navigation }: any) => {
  const { userId, profile, refreshProfile } = useAppGlobalState();
  const [name, setName] = useState('');
  const [grade, setGrade] = useState('');
  const [school, setSchool] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    setName(profile?.display_name ?? '');
    setGrade(profile?.grade ?? '');
    setSchool(profile?.school ?? '');
  }, [profile]);

  const save = async () => {
    if (!userId) return;
    setSaving(true);
    try {
      await updateProfileBasics(userId, {
        display_name: name.trim(),
        grade: grade.trim(),
        school: school.trim(),
      });
      await refreshProfile();
      Alert.alert('Saved', 'Your profile was updated.');
      navigation.goBack();
    } catch (e: unknown) {
      Alert.alert('Error', e instanceof Error ? e.message : 'Could not save');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScrollView className="flex-1 bg-background pt-24 px-6 pb-12">
      <View className="flex-row items-center justify-between mb-8">
        <TouchableOpacity onPress={() => navigation.goBack()} className="w-10 h-10 items-center justify-center rounded-full bg-surface-container">
          <MaterialIcons name="arrow-back" size={24} color="#191c1d" />
        </TouchableOpacity>
        <Text className="font-headlineExtra text-lg text-on-surface">Edit profile</Text>
        <View className="w-10 h-10" />
      </View>

      <Text className="font-bodyBold text-sm text-on-surface-variant mb-2">Display name</Text>
      <TextInput
        className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 font-body text-on-surface mb-4"
        value={name}
        onChangeText={setName}
        placeholder="Your name"
        placeholderTextColor="#7a7487"
      />
      <Text className="font-bodyBold text-sm text-on-surface-variant mb-2">Grade</Text>
      <TextInput
        className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 font-body text-on-surface mb-4"
        value={grade}
        onChangeText={setGrade}
        placeholder="e.g. Grade 11"
        placeholderTextColor="#7a7487"
      />
      <Text className="font-bodyBold text-sm text-on-surface-variant mb-2">School</Text>
      <TextInput
        className="bg-surface-container-lowest border border-outline-variant rounded-xl px-4 py-3 font-body text-on-surface mb-6"
        value={school}
        onChangeText={setSchool}
        placeholder="School name"
        placeholderTextColor="#7a7487"
      />

      <TouchableOpacity onPress={() => void save()} disabled={saving} className="bg-primary py-4 rounded-xl items-center">
        {saving ? <ActivityIndicator color="#fff" /> : <Text className="font-bodyBold text-white">Save</Text>}
      </TouchableOpacity>
    </ScrollView>
  );
};
