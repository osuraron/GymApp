// components/AddExerciseModal.tsx
"use client";

import React, { useState, useMemo } from "react";
import { Search, Plus, X, Dumbbell, Sparkles } from "lucide-react";

interface AddExerciseModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddExercise: (name: string, category?: string) => void;
}

interface ExerciseTemplate {
  name: string;
  category: "Chest" | "Back" | "Legs" | "Shoulders" | "Arms" | "Core";
  equipment: "Barbell" | "Dumbbell" | "Cable" | "Machine" | "Bodyweight";
}

const EXERCISE_DATABASE: ExerciseTemplate[] = [
  // Chest
  { name: "Barbell Bench Press", category: "Chest", equipment: "Barbell" },
  { name: "Incline Dumbbell Press", category: "Chest", equipment: "Dumbbell" },
  { name: "Dips (Chest Focus)", category: "Chest", equipment: "Bodyweight" },
  { name: "Cable Chest Fly", category: "Chest", equipment: "Cable" },
  { name: "Pec Deck Machine", category: "Chest", equipment: "Machine" },
  { name: "Decline Barbell Press", category: "Chest", equipment: "Barbell" },

  // Back
  { name: "Conventional Deadlift", category: "Back", equipment: "Barbell" },
  { name: "Barbell Bent-Over Row", category: "Back", equipment: "Barbell" },
  { name: "Lat Pulldown (Wide Grip)", category: "Back", equipment: "Cable" },
  { name: "Seated Cable Row", category: "Back", equipment: "Cable" },
  { name: "Pull-Ups (Overhand)", category: "Back", equipment: "Bodyweight" },
  { name: "Single-Arm Dumbbell Row", category: "Back", equipment: "Dumbbell" },
  { name: "T-Bar Row", category: "Back", equipment: "Barbell" },

  // Legs
  { name: "Barbell Back Squat", category: "Legs", equipment: "Barbell" },
  { name: "Romanian Deadlift (RDL)", category: "Legs", equipment: "Barbell" },
  { name: "Leg Press (45 Degree)", category: "Legs", equipment: "Machine" },
  { name: "Bulgarian Split Squat", category: "Legs", equipment: "Dumbbell" },
  { name: "Lying Hamstring Leg Curl", category: "Legs", equipment: "Machine" },
  { name: "Leg Extension", category: "Legs", equipment: "Machine" },
  { name: "Standing Calf Raise", category: "Legs", equipment: "Machine" },

  // Shoulders
  { name: "Standing Overhead Press (OHP)", category: "Shoulders", equipment: "Barbell" },
  { name: "Dumbbell Lateral Raise", category: "Shoulders", equipment: "Dumbbell" },
  { name: "Seated Dumbbell Shoulder Press", category: "Shoulders", equipment: "Dumbbell" },
  { name: "Cable Lateral Raise", category: "Shoulders", equipment: "Cable" },
  { name: "Rear Delt Reverse Fly", category: "Shoulders", equipment: "Machine" },
  { name: "Face Pull", category: "Shoulders", equipment: "Cable" },

  // Arms
  { name: "Incline Dumbbell Bicep Curl", category: "Arms", equipment: "Dumbbell" },
  { name: "EZ-Bar Preacher Curl", category: "Arms", equipment: "Barbell" },
  { name: "Hammer Curl", category: "Arms", equipment: "Dumbbell" },
  { name: "Tricep Rope Pushdown", category: "Arms", equipment: "Cable" },
  { name: "Skull Crushers", category: "Arms", equipment: "Barbell" },
  { name: "Overhead Cable Tricep Extension", category: "Arms", equipment: "Cable" },

  // Core
  { name: "Hanging Leg Raise", category: "Core", equipment: "Bodyweight" },
  { name: "Ab Wheel Rollout", category: "Core", equipment: "Bodyweight" },
  { name: "Cable Woodchopper", category: "Core", equipment: "Cable" },
  { name: "Cable Crunch", category: "Core", equipment: "Cable" },
];

const CATEGORIES = ["All", "Chest", "Back", "Legs", "Shoulders", "Arms", "Core"] as const;

