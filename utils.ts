// src/lib/utils.ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";
import type { CharState, Level, UserSettings } from "@/types";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// ── Typing engine helpers ─────────────────────────────────────────────────────

/**
 * Normalise a character for comparison based on user settings.
 */
export function normaliseChar(
  ch: string,
  settings: Pick<UserSettings, "ignoreCase" | "ignorePunctuation" | "smartApostrophe">
): string {
  let c = ch;
  if (settings.ignoreCase) c = c.toLowerCase();
  return c;
}

/**
 * Strip punctuation from a string for lenient comparison.
 */
export function stripPunctuation(s: string): string {
  return s.replace(/[.,!?;:'"()\-]/g, "");
}

/**
 * Expand smart apostrophes: "don't" → "dont" for comparison.
 */
export function expandApostrophe(s: string): string {
  return s.replace(/'/g, "");
}

/**
 * Normalise a full string for comparison given settings.
 */
export function normaliseString(s: string, settings: UserSettings): string {
  let result = s;
  if (settings.ignoreCase) result = result.toLowerCase();
  if (settings.ignorePunctuation) result = stripPunctuation(result);
  if (settings.smartApostrophe) result = expandApostrophe(result);
  return result;
}

/**
 * Classify a single character position.
 */
export function classifyChar(
  typed: string,
  target: string,
  index: number,
  settings: UserSettings
): CharState {
  if (index >= typed.length) return "pending";
  const t = normaliseChar(typed[index], settings);
  const e = normaliseChar(target[index], settings);
  return t === e ? "correct" : "incorrect";
}

/**
 * Check if typed string matches target under current settings.
 */
export function isComplete(typed: string, target: string, settings: UserSettings): boolean {
  return normaliseString(typed, settings) === normaliseString(target, settings);
}

/**
 * Apply auto-space: after completing a word, inject a space automatically.
 * Returns the augmented string.
 */
export function applyAutoSpace(typed: string, target: string): string {
  if (!typed.length) return typed;
  // If next expected char is a space and we didn't type it yet → add it
  const next = target[typed.length];
  if (next === " ") return typed + " ";
  return typed;
}

// ── WPM ───────────────────────────────────────────────────────────────────────
export function calcWpm(charCount: number, startMs: number): number {
  const elapsed = (Date.now() - startMs) / 60_000;
  if (elapsed < 0.001) return 0;
  return Math.round(charCount / 5 / elapsed);
}

// ── Level helpers ─────────────────────────────────────────────────────────────
export const LEVEL_LABELS: Record<Level, string> = {
  BEGINNER: "Beginner",
  ELEMENTARY: "Elementary",
  INTERMEDIATE: "Intermediate",
  UPPER_INTERMEDIATE: "Upper–Inter",
  ADVANCED: "Advanced",
  EXPERT: "Expert",
};

export const LEVEL_COLORS: Record<Level, string> = {
  BEGINNER: "#34d399",
  ELEMENTARY: "#6ee7b7",
  INTERMEDIATE: "#fbbf24",
  UPPER_INTERMEDIATE: "#fb923c",
  ADVANCED: "#f87171",
  EXPERT: "#a78bfa",
};

export const CATEGORY_COLORS: Record<string, string> = {
  Movie: "#a78bfa",
  "TV Show": "#fb923c",
  Novel: "#34d399",
  Business: "#38bdf8",
  IELTS: "#f472b6",
  Daily: "#94a3b8",
  Shopping: "#fbbf24",
  News: "#6ee7b7",
  TED: "#f97316",
  Default: "#64748b",
};

export function categoryColor(cat: string): string {
  return CATEGORY_COLORS[cat] ?? CATEGORY_COLORS.Default;
}

// ── Spaced repetition (SM-2 simplified) ──────────────────────────────────────
export function calcNextReview(
  easeFactor: number,
  repetitions: number,
  quality: number // 0-5
): { nextIntervalDays: number; newEaseFactor: number; newRepetitions: number } {
  const ef = Math.max(1.3, easeFactor + 0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02));
  let interval: number;
  if (quality < 3) {
    interval = 1;
    return { nextIntervalDays: interval, newEaseFactor: ef, newRepetitions: 0 };
  }
  if (repetitions === 0) interval = 1;
  else if (repetitions === 1) interval = 6;
  else interval = Math.round(repetitions * ef);
  return { nextIntervalDays: interval, newEaseFactor: ef, newRepetitions: repetitions + 1 };
}
