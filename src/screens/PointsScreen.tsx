import React, { useEffect, useState } from 'react';
import { View, Text, ScrollView, Image, TouchableOpacity, ActivityIndicator } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import LinearGradient from 'react-native-linear-gradient';
import { useAppGlobalState } from '../state/AppContext';
import {
  fetchBadgeCatalog,
  fetchEarnedBadgesWithDetails,
  fetchLeaderboard,
  type LeaderboardRow,
} from '../services/onligrowApi';
import type { Tables } from '../types/database.types';

const PLACEHOLDER_AVATAR =
  'https://lh3.googleusercontent.com/aida-public/AB6AXuAMJ72EDvLxLgsFifhwfZTSTUn7Jv96nMoALe_8CT4A0CYbT_EC6ue4PywvoHpyR9B9bGAIbqPKxGOEx1LI0wWlc5zDUU74MhKLB_QIAH78X-V7VTiwn2iBDAXmvIH7DD0VDnyjJIFc5l0-8s39qaLk3MLnigNegrfYUwFpsQwZseUUFC3tUz-XGdvx7W_oRIOgUEYFe_H9Mbkzr75CVNRnR5CwoeQY6ksB2nR_eqeHFcXP0_QzbuSCd9JZmIJkUAaKP9OQtQzzYYA';

