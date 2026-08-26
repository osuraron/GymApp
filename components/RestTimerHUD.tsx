// components/RestTimerHUD.tsx
"use client";

import React, { useEffect, useRef } from "react";
import { Timer, Plus, Minus, X, Bell } from "lucide-react";

interface RestTimerHUDProps {
  secondsRemaining: number;
  targetDuration: number;
  isActive: boolean;
  onAdjustTime: (deltaSeconds: number) => void;
  onSkip: () => void;
}

export default function RestTimerHUD({
  secondsRemaining,
  targetDuration,
  isActive,
  onAdjustTime,
  onSkip,
}: RestTimerHUDProps) {
  const audioPlayedRef = useRef(false);

  // Play subtle celebratory audio beep when timer finishes
  useEffect(() => {
    if (isActive && secondsRemaining === 0 && !audioPlayedRef.current) {
      playBeep();
      audioPlayedRef.current = true;
    } else if (secondsRemaining > 0) {
      audioPlayedRef.current = false;
    }
  }, [isActive, secondsRemaining]);

  const playBeep = () => {
    if (typeof window === "undefined") return;
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(880, audioCtx.currentTime); // A5 note
      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.5);
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      osc.start();
      osc.stop(audioCtx.currentTime + 0.5);
    } catch (e) {
      // Audio context might be restricted before first interaction
    }
  };

  if (!isActive && secondsRemaining === 0) return null;

  const minutes = Math.floor(secondsRemaining / 60);
  const seconds = secondsRemaining % 60;
  const formattedTime = `${minutes}:${seconds.toString().padStart(2, "0")}`;

  // Calculate percentage remaining for progress line
  const progressPercent = targetDuration > 0 ? Math.min(100, (secondsRemaining / targetDuration) * 100) : 0;

  return (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[92%] max-w-md animate-bounce-short">
      <div className="relative overflow-hidden rounded-2xl border border-primary/40 bg-surface-300/95 p-4 shadow-2xl backdrop-blur-xl timer-active-glow">
        {/* Top Progress bar */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-surface-200">
          <div
            className="h-full bg-primary transition-all duration-1000 ease-linear"
            style={{ width: `${progressPercent}%` }}
          />
        </div>

        <div className="flex items-center justify-between gap-4">
          {/* Left: Icon & Label */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/20 text-primary border border-primary/30">
              <Timer className="h-5 w-5 animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-primary">
                Rest Timer
              </span>
              <div className="font-mono text-2xl font-black tracking-tight text-white">
                {formattedTime}
              </div>
            </div>
          </div>

          {/* Center/Right: Quick adjustments */}
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => onAdjustTime(-15)}
              className="flex h-8 items-center gap-0.5 rounded-lg border border-border bg-surface-200 px-2 text-xs font-bold text-gray-300 hover:border-gray-400 hover:text-white transition active:scale-95"
              title="-15 seconds"
            >
              <Minus className="h-3 w-3" />
              <span>15s</span>
            </button>

            <button
              onClick={() => onAdjustTime(30)}
              className="flex h-8 items-center gap-0.5 rounded-lg border border-primary/40 bg-primary/10 px-2.5 text-xs font-bold text-primary hover:bg-primary/20 transition active:scale-95"
              title="+30 seconds"
            >
              <Plus className="h-3 w-3" />
              <span>30s</span>
            </button>

            <button
              onClick={onSkip}
              className="flex h-8 w-8 items-center justify-center rounded-lg border border-border bg-surface-200 text-gray-400 hover:border-rose-400/40 hover:bg-rose-500/10 hover:text-rose-400 transition active:scale-95 ml-1"
              title="Skip Rest"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
