import AsyncStorage from '@react-native-async-storage/async-storage';

// Thin typed wrapper around AsyncStorage.
// Later: swap implementation to Supabase without touching callers.

const PREFIX = 'things:v1:';

export const storage = {
  async get<T>(key: string): Promise<T | null> {
    try {
      const raw = await AsyncStorage.getItem(PREFIX + key);
      return raw ? (JSON.parse(raw) as T) : null;
    } catch {
      return null;
    }
  },

  async set<T>(key: string, value: T): Promise<void> {
    try {
      await AsyncStorage.setItem(PREFIX + key, JSON.stringify(value));
    } catch {
      // swallow — storage failures shouldn't crash the UI
    }
  },

  async remove(key: string): Promise<void> {
    try {
      await AsyncStorage.removeItem(PREFIX + key);
    } catch {
      // noop
    }
  },

  async clear(): Promise<void> {
    try {
      const keys = await AsyncStorage.getAllKeys();
      const ours = keys.filter((k) => k.startsWith(PREFIX));
      await AsyncStorage.multiRemove(ours);
    } catch {
      // noop
    }
  },
};

// Stable storage keys — add new ones here, never rename.
export const StorageKeys = {
  tasks: 'tasks',
  rewards: 'rewards',
  marks: 'marks', // total starts earned
  markHistory: 'markHistory', // array of {taskId, timestamp}
  settings: 'settings',
  onboardingComplete: 'onboardingComplete',
  checkIn: 'checkIn',
} as const;
