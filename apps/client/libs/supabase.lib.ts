import AsyncStorage from '@react-native-async-storage/async-storage';
import { createClient } from '@supabase/supabase-js';
import { AppState, Platform } from 'react-native';

const supabaseUrl = process.env.EXPO_PUBLIC_SUPABASE_URL;
const supabasePublicKey = process.env.EXPO_PUBLIC_SUPABASE_KEY;

if (!supabaseUrl || !supabasePublicKey) {
  throw new Error('Supabase URL or Public Key is not defined');
}

const isPlatformWeb = Platform.OS === 'web';

const supabase = createClient(supabaseUrl, supabasePublicKey, {
  auth: {
    ...(isPlatformWeb ? { detectSessionInUrl: true } : { storage: AsyncStorage, detectSessionInUrl: false }),
    autoRefreshToken: true,
    persistSession: true,
  },
});

if (!isPlatformWeb) {
  AppState.addEventListener('change', (state) => {
    const isAppStateActive = state === 'active';
    if (isAppStateActive) {
      supabase.auth.startAutoRefresh();
    } else {
      supabase.auth.stopAutoRefresh();
    }
  });
}

export const supabaseAuth = supabase.auth;
export const supabaseStorage = supabase.storage;
