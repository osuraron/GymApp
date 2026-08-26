// components/WorkoutSummaryModal.tsx
"use client";

import React, { useEffect, useState } from "react";
import confetti from "canvas-confetti";
import { Trophy, Flame, Timer, CheckCircle2, Copy, Check, ArrowRight, Zap } from "lucide-react";
import { WorkoutState, calculateWorkoutCalories } from "@/app/workout/new/workoutState";

interface WorkoutSummaryModalProps {
  isOpen: boolean;
  workout: WorkoutState;
  onClose: () => void;
  onDone: () => void;
}

export default function WorkoutSummaryModal({
  isOpen,
  workout,
  onClose,
  onDone,
}: WorkoutSummaryModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      // Fire vibrant confetti celebratory burst
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors: ["#CCFF00", "#00F0FF", "#FF5500", "#FF2E63", "#FFFFFF"],
      });
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Calculate totals
  const totalMinutes = Math.max(1, Math.round(workout.durationSeconds / 60));
  let totalSets = 0;
  let completedSets = 0;
  let totalVolumeLbs = 0;

  workout.exercises.forEach((ex) => {
    ex.sets.forEach((s) => {
      totalSets++;
      if (s.completed) {
        completedSets++;
        totalVolumeLbs += (Number(s.weight) || 0) * (Number(s.reps) || 0);
      }
    });
  });

  const { totalCalories } = calculateWorkoutCalories(workout.durationSeconds, workout.exercises);

  const generateShareText = () => {
    let text = `⚡ Workout Completed: ${workout.title}\n`;
    text += `⏱️ ${totalMinutes} mins | 🔥 ${totalCalories} kcal | 🏋️ ${totalVolumeLbs.toLocaleString()} lbs | Sets: ${completedSets}/${totalSets}\n\n`;
    workout.exercises.forEach((ex) => {
      text += `• ${ex.name}:\n`;
      ex.sets.forEach((s) => {
        if (s.completed) {
          text += `  - ${s.weight} lbs × ${s.reps} reps\n`;
        }
      });
    });
    text += `\nLogged with Apex Lift`;
    return text;
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(generateShareText());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/85 backdrop-blur-md" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg rounded-3xl border border-primary/30 bg-surface-100 p-6 sm:p-8 shadow-2xl z-10 animate-scale-in text-center">
        {/* Trophy Glow Badge */}
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-primary text-black shadow-glow">
          <Trophy className="h-8 w-8 stroke-[2.5]" />
        </div>

        <h2 className="mt-4 text-2xl font-black tracking-tight text-white sm:text-3xl">
          Workout Crushed!
        </h2>
        <p className="mt-1 text-sm font-semibold text-primary font-mono">{workout.title}</p>

        {/* Big Metrics Grid (4 items) */}
        <div className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          <div className="rounded-2xl border border-border bg-surface-200 p-3">
            <Timer className="mx-auto h-4 w-4 text-gray-400" />
            <div className="mt-1.5 font-mono text-lg font-bold text-white">{totalMinutes}</div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Minutes
            </div>
          </div>

          <div className="rounded-2xl border border-accent-rose/30 bg-surface-200 p-3">
            <Flame className="mx-auto h-4 w-4 text-accent-rose animate-pulse" />
            <div className="mt-1.5 font-mono text-lg font-bold text-accent-rose">{totalCalories}</div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Calories (kcal)
            </div>
          </div>

          <div className="rounded-2xl border border-accent-ember/30 bg-surface-200 p-3">
            <Zap className="mx-auto h-4 w-4 text-accent-ember" />
            <div className="mt-1.5 font-mono text-lg font-bold text-white">
              {totalVolumeLbs.toLocaleString()}
            </div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Lbs Volume
            </div>
          </div>

          <div className="rounded-2xl border border-accent-cyan/30 bg-surface-200 p-3">
            <CheckCircle2 className="mx-auto h-4 w-4 text-accent-cyan" />
            <div className="mt-1.5 font-mono text-lg font-bold text-white">
              {completedSets}
            </div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Sets Done
            </div>
          </div>
        </div>

        {/* Completed Exercises Breakdown */}
        <div className="mt-6 max-h-48 overflow-y-auto rounded-2xl border border-border-subtle bg-surface-300/80 p-4 text-left space-y-3">
          <span className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono">
            Exercise Summary
          </span>
          {workout.exercises.map((ex) => {
            const finishedSets = ex.sets.filter((s) => s.completed);
            return (
              <div key={ex.id} className="border-b border-border-subtle/50 pb-2 last:border-0 last:pb-0">
                <div className="flex items-center justify-between text-xs font-bold text-gray-200">
                  <span>{ex.name}</span>
                  <span className="font-mono text-primary">{finishedSets.length} sets</span>
                </div>
                <div className="mt-1 flex flex-wrap gap-1.5">
                  {finishedSets.map((s) => (
                    <span
                      key={s.id}
                      className="rounded-md bg-surface-200 px-2 py-0.5 font-mono text-[11px] text-gray-300 border border-border"
                    >
                      {s.weight}lbs × {s.reps}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
          <button
            onClick={handleCopy}
            className="flex w-full sm:flex-1 items-center justify-center gap-2 rounded-xl border border-border bg-surface-200 py-3 text-xs font-bold text-gray-200 hover:border-gray-400 hover:bg-surface-50 transition active:scale-95"
          >
            {copied ? <Check className="h-4 w-4 text-primary" /> : <Copy className="h-4 w-4" />}
            <span>{copied ? "Copied Summary!" : "Copy Summary"}</span>
          </button>

          <button
            onClick={onDone}
            className="flex w-full sm:flex-1 items-center justify-center gap-2 rounded-xl bg-primary py-3 text-xs font-black uppercase tracking-wider text-black shadow-glow transition hover:bg-primary-hover active:scale-95"
          >
            <span>Finish & Save</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
