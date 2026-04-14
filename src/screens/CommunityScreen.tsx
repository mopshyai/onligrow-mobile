import React, { useEffect, useState, useCallback } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator, Alert } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useAppGlobalState } from '../state/AppContext';
import { fetchCommunities, fetchJoinedCommunityIds, joinCommunity, leaveCommunity } from '../services/onligrowApi';
import type { Tables } from '../types/database.types';

export const CommunityScreen = () => {
  const { userId } = useAppGlobalState();
  const [groups, setGroups] = useState<Tables<'communities'>[]>([]);
  const [joined, setJoined] = useState<Set<string>>(new Set());
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    try {
      const data = await fetchCommunities();
      setGroups(data);
      if (userId) {
        const ids = await fetchJoinedCommunityIds(userId);
        setJoined(ids);
      } else {
        setJoined(new Set());
      }
    } catch (e) {
      console.warn('communities', e);
    } finally {
      setLoading(false);
    }
  }, [userId]);

  useEffect(() => {
    setLoading(true);
    void load();
  }, [load]);

  const toggleJoin = async (communityId: string) => {
    if (!userId) {
      Alert.alert('Sign in required', 'Sign in to join communities.');
      return;
    }
    try {
      if (joined.has(communityId)) {
        await leaveCommunity(userId, communityId);
        setJoined((prev) => {
          const n = new Set(prev);
          n.delete(communityId);
          return n;
        });
      } else {
        await joinCommunity(userId, communityId);
        setJoined((prev) => new Set(prev).add(communityId));
      }
    } catch (e: unknown) {
      Alert.alert('Community', e instanceof Error ? e.message : 'Could not update membership');
    }
  };

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingTop: 100, paddingHorizontal: 24, paddingBottom: 120 }}>
      <View className="mb-8">
        <Text className="text-4xl font-headlineExtra mb-2 text-on-surface">Communities</Text>
        <Text className="text-on-surface-variant font-bodyBold">Join study groups and connect with peers.</Text>
      </View>

      {loading ? (
        <ActivityIndicator color="#531ad0" className="mt-8" />
      ) : (
        <View className="flex-col gap-6">
          {groups.map((group) => {
            const isMember = joined.has(group.id);
            return (
              <View key={group.id} className="bg-surface-container-lowest rounded-[32px] overflow-hidden shadow-sm elevation-2">
                <View className="h-32 w-full relative">
                  {group.cover_image ? (
                    <Image source={{ uri: group.cover_image }} className="w-full h-full opacity-80" />
                  ) : (
                    <View className="w-full h-full bg-surface-container-high" />
                  )}
                  <View className="absolute inset-0 bg-black/20" />
                  <View className="absolute bottom-4 left-4 flex-row items-center bg-white/90 px-3 py-1.5 rounded-full">
                    <MaterialIcons name="group" size={16} color="#191c1d" />
                    <Text className="ml-1.5 font-bodyBold text-xs text-[#191c1d]">{group.member_count} members</Text>
                  </View>
                </View>

                <View className="p-6 pt-5">
                  <View className="flex-row items-center gap-4 mb-3">
                    <View className="w-12 h-12 rounded-2xl items-center justify-center shadow-sm" style={{ backgroundColor: group.background_color }}>
                      <MaterialIcons name={group.icon as any} size={24} color={group.icon_color} />
                    </View>
                    <View className="flex-1">
                      <Text className="text-sm font-bodyBold uppercase text-on-surface-variant mb-1">{group.category}</Text>
                      <Text className="text-xl font-headlineExtra text-on-surface leading-tight">{group.name}</Text>
                    </View>
                  </View>

                  {group.description ? (
                    <Text className="text-sm text-on-surface-variant font-body leading-relaxed mb-4">{group.description}</Text>
                  ) : null}

                  <View className="flex-row items-center justify-end mt-2 pt-4 border-t border-outline-variant/30">
                    <TouchableOpacity
                      onPress={() => void toggleJoin(group.id)}
                      className={`px-6 py-2.5 rounded-full ${isMember ? 'bg-surface-container-highest' : 'bg-primary-container'}`}
                    >
                      <Text className={`font-bodyBold text-sm ${isMember ? 'text-on-surface' : 'text-on-primary-container'}`}>
                        {isMember ? 'Joined' : 'Join'}
                      </Text>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            );
          })}
        </View>
      )}
    </ScrollView>
  );
};
