import React, { useCallback, useState } from 'react';
import { View, Text, ScrollView, TouchableOpacity, ActivityIndicator, Linking } from 'react-native';
import MaterialIcons from 'react-native-vector-icons/MaterialIcons';
import { useFocusEffect } from '@react-navigation/native';
import { useAppGlobalState } from '../state/AppContext';
import { fetchCertificates } from '../services/onligrowApi';
import type { Tables } from '../types/database.types';

export const CertificatesScreen = ({ navigation }: any) => {
  const { userId } = useAppGlobalState();
  const [rows, setRows] = useState<Tables<'certificates'>[]>([]);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    if (!userId) return;
    try {
      const list = await fetchCertificates(userId);
      setRows(list);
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

  return (
    <ScrollView className="flex-1 bg-background pt-24 px-6 pb-12">
      <View className="flex-row items-center justify-between mb-8">
        <TouchableOpacity onPress={() => navigation.goBack()} className="w-10 h-10 items-center justify-center rounded-full bg-surface-container">
          <MaterialIcons name="arrow-back" size={24} color="#191c1d" />
        </TouchableOpacity>
        <Text className="font-headlineExtra text-lg text-on-surface">My Certificates</Text>
        <View className="w-10 h-10" />
      </View>

      {loading ? (
        <ActivityIndicator color="#531ad0" className="mt-8" />
      ) : rows.length === 0 ? (
        <Text className="text-on-surface-variant font-body">No certificates yet. Complete programs to earn credentials.</Text>
      ) : (
        <View className="gap-4">
          {rows.map((c) => (
            <TouchableOpacity
              key={c.id}
              onPress={() => c.document_url && Linking.openURL(c.document_url)}
              className="bg-surface-container-lowest p-5 rounded-2xl border border-outline-variant/10"
            >
              <View className="flex-row items-start gap-4">
                <View className="w-12 h-12 rounded-full bg-primary-fixed items-center justify-center">
                  <MaterialIcons name="workspace-premium" size={24} color="#531ad0" />
                </View>
                <View className="flex-1">
                  <Text className="font-bodyBold text-on-surface text-base">{c.title}</Text>
                  {c.subtitle ? <Text className="text-on-surface-variant text-sm font-body mt-1">{c.subtitle}</Text> : null}
                  <Text className="text-xs text-on-surface-variant mt-2 font-body">Issued {c.issued_at}</Text>
                </View>
                {c.document_url ? <MaterialIcons name="open-in-new" size={20} color="#531ad0" /> : null}
              </View>
            </TouchableOpacity>
          ))}
        </View>
      )}
    </ScrollView>
  );
};
