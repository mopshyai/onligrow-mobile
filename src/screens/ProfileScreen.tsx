import React from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, Alert } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useNavigation } from '@react-navigation/native';
import { useAppGlobalState } from '../state/AppContext';
import { supabase } from '../utils/supabase';

const FALLBACK_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuBTZp-BNVgaiCPCkqzKZ8P5JdCSut5iwQ4BN_zq6yl1g5oXSeKZ6DI5O8nRWrZDgZB4Qv2SphV3ZIabg1jjI1vJ4ppugc9YioRqSclrUvacGRr7IkUlO3PPqXrlxfKu27M1SVWtuSkj-Uj8C6MAC7u2nTlLC4ZxSKk6xeuuxYqaz5q7ePGAdrhhGKzpkBWZ_9pYLm3JmdZc9cDcBx9RaQAJvm-7INvXY7Oi8piIXxj-tlU8kK_Ajoffr_Ajp90YslPJTmwA60iZPw0';

export const ProfileScreen = () => {
  const navigation = useNavigation<any>();
  const { profile } = useAppGlobalState();
  const displayName = profile?.display_name?.trim() || 'Student';
  const schoolLine = [profile?.grade, profile?.school].filter(Boolean).join(' • ') || 'Grade & school from your profile';
  const attendanceLabel =
    profile?.attendance_pct != null && !Number.isNaN(profile.attendance_pct) ? `${profile.attendance_pct}%` : '—';
  const assignmentsLabel = profile?.assignments_count != null ? String(profile.assignments_count) : '—';
  const modulesLabel = profile?.modules_done != null ? String(profile.modules_done) : '—';
  const avatarUri = profile?.avatar_url || FALLBACK_AVATAR;

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingTop: 100, paddingHorizontal: 24, paddingBottom: 120 }}>
      {/* Profile Header */}
      <View className="mb-10 items-center">
        <View className="relative mb-6">
          <LinearGradient colors={['#531ad0', '#feae2c']} start={{x: 0, y: 0}} end={{x: 1, y: 1}} className="w-28 h-28 rounded-full p-1">
            <Image className="w-full h-full rounded-full border-4 border-surface-container-lowest" source={{ uri: avatarUri }} />
          </LinearGradient>
          <TouchableOpacity
            onPress={() => navigation.navigate('EditProfile')}
            className="absolute bottom-0 right-0 bg-primary w-8 h-8 rounded-full items-center justify-center shadow-lg elevation-4"
          >
            <MaterialIcons name="edit" size={16} color="#ffffff" />
          </TouchableOpacity>
        </View>
        <View className="items-center">
          <Text className="text-3xl font-headlineExtra  text-on-surface mb-1">{displayName}</Text>
          <View className="flex-row items-center gap-2">
            <MaterialIcons name="school" size={14} color="#494455" />
            <Text className="text-on-surface-variant font-bodyBold">{schoolLine}</Text>
          </View>
          <TouchableOpacity onPress={() => navigation.navigate('EditProfile')} className="mt-4 bg-primary px-6 py-2 rounded-xl">
            <Text className="text-sm font-bodyBold text-white">Edit Profile</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* Metrics Bento Grid */}
      <View className="flex-row flex-wrap gap-4 mb-10 justify-between">
        <View className="bg-surface-container-lowest p-5 rounded-xl flex-col gap-2 border border-outline-variant/10 w-[47%]">
          <MaterialIcons name="calendar-today" size={24} color="#531ad0" />
          <View>
            <Text className="text-2xl font-headlineExtra text-on-surface">{attendanceLabel}</Text>
            <Text className="text-[10px] font-bodyBold uppercase  text-on-surface-variant/70">Attendance</Text>
          </View>
        </View>
        <View className="bg-secondary-fixed p-5 rounded-xl flex-col gap-2 w-[47%]">
          <MaterialIcons name="assignment-turned-in" size={24} color="#633f00" />
          <View>
            <Text className="text-2xl font-headlineExtra text-on-secondary-fixed">{assignmentsLabel}</Text>
            <Text className="text-[10px] font-bodyBold uppercase  text-on-secondary-fixed-variant/70">Assignments</Text>
          </View>
        </View>
        <View className="bg-tertiary-fixed p-5 rounded-xl flex-col gap-2 w-full">
          <MaterialIcons name="rocket-launch" size={24} color="#004d67" />
          <View>
            <Text className="text-2xl font-headlineExtra text-on-tertiary-fixed">{modulesLabel}</Text>
            <Text className="text-[10px] font-bodyBold uppercase  text-on-tertiary-fixed-variant/70">Modules Done</Text>
          </View>
        </View>
      </View>

      {/* Settings List */}
      <View className="bg-surface-container-low rounded-xl overflow-hidden mb-12">
        <View className="px-6 py-4 border-b border-outline-variant/5">
          <Text className="text-sm font-bodyBold uppercase text-on-surface-variant/60">Account Settings</Text>
        </View>
        
        <TouchableOpacity
          onPress={() => navigation.navigate('Certificates')}
          className="flex-row items-center justify-between px-6 py-5 bg-surface-container-lowest"
        >
          <View className="flex-row items-center gap-4">
            <View className="w-10 h-10 rounded-full bg-primary-fixed items-center justify-center">
              <MaterialIcons name="workspace-premium" size={20} color="#531ad0" />
            </View>
            <Text className="font-bodyBold text-on-surface">My Certificates</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color="#7a7487" />
        </TouchableOpacity>

        <TouchableOpacity
          onPress={() => navigation.getParent()?.navigate('Home', { screen: 'CareerGuidance' })}
          className="flex-row items-center justify-between px-6 py-5 bg-surface-container-lowest"
        >
          <View className="flex-row items-center gap-4">
            <View className="w-10 h-10 rounded-full bg-secondary-fixed items-center justify-center">
              <MaterialIcons name="insights" size={20} color="#633f00" />
            </View>
            <Text className="font-bodyBold text-on-surface">Career Results</Text>
          </View>
          <MaterialIcons name="chevron-right" size={24} color="#7a7487" />
        </TouchableOpacity>
        
        {/* Language Toggle */}
        <View className="flex-row items-center justify-between px-6 py-5 bg-surface-container-lowest">
          <View className="flex-row items-center gap-4">
            <View className="w-10 h-10 rounded-full bg-tertiary-fixed items-center justify-center">
              <MaterialIcons name="language" size={20} color="#004d67" />
            </View>
            <Text className="font-bodyBold text-on-surface">Language</Text>
          </View>
          <View className="bg-surface-container-high p-1 rounded-full flex-row gap-1">
            <TouchableOpacity className="px-4 py-1.5 rounded-full bg-surface-container-lowest shadow-sm elevation-1">
              <Text className="text-xs font-bodyBold text-primary">EN</Text>
            </TouchableOpacity>
            <TouchableOpacity className="px-4 py-1.5 rounded-full">
              <Text className="text-xs font-bodyBold text-on-surface-variant">HI</Text>
            </TouchableOpacity>
          </View>
        </View>
        
        <TouchableOpacity
          onPress={() => {
            Alert.alert('Log out', 'Sign out of OnliGrow?', [
              { text: 'Cancel', style: 'cancel' },
              { text: 'Log out', style: 'destructive', onPress: () => void supabase.auth.signOut() },
            ]);
          }}
          className="flex-row items-center justify-between px-6 py-5 bg-surface-container-lowest"
        >
          <View className="flex-row items-center gap-4">
            <View className="w-10 h-10 rounded-full bg-error-container items-center justify-center">
              <MaterialIcons name="logout" size={20} color="#ba1a1a" />
            </View>
            <Text className="font-bodyBold text-error">Logout</Text>
          </View>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
};
