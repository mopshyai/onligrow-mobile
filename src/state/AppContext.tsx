import React, { createContext, useContext, useState, useEffect, useCallback, ReactNode } from 'react';
import { Alert } from 'react-native';
import { TimetableSession } from '../data/mockData';
import { supabase, supabaseConfigured } from '../utils/supabase';
import {
  fetchSchoolTimetable,
  fetchPersonalTimetable,
  insertTimetableSession,
  deleteTimetableSession,
  updateTimetableSession,
  fetchProfile,
  rpcAddUserPoints,
  type AppProfile,
} from '../services/onligrowApi';

interface AppState {
  bootstrapped: boolean;
  authError: string | null;
  userId: string | null;
  profile: AppProfile | null;
  totalPoints: number;
  streakDays: number;
  schoolTimetable: TimetableSession[];
  personalTimetable: TimetableSession[];
  loadingSchoolTimetable: boolean;
  loadingPersonalTimetable: boolean;
  refreshProfile: () => Promise<void>;
  refreshSchoolTimetable: () => Promise<void>;
  refreshPersonalTimetable: () => Promise<void>;
  addPoints: (points: number, reason: string) => Promise<void>;
  addTimetableClass: (session: TimetableSession) => Promise<void>;
  deleteTimetableClass: (sessionId: string) => Promise<void>;
  updateTimetableClass: (sessionId: string, updates: Partial<TimetableSession>) => Promise<void>;
}

const AppContext = createContext<AppState | undefined>(undefined);

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [bootstrapped, setBootstrapped] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [profile, setProfile] = useState<AppProfile | null>(null);
  const [totalPoints, setTotalPoints] = useState(0);
  const [streakDays, setStreakDays] = useState(0);
  const [schoolTimetable, setSchoolTimetable] = useState<TimetableSession[]>([]);
  const [personalTimetable, setPersonalTimetable] = useState<TimetableSession[]>([]);
  const [loadingSchoolTimetable, setLoadingSchoolTimetable] = useState(false);
  const [loadingPersonalTimetable, setLoadingPersonalTimetable] = useState(false);

  const refreshSchoolTimetable = useCallback(async () => {
    setLoadingSchoolTimetable(true);
    try {
      const rows = await fetchSchoolTimetable();
      setSchoolTimetable(rows);
    } catch (e: unknown) {
      console.warn('school timetable fetch', e);
    } finally {
      setLoadingSchoolTimetable(false);
    }
  }, []);

  const refreshPersonalTimetable = useCallback(async () => {
    if (!userId) {
      setPersonalTimetable([]);
      return;
    }
    setLoadingPersonalTimetable(true);
    try {
      const rows = await fetchPersonalTimetable(userId);
      setPersonalTimetable(rows);
    } catch (e: unknown) {
      console.warn('personal timetable fetch', e);
    } finally {
      setLoadingPersonalTimetable(false);
    }
  }, [userId]);

  const loadProfile = useCallback(async (id: string) => {
    try {
      const p = await fetchProfile(id);
      setProfile(p);
      if (p) {
        setTotalPoints(p.points);
        setStreakDays(p.streak);
      }
    } catch (e: unknown) {
      console.warn('profile fetch', e);
    }
  }, []);

  const refreshProfile = useCallback(async () => {
    if (!userId) return;
    await loadProfile(userId);
  }, [userId, loadProfile]);

  useEffect(() => {
    let mounted = true;

    (async () => {
      if (!supabaseConfigured) {
        setAuthError('Add SUPABASE_URL and SUPABASE_ANON_KEY to your .env file (see .env.example).');
        setBootstrapped(true);
        return;
      }

      try {
        const { data: sessionData } = await supabase.auth.getSession();
        const session = sessionData.session;

        if (!mounted) return;

        if (session?.user) {
          setUserId(session.user.id);
          await Promise.all([
            loadProfile(session.user.id),
            refreshSchoolTimetable(),
          ]);
          await refreshPersonalTimetable();
        } else {
          setAuthError(null);
          await refreshSchoolTimetable();
        }
      } catch (e: unknown) {
        const msg = e instanceof Error ? e.message : 'Auth bootstrap failed';
        setAuthError(msg);
        await refreshSchoolTimetable();
      } finally {
        if (mounted) setBootstrapped(true);
      }
    })();

    const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
      if (!session?.user) {
        setUserId(null);
        setProfile(null);
        setPersonalTimetable([]);
        return;
      }
      setUserId(session.user.id);
      void loadProfile(session.user.id);
      void refreshPersonalTimetable();
    });

    return () => {
      mounted = false;
      sub.subscription.unsubscribe();
    };
  }, [loadProfile, refreshSchoolTimetable, refreshPersonalTimetable]);

  const addPoints = async (points: number, reason: string) => {
    if (!userId) {
      Alert.alert('Sign-in required', 'Complete sign-in to earn Onlipoints.');
      return;
    }
    try {
      await rpcAddUserPoints(points, reason);
      await loadProfile(userId);
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Could not update points';
      Alert.alert('Onlipoints', msg);
    }
  };

  const addTimetableClass = async (session: TimetableSession) => {
    try {
      const row = await insertTimetableSession(session, userId);
      if (row.type === 'school') {
        setSchoolTimetable((prev) => [...prev, row]);
      } else {
        setPersonalTimetable((prev) => [...prev, row]);
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Could not add class';
      Alert.alert('Timetable', msg);
      throw e;
    }
  };

  const deleteTimetableClass = async (sessionId: string) => {
    try {
      await deleteTimetableSession(sessionId);
      setSchoolTimetable((prev) => prev.filter((s) => s.id !== sessionId));
      setPersonalTimetable((prev) => prev.filter((s) => s.id !== sessionId));
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Could not delete class';
      Alert.alert('Timetable', msg);
      throw e;
    }
  };

  const updateTimetableClass = async (sessionId: string, updates: Partial<TimetableSession>) => {
    try {
      const updated = await updateTimetableSession(sessionId, updates);
      const updateList = (prev: TimetableSession[]) =>
        prev.map((s) => (s.id === sessionId ? updated : s));

      if (updated.type === 'school') {
        setSchoolTimetable(updateList);
      } else {
        setPersonalTimetable(updateList);
      }
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : 'Could not update class';
      Alert.alert('Timetable', msg);
      throw e;
    }
  };

  return (
    <AppContext.Provider
      value={{
        bootstrapped,
        authError,
        userId,
        profile,
        totalPoints,
        streakDays,
        schoolTimetable,
        personalTimetable,
        loadingSchoolTimetable,
        loadingPersonalTimetable,
        refreshProfile,
        refreshSchoolTimetable,
        refreshPersonalTimetable,
        addPoints,
        addTimetableClass,
        deleteTimetableClass,
        updateTimetableClass,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useAppGlobalState = () => {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useAppGlobalState must be used within an AppProvider');
  }
  return context;
};
