// app/workout/new/page.tsx
"use client";

import React, { useReducer, useEffect, useState, useRef } from "react";
import { Plus, ArrowLeft, Calculator } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import WorkoutHeader from "@/components/WorkoutHeader";
import ExerciseCard from "@/components/ExerciseCard";
import RestTimerHUD from "@/components/RestTimerHUD";
import PlateCalculatorModal from "@/components/PlateCalculatorModal";
import AddExerciseModal from "@/components/AddExerciseModal";
import WorkoutSummaryModal from "@/components/WorkoutSummaryModal";
import {
  workoutReducer,
  initialWorkoutState,
  WorkoutAction,
  saveWorkoutToStorage,
  loadWorkoutFromStorage,
  clearWorkoutStorage,
} from "@/app/workout/new/workoutState";

export default function NewWorkoutPage() {
  const router = useRouter();
  const [state, dispatch] = useReducer(workoutReducer, initialWorkoutState);
  const [isAddExerciseModalOpen, setIsAddExerciseModalOpen] = useState(false);
  const [isPlateCalcModalOpen, setIsPlateCalcModalOpen] = useState(false);
  const [plateCalcWeight, setPlateCalcWeight] = useState<number>(135);
  const [isSummaryModalOpen, setIsSummaryModalOpen] = useState(false);

  // Restore draft from localStorage on mount
  useEffect(() => {
    const savedDraft = loadWorkoutFromStorage();
    if (savedDraft && savedDraft.exercises && savedDraft.exercises.length > 0) {
      dispatch({ type: WorkoutAction.LoadWorkout, payload: { state: savedDraft } });
    }
  }, []);

  // Save draft whenever state changes
  useEffect(() => {
    saveWorkoutToStorage(state);
  }, [state]);

  // Master workout duration ticker (every 1 second)
  useEffect(() => {
    let interval: NodeJS.Timeout | null = null;
    if (state.isTimerRunning) {
      interval = setInterval(() => {
        dispatch({ type: WorkoutAction.TickDuration });
      }, 1000);
    }
    return () => {
      if (interval) clearInterval(interval);
    };
  }, [state.isTimerRunning]);

  // Rest Timer ticker (every 1 second when active)
  useEffect(() => {
    let restInterval: NodeJS.Timeout | null = null;
    if (state.isRestTimerActive && state.restTimerSeconds > 0) {
      restInterval = setInterval(() => {
        dispatch({ type: WorkoutAction.TickRestTimer });
      }, 1000);
    }
    return () => {
      if (restInterval) clearInterval(restInterval);
    };
  }, [state.isRestTimerActive, state.restTimerSeconds]);

  // Handler functions
  const handleAddExercise = (name: string, category?: string) => {
    dispatch({ type: WorkoutAction.AddExercise, payload: { name, category } });
  };

  const handleOpenPlateCalc = (weight: number) => {
    setPlateCalcWeight(weight || 135);
    setIsPlateCalcModalOpen(true);
  };

  const handleFinishWorkout = () => {
    setIsSummaryModalOpen(true);
  };

  const handleCompleteAndClear = () => {
    // Save to workout history in localStorage
    if (typeof window !== "undefined") {
      try {
        const historyRaw = localStorage.getItem("apexlift_workout_history") || "[]";
        const history = JSON.parse(historyRaw);
        history.unshift({
          ...state,
          completedAt: Date.now(),
        });
        localStorage.setItem("apexlift_workout_history", JSON.stringify(history.slice(0, 50)));
      } catch (e) {
        console.error("Failed to append to workout history:", e);
      }
    }
    clearWorkoutStorage();
    setIsSummaryModalOpen(false);
    router.push("/");
  };

  const handleDiscardWorkout = () => {
    if (window.confirm("Are you sure you want to discard this workout? All progress will be cleared.")) {
      clearWorkoutStorage();
      dispatch({ type: WorkoutAction.ResetWorkout });
      router.push("/");
    }
  };

  return (
    <main className="px-4 py-6 sm:px-6">
      {/* Top back breadcrumb */}
      <div className="mb-4 flex items-center justify-between">
        <Link
          href="/"
          className="flex items-center gap-1.5 text-xs font-semibold text-gray-400 hover:text-white transition"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Dashboard</span>
        </Link>

        <button
          onClick={() => {
            setPlateCalcWeight(135);
            setIsPlateCalcModalOpen(true);
          }}
          className="flex items-center gap-1.5 rounded-lg border border-border bg-surface-200 px-3 py-1.5 text-xs font-bold text-gray-300 hover:border-primary/50 hover:text-primary transition"
        >
          <Calculator className="h-3.5 w-3.5" />
          <span>Plate Calc</span>
        </button>
      </div>

      {/* Main Sticky Header */}
      <WorkoutHeader
        title={state.title}
        onTitleChange={(title) => dispatch({ type: WorkoutAction.SetTitle, payload: { title } })}
        durationSeconds={state.durationSeconds}
        isTimerRunning={state.isTimerRunning}
        onToggleTimer={() => dispatch({ type: WorkoutAction.ToggleDurationTimer })}
        exercises={state.exercises}
        onFinish={handleFinishWorkout}
        onDiscard={handleDiscardWorkout}
      />

      {/* Exercise Cards Section */}
      <section className="mt-6 space-y-4">
        {state.exercises.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-3xl border border-dashed border-border bg-surface-200/40 py-16 px-4 text-center">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-surface-300 border border-border text-gray-400">
              <Plus className="h-7 w-7" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-white">No exercises added yet</h3>
            <p className="mt-1 max-w-sm text-xs text-gray-400">
              Get started by adding your first lift from the exercise database or create a custom exercise.
            </p>
            <button
              onClick={() => setIsAddExerciseModalOpen(true)}
              className="mt-5 flex items-center gap-2 rounded-xl bg-primary px-5 py-2.5 text-xs font-bold text-black shadow-glow transition hover:bg-primary-hover active:scale-95"
            >
              <Plus className="h-4 w-4" />
              <span>Add Exercise</span>
            </button>
          </div>
        ) : (
          state.exercises.map((exercise) => (
            <ExerciseCard
              key={exercise.id}
              exercise={exercise}
              dispatch={dispatch}
              onOpenPlateCalc={handleOpenPlateCalc}
            />
          ))
        )}
      </section>

      {/* Bottom Add Exercise Bar */}
      <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
        <button
          onClick={() => setIsAddExerciseModalOpen(true)}
          className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-primary/50 bg-primary/10 px-8 py-3 text-sm font-bold text-primary hover:bg-primary/20 transition active:scale-95 shadow-glow-sm"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Add Exercise</span>
        </button>
      </div>

      {/* Rest Timer Floating HUD */}
      <RestTimerHUD
        secondsRemaining={state.restTimerSeconds}
        targetDuration={state.restTimerTarget}
        isActive={state.isRestTimerActive}
        onAdjustTime={(delta) => dispatch({ type: WorkoutAction.AdjustRestTimer, payload: { deltaSeconds: delta } })}
        onSkip={() => dispatch({ type: WorkoutAction.StopRestTimer })}
      />

      {/* Add Exercise Modal */}
      <AddExerciseModal
        isOpen={isAddExerciseModalOpen}
        onClose={() => setIsAddExerciseModalOpen(false)}
        onAddExercise={handleAddExercise}
      />

      {/* Plate Calculator Modal */}
      <PlateCalculatorModal
        isOpen={isPlateCalcModalOpen}
        onClose={() => setIsPlateCalcModalOpen(false)}
        initialWeight={plateCalcWeight}
      />

      {/* Workout Summary Celebration Modal */}
      <WorkoutSummaryModal
        isOpen={isSummaryModalOpen}
        workout={state}
        onClose={() => setIsSummaryModalOpen(false)}
        onDone={handleCompleteAndClear}
      />
    </main>
  );
}
