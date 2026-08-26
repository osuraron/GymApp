// app/page.tsx
"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  Dumbbell,
  Plus,
  Flame,
  Calendar,
  Clock,
  TrendingUp,
  Zap,
  ChevronRight,
  Trophy,
  History,
  Smartphone,
} from "lucide-react";
import { calculateWorkoutCalories } from "@/app/workout/new/workoutState";

const QUICK_ROUTINES = [
  {
    name: "Push Day (Chest, Shoulders, Triceps)",
    split: "Push",
    exercises: ["Barbell Bench Press", "Incline Dumbbell Press", "Dumbbell Lateral Raise", "Tricep Pushdown"],
    color: "from-blue-600/20 to-cyan-500/10 border-blue-500/30 text-blue-400",
  },
  {
    name: "Pull Day (Back & Biceps)",
    split: "Pull",
    exercises: ["Conventional Deadlift", "Lat Pulldown", "Seated Cable Row", "Incline Bicep Curl"],
    color: "from-amber-600/20 to-orange-500/10 border-amber-500/30 text-amber-400",
  },
  {
    name: "Leg Day (Quads, Hamstrings & Calves)",
    split: "Legs",
    exercises: ["Barbell Back Squat", "Romanian Deadlift", "Leg Extension", "Standing Calf Raise"],
    color: "from-emerald-600/20 to-teal-500/10 border-emerald-500/30 text-emerald-400",
  },
  {
    name: "Upper Body Hypertrophy",
    split: "Upper",
    exercises: ["Standing Overhead Press", "Barbell Bent-Over Row", "Dips", "Face Pulls"],
    color: "from-purple-600/20 to-pink-500/10 border-purple-500/30 text-purple-400",
  },
];

