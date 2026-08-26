// components/SetRowItem.tsx
"use client";

import React, { memo } from "react";
import { Check, Trash2, Calculator } from "lucide-react";
import { SetType, WorkoutSet } from "@/app/workout/new/workoutState";

interface SetRowItemProps {
  exerciseId: string;
  set: WorkoutSet;
  index: number;
  onUpdateSet: (exerciseId: string, setId: string, field: "weight" | "reps" | "rpe" | "type", value: any) => void;
  onToggleComplete: (exerciseId: string, setId: string) => void;
  onRemoveSet: (exerciseId: string, setId: string) => void;
  onOpenPlateCalc: (weight: number) => void;
}

const SET_TYPES: { type: SetType; label: string; short: string; color: string }[] = [
  { type: "normal", label: "Normal", short: "", color: "text-gray-300 bg-surface-300" },
  { type: "warmup", label: "Warmup", short: "W", color: "text-amber-400 bg-amber-400/10 border-amber-400/30" },
  { type: "drop", label: "Drop Set", short: "D", color: "text-blue-400 bg-blue-400/10 border-blue-400/30" },
  { type: "failure", label: "Failure", short: "F", color: "text-rose-400 bg-rose-400/10 border-rose-400/30" },
];

function SetRowItemComponent({
  exerciseId,
  set,
  index,
  onUpdateSet,
  onToggleComplete,
  onRemoveSet,
  onOpenPlateCalc,
}: SetRowItemProps) {
  // Determine badge styling based on set type
  const currentTypeConfig = SET_TYPES.find((t) => t.type === set.type) || SET_TYPES[0];

  const handleNextType = () => {
    const currentIndex = SET_TYPES.findIndex((t) => t.type === set.type);
    const nextIndex = (currentIndex + 1) % SET_TYPES.length;
    onUpdateSet(exerciseId, set.id, "type", SET_TYPES[nextIndex].type);
  };

  const numericWeight = Number(set.weight) || 0;

  return (
    <div
      className={`group relative grid grid-cols-12 items-center gap-2 rounded-xl px-3 py-2.5 transition-all duration-150 ${
        set.completed
          ? "bg-primary/5 border border-primary/20"
          : "bg-surface-200/50 hover:bg-surface-200 border border-transparent"
      }`}
    >
      {/* Set Number & Type Toggle */}
      <div className="col-span-2 sm:col-span-2 flex items-center gap-1.5">
        <button
          type="button"
          onClick={handleNextType}
          title={`Set ${set.setNumber} (${currentTypeConfig.label}) - Click to toggle type`}
          className={`flex h-7 w-7 items-center justify-center rounded-lg border text-xs font-bold transition active:scale-95 ${
            set.type === "normal"
              ? "border-border bg-surface-300 text-gray-300 hover:border-gray-400"
              : currentTypeConfig.color
          }`}
        >
          {set.type === "normal" ? set.setNumber : currentTypeConfig.short}
        </button>
      </div>

      {/* Previous Performance Hint */}
      <div className="hidden sm:block sm:col-span-3 text-xs font-mono text-gray-400 truncate">
        {set.previous || "—"}
      </div>

      {/* Weight Input + Plate Calc shortcut */}
      <div className="col-span-4 sm:col-span-3 flex items-center gap-1">
        <div className="relative w-full">
          <input
            type="number"
            inputMode="decimal"
            placeholder="0"
            value={set.weight}
            onChange={(e) => onUpdateSet(exerciseId, set.id, "weight", e.target.value)}
            onFocus={(e) => e.target.select()}
            className={`w-full rounded-lg border bg-surface-300 px-2 py-1.5 text-center font-mono text-sm font-semibold text-white outline-none transition focus:ring-2 ${
              set.completed ? "border-primary/40 bg-surface-300/80" : "border-border focus:border-primary focus:ring-primary/20"
            }`}
          />
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-500 font-mono">
            lbs
          </span>
        </div>

        {numericWeight > 45 && (
          <button
            type="button"
            onClick={() => onOpenPlateCalc(numericWeight)}
            title="Plate Calculator"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-border bg-surface-300 text-gray-400 hover:border-primary hover:text-primary transition"
          >
            <Calculator className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Reps Input */}
      <div className="col-span-3 sm:col-span-2">
        <div className="relative w-full">
          <input
            type="number"
            inputMode="numeric"
            placeholder="0"
            value={set.reps}
            onChange={(e) => onUpdateSet(exerciseId, set.id, "reps", e.target.value)}
            onFocus={(e) => e.target.select()}
            className={`w-full rounded-lg border bg-surface-300 px-2 py-1.5 text-center font-mono text-sm font-semibold text-white outline-none transition focus:ring-2 ${
              set.completed ? "border-primary/40 bg-surface-300/80" : "border-border focus:border-primary focus:ring-primary/20"
            }`}
          />
          <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-[10px] text-gray-500 font-mono">
            reps
          </span>
        </div>
      </div>

      {/* Action Checkbox & Delete */}
      <div className="col-span-3 sm:col-span-2 flex items-center justify-end gap-1.5">
        {/* Complete Checkbox */}
        <button
          type="button"
          onClick={() => onToggleComplete(exerciseId, set.id)}
          className={`flex h-8 w-8 items-center justify-center rounded-lg transition-all duration-150 active:scale-90 ${
            set.completed
              ? "bg-primary text-black font-black shadow-glow-sm"
              : "border border-border bg-surface-300 text-gray-500 hover:border-primary/60 hover:text-primary"
          }`}
          title={set.completed ? "Completed! Click to undo" : "Mark Set Complete"}
        >
          <Check className={`h-4 w-4 ${set.completed ? "stroke-[3]" : "stroke-[2]"}`} />
        </button>

        {/* Delete Set */}
        <button
          type="button"
          onClick={() => onRemoveSet(exerciseId, set.id)}
          className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-500 hover:bg-rose-500/10 hover:text-rose-400 transition"
          title="Delete Set"
        >
          <Trash2 className="h-3.5 w-3.5" />
        </button>
      </div>
    </div>
  );
}

export const SetRowItem = memo(SetRowItemComponent);
