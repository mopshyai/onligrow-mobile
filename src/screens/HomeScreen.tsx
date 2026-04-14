import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAppGlobalState } from '../state/AppContext';
import { fetchContentResourceCount } from '../services/onligrowApi';

export const HomeScreen = ({ navigation }: any) => {
  const {
    totalPoints,
    schoolTimetable,
    personalTimetable,
    loadingSchoolTimetable,
    loadingPersonalTimetable,
    profile,
    userId
  } = useAppGlobalState();
  const [resourceCount, setResourceCount] = useState<number | null>(null);

  useEffect(() => {
    void fetchContentResourceCount()
      .then(setResourceCount)
      .catch(() => setResourceCount(null));
  }, []);
  const firstName = profile?.display_name?.trim().split(/\s+/)[0] ?? 'there';
  const streakBars = Math.min(Math.max(profile?.streak ?? 0, 0), 7);

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingTop: 100, paddingHorizontal: 24, paddingBottom: 120 }}>
      {/* Hero Greeting */}
      <View className="mb-10">
        <Text className="text-4xl font-headlineExtra  mb-2 text-on-surface">Hello, {firstName}!</Text>
        <Text className="text-on-surface-variant font-bodyBold">Ready to continue your learning journey?</Text>
      </View>

      {/* Points & Streak Widget */}
      <View className="flex-col gap-4 mb-6">
        <View className="bg-primary-container p-6 rounded-3xl min-h-[160px] relative overflow-hidden flex-col justify-between">
          <View className="z-10">
            <Text className="font-bodyBold uppercase  text-on-primary opacity-80 text-xs">Total Points</Text>
            <Text className="text-5xl font-headlineExtra mt-2 text-on-primary">{totalPoints}</Text>
          </View>
          <View className="flex-row items-center gap-2 z-10 mt-4">
            <MaterialIcons name="stars" size={16} color="#ffb955" />
            <Text className="font-bodyBold text-sm text-on-primary">Top 5% of your class</Text>
          </View>
        </View>

        <View className="bg-secondary-fixed p-6 rounded-3xl min-h-[160px] flex-col justify-between">
          <View>
            <Text className="font-bodyBold uppercase  text-on-secondary-fixed-variant text-xs">Daily Streak</Text>
            <View className="flex-row items-baseline gap-2 mt-2">
              <Text className="text-5xl font-headlineExtra text-on-secondary-fixed">{profile?.streak ?? 0}</Text>
              <Text className="text-xl font-headlineExtra text-on-secondary-fixed">Days</Text>
            </View>
          </View>
          <View className="flex-row gap-1 mt-4 h-1.5">
            {[...Array(7)].map((_, i) => (
              <View key={i} className="flex-1 bg-on-secondary-fixed/20 rounded-full h-full">
                {i < streakBars ? <View className="h-full w-full bg-on-secondary-fixed rounded-full" /> : null}
              </View>
            ))}
          </View>
        </View>
      </View>

      {/* Quick Links */}
      <View className="flex-col gap-3 mb-8">
        <Text className="text-sm font-headlineExtra uppercase  text-on-surface-variant px-1">Resources</Text>

        {[
          {
            icon: 'library-books',
            color: '#c2e8ff',
            iconColor: '#00526d',
            title: 'Content Library',
            sub: resourceCount != null ? `${resourceCount} curated resources` : 'Curated learning resources',
            route: 'ContentLibrary',
          },
          { icon: 'psychology', color: '#e7deff', iconColor: '#531ad0', title: 'Career Quiz', sub: 'Find your path', route: 'CareerGuidance' },
          { icon: 'support-agent', color: '#ffddb4', iconColor: '#633f00', title: 'Counselling', sub: 'Book expert or AI session', route: 'Counselling' },
        ].map((item, i) => (
          <TouchableOpacity
            key={i}
            className="flex-row items-center gap-4 p-4 bg-surface-container-lowest rounded-2xl shadow-sm elevation-1"
            onPress={() => item.route && navigation.navigate(item.route)}
          >
            <View className="w-12 h-12 rounded-xl items-center justify-center" style={{ backgroundColor: item.color }}>
              <MaterialIcons name={item.icon as any} size={24} color={item.iconColor} />
            </View>
            <View className="flex-1">
              <Text className="font-bodyBold text-on-surface">{item.title}</Text>
              <Text className="text-xs text-on-surface-variant font-body">{item.sub}</Text>
            </View>
            <MaterialIcons name="chevron-right" size={24} color="#7a7487" />
          </TouchableOpacity>
        ))}
      </View>

      {/* School Timetable */}
      <View className="mt-4 mb-8">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-2xl font-headlineExtra  text-on-surface">School Timetable</Text>
          <TouchableOpacity onPress={() => navigation.navigate('TimetableAdmin')}>
            <Text className="text-primary font-bodyBold text-sm">Admin</Text>
          </TouchableOpacity>
        </View>

        {loadingSchoolTimetable ? (
          <View className="items-center justify-center py-12 bg-surface-container-lowest rounded-3xl">
            <ActivityIndicator size="large" color="#6750a4" />
          </View>
        ) : schoolTimetable.length === 0 ? (
          <View className="bg-surface-container-lowest p-8 rounded-3xl items-center">
            <MaterialIcons name="event-busy" size={48} color="#7a7487" />
            <Text className="text-on-surface-variant font-bodyBold mt-4">No school classes yet</Text>
            <Text className="text-on-surface-variant text-xs mt-1 text-center">
              School timetable will appear here
            </Text>
          </View>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pb-4" contentContainerStyle={{ gap: 24, paddingRight: 24 }}>
            {schoolTimetable.map((session, idx) => (
              <View key={session.id || idx} className="w-[280px] bg-surface-container-lowest p-6 rounded-[32px] shadow-sm elevation-2 flex-col gap-6">
                <View className="flex-row justify-between items-start">
                  <View className={`px-4 py-1 rounded-full ${session.tagColor === 'primary' ? 'bg-primary' : 'bg-tertiary'}`}>
                    <Text className="text-white text-xs font-bodyBold">{session.time}</Text>
                  </View>
                  {session.day && (
                    <View className="px-3 py-1 rounded-full bg-surface-container">
                      <Text className="text-on-surface-variant text-xs font-bodyBold">{session.day}</Text>
                    </View>
                  )}
                </View>
                <View>
                  <Text className="text-2xl font-headlineExtra mb-1 text-on-surface">{session.subject}</Text>
                  <View className="flex-row items-center gap-1">
                    <MaterialIcons name={session.locationIcon as any} size={14} color="#494455" />
                    <Text className="text-on-surface-variant text-sm font-body">{session.location}</Text>
                  </View>
                </View>
                <View className="flex-row items-center gap-3">
                  <Image className="w-10 h-10 rounded-full border-2 border-background" source={{ uri: session.teacherAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMJ72EDvLxLgsFifhwfZTSTUn7Jv96nMoALe_8CT4A0CYbT_EC6ue4PywvoHpyR9B9bGAIbqPKxGOEx1LI0wWlc5zDUU74MhKLB_QIAH78X-V7VTiwn2iBDAXmvIH7DD0VDnyjJIFc5l0-8s39qaLk3MLnigNegrfYUwFpsQwZseUUFC3tUz-XGdvx7W_oRIOgUEYFe_H9Mbkzr75CVNRnR5CwoeQY6ksB2nR_eqeHFcXP0_QzbuSCd9JZmIJkUAaKP9OQtQzzYYA' }} />
                  <View>
                    <Text className="font-bodyBold text-xs text-on-surface">{session.teacherName}</Text>
                    <Text className="text-on-surface-variant text-xs font-body">{session.teacherSubtitle}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        )}
      </View>

      {/* My Personal Timetable */}
      <View className="mt-4">
        <View className="flex-row items-center justify-between mb-6">
          <Text className="text-2xl font-headlineExtra  text-on-surface">My Timetable</Text>
          <TouchableOpacity onPress={() => navigation.navigate('StudentTimetable')}>
            <Text className="text-primary font-bodyBold text-sm">Manage</Text>
          </TouchableOpacity>
        </View>

        {loadingPersonalTimetable ? (
          <View className="items-center justify-center py-12 bg-surface-container-lowest rounded-3xl">
            <ActivityIndicator size="large" color="#6750a4" />
          </View>
        ) : personalTimetable.length === 0 ? (
          <TouchableOpacity
            onPress={() => navigation.navigate('StudentTimetable')}
            className="bg-surface-container-lowest p-8 rounded-3xl items-center justify-center border-2 border-dashed border-outline-variant"
          >
            <MaterialIcons name="add-circle-outline" size={48} color="#7a7487" />
            <Text className="text-on-surface-variant font-bodyBold mt-4">Create Your Timetable</Text>
            <Text className="text-on-surface-variant text-xs mt-1">Add your classes and schedule</Text>
          </TouchableOpacity>
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pb-4" contentContainerStyle={{ gap: 24, paddingRight: 24 }}>
            {personalTimetable.map((session, idx) => (
              <View key={session.id || idx} className="w-[280px] bg-surface-container-lowest p-6 rounded-[32px] shadow-sm elevation-2 flex-col gap-6">
                <View className="flex-row justify-between items-start">
                  <View className={`px-4 py-1 rounded-full ${session.tagColor === 'primary' ? 'bg-primary' : 'bg-tertiary'}`}>
                    <Text className="text-white text-xs font-bodyBold">{session.time}</Text>
                  </View>
                  {session.day && (
                    <View className="px-3 py-1 rounded-full bg-surface-container">
                      <Text className="text-on-surface-variant text-xs font-bodyBold">{session.day}</Text>
                    </View>
                  )}
                </View>
                <View>
                  <Text className="text-2xl font-headlineExtra mb-1 text-on-surface">{session.subject}</Text>
                  <View className="flex-row items-center gap-1">
                    <MaterialIcons name={session.locationIcon as any} size={14} color="#494455" />
                    <Text className="text-on-surface-variant text-sm font-body">{session.location}</Text>
                  </View>
                </View>
                <View className="flex-row items-center gap-3">
                  <Image className="w-10 h-10 rounded-full border-2 border-background" source={{ uri: session.teacherAvatar || 'https://lh3.googleusercontent.com/aida-public/AB6AXuAMJ72EDvLxLgsFifhwfZTSTUn7Jv96nMoALe_8CT4A0CYbT_EC6ue4PywvoHpyR9B9bGAIbqPKxGOEx1LI0wWlc5zDUU74MhKLB_QIAH78X-V7VTiwn2iBDAXmvIH7DD0VDnyjJIFc5l0-8s39qaLk3MLnigNegrfYUwFpsQwZseUUFC3tUz-XGdvx7W_oRIOgUEYFe_H9Mbkzr75CVNRnR5CwoeQY6ksB2nR_eqeHFcXP0_QzbuSCd9JZmIJkUAaKP9OQtQzzYYA' }} />
                  <View>
                    <Text className="font-bodyBold text-xs text-on-surface">{session.teacherName}</Text>
                    <Text className="text-on-surface-variant text-xs font-body">{session.teacherSubtitle}</Text>
                  </View>
                </View>
              </View>
            ))}
          </ScrollView>
        )}
      </View>
    </ScrollView>
  );
};
