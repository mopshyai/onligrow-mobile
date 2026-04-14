import 'react-native-url-polyfill/auto';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from '@env';
import type { Database } from '../types/database.types';

const url = SUPABASE_URL?.trim() || '';
const key = SUPABASE_ANON_KEY?.trim() || '';

export const supabaseConfigured = Boolean(url && key && !url.includes('YOUR_'));

export const supabase = createClient<Database>(url, key, {
  auth: {
    storage: AsyncStorage,
    autoRefreshToken: true,
    persistSession: true,
    detectSessionInUrl: false,
  },
});
