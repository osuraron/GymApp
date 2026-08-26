// components/PlateCalculatorModal.tsx
"use client";

import React, { useState, useEffect } from "react";
import { X, Calculator, ArrowRight } from "lucide-react";

interface PlateCalculatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialWeight?: number;
}

interface PlateConfig {
  weight: number;
  color: string;
  heightClass: string;
  borderColor: string;
  textColor: string;
}

const AVAILABLE_PLATES: PlateConfig[] = [
  { weight: 45, color: "bg-blue-600", heightClass: "h-24 w-6", borderColor: "border-blue-400", textColor: "text-blue-200" },
  { weight: 35, color: "bg-yellow-500", heightClass: "h-20 w-6", borderColor: "border-yellow-300", textColor: "text-yellow-100" },
  { weight: 25, color: "bg-green-600", heightClass: "h-18 w-5", borderColor: "border-green-400", textColor: "text-green-200" },
  { weight: 10, color: "bg-gray-600", heightClass: "h-14 w-4", borderColor: "border-gray-400", textColor: "text-gray-200" },
  { weight: 5, color: "bg-red-600", heightClass: "h-10 w-3.5", borderColor: "border-red-400", textColor: "text-red-200" },
  { weight: 2.5, color: "bg-teal-600", heightClass: "h-8 w-3", borderColor: "border-teal-400", textColor: "text-teal-200" },
];

const PRESETS = [135, 185, 225, 275, 315, 365, 405];

export default function PlateCalculatorModal({
  isOpen,
  onClose,
  initialWeight = 135,
}: PlateCalculatorModalProps) {
  const [targetWeight, setTargetWeight] = useState<number>(initialWeight);
  const [barbellWeight, setBarbellWeight] = useState<number>(45);

  useEffect(() => {
    if (initialWeight) {
      setTargetWeight(initialWeight);
    }
  }, [initialWeight]);

  if (!isOpen) return null;

  // Calculate plates per side
  const calculatePlates = () => {
    const weightToLoad = Math.max(0, targetWeight - barbellWeight);
    const weightPerSide = weightToLoad / 2;

    let remaining = weightPerSide;
    const platesPerSide: { weight: number; count: number; config: PlateConfig }[] = [];

    for (const plate of AVAILABLE_PLATES) {
      if (remaining >= plate.weight) {
        const count = Math.floor(remaining / plate.weight);
        platesPerSide.push({
          weight: plate.weight,
          count,
          config: plate,
        });
        remaining -= count * plate.weight;
      }
    }

    return {
      weightPerSide,
      platesPerSide,
      leftover: remaining * 2, // total unobtainable weight
    };
  };

  const { weightPerSide, platesPerSide, leftover } = calculatePlates();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="fixed inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose} />

      {/* Modal Card */}
      <div className="relative w-full max-w-lg rounded-2xl border border-border bg-surface-100 p-6 shadow-2xl z-10 animate-scale-in">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border-subtle pb-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary border border-primary/20">
              <Calculator className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold text-white">Barbell Plate Calculator</h2>
              <p className="text-xs text-gray-400">Exact plate breakdown per sleeve side</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-gray-400 hover:bg-surface-200 hover:text-white transition"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Input & Bar Selection */}
        <div className="mt-5 space-y-4">
          <div className="flex items-center gap-3">
            <div className="flex-1">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono mb-1">
                Target Weight (lbs)
              </label>
              <input
                type="number"
                value={targetWeight || ""}
                onChange={(e) => setTargetWeight(Math.max(0, Number(e.target.value)))}
                className="w-full rounded-xl border border-border bg-surface-300 px-4 py-2.5 font-mono text-xl font-bold text-white outline-none focus:border-primary focus:ring-2 focus:ring-primary/20"
                placeholder="45"
              />
            </div>
            <div className="w-32">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-gray-400 font-mono mb-1">
                Barbell
              </label>
              <select
                value={barbellWeight}
                onChange={(e) => setBarbellWeight(Number(e.target.value))}
                className="w-full rounded-xl border border-border bg-surface-300 px-3 py-3 text-xs font-semibold text-white outline-none focus:border-primary"
              >
                <option value={45}>Olympic (45 lbs)</option>
                <option value={35}>Women/Tech (35 lbs)</option>
                <option value={15}>EZ Curl (15 lbs)</option>
              </select>
            </div>
          </div>

          {/* Quick Preset Buttons */}
          <div className="flex flex-wrap items-center gap-1.5 pt-1">
            <span className="text-[11px] font-mono text-gray-400 mr-1">Presets:</span>
            {PRESETS.map((p) => (
              <button
                key={p}
                onClick={() => setTargetWeight(p)}
                className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold transition active:scale-95 ${
                  targetWeight === p
                    ? "border-primary bg-primary text-black"
                    : "border-border bg-surface-200 text-gray-300 hover:border-gray-400"
                }`}
              >
                {p}
              </button>
            ))}
          </div>

          {/* Barbell Visual Representation */}
          <div className="mt-6 rounded-xl border border-border-subtle bg-surface-300/80 p-5">
            <div className="flex items-center justify-between mb-3 text-xs font-mono">
              <span className="text-gray-400">Weight Per Side:</span>
              <span className="font-bold text-primary text-sm">{weightPerSide} lbs</span>
            </div>

            {/* Visual Bar Sleeve */}
            <div className="relative flex items-center justify-start h-28 bg-surface-200/90 rounded-xl px-4 border border-border overflow-x-auto">
              {/* Bar Collar */}
              <div className="h-16 w-3 bg-gray-500 rounded-sm border-r-2 border-gray-700 shadow-md shrink-0 mr-2" />
              {/* Bar shaft */}
              <div className="absolute left-0 right-0 h-4 bg-gradient-to-r from-gray-400 to-gray-600 -z-0 opacity-40" />

              {/* Plates on sleeve */}
              <div className="relative z-10 flex items-center gap-1">
                {platesPerSide.length === 0 ? (
                  <span className="text-xs text-gray-400 italic">Empty bar (no plates needed)</span>
                ) : (
                  platesPerSide.flatMap((p) =>
                    Array.from({ length: p.count }).map((_, idx) => (
                      <div
                        key={`${p.weight}-${idx}`}
                        className={`flex flex-col items-center justify-center rounded-sm border ${p.config.color} ${p.config.borderColor} ${p.config.heightClass} shadow-md transition-transform hover:scale-105`}
                        title={`${p.weight} lb plate`}
                      >
                        <span className="text-[10px] font-black text-white font-mono drop-shadow">
                          {p.weight}
                        </span>
                      </div>
                    ))
                  )
                )}
              </div>
            </div>

            {/* Plate count summary list */}
            <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 gap-2">
              {platesPerSide.map((item) => (
                <div
                  key={item.weight}
                  className="flex items-center justify-between rounded-lg bg-surface-200/60 px-3 py-1.5 border border-border-subtle text-xs"
                >
                  <div className="flex items-center gap-2">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.config.color}`} />
                    <span className="font-bold text-gray-200">{item.weight} lb</span>
                  </div>
                  <span className="font-mono font-black text-primary">× {item.count}</span>
                </div>
              ))}
            </div>

            {leftover > 0 && (
              <p className="mt-3 text-[11px] text-amber-400 text-center font-mono">
                ⚠️ {leftover} lbs remainder cannot be loaded exactly with available plates.
              </p>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="rounded-xl bg-surface-200 border border-border px-5 py-2 text-xs font-bold text-white hover:bg-surface-50 transition"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}
