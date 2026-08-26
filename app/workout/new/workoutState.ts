// app/workout/new/workoutState.ts

export type SetType = "warmup" | "normal" | "drop" | "failure";

export interface WorkoutSet {
  id: string;
  setNumber: number;
  type: SetType;
  weight: number | string;
  reps: number | string;
  rpe?: number | string;
  completed: boolean;
  previous?: string;
}

export interface Exercise {
  id: string;
  name: string;
  category?: string;
  notes?: string;
  sets: WorkoutSet[];
}

export interface WorkoutState {
  id: string;
  title: string;
  startTime: number;
  durationSeconds: number;
  isTimerRunning: boolean;
  notes: string;
  exercises: Exercise[];
  restTimerSeconds: number;
  restTimerTarget: number;
  isRestTimerActive: boolean;
  isRestTimerModalOpen: boolean;
}

export enum WorkoutAction {
  SetTitle = "SET_TITLE",
  SetNotes = "SET_NOTES",
  AddExercise = "ADD_EXERCISE",
  RemoveExercise = "REMOVE_EXERCISE",
  UpdateExerciseNotes = "UPDATE_EXERCISE_NOTES",
  AddSet = "ADD_SET",
  RemoveSet = "REMOVE_SET",
  UpdateSet = "UPDATE_SET",
  ToggleSetComplete = "TOGGLE_SET_COMPLETE",
  TickDuration = "TICK_DURATION",
  ToggleDurationTimer = "TOGGLE_DURATION_TIMER",
  StartRestTimer = "START_REST_TIMER",
  StopRestTimer = "STOP_REST_TIMER",
  TickRestTimer = "TICK_REST_TIMER",
  AdjustRestTimer = "ADJUST_REST_TIMER",
  ToggleRestTimerModal = "TOGGLE_REST_TIMER_MODAL",
  ResetWorkout = "RESET_WORKOUT",
  LoadWorkout = "LOAD_WORKOUT",
}

export type Action =
  | { type: WorkoutAction.SetTitle; payload: { title: string } }
  | { type: WorkoutAction.SetNotes; payload: { notes: string } }
  | { type: WorkoutAction.AddExercise; payload: { name: string; category?: string } }
  | { type: WorkoutAction.RemoveExercise; payload: { exerciseId: string } }
  | { type: WorkoutAction.UpdateExerciseNotes; payload: { exerciseId: string; notes: string } }
  | { type: WorkoutAction.AddSet; payload: { exerciseId: string; type?: SetType } }
  | { type: WorkoutAction.RemoveSet; payload: { exerciseId: string; setId: string } }
  | {
      type: WorkoutAction.UpdateSet;
      payload: {
        exerciseId: string;
        setId: string;
        field: "weight" | "reps" | "rpe" | "type";
        value: any;
      };
    }
  | { type: WorkoutAction.ToggleSetComplete; payload: { exerciseId: string; setId: string } }
  | { type: WorkoutAction.TickDuration }
  | { type: WorkoutAction.ToggleDurationTimer }
  | { type: WorkoutAction.StartRestTimer; payload?: { seconds?: number } }
  | { type: WorkoutAction.StopRestTimer }
  | { type: WorkoutAction.TickRestTimer }
  | { type: WorkoutAction.AdjustRestTimer; payload: { deltaSeconds: number } }
  | { type: WorkoutAction.ToggleRestTimerModal; payload?: { open?: boolean } }
  | { type: WorkoutAction.ResetWorkout }
  | { type: WorkoutAction.LoadWorkout; payload: { state: WorkoutState } };

const DEFAULT_REST_DURATION = 90; // 90 seconds default

