// src/app/practice/page.tsx
"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import TypingEngine from "@/components/typing/TypingEngine";
import StatsBar from "@/components/typing/StatsBar";
import SettingsPanel from "@/components/typing/SettingsPanel";
import AIGeneratorModal from "@/components/typing/AIGeneratorModal";
import { useSettings } from "@/lib/store";
import { SEED_SENTENCES } from "@/lib/sentences";
import { LEVEL_COLORS, CATEGORY_COLORS, categoryColor } from "@/lib/utils";
import type { Sentence, TrainingMode } from "@/types";
import { cn } from "@/lib/utils";

const CATEGORIES = ["All", "Daily", "Movie", "TV Show", "Novel", "Business", "IELTS", "Shopping"];
const MODES: { key: TrainingMode; label: string }[] = [
  { key: "normal", label: "Normal" },
  { key: "hidden", label: "Hidden" },
  { key: "translation", label: "Translation" },
];

// Seed sentences with fake IDs for client-side use (no DB required)
const STATIC_SENTENCES: Sentence[] = SEED_SENTENCES.map((s, i) => ({
  ...s,
  id: `static-${i}`,
  isPublic: true,
}));

export default function PracticePage() {
  const { settings, updateSettings } = useSettings();

  const [allSentences, setAllSentences] = useState<Sentence[]>(STATIC_SENTENCES);
  const [category, setCategory] = useState("All");
  const [index, setIndex] = useState(0);
  const [flash, setFlash] = useState<"success" | null>(null);

  // Session stats
  const [stats, setStats] = useState({ wpm: 0, accuracy: 100, combo: 0, maxCombo: 0, completed: 0 });

  const [showSettings, setShowSettings] = useState(false);
  const [showAI, setShowAI] = useState(false);

  // Filtered sentences
  const filtered = category === "All"
    ? allSentences
    : allSentences.filter((s) => s.category === category);
  const sentences = filtered.length > 0 ? filtered : allSentences;
  const current = sentences[index % sentences.length];

  // Reset index on category change
  useEffect(() => {
    setIndex(0);
    setStats({ wpm: 0, accuracy: 100, combo: 0, maxCombo: 0, completed: 0 });
  }, [category]);

  const handleComplete = useCallback((wpm: number, accuracy: number, errors: number) => {
    setFlash("success");
    setStats((s) => {
      const combo = s.combo + 1;
      return { wpm, accuracy, combo, maxCombo: Math.max(combo, s.maxCombo), completed: s.completed + 1 };
    });
    setTimeout(() => {
      setFlash(null);
      setIndex((i) => i + 1);
    }, 280);
  }, []);

  const handleReset = useCallback(() => {
    setStats((s) => ({ ...s, combo: 0 }));
  }, []);

  const handleSkip = useCallback(() => {
    setIndex((i) => i + 1);
    setStats((s) => ({ ...s, combo: 0 }));
  }, []);

  const addSentences = useCallback((more: Sentence[]) => {
    setAllSentences((prev) => [...prev, ...more]);
  }, []);

  const levelColor = LEVEL_COLORS[current.level] ?? "#94a3b8";

  return (
    <div
      className={cn(
        "min-h-screen flex flex-col",
        flash === "success" && "animate-flash-green"
      )}
      onClick={() => document.querySelector<HTMLInputElement>("[aria-label='Type the sentence here']")?.focus()}
    >
      {/* ── Header ── */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-bg-subtle flex-wrap gap-3">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="w-2 h-2 rounded-full bg-accent-blue shadow-[0_0_8px_#38bdf8]" />
          <span className="font-mono font-bold tracking-[2.5px] text-[11px] text-text-primary">TYPEFLOW</span>
        </Link>

        {/* Mode selector */}
        <div className="flex gap-1.5">
          {MODES.map(({ key, label }) => (
            <button
              key={key}
              onClick={(e) => { e.stopPropagation(); updateSettings({ mode: key }); }}
              className={cn(
                "px-3 py-1 rounded-lg text-[10px] font-mono tracking-widest uppercase transition-all",
                settings.mode === key
                  ? "bg-bg-subtle border border-bg-border2 text-accent-blue"
                  : "text-text-muted hover:text-text-secondary"
              )}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => { e.stopPropagation(); updateSettings({ showTranslation: !settings.showTranslation }); }}
            className={cn(
              "text-[11px] font-mono tracking-widest transition-colors",
              settings.showTranslation ? "text-accent-blue" : "text-bg-border2"
            )}
          >
            ZH {settings.showTranslation ? "ON" : "OFF"}
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setShowSettings(true); }}
            className={cn(
              "border border-bg-border rounded-lg px-3 py-1.5 text-[11px] font-mono transition-all",
              (settings.ignoreCase || settings.autoSpace || settings.ignorePunctuation)
                ? "text-accent-yellow border-accent-yellow/30"
                : "text-text-muted hover:text-text-secondary hover:border-bg-border2"
            )}
          >
            ⚙ Settings
          </button>
          <button
            onClick={(e) => { e.stopPropagation(); setShowAI(true); }}
            className="border border-bg-border2 rounded-lg px-3.5 py-1.5 text-[11px] font-mono text-accent-blue hover:border-accent-blue/50 transition-all"
          >
            ✦ AI
          </button>
        </div>
      </header>

      {/* ── Category filter ── */}
      <div className="flex items-center gap-2 px-6 py-3 border-b border-bg-subtle overflow-x-auto">
        {CATEGORIES.map((cat) => {
          const cc = cat === "All" ? "#94a3b8" : categoryColor(cat);
          const active = category === cat;
          return (
            <button
              key={cat}
              onClick={(e) => { e.stopPropagation(); setCategory(cat); }}
              className={cn(
                "flex-shrink-0 rounded-full px-4 py-1 text-[10px] font-mono tracking-wide transition-all border",
                active ? "bg-bg-subtle" : "border-transparent hover:border-bg-border"
              )}
              style={{
                borderColor: active ? `${cc}40` : undefined,
                color: active ? cc : "#334155",
              }}
            >
              {cat}
            </button>
          );
        })}
        <span className="ml-auto text-[10px] font-mono text-text-ghost flex-shrink-0">{sentences.length}</span>
      </div>

      {/* ── Main ── */}
      <main className="flex-1 flex flex-col items-center justify-center px-6 py-10" onClick={(e) => e.stopPropagation()}>
        <StatsBar wpm={stats.wpm} accuracy={stats.accuracy} combo={stats.combo} completed={stats.completed} />

        {/* Card */}
        <div
          className="w-full max-w-[720px] bg-bg-card border border-bg-border rounded-2xl p-9 relative shadow-2xl animate-fade-up"
          key={current.id}
        >
          {/* Badges */}
          <div className="flex items-center gap-2 mb-5 flex-wrap">
            <span
              className="text-[9px] font-mono tracking-widest rounded-full px-3 py-1 border"
              style={{ color: levelColor, borderColor: `${levelColor}30`, background: `${levelColor}10` }}
            >
              {current.level.replace("_", "–")}
            </span>
            {current.category && (
              <span
                className="text-[9px] font-mono tracking-wide rounded-full px-3 py-1 border"
                style={{
                  color: categoryColor(current.category),
                  borderColor: `${categoryColor(current.category)}25`,
                  background: `${categoryColor(current.category)}08`,
                }}
              >
                {current.category}
              </span>
            )}
            <span className="ml-auto text-[10px] font-mono text-text-ghost">
              {String((index % sentences.length) + 1).padStart(3, "0")} / {sentences.length}
            </span>
          </div>

          <TypingEngine
            sentence={current}
            onComplete={handleComplete}
            onReset={handleReset}
            onSkip={handleSkip}
          />
        </div>

        {/* Upcoming sentences preview */}
        <div className="flex gap-2 mt-5 max-w-[720px] w-full">
          {[1, 2, 3].map((offset) => {
            const s = sentences[(index + offset) % sentences.length];
            return (
              <div
                key={offset}
                className="flex-1 bg-bg-card border border-bg-subtle rounded-xl px-3 py-2.5 overflow-hidden"
              >
                <p className="text-text-ghost text-[11px] font-serif truncate">{s.en}</p>
                {s.category && (
                  <p className="text-[9px] font-mono mt-1" style={{ color: `${categoryColor(s.category)}80` }}>
                    {s.category}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </main>

      {/* Modals */}
      {showSettings && <SettingsPanel onClose={() => setShowSettings(false)} />}
      {showAI && (
        <AIGeneratorModal
          onClose={() => setShowAI(false)}
          onAdd={(s) => { addSentences(s); setShowAI(false); }}
        />
      )}
    </div>
  );
}
