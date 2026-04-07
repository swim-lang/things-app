import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import { storage, StorageKeys } from './storage';
import type { Task } from '../data/types';
import { libraryGroups } from '../data/mockLibrary';
import { todaySuggestions } from '../data/mockTasks';
import type { Reward } from '../data/mockRewards';
import { smallRewards, mediumRewards, bigReward } from '../data/mockRewards';
import type { ThemeId } from '../design/themes';
import { defaultThemeId } from '../design/themes';

// ---------- Types ----------

export interface CheckIn {
  energy: 'low' | 'med' | 'high';
  time: '5' | '15' | '30+';
  where: 'home' | 'desk' | 'out';
}

export interface Settings {
  voiceEnabled: boolean;
  dailyNudge: boolean;
  quietHours: { start: string; end: string };
  tone: 'direct' | 'warmer' | 'quieter';
  windows: { morning: boolean; afternoon: boolean; evening: boolean; varies: boolean };
  theme: ThemeId;
}

export interface MarkHistoryEntry {
  taskId: string;
  taskName: string;
  timestamp: number;
}

interface StoreState {
  ready: boolean;
  tasks: Task[];
  rewards: Reward[];
  marks: number;
  markHistory: MarkHistoryEntry[];
  checkIn: CheckIn;
  settings: Settings;
  onboardingComplete: boolean;

  // actions
  setCheckIn: (ci: Partial<CheckIn>) => void;
  earnMark: (taskId: string, taskName: string) => void;
  resetMarks: () => void;
  setSettings: (s: Partial<Settings>) => void;
  setOnboardingComplete: (done: boolean) => void;
  addTask: (task: Task) => void;
  removeTask: (id: string) => void;
}

// ---------- Defaults (derived from existing mock data) ----------

const defaultCheckIn: CheckIn = { energy: 'low', time: '15', where: 'home' };

const defaultSettings: Settings = {
  voiceEnabled: true,
  dailyNudge: true,
  quietHours: { start: '22:00', end: '07:00' },
  tone: 'direct',
  windows: { morning: true, afternoon: false, evening: true, varies: false },
  theme: defaultThemeId,
};

// Flatten library groups into a single task array + include today's suggestions (dedup by id)
const seedTasks = (): Task[] => {
  const seen = new Set<string>();
  const all: Task[] = [];
  for (const g of libraryGroups) {
    for (const t of g.tasks) {
      if (!seen.has(t.id)) {
        seen.add(t.id);
        all.push(t);
      }
    }
  }
  for (const s of todaySuggestions) {
    if (!seen.has(s.id)) {
      seen.add(s.id);
      all.push({
        id: s.id,
        name: s.name,
        context: s.context,
        time: s.time,
        energy: s.energy,
        window: s.window,
      });
    }
  }
  return all;
};

const seedRewards = (): Reward[] => [...smallRewards, ...mediumRewards, bigReward];

// ---------- Context ----------

const StoreContext = createContext<StoreState | null>(null);

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [ready, setReady] = useState(false);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [marks, setMarks] = useState(0);
  const [markHistory, setMarkHistory] = useState<MarkHistoryEntry[]>([]);
  const [checkIn, setCheckInState] = useState<CheckIn>(defaultCheckIn);
  const [settings, setSettingsState] = useState<Settings>(defaultSettings);
  const [onboardingComplete, setOnboardingCompleteState] = useState(false);

  // Hydrate from storage on mount
  useEffect(() => {
    (async () => {
      const [
        storedTasks,
        storedRewards,
        storedMarks,
        storedHistory,
        storedCheckIn,
        storedSettings,
        storedOnboarding,
      ] = await Promise.all([
        storage.get<Task[]>(StorageKeys.tasks),
        storage.get<Reward[]>(StorageKeys.rewards),
        storage.get<number>(StorageKeys.marks),
        storage.get<MarkHistoryEntry[]>(StorageKeys.markHistory),
        storage.get<CheckIn>(StorageKeys.checkIn),
        storage.get<Settings>(StorageKeys.settings),
        storage.get<boolean>(StorageKeys.onboardingComplete),
      ]);

      setTasks(storedTasks ?? seedTasks());
      setRewards(storedRewards ?? seedRewards());
      setMarks(storedMarks ?? 0);
      setMarkHistory(storedHistory ?? []);
      setCheckInState(storedCheckIn ?? defaultCheckIn);
      // Merge with defaults so newly added setting fields (like `theme`) don't crash old sessions.
      setSettingsState({ ...defaultSettings, ...(storedSettings ?? {}) });
      setOnboardingCompleteState(storedOnboarding ?? false);
      setReady(true);
    })();
  }, []);

  // Persist helpers
  const setCheckIn = useCallback((partial: Partial<CheckIn>) => {
    setCheckInState((prev) => {
      const next = { ...prev, ...partial };
      storage.set(StorageKeys.checkIn, next);
      return next;
    });
  }, []);

  const earnMark = useCallback((taskId: string, taskName: string) => {
    setMarks((prev) => {
      const next = prev + 1;
      storage.set(StorageKeys.marks, next);
      return next;
    });
    setMarkHistory((prev) => {
      const entry: MarkHistoryEntry = { taskId, taskName, timestamp: Date.now() };
      const next = [entry, ...prev].slice(0, 100);
      storage.set(StorageKeys.markHistory, next);
      return next;
    });
  }, []);

  const resetMarks = useCallback(() => {
    setMarks(0);
    setMarkHistory([]);
    storage.set(StorageKeys.marks, 0);
    storage.set(StorageKeys.markHistory, []);
  }, []);

  const setSettings = useCallback((partial: Partial<Settings>) => {
    setSettingsState((prev) => {
      const next = { ...prev, ...partial };
      storage.set(StorageKeys.settings, next);
      return next;
    });
  }, []);

  const setOnboardingComplete = useCallback((done: boolean) => {
    setOnboardingCompleteState(done);
    storage.set(StorageKeys.onboardingComplete, done);
  }, []);

  const addTask = useCallback((task: Task) => {
    setTasks((prev) => {
      const next = [task, ...prev];
      storage.set(StorageKeys.tasks, next);
      return next;
    });
  }, []);

  const removeTask = useCallback((id: string) => {
    setTasks((prev) => {
      const next = prev.filter((t) => t.id !== id);
      storage.set(StorageKeys.tasks, next);
      return next;
    });
  }, []);

  const value: StoreState = {
    ready,
    tasks,
    rewards,
    marks,
    markHistory,
    checkIn,
    settings,
    onboardingComplete,
    setCheckIn,
    earnMark,
    resetMarks,
    setSettings,
    setOnboardingComplete,
    addTask,
    removeTask,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used within StoreProvider');
  return ctx;
}