export default function AddExerciseModal({
  isOpen,
  onClose,
  onAddExercise,
}: AddExerciseModalProps) {
  const [search, setSearch] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [customName, setCustomName] = useState("");
  const [customCategory, setCustomCategory] = useState<string>("Chest");

  const filteredExercises = useMemo(() => {
    return EXERCISE_DATABASE.filter((ex) => {
      const matchesSearch = ex.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === "All" || ex.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [search, selectedCategory]);

  if (!isOpen) return null;

  const handleSelect = (name: string, category: string) => {
    onAddExercise(name, category);
    onClose();
  };

  const handleCreateCustom = () => {
    if (customName.trim()) {
      onAddExercise(customName.trim(), customCategory);
      setCustomName("");
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-surface-100 p-5 sm:p-6 shadow-2xl z-10 max-h-[88vh] flex flex-col animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-3">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
              <Dumbbell className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Add Exercise</h2>
              <p className="text-xs text-gray-400">Search database or create custom movement</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-surface-200 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="relative mt-4">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search exercises (e.g., Bench Press, Squat)..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            autoFocus
            className="w-full rounded-xl border border-border bg-surface-300 pl-10 pr-4 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition"
          />
        </div>

        {/* Category Pills */}
        <div className="mt-3 flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`rounded-lg px-3 py-1 text-xs font-semibold whitespace-nowrap transition active:scale-95 ${
                selectedCategory === cat
                  ? "bg-primary text-black font-bold shadow-glow-sm"
                  : "bg-surface-200 text-gray-400 hover:text-white border border-border-subtle"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Exercise List */}
        <div className="mt-4 flex-1 overflow-y-auto space-y-1.5 pr-1 min-h-[220px] max-h-[320px]">
          {filteredExercises.length > 0 ? (
            filteredExercises.map((ex) => (
              <button
                key={ex.name}
                onClick={() => handleSelect(ex.name, ex.category)}
                className="group flex w-full items-center justify-between rounded-xl bg-surface-200/60 p-3 text-left border border-border-subtle hover:border-primary/50 hover:bg-surface-200 transition"
              >
                <div>
                  <div className="text-sm font-bold text-gray-200 group-hover:text-primary transition-colors">
                    {ex.name}
                  </div>
                  <div className="flex items-center gap-2 mt-0.5">
                    <span className="text-[11px] text-gray-400 font-mono">{ex.category}</span>
                    <span className="text-[11px] text-gray-600">•</span>
                    <span className="text-[11px] text-gray-400">{ex.equipment}</span>
                  </div>
                </div>
                <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-surface-300 border border-border group-hover:border-primary group-hover:text-primary transition">
                  <Plus className="h-4 w-4" />
                </div>
              </button>
            ))
          ) : (
            <div className="flex flex-col items-center justify-center py-8 text-center">
              <p className="text-sm text-gray-400">No exercise found matching &quot;{search}&quot;</p>
            </div>
          )}
        </div>

        {/* Create Custom Exercise Bar */}
        <div className="mt-4 pt-3 border-t border-border-subtle">
          <div className="flex items-center gap-2">
            <input
              type="text"
              placeholder="Or create custom exercise..."
              value={customName}
              onChange={(e) => setCustomName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleCreateCustom()}
              className="flex-1 rounded-xl border border-border bg-surface-300 px-3 py-2 text-xs text-white placeholder-gray-500 outline-none focus:border-primary"
            />
            <select
              value={customCategory}
              onChange={(e) => setCustomCategory(e.target.value)}
              className="rounded-xl border border-border bg-surface-300 px-2 py-2 text-xs text-gray-300 outline-none"
            >
              {CATEGORIES.filter((c) => c !== "All").map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
            <button
              onClick={handleCreateCustom}
              disabled={!customName.trim()}
              className="flex items-center gap-1 rounded-xl bg-primary px-3 py-2 text-xs font-bold text-black disabled:opacity-40 hover:bg-primary-hover active:scale-95 transition"
            >
              <Sparkles className="h-3.5 w-3.5" />
              <span>Add</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
