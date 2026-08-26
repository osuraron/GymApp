// components/WorkoutHeader.tsx
"use client";

import React, { useState } from "react";
import { Timer, Play, Pause, Flame, CheckCircle2, Edit3, Check, RotateCcw, Zap } from "lucide-react";
import { Exercise, calculateWorkoutCalories } from "@/app/workout/new/workoutState";

interface WorkoutHeaderProps {
  title: string;
  onTitleChange: (title: string) => void;
  durationSeconds: number;
  isTimerRunning: boolean;
  onToggleTimer: () => void;
  exercises: Exercise[];
  onFinish: () => void;
  onDiscard: () => void;
}

export default function WorkoutHeader({
  title,
  onTitleChange,
  durationSeconds,
  isTimerRunning,
  onToggleTimer,
  exercises,
  onFinish,
  onDiscard,
}: WorkoutHeaderProps) {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [tempTitle, setTempTitle] = useState(title);

  // Format seconds to mm:ss or hh:mm:ss
  const formatTime = (secs: number) => {
    const hours = Math.floor(secs / 3600);
    const minutes = Math.floor((secs % 3600) / 60);
    const seconds = secs % 60;
    if (hours > 0) {
      return `${hours}:${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
    }
    return `${minutes.toString().padStart(2, "0")}:${seconds.toString().padStart(2, "0")}`;
  };

  // Calculate live workout metrics
  let totalSets = 0;
  let completedSets = 0;
  let totalVolumeLbs = 0;

  exercises.forEach((ex) => {
    ex.sets.forEach((s) => {
      totalSets++;
      if (s.completed) {
        completedSets++;
        const weight = Number(s.weight) || 0;
        const reps = Number(s.reps) || 0;
        totalVolumeLbs += weight * reps;
      }
    });
  });

  // Calculate dynamic calories burned
  const { totalCalories } = calculateWorkoutCalories(durationSeconds, exercises);

  const handleSaveTitle = () => {
    if (tempTitle.trim()) {
      onTitleChange(tempTitle.trim());
    } else {
      setTempTitle(title);
    }
    setIsEditingTitle(false);
  };

  return (
    <header className="rounded-2xl border border-border-subtle bg-surface-100/90 p-5 backdrop-blur shadow-xl transition-all">
      {/* Top row: Title and Actions */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        {/* Title Editing */}
        <div className="flex items-center gap-2 flex-1 min-w-[200px]">
          {isEditingTitle ? (
            <div className="flex items-center gap-2 w-full max-w-md">
              <input
                type="text"
                value={tempTitle}
                onChange={(e) => setTempTitle(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSaveTitle()}
                autoFocus
                className="w-full rounded-lg border border-primary/50 bg-surface-300 px-3 py-1.5 text-lg font-bold text-white outline-none ring-2 ring-primary/20"
              />
              <button
                onClick={handleSaveTitle}
                className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-black transition hover:bg-primary-hover active:scale-95"
                title="Save Title"
              >
                <Check className="h-4 w-4 stroke-[3]" />
              </button>
            </div>
          ) : (
            <div
              onClick={() => {
                setTempTitle(title);
                setIsEditingTitle(true);
              }}
              className="group flex items-center gap-2.5 cursor-pointer rounded-lg px-2 py-1 -ml-2 transition hover:bg-surface-200"
            >
              <h1 className="text-xl sm:text-2xl font-black tracking-tight text-white group-hover:text-primary transition-colors">
                {title}
              </h1>
              <Edit3 className="h-4 w-4 text-gray-500 opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
          )}
        </div>

        {/* Finish & Discard Buttons */}
        <div className="flex items-center gap-2.5">
          <button
            onClick={onDiscard}
            className="flex items-center gap-1.5 rounded-lg border border-border px-3 py-2 text-xs font-semibold text-gray-400 transition hover:border-accent-rose hover:bg-accent-rose/10 hover:text-accent-rose active:scale-95"
            title="Discard Workout"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Discard</span>
          </button>

          <button
            onClick={onFinish}
            className="flex items-center gap-2 rounded-lg bg-primary px-5 py-2 text-sm font-black uppercase tracking-wider text-black shadow-glow transition hover:bg-primary-hover active:scale-95"
          >
            <CheckCircle2 className="h-4 w-4 stroke-[2.5]" />
            <span>Finish</span>
          </button>
        </div>
      </div>

      {/* Metric Cards Row (4 Responsive Columns with Calories) */}
      <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-2.5 border-t border-border-subtle/80 pt-4">
        {/* Workout Timer */}
        <div className="flex items-center gap-2.5 rounded-xl bg-surface-200/80 p-3 border border-border-subtle">
          <button
            onClick={onToggleTimer}
            className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg transition ${
              isTimerRunning
                ? "bg-primary/10 text-primary border border-primary/30"
                : "bg-surface-300 text-gray-400 border border-border"
            }`}
            title={isTimerRunning ? "Pause Timer" : "Resume Timer"}
          >
            {isTimerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5 ml-0.5" />}
          </button>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Duration
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-white">
              {formatTime(durationSeconds)}
            </span>
          </div>
        </div>

        {/* Real-time Calories Burned */}
        <div className="flex items-center gap-2.5 rounded-xl bg-surface-200/80 p-3 border border-border-subtle">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-rose/10 text-accent-rose border border-accent-rose/30 shadow-sm">
            <Flame className="h-4 w-4 animate-pulse" />
          </div>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Calories
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-accent-rose">
              {totalCalories} <span className="text-[10px] font-normal text-gray-400">kcal</span>
            </span>
          </div>
        </div>

        {/* Total Volume */}
        <div className="flex items-center gap-2.5 rounded-xl bg-surface-200/80 p-3 border border-border-subtle">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-ember/10 text-accent-ember border border-accent-ember/30">
            <Zap className="h-4 w-4" />
          </div>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Volume
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-white">
              {totalVolumeLbs.toLocaleString()} <span className="text-[10px] font-normal text-gray-400">lbs</span>
            </span>
          </div>
        </div>

        {/* Sets Completed */}
        <div className="flex items-center gap-2.5 rounded-xl bg-surface-200/80 p-3 border border-border-subtle">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/30">
            <CheckCircle2 className="h-4 w-4" />
          </div>
          <div>
            <span className="block text-[10px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Sets Done
            </span>
            <span className="font-mono text-sm sm:text-base font-bold text-white">
              {completedSets} <span className="text-[10px] font-normal text-gray-400">/ {totalSets}</span>
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
