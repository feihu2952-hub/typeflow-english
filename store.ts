// src/lib/store.ts
import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { Sentence, SessionStats, TrainingMode, UserSettings } from "@/types";

// ── Settings store (persisted to localStorage) ────────────────────────────────
interface SettingsStore {
  settings: UserSettings;
  updateSettings: (patch: Partial<UserSettings>) => void;
}

export const useSettings = create<SettingsStore>()(
  persist(
    (set) => ({
      settings: {
        ignoreCase: false,
        autoSpace: false,
        ignorePunctuation: false,
        smartApostrophe: false,
        showTranslation: true,
        mode: "normal",
        difficulty: "INTERMEDIATE",
      },
      updateSettings: (patch) =>
        set((s) => ({ settings: { ...s.settings, ...patch } })),
    }),
    { name: "typeflow-settings" }
  )
);

// ── Session store (in-memory, resets per session) ─────────────────────────────
interface SessionStore {
  sentences: Sentence[];
  index: number;
  typed: string;
  startTime: number | null;
  stats: SessionStats;
  flash: "success" | "error" | null;

  setSentences: (s: Sentence[]) => void;
  setTyped: (t: string) => void;
  setStartTime: (t: number | null) => void;
  setFlash: (f: "success" | "error" | null) => void;
  advance: () => void;
  resetCurrent: () => void;
  skipCurrent: () => void;
  recordChar: (correct: boolean) => void;
  recordCompletion: (wpm: number) => void;
  appendSentences: (s: Sentence[]) => void;
}

const initialStats: SessionStats = {
  wpm: 0,
  accuracy: 100,
  combo: 0,
  maxCombo: 0,
  completed: 0,
  errors: 0,
  totalChars: 0,
  startTime: null,
};

export const useSession = create<SessionStore>()((set, get) => ({
  sentences: [],
  index: 0,
  typed: "",
  startTime: null,
  stats: { ...initialStats },
  flash: null,

  setSentences: (sentences) => set({ sentences, index: 0, typed: "", startTime: null, stats: { ...initialStats } }),

  setTyped: (typed) => set({ typed }),

  setStartTime: (startTime) => set({ startTime }),

  setFlash: (flash) => set({ flash }),

  advance: () =>
    set((s) => ({
      index: s.index + 1,
      typed: "",
      startTime: null,
      flash: "success",
    })),

  resetCurrent: () =>
    set((s) => ({
      typed: "",
      startTime: null,
      stats: { ...s.stats, combo: 0 },
    })),

  skipCurrent: () =>
    set((s) => ({
      index: s.index + 1,
      typed: "",
      startTime: null,
      stats: { ...s.stats, combo: 0 },
    })),

  recordChar: (correct: boolean) =>
    set((s) => {
      const totalChars = s.stats.totalChars + 1;
      const errors = s.stats.errors + (correct ? 0 : 1);
      const accuracy = Math.round(((totalChars - errors) / totalChars) * 100);
      return { stats: { ...s.stats, totalChars, errors, accuracy } };
    }),

  recordCompletion: (wpm: number) =>
    set((s) => {
      const combo = s.stats.combo + 1;
      const maxCombo = Math.max(combo, s.stats.maxCombo);
      const completed = s.stats.completed + 1;
      return { stats: { ...s.stats, wpm, combo, maxCombo, completed } };
    }),

  appendSentences: (more: Sentence[]) =>
    set((s) => ({ sentences: [...s.sentences, ...more] })),
}));
