// src/types/index.ts

export type Level =
  | "BEGINNER"
  | "ELEMENTARY"
  | "INTERMEDIATE"
  | "UPPER_INTERMEDIATE"
  | "ADVANCED"
  | "EXPERT";

export type TrainingMode =
  | "normal"
  | "hidden"
  | "translation"
  | "listening"
  | "shadow";

export type CharState = "pending" | "correct" | "incorrect";

export interface Sentence {
  id: string;
  en: string;
  zh?: string | null;
  ja?: string | null;
  ko?: string | null;
  level: Level;
  category: string;
  source?: string | null;
  tags: string[];
  isPublic: boolean;
}

export interface UserSettings {
  ignoreCase: boolean;
  autoSpace: boolean;
  ignorePunctuation: boolean;
  smartApostrophe: boolean;
  showTranslation: boolean;
  mode: TrainingMode;
  difficulty: Level;
}

export interface SessionStats {
  wpm: number;
  accuracy: number;
  combo: number;
  maxCombo: number;
  completed: number;
  errors: number;
  totalChars: number;
  startTime: number | null;
}

export interface DailyStats {
  date: string;
  sentencesTyped: number;
  totalTimeSeconds: number;
  avgWpm: number;
  avgAccuracy: number;
  maxCombo: number;
  xpEarned: number;
}
