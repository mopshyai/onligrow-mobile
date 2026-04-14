import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, Alert, ActivityIndicator } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useFocusEffect } from '@react-navigation/native';
import { useAppGlobalState } from '../state/AppContext';
import {
  completeContentResource,
  fetchCompletedResourceIds,
  fetchContentResources,
} from '../services/onligrowApi';
import type { Tables } from '../types/database.types';

export const ContentLibraryScreen = ({ navigation }: any) => {
  const { userId, refreshProfile } = useAppGlobalState();
  const [resources, setResources] = useState<Tables<'content_resources'>[]>([]);
  const [done, setDone] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const list = await fetchContentResources();
      setResources(list);
      if (userId) {
        const ids = await fetchCompletedResourceIds(userId);
        setDone(ids);
      } else {
        setDone(new Set());
      }
    } catch (e) {
      console.warn(e);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useFocusEffect(
    useCallback(() => {
      setLoading(true);
      void load();
    }, [load]),
  );

  const handleRead = async (row: Tables<'content_resources'>) => {
    if (!userId) {
      Alert.alert('Sign in required', 'Sign in to earn OP from resources.');
      return;
    }
    if (done.has(row.id)) {
      Alert.alert('Already completed', 'You already earned OP for this resource.');
      return;
    }
    try {
      await completeContentResource(userId, row.id, row.points_value);
      await refreshProfile();
      setDone((prev) => new Set(prev).add(row.id));
      Alert.alert('Resource completed!', `You earned ${row.points_value} OP!`);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Could not complete';
      if (msg === 'already_completed') {
        Alert.alert('Already completed', 'You already earned OP for this resource.');
        void load();
      } else {
        Alert.alert('Error', msg);
      }
    }
  };

  return (
    <ScrollView className="flex-1 bg-background pt-24 px-6 pb-12">
      <View className="flex-row items-center justify-between mb-8">
        <TouchableOpacity onPress={() => navigation.goBack()} className="w-10 h-10 items-center justify-center rounded-full bg-surface-container">
          <MaterialIcons name="arrow-back" size={24} color="#191c1d" />
        </TouchableOpacity>
        <Text className="font-headlineExtra text-lg text-on-surface">Content Library</Text>
        <View className="w-10 h-10" />
      </View>

      <Text className="text-on-surface-variant font-body mb-6">
        Read or view content to earn OP. Completed resources are saved to your profile.
      </Text>

      {loading ? (
        <ActivityIndicator color="#531ad0" className="mt-8" />
      ) : (
        <View className="gap-4">
          {resources.map((res) => {
            const completed = done.has(res.id);
            return (
              <TouchableOpacity
                key={res.id}
                onPress={() => void handleRead(res)}
                className={`flex-row items-center p-4 rounded-2xl shadow-sm elevation-1 ${
                  completed ? 'bg-surface-container-high opacity-80' : 'bg-surface-container-lowest'
                }`}
              >
                <View className="w-14 h-14 rounded-2xl items-center justify-center mr-4" style={{ backgroundColor: res.color }}>
                  <MaterialIcons name={res.icon as any} size={28} color={res.icon_color} />
                </View>
                <View className="flex-1">
                  <Text className="font-bodyBold text-lg text-on-surface">{res.title}</Text>
                  <Text className="font-body text-sm text-on-surface-variant">
                    {res.resource_type}
                    {completed ? ' · Completed' : ''}
                  </Text>
                </View>
                <View className="bg-primary/10 px-3 py-1 rounded-full flex-row items-center gap-1">
                  <MaterialIcons name="stars" size={14} color="#6C3FE8" />
                  <Text className="text-primary font-bodyBold text-xs">+{res.points_value} OP</Text>
                </View>
              </TouchableOpacity>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
};
