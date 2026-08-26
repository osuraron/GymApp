// components/ExerciseCard.tsx
"use client";

import React, { useState } from "react";
import { Plus, MoreVertical, Trash2, StickyNote, Dumbbell } from "lucide-react";
import { Exercise, WorkoutAction } from "@/app/workout/new/workoutState";
import { SetRowItem } from "./SetRowItem";

interface ExerciseCardProps {
  exercise: Exercise;
  dispatch: React.Dispatch<any>;
  onOpenPlateCalc: (weight: number) => void;
}

export default function ExerciseCard({ exercise, dispatch, onOpenPlateCalc }: ExerciseCardProps) {
  const [showNotes, setShowNotes] = useState(Boolean(exercise.notes));
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const handleAddSet = () => {
    dispatch({
      type: WorkoutAction.AddSet,
      payload: { exerciseId: exercise.id },
    });
  };

  const handleRemoveSet = (exerciseId: string, setId: string) => {
    dispatch({
      type: WorkoutAction.RemoveSet,
      payload: { exerciseId, setId },
    });
  };

  const handleUpdateSet = (
    exerciseId: string,
    setId: string,
    field: "weight" | "reps" | "rpe" | "type",
    value: any
  ) => {
    dispatch({
      type: WorkoutAction.UpdateSet,
      payload: { exerciseId, setId, field, value },
    });
  };

  const handleToggleComplete = (exerciseId: string, setId: string) => {
    dispatch({
      type: WorkoutAction.ToggleSetComplete,
      payload: { exerciseId, setId },
    });
  };

  const handleRemoveExercise = () => {
    dispatch({
      type: WorkoutAction.RemoveExercise,
      payload: { exerciseId: exercise.id },
    });
  };

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    dispatch({
      type: WorkoutAction.UpdateExerciseNotes,
      payload: { exerciseId: exercise.id, notes: e.target.value },
    });
  };

  return (
    <div className="rounded-2xl border border-border bg-surface-100 p-4 sm:p-5 shadow-lg transition-all duration-200 hover:border-border-strong">
      {/* Exercise Card Header */}
      <div className="flex items-center justify-between pb-3 border-b border-border-subtle">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-surface-200 border border-border text-primary font-bold">
            <Dumbbell className="h-5 w-5" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-base sm:text-lg font-bold text-white tracking-tight">
                {exercise.name}
              </h2>
              {exercise.category && (
                <span className="rounded-md bg-surface-300 px-2 py-0.5 text-[11px] font-semibold text-gray-400 border border-border-subtle">
                  {exercise.category}
                </span>
              )}
            </div>
            <span className="text-xs text-gray-400 font-mono">
              {exercise.sets.length} {exercise.sets.length === 1 ? "set" : "sets"} logged
            </span>
          </div>
        </div>

        {/* Header Actions Menu */}
        <div className="relative flex items-center gap-1">
          <button
            type="button"
            onClick={() => setShowNotes(!showNotes)}
            className={`flex h-8 w-8 items-center justify-center rounded-lg transition ${
              showNotes || exercise.notes
                ? "bg-primary/10 text-primary border border-primary/20"
                : "text-gray-400 hover:bg-surface-200 hover:text-white"
            }`}
            title="Exercise Notes"
          >
            <StickyNote className="h-4 w-4" />
          </button>

          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-surface-200 hover:text-white transition"
          >
            <MoreVertical className="h-4 w-4" />
          </button>

          {/* Context Dropdown Menu */}
          {isMenuOpen && (
            <>
              <div
                className="fixed inset-0 z-20"
                onClick={() => setIsMenuOpen(false)}
              />
              <div className="absolute right-0 top-10 z-30 w-44 rounded-xl border border-border bg-surface-300 p-1.5 shadow-2xl">
                <button
                  type="button"
                  onClick={() => {
                    setIsMenuOpen(false);
                    handleRemoveExercise();
                  }}
                  className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 transition"
                >
                  <Trash2 className="h-4 w-4" />
                  Remove Exercise
                </button>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Notes Field (Collapsible) */}
      {showNotes && (
        <div className="mt-3">
          <textarea
            placeholder="Add notes, cues, seat height, or form tips..."
            value={exercise.notes || ""}
            onChange={handleNotesChange}
            rows={2}
            className="w-full rounded-xl border border-border bg-surface-200 p-2.5 text-xs text-gray-200 placeholder-gray-500 outline-none focus:border-primary/40 focus:ring-1 focus:ring-primary/20 transition resize-none"
          />
        </div>
      )}

      {/* Sets Column Headers */}
      <div className="mt-4 grid grid-cols-12 gap-2 px-3 pb-1 text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono">
        <div className="col-span-2 sm:col-span-2">Set</div>
        <div className="hidden sm:block sm:col-span-3">Previous</div>
        <div className="col-span-4 sm:col-span-3 text-center">Weight</div>
        <div className="col-span-3 sm:col-span-2 text-center">Reps</div>
        <div className="col-span-3 sm:col-span-2 text-right pr-2">Done</div>
      </div>

      {/* Sets List */}
      <div className="space-y-1.5 mt-1">
        {exercise.sets.map((set, index) => (
          <SetRowItem
            key={set.id}
            exerciseId={exercise.id}
            set={set}
            index={index}
            onUpdateSet={handleUpdateSet}
            onToggleComplete={handleToggleComplete}
            onRemoveSet={handleRemoveSet}
            onOpenPlateCalc={onOpenPlateCalc}
          />
        ))}
      </div>

      {/* Add Set Button */}
      <div className="mt-3.5 pt-2 border-t border-border-subtle/60 flex items-center justify-between">
        <button
          type="button"
          onClick={handleAddSet}
          className="flex items-center gap-1.5 rounded-xl border border-border bg-surface-200/80 px-4 py-2 text-xs font-bold text-gray-200 hover:border-primary/50 hover:bg-surface-200 hover:text-primary active:scale-95 transition-all"
        >
          <Plus className="h-3.5 w-3.5" />
          <span>Add Set</span>
        </button>

        <span className="text-[11px] text-gray-500 font-mono">
          Tip: Tap set badge to change type (W/D/F)
        </span>
      </div>
    </div>
  );
}
