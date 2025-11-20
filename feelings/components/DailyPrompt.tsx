"use client";

import { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import { PROMPTS, Prompt } from "@/data/prompts";

type PromptResponse = {
  promptId: string;
  response: string;
  savedAt: string;
};

type PromptState = {
  streak: number;
  lastCompletedOn: string | null;
  responses: Record<string, PromptResponse>;
};

const STORAGE_KEY = "feelings-daily-prompt-state";

const initialState: PromptState = {
  streak: 0,
  lastCompletedOn: null,
  responses: {},
};

const formatDate = (date: Date) => date.toISOString().split("T")[0];

const getDayOfYear = (date: Date) => {
  const start = new Date(date.getFullYear(), 0, 0);
  const diff = date.getTime() - start.getTime();
  const oneDay = 1000 * 60 * 60 * 24;
  return Math.floor(diff / oneDay);
};

export default function DailyPrompt() {
  const today = useMemo(() => new Date(), []);
  const todayKey = formatDate(today);
  const [state, setState] = useState<PromptState>(initialState);
  const [draft, setDraft] = useState("");
  const [showHistory, setShowHistory] = useState(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      try {
        const parsed = JSON.parse(stored) as PromptState;
        setState(parsed);
        if (parsed.responses[todayKey]) {
          setDraft(parsed.responses[todayKey].response);
        }
      } catch (error) {
        console.warn("Failed to parse prompt state", error);
      }
    }
  }, [todayKey]);

  const currentPrompt: Prompt = useMemo(() => {
    const dayIndex = getDayOfYear(today);
    return PROMPTS[dayIndex % PROMPTS.length];
  }, [today]);
  const dayIndex = getDayOfYear(today);
  const nextPrompts = useMemo(
    () =>
      Array.from({ length: 3 }).map((_, offset) => PROMPTS[(dayIndex + offset + 1) % PROMPTS.length]),
    [dayIndex]
  );
  const entriesCount = useMemo(() => Object.keys(state.responses).length, [state.responses]);

  const handleSave = () => {
    if (!draft.trim()) return;
    setState((prev) => {
      const alreadyCompleted = prev.responses[todayKey];
      const updatedResponses = {
        ...prev.responses,
        [todayKey]: {
          promptId: currentPrompt.id,
          response: draft.trim(),
          savedAt: new Date().toISOString(),
        },
      };

      let streak = prev.streak;
      if (!alreadyCompleted) {
        if (prev.lastCompletedOn) {
          const lastDate = new Date(prev.lastCompletedOn);
          const diff = (today.getTime() - lastDate.getTime()) / (1000 * 60 * 60 * 24);
          streak = diff <= 1.5 ? prev.streak + 1 : 1;
        } else {
          streak = 1;
        }
      }

      const updatedState: PromptState = {
        responses: updatedResponses,
        streak,
        lastCompletedOn: todayKey,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedState));
      return updatedState;
    });
  };

  const historyEntries = useMemo(() => {
    return Object.entries(state.responses)
      .sort(([a], [b]) => (a > b ? -1 : 1))
      .slice(0, 5);
  }, [state.responses]);

  const completedToday = Boolean(state.responses[todayKey]);

  return (
    <section className="relative overflow-hidden rounded-4xl border border-[var(--accent)]/30 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] p-6 md:p-8 shadow-[0_30px_120px_rgba(244,114,182,0.25)]">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute -top-24 -right-10 w-52 h-52 rounded-full bg-[var(--accent)]/10 blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-72 h-72 rounded-full bg-pink-500/10 blur-[150px]" />
      </div>

      <div className="relative space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--text-light)]">Daily ritual</p>
            <h2 className="text-3xl md:text-4xl font-bold mt-2">Prompt of the Day</h2>
            <p className="text-sm text-[var(--text-light)] mt-1">Write today, protect the streak, revisit tomorrow.</p>
          </div>
          <div className="flex gap-4 text-center">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-light)]">Streak</p>
              <p className="text-4xl font-black text-[var(--accent)]">{state.streak}</p>
              <p className="text-[10px] text-[var(--text-light)]">days lit</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-light)]">Entries</p>
              <p className="text-4xl font-black text-[var(--text)]">{entriesCount}</p>
              <p className="text-[10px] text-[var(--text-light)]">moments saved</p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`rounded-3xl border border-white/10 p-6 md:p-8 bg-gradient-to-br ${currentPrompt.gradient}`}
        >
          <div className="flex flex-wrap items-center gap-3 mb-4 text-white/90 text-xs font-semibold">
            <span className="px-3 py-1 rounded-full bg-white/15 uppercase tracking-[0.35em]">{currentPrompt.vibe}</span>
            <span className="opacity-80">{currentPrompt.tags.join(" • ")}</span>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-2xl font-semibold text-white">{currentPrompt.title}</h3>
              <span className="text-xs uppercase tracking-[0.3em] text-white/70">{today.toLocaleDateString()}</span>
            </div>
            <p className="text-white/80 text-sm">{currentPrompt.description}</p>
          </div>

          <textarea
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            placeholder="Drop your micro-story, confession, or ritual note. It stays on this device until the backend ships."
            className="mt-6 w-full min-h-[150px] rounded-2xl bg-white/15 border border-white/30 p-4 text-white placeholder:text-white/70 focus:outline-none focus:ring-2 focus:ring-white/40"
          />

          <div className="mt-4 flex flex-wrap items-center gap-4">
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={handleSave}
              disabled={!draft.trim()}
              className="px-6 py-3 rounded-full bg-white text-[var(--accent)] font-semibold shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {completedToday ? "Update Entry" : "Save Entry"}
            </motion.button>
            {completedToday && (
              <span className="text-white/80 text-sm">
                Logged for <strong>{today.toLocaleDateString()}</strong>
              </span>
            )}
          </div>
        </motion.div>

        <div className="rounded-3xl border border-white/10 p-5 bg-white/5 backdrop-blur">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <p className="text-sm font-semibold text-[var(--text)]">Coming prompts</p>
            <button
              onClick={() => setShowHistory((prev) => !prev)}
              className="text-xs uppercase tracking-[0.3em] text-[var(--accent)] font-semibold"
            >
              {showHistory ? "Hide archive" : "View archive"}
            </button>
          </div>
          <div className="mt-4 flex flex-wrap gap-3">
            {nextPrompts.map((prompt) => (
              <div
                key={prompt.id}
                className="flex flex-col rounded-2xl border border-white/20 bg-white/5 px-4 py-3 w-full sm:w-auto"
              >
                <span className="text-xs text-[var(--text-light)] uppercase tracking-[0.3em]">{prompt.vibe}</span>
                <span className="text-sm font-semibold text-[var(--text)]">{prompt.title}</span>
              </div>
            ))}
          </div>

          {showHistory && (
            <div className="mt-5 space-y-3">
              {historyEntries.length === 0 && <p className="text-sm text-[var(--text-light)]">No entries yet. Your future self is waiting.</p>}
              {historyEntries.map(([date, entry]) => (
                <div key={date} className="p-4 rounded-2xl bg-white/5 border border-white/10">
                  <p className="text-xs text-[var(--text-light)] mb-1">{new Date(date).toLocaleDateString()}</p>
                  <p className="text-sm font-semibold">{PROMPTS.find((p) => p.id === entry.promptId)?.title}</p>
                  <p className="text-sm text-[var(--text-light)] mt-2">{entry.response}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