export const PointsScreen = () => {
  const { totalPoints, userId } = useAppGlobalState();
  const [catalog, setCatalog] = useState<Tables<'badges'>[]>([]);
  const [earnedDetail, setEarnedDetail] = useState<{ earned_at: string; badge: Tables<'badges'> }[]>([]);
  const [leaderboard, setLeaderboard] = useState<LeaderboardRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const [cat, lb] = await Promise.all([fetchBadgeCatalog(), fetchLeaderboard(20)]);
        if (cancelled) return;
        setCatalog(cat);
        setLeaderboard(lb);
        if (userId) {
          const earned = await fetchEarnedBadgesWithDetails(userId);
          if (!cancelled) setEarnedDetail(earned);
        } else {
          setEarnedDetail([]);
        }
      } catch (e) {
        console.warn('points screen', e);
      } finally {
        if (!cancelled) setLoading(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [userId, totalPoints]);

  const earnedIds = new Set(earnedDetail.map((e) => e.badge.id));
  const myRank = userId ? leaderboard.findIndex((r) => r.id === userId) : -1;
  const p1 = leaderboard[0];
  const p2 = leaderboard[1];
  const p3 = leaderboard[2];

  const PodiumPerson = ({
    row,
    rank,
    tall,
    borderClass,
    barTw,
  }: {
    row?: LeaderboardRow;
    rank: number;
    tall?: boolean;
    borderClass: string;
    barTw: string;
  }) => (
    <View className={`items-center ${tall ? '-mt-8' : ''}`}>
      <View className="relative mb-2">
        <View className={`${tall ? 'w-20 h-20' : 'w-16 h-16'} rounded-full border-4 overflow-hidden ${borderClass}`}>
          <Image className="w-full h-full object-cover" source={{ uri: row?.avatar_url || PLACEHOLDER_AVATAR }} />
        </View>
        <View className={`absolute -bottom-2 left-1/2 -ml-2.5 px-2 py-0.5 rounded-full ${rank === 1 ? 'bg-secondary' : rank === 2 ? 'bg-slate-300' : 'bg-secondary-fixed'}`}>
          <Text className={rank === 3 ? 'text-on-secondary-fixed text-[10px] font-bodyBold' : 'text-white text-[10px] font-bodyBold'}>
            {rank}
          </Text>
        </View>
      </View>
      <Text className="text-sm font-bodyBold text-on-surface" numberOfLines={1}>
        {row?.display_name?.split(' ')[0] ?? '—'}
      </Text>
      <Text className="text-xs text-on-surface-variant font-bodyBold">{row ? `${row.points} pts` : '—'}</Text>
      <View className={barTw} />
    </View>
  );

  return (
    <ScrollView className="flex-1 bg-background" contentContainerStyle={{ paddingTop: 100, paddingHorizontal: 24, paddingBottom: 120 }}>
      <View className="relative overflow-hidden rounded-[32px] shadow-sm elevation-3 mb-8">
        <LinearGradient colors={['#531ad0', '#6c3fe8']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} className="p-8">
          <Text className="font-body text-xs uppercase text-white opacity-80 mb-2">Total Balance</Text>
          <View className="flex-row items-baseline gap-2">
            <Text className="text-5xl font-headlineExtra text-white">{totalPoints}</Text>
            <Text className="text-xl font-headlineExtra text-secondary-fixed">OP</Text>
          </View>
          <View className="mt-6 flex-row gap-4">
            <TouchableOpacity className="bg-white/20 px-4 py-2 rounded-xl flex-row items-center gap-2">
              <MaterialIcons name="stars" size={14} color="#ffffff" />
              <Text className="text-sm font-bodyBold text-white">Redeem Rewards</Text>
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </View>

      <View className="mb-8">
        <View className="flex-row justify-between items-end mb-6">
          <View>
            <Text className="text-2xl font-headlineExtra text-on-surface">Badges</Text>
            <Text className="text-on-surface-variant text-sm font-body">Unlock by earning Onlipoints</Text>
          </View>
        </View>
        {loading ? (
          <ActivityIndicator color="#531ad0" />
        ) : (
          <ScrollView horizontal showsHorizontalScrollIndicator={false} className="pb-4" contentContainerStyle={{ gap: 16 }}>
            {catalog.map((b) => {
              const unlocked = earnedIds.has(b.id);
              return (
                <View key={b.id} className="w-24 items-center gap-2 opacity-100">
                  <View
                    className={`w-20 h-20 rounded-full items-center justify-center border-4 shadow-sm elevation-2 ${
                      unlocked ? 'border-white' : 'border-outline-variant/30'
                    }`}
                    style={{ backgroundColor: unlocked ? b.color : '#e1e3e4' }}
                  >
                    <MaterialIcons name={b.icon as any} size={32} color={unlocked ? b.icon_color : '#94a3b8'} />
                  </View>
                  <Text className="text-[10px] font-bodyBold text-center uppercase text-on-surface-variant" numberOfLines={2}>
                    {b.label}
                  </Text>
                </View>
              );
            })}
          </ScrollView>
        )}
      </View>

      <View className="flex-col gap-4 mb-8">
        <Text className="text-2xl font-headlineExtra text-on-surface">Leaderboard</Text>
        <View className="bg-surface-container-low p-1 rounded-2xl flex-row">
          <TouchableOpacity className="flex-1 py-2 rounded-xl bg-white shadow-sm elevation-1 items-center justify-center">
            <Text className="text-sm font-bodyBold text-primary">School Rank</Text>
          </TouchableOpacity>
          <TouchableOpacity className="flex-1 py-2 rounded-xl items-center justify-center">
            <Text className="text-sm font-bodyBold text-on-surface-variant">Network Rank</Text>
          </TouchableOpacity>
        </View>

        {leaderboard.length === 0 ? (
          <Text className="text-on-surface-variant font-body">No rankings yet — be the first to earn OP!</Text>
        ) : (
          <View className="flex-col gap-4 w-full">
            <View className="flex-row items-end justify-center gap-4 pt-12 pb-4">
              <PodiumPerson row={p2} rank={2} borderClass="border-slate-300" barTw="h-16 w-16 bg-slate-100 rounded-t-xl mt-2" />
              <PodiumPerson row={p1} rank={1} tall borderClass="border-secondary" barTw="h-28 w-20 bg-primary-fixed rounded-t-xl mt-2" />
              <PodiumPerson row={p3} rank={3} borderClass="border-secondary-fixed" barTw="h-12 w-16 bg-orange-50 rounded-t-xl mt-2" />
            </View>

            <View className="flex-col gap-3">
              {leaderboard.slice(3).map((row) => (
                <View
                  key={row.id}
                  className={`bg-white p-4 rounded-2xl flex-row items-center justify-between border shadow-sm ${
                    userId === row.id ? 'border-2 border-primary-fixed' : 'border-outline-variant/10'
                  }`}
                >
                  <View className="flex-row items-center gap-4 flex-1">
                    <Text className="text-sm font-bodyBold text-primary w-6">{row.rank}</Text>
                    <Image className="w-10 h-10 rounded-full" source={{ uri: row.avatar_url || PLACEHOLDER_AVATAR }} />
                    <Text className="text-sm font-bodyBold text-on-surface flex-1" numberOfLines={1}>
                      {row.display_name ?? 'Student'}
                    </Text>
                  </View>
                  <Text className="font-bodyBold text-sm text-on-surface">{row.points}</Text>
                </View>
              ))}

              {userId && myRank < 0 ? (
                <View className="bg-primary/5 p-4 rounded-2xl flex-row items-center justify-between border-2 border-dashed border-primary/30">
                  <Text className="text-sm font-bodyBold text-on-surface">You (outside top 20)</Text>
                  <Text className="font-bodyBold text-sm text-primary">{totalPoints} pts</Text>
                </View>
              ) : null}
            </View>
          </View>
        )}
      </View>
    </ScrollView>
  );
};