export default function DashboardPage() {
  const [history, setHistory] = useState<any[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      try {
        const raw = localStorage.getItem("apexlift_workout_history");
        if (raw) {
          setHistory(JSON.parse(raw));
        }
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  // Compute lifetime stats
  const totalWorkouts = history.length;
  let totalTonnage = 0;
  let totalCaloriesBurned = 0;

  history.forEach((w) => {
    let workoutVol = 0;
    w.exercises?.forEach((ex: any) => {
      ex.sets?.forEach((s: any) => {
        if (s.completed) {
          workoutVol += (Number(s.weight) || 0) * (Number(s.reps) || 0);
        }
      });
    });
    totalTonnage += workoutVol;
    const { totalCalories } = calculateWorkoutCalories(w.durationSeconds || 0, w.exercises || []);
    totalCaloriesBurned += totalCalories;
  });

  return (
    <main className="px-4 py-8 sm:px-6 space-y-8">
      {/* Hero Welcome Card */}
      <section className="relative overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-surface-100 via-surface-200 to-surface-300 p-6 sm:p-8 shadow-2xl">
        <div className="absolute top-0 right-0 -mr-16 -mt-16 h-64 w-64 rounded-full bg-primary/10 blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-3 py-1 text-xs font-bold text-primary mb-3">
              <Zap className="h-3.5 w-3.5 fill-primary" />
              <span>Ready for Action</span>
            </div>
            <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-white">
              Log Your Next <span className="text-primary">PR</span>
            </h1>
            <p className="mt-1 text-sm text-gray-300 max-w-md">
              High-precision strength tracking with live calorie burn, plate math visualizer, smart rest intervals, and mobile support.
            </p>
          </div>

          <Link
            href="/workout/new"
            className="flex items-center gap-2 rounded-2xl bg-primary px-7 py-4 text-sm font-black uppercase tracking-wider text-black shadow-glow transition hover:bg-primary-hover active:scale-95 shrink-0"
          >
            <Plus className="h-5 w-5 stroke-[3]" />
            <span>Start Empty Workout</span>
          </Link>
        </div>
      </section>

      {/* Quick Lifetime Stats (4 Cards) */}
      <section className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        <div className="rounded-2xl border border-border bg-surface-100 p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Workouts
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-200 text-primary">
              <Dumbbell className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 font-mono text-xl sm:text-2xl font-black text-white">
            {totalWorkouts} <span className="text-xs font-normal text-gray-400">sessions</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface-100 p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Calories Burned
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent-rose/10 text-accent-rose">
              <Flame className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 font-mono text-xl sm:text-2xl font-black text-accent-rose">
            {totalCaloriesBurned.toLocaleString()}{" "}
            <span className="text-xs font-normal text-gray-400">kcal</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface-100 p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Volume Lifted
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-200 text-accent-ember">
              <Zap className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 font-mono text-xl sm:text-2xl font-black text-white">
            {totalTonnage.toLocaleString()}{" "}
            <span className="text-xs font-normal text-gray-400">lbs</span>
          </div>
        </div>

        <div className="rounded-2xl border border-border bg-surface-100 p-4 shadow-lg">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono">
              Training Status
            </span>
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-200 text-accent-cyan">
              <TrendingUp className="h-3.5 w-3.5" />
            </div>
          </div>
          <div className="mt-2 font-mono text-xl sm:text-2xl font-black text-white">
            {totalWorkouts > 0 ? "Active" : "Ready"}{" "}
            <span className="text-xs font-normal text-gray-400">streak</span>
          </div>
        </div>
      </section>

      {/* Routine Templates */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-bold text-white tracking-tight">Quick Routine Starters</h2>
            <p className="text-xs text-gray-400">Pick a pre-configured template to jump straight in</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {QUICK_ROUTINES.map((routine) => (
            <Link
              key={routine.name}
              href="/workout/new"
              className={`group flex flex-col justify-between rounded-2xl border bg-gradient-to-br p-5 shadow-lg transition-all hover:scale-[1.01] hover:border-primary/50 ${routine.color}`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="rounded-md bg-surface-300/80 px-2 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest text-white border border-border-subtle">
                    {routine.split}
                  </span>
                  <ChevronRight className="h-4 w-4 text-gray-400 group-hover:text-primary group-hover:translate-x-1 transition" />
                </div>
                <h3 className="mt-2.5 text-base font-bold text-white group-hover:text-primary transition-colors">
                  {routine.name}
                </h3>
                <p className="mt-1 text-xs text-gray-400 line-clamp-1">
                  {routine.exercises.join(" • ")}
                </p>
              </div>

              <div className="mt-4 pt-3 border-t border-border-subtle/40 flex items-center justify-between text-xs font-semibold text-gray-300">
                <span>{routine.exercises.length} Exercises</span>
                <span className="text-primary font-bold">Start →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Workout History Section */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <History className="h-5 w-5 text-gray-400" />
            <h2 className="text-lg font-bold text-white tracking-tight">Recent Sessions</h2>
          </div>
          {history.length > 0 && (
            <span className="text-xs font-mono text-gray-400">{history.length} logged</span>
          )}
        </div>

        {history.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-surface-100/50 p-8 text-center">
            <Trophy className="mx-auto h-8 w-8 text-gray-500" />
            <p className="mt-2 text-sm font-semibold text-gray-300">No workout history yet</p>
            <p className="mt-1 text-xs text-gray-500">
              Completed workouts will automatically appear here with full calories, volume, and exercise stats.
            </p>
          </div>
        ) : (
          <div className="space-y-3">
            {history.slice(0, 5).map((w, idx) => {
              const minutes = Math.max(1, Math.round((w.durationSeconds || 0) / 60));
              let vol = 0;
              let setCt = 0;
              w.exercises?.forEach((ex: any) => {
                ex.sets?.forEach((s: any) => {
                  if (s.completed) {
                    setCt++;
                    vol += (Number(s.weight) || 0) * (Number(s.reps) || 0);
                  }
                });
              });
              const { totalCalories } = calculateWorkoutCalories(w.durationSeconds || 0, w.exercises || []);

              return (
                <div
                  key={idx}
                  className="rounded-2xl border border-border bg-surface-100 p-4 transition hover:border-border-strong"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="text-sm font-bold text-white">{w.title}</h4>
                      <div className="flex items-center gap-3 mt-1 text-xs font-mono text-gray-400">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" /> {minutes}m
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1 text-accent-rose">
                          <Flame className="h-3 w-3" /> {totalCalories} kcal
                        </span>
                        <span>•</span>
                        <span className="flex items-center gap-1">
                          <Zap className="h-3 w-3 text-accent-ember" /> {vol.toLocaleString()} lbs
                        </span>
                        <span>•</span>
                        <span>{setCt} sets</span>
                      </div>
                    </div>
                    <span className="text-xs text-gray-500 font-mono">
                      {w.completedAt ? new Date(w.completedAt).toLocaleDateString() : "Recent"}
                    </span>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