export const initialWorkoutState: WorkoutState = {
  id: "draft-current",
  title: "Evening Strength Session",
  startTime: Date.now(),
  durationSeconds: 0,
  isTimerRunning: true,
  notes: "",
  restTimerSeconds: 0,
  restTimerTarget: DEFAULT_REST_DURATION,
  isRestTimerActive: false,
  isRestTimerModalOpen: false,
  exercises: [
    {
      id: "ex-1",
      name: "Barbell Bench Press",
      category: "Chest",
      notes: "Focus on controlled eccentric and solid leg drive",
      sets: [
        { id: "set-1-1", setNumber: 1, type: "warmup", weight: 135, reps: 10, rpe: 6, completed: false, previous: "135 lbs × 10" },
        { id: "set-1-2", setNumber: 2, type: "normal", weight: 185, reps: 8, rpe: 7.5, completed: false, previous: "185 lbs × 8" },
        { id: "set-1-3", setNumber: 3, type: "normal", weight: 205, reps: 6, rpe: 8.5, completed: false, previous: "205 lbs × 6" },
      ],
    },
    {
      id: "ex-2",
      name: "Incline Dumbbell Press",
      category: "Chest",
      sets: [
        { id: "set-2-1", setNumber: 1, type: "normal", weight: 70, reps: 10, rpe: 8, completed: false, previous: "65 lbs × 10" },
        { id: "set-2-2", setNumber: 2, type: "normal", weight: 70, reps: 8, rpe: 8.5, completed: false, previous: "70 lbs × 8" },
      ],
    },
  ],
};

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 7)}`;
}

export function workoutReducer(state: WorkoutState, action: Action): WorkoutState {
  switch (action.type) {
    case WorkoutAction.SetTitle:
      return { ...state, title: action.payload.title };

    case WorkoutAction.SetNotes:
      return { ...state, notes: action.payload.notes };

    case WorkoutAction.AddExercise: {
      const newExercise: Exercise = {
        id: generateId(),
        name: action.payload.name,
        category: action.payload.category || "General",
        sets: [
          {
            id: generateId(),
            setNumber: 1,
            type: "normal",
            weight: "",
            reps: "",
            completed: false,
          },
        ],
      };
      return {
        ...state,
        exercises: [...state.exercises, newExercise],
      };
    }

    case WorkoutAction.RemoveExercise:
      return {
        ...state,
        exercises: state.exercises.filter((ex) => ex.id !== action.payload.exerciseId),
      };

    case WorkoutAction.UpdateExerciseNotes:
      return {
        ...state,
        exercises: state.exercises.map((ex) =>
          ex.id === action.payload.exerciseId ? { ...ex, notes: action.payload.notes } : ex
        ),
      };

    case WorkoutAction.AddSet: {
      return {
        ...state,
        exercises: state.exercises.map((ex) => {
          if (ex.id !== action.payload.exerciseId) return ex;
          const nextSetNumber = ex.sets.length + 1;
          const lastSet = ex.sets[ex.sets.length - 1];
          const newSet: WorkoutSet = {
            id: generateId(),
            setNumber: nextSetNumber,
            type: action.payload.type || (lastSet ? lastSet.type : "normal"),
            weight: lastSet ? lastSet.weight : "",
            reps: lastSet ? lastSet.reps : "",
            rpe: "",
            completed: false,
            previous: lastSet?.previous,
          };
          return {
            ...ex,
            sets: [...ex.sets, newSet],
          };
        }),
      };
    }

    case WorkoutAction.RemoveSet: {
      return {
        ...state,
        exercises: state.exercises.map((ex) => {
          if (ex.id !== action.payload.exerciseId) return ex;
          const filteredSets = ex.sets.filter((s) => s.id !== action.payload.setId);
          // Renumber remaining sets
          const renumberedSets = filteredSets.map((s, idx) => ({ ...s, setNumber: idx + 1 }));
          return {
            ...ex,
            sets: renumberedSets,
          };
        }),
      };
    }

    case WorkoutAction.UpdateSet: {
      return {
        ...state,
        exercises: state.exercises.map((ex) => {
          if (ex.id !== action.payload.exerciseId) return ex;
          return {
            ...ex,
            sets: ex.sets.map((s) => {
              if (s.id !== action.payload.setId) return s;
              return {
                ...s,
                [action.payload.field]: action.payload.value,
              };
            }),
          };
        }),
      };
    }

    case WorkoutAction.ToggleSetComplete: {
      let isCompleting = false;
      const updatedExercises = state.exercises.map((ex) => {
        if (ex.id !== action.payload.exerciseId) return ex;
        return {
          ...ex,
          sets: ex.sets.map((s) => {
            if (s.id !== action.payload.setId) return s;
            const nextCompleted = !s.completed;
            if (nextCompleted) isCompleting = true;
            return {
              ...s,
              completed: nextCompleted,
            };
          }),
        };
      });

      // If user marked a set complete, automatically trigger the rest timer
      const shouldTriggerRest = isCompleting;
      return {
        ...state,
        exercises: updatedExercises,
        restTimerSeconds: shouldTriggerRest ? (state.restTimerTarget || DEFAULT_REST_DURATION) : state.restTimerSeconds,
        isRestTimerActive: shouldTriggerRest ? true : state.isRestTimerActive,
      };
    }

    case WorkoutAction.TickDuration:
      if (!state.isTimerRunning) return state;
      return { ...state, durationSeconds: state.durationSeconds + 1 };

    case WorkoutAction.ToggleDurationTimer:
      return { ...state, isTimerRunning: !state.isTimerRunning };

    case WorkoutAction.StartRestTimer: {
      const duration = action.payload?.seconds ?? state.restTimerTarget ?? DEFAULT_REST_DURATION;
      return {
        ...state,
        restTimerSeconds: duration,
        restTimerTarget: duration,
        isRestTimerActive: true,
      };
    }

    case WorkoutAction.StopRestTimer:
      return {
        ...state,
        isRestTimerActive: false,
        restTimerSeconds: 0,
      };

    case WorkoutAction.TickRestTimer:
      if (!state.isRestTimerActive) return state;
      if (state.restTimerSeconds <= 1) {
        return {
          ...state,
          restTimerSeconds: 0,
          isRestTimerActive: false,
        };
      }
      return {
        ...state,
        restTimerSeconds: state.restTimerSeconds - 1,
      };

    case WorkoutAction.AdjustRestTimer: {
      const newTime = Math.max(0, state.restTimerSeconds + action.payload.deltaSeconds);
      return {
        ...state,
        restTimerSeconds: newTime,
        isRestTimerActive: newTime > 0,
      };
    }

    case WorkoutAction.ToggleRestTimerModal:
      return {
        ...state,
        isRestTimerModalOpen: action.payload?.open !== undefined ? action.payload.open : !state.isRestTimerModalOpen,
      };

    case WorkoutAction.ResetWorkout:
      return {
        ...initialWorkoutState,
        id: generateId(),
        startTime: Date.now(),
        exercises: [],
      };

    case WorkoutAction.LoadWorkout:
      return action.payload.state;

    default:
      return state;
  }
}

// Calculate Estimated Real-time Calories Burned
export function calculateWorkoutCalories(
  durationSeconds: number,
  exercises: Exercise[],
  userWeightKg = 80 // default 80kg / 176lbs
): {
  totalCalories: number;
  timeCalories: number;
  workCalories: number;
} {
  // 1. Basal/Metabolic rate during active workout time (MET 5.5)
  // MET 5.5 * 3.5 * weightKg / 200 = kcal/min
  const kcalPerMinuteTime = (5.5 * 3.5 * userWeightKg) / 200;
  const timeCalories = (durationSeconds / 60) * (kcalPerMinuteTime * 0.4); // portion of time-based baseline

  // 2. Mechanical work from completed sets
  let workCalories = 0;
  exercises.forEach((ex) => {
    const isCompound =
      ex.category === "Legs" ||
      ex.category === "Back" ||
      ex.category === "Chest" ||
      ex.name.toLowerCase().includes("squat") ||
      ex.name.toLowerCase().includes("deadlift") ||
      ex.name.toLowerCase().includes("press");

    ex.sets.forEach((s) => {
      if (s.completed) {
        const weight = Number(s.weight) || 0;
        const reps = Number(s.reps) || 0;
        const setVolume = weight * reps;

        // Base cost per completed set + mechanical work factor
        const baseSetKcal = isCompound ? 4.5 : 2.5;
        const volumeFactor = isCompound ? setVolume * 0.0007 : setVolume * 0.0004;

        workCalories += baseSetKcal + volumeFactor;
      }
    });
  });

  const totalCalories = Math.round(timeCalories + workCalories);
  return {
    totalCalories,
    timeCalories: Math.round(timeCalories),
    workCalories: Math.round(workCalories),
  };
}

// LocalStorage Persistence Helpers
const LOCAL_STORAGE_KEY = "apexlift_active_workout_draft_v1";

export function saveWorkoutToStorage(state: WorkoutState): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(state));
  } catch (err) {
    console.error("Failed to save workout draft:", err);
  }
}

export function loadWorkoutFromStorage(): WorkoutState | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(LOCAL_STORAGE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as WorkoutState;
  } catch (err) {
    console.error("Failed to load workout draft:", err);
    return null;
  }
}

export function clearWorkoutStorage(): void {
  if (typeof window === "undefined") return;
  try {
    localStorage.removeItem(LOCAL_STORAGE_KEY);
  } catch (err) {
    console.error("Failed to clear workout draft:", err);
  }
}

