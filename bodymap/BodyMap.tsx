'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, ChevronRight, ChevronLeft, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BodyMapProps {
  timing?: 'morning' | 'post_session' | 'evening';
  onComplete: (data: BodyMapData) => void;
  onClose: () => void;
}

export interface BodyMapData {
  [key: string]: number; // muscle name -> status (1-5)
}

const muscleGroups = [
  {
    group: 'Lower Body',
    muscles: [
      { id: 'quads_left', name: 'Quads (L)', side: 'left' },
      { id: 'quads_right', name: 'Quads (R)', side: 'right' },
      { id: 'hamstrings_left', name: 'Hamstrings (L)', side: 'left' },
      { id: 'hamstrings_right', name: 'Hamstrings (R)', side: 'right' },
      { id: 'calves_left', name: 'Calves (L)', side: 'left' },
      { id: 'calves_right', name: 'Calves (R)', side: 'right' },
      { id: 'glutes', name: 'Glutes', side: null },
      { id: 'adductors_left', name: 'Adductors (L)', side: 'left' },
      { id: 'adductors_right', name: 'Adductors (R)', side: 'right' },
    ],
  },
  {
    group: 'Core',
    muscles: [
      { id: 'lower_back', name: 'Lower Back', side: null },
      { id: 'abs', name: 'Abs', side: null },
      { id: 'obliques', name: 'Obliques', side: null },
    ],
  },
  {
    group: 'Upper Body',
    muscles: [
      { id: 'chest', name: 'Chest', side: null },
      { id: 'shoulders_left', name: 'Shoulders (L)', side: 'left' },
      { id: 'shoulders_right', name: 'Shoulders (R)', side: 'right' },
      { id: 'biceps_left', name: 'Biceps (L)', side: 'left' },
      { id: 'biceps_right', name: 'Biceps (R)', side: 'right' },
      { id: 'triceps_left', name: 'Triceps (L)', side: 'left' },
      { id: 'triceps_right', name: 'Triceps (R)', side: 'right' },
      { id: 'upper_back', name: 'Upper Back', side: null },
    ],
  },
];

const statusLabels: { [key: number]: { label: string; color: string } } = {
  1: { label: 'Fresh', color: '#34C759' },
  2: { label: 'Light', color: '#8BC34A' },
  3: { label: 'Moderate', color: '#FFC107' },
  4: { label: 'Significant', color: '#FF9800' },
  5: { label: 'Pain', color: '#F44336' },
};

export default function BodyMap({ timing = 'post_session', onComplete, onClose }: BodyMapProps) {
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0);
  const [muscleStatus, setMuscleStatus] = useState<BodyMapData>(() => {
    const initial: BodyMapData = {};
    muscleGroups.forEach((group) => {
      group.muscles.forEach((muscle) => {
        initial[muscle.id] = 1;
      });
    });
    return initial;
  });
  const [showInfo, setShowInfo] = useState(false);

  const currentGroup = muscleGroups[currentGroupIndex];
  const isFirstGroup = currentGroupIndex === 0;
  const isLastGroup = currentGroupIndex === muscleGroups.length - 1;

  const handleNext = () => {
    if (!isLastGroup) {
      setCurrentGroupIndex(currentGroupIndex + 1);
    } else {
      // Save and complete
      const today = new Date().toDateString();
      const existing = JSON.parse(localStorage.getItem(`laucha_bodymap_${today}`) || '{}');
      localStorage.setItem(
        `laucha_bodymap_${today}`,
        JSON.stringify({ ...existing, [timing]: muscleStatus })
      );
      onComplete(muscleStatus);
    }
  };

  const handleBack = () => {
    if (!isFirstGroup) {
      setCurrentGroupIndex(currentGroupIndex - 1);
    }
  };

  const getAverageSoreness = () => {
    const values = Object.values(muscleStatus);
    return (values.reduce((a, b) => a + b, 0) / values.length).toFixed(1);
  };

  const getMusclesNeedingAttention = () => {
    return Object.entries(muscleStatus)
      .filter(([_, status]) => status >= 3)
      .map(([id, status]) => {
        const muscle = muscleGroups.flatMap((g) => g.muscles).find((m) => m.id === id);
        return { name: muscle?.name || id, status };
      });
  };

  return (
    <div className="fixed inset-0 bg-black z-50 overflow-y-auto">
      {/* Header */}
      <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={onClose} className="p-2 -ml-2 text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
          <div className="text-center">
            <p className="text-white font-medium">Body Map</p>
            <p className="text-xs text-gray-500">
              {currentGroup.group} ({currentGroupIndex + 1}/{muscleGroups.length})
            </p>
          </div>
          <button
            onClick={() => setShowInfo(!showInfo)}
            className="p-2 -mr-2 text-gray-400 hover:text-white"
          >
            <Info className="w-5 h-5" />
          </button>
        </div>

        {/* Progress bar */}
        <div className="flex gap-1 px-4 pb-2">
          {muscleGroups.map((_, i) => (
            <div
              key={i}
              className={cn(
                'h-1 flex-1 rounded-full transition-all',
                i <= currentGroupIndex ? 'bg-[#D4FF00]' : 'bg-[#222222]'
              )}
            />
          ))}
        </div>
      </header>

      {/* Info Modal */}
      {showInfo && (
        <div className="absolute inset-0 bg-black/90 z-20 p-4">
          <div className="bg-[#111111] rounded-2xl p-4 space-y-4">
            <h3 className="text-lg font-bold text-white">Status Scale</h3>
            <div className="space-y-2">
              {Object.entries(statusLabels).map(([value, { label, color }]) => (
                <div key={value} className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg" style={{ backgroundColor: color }} />
                  <span className="text-white">
                    {value} - {label}
                  </span>
                </div>
              ))}
            </div>
            <button
              onClick={() => setShowInfo(false)}
              className="w-full py-2 bg-[#D4FF00] text-black rounded-xl font-medium"
            >
              Got it
            </button>
          </div>
        </div>
      )}

      {/* Content */}
      <div className="px-4 py-6">
        <motion.div
          key={currentGroupIndex}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
          className="space-y-4"
        >
          {currentGroup.muscles.map((muscle) => (
            <div key={muscle.id} className="bg-[#111111] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="font-medium text-white">{muscle.name}</span>
                <div
                  className="px-3 py-1 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: statusLabels[muscleStatus[muscle.id]].color + '20',
                    color: statusLabels[muscleStatus[muscle.id]].color,
                  }}
                >
                  {statusLabels[muscleStatus[muscle.id]].label}
                </div>
              </div>
              <div className="grid grid-cols-5 gap-2">
                {[1, 2, 3, 4, 5].map((val) => (
                  <button
                    key={val}
                    onClick={() =>
                      setMuscleStatus((prev) => ({ ...prev, [muscle.id]: val }))
                    }
                    className={cn(
                      'py-2 rounded-lg font-medium transition-all text-sm',
                      muscleStatus[muscle.id] === val
                        ? 'text-black'
                        : 'bg-[#1A1A1A] text-gray-500'
                    )}
                    style={{
                      backgroundColor:
                        muscleStatus[muscle.id] === val ? statusLabels[val].color : undefined,
                    }}
                  >
                    {val}
                  </button>
                ))}
              </div>
            </div>
          ))}
        </motion.div>

        {/* Quick Actions */}
        <div className="flex gap-2 mt-6">
          <button
            onClick={() => {
              const updated: BodyMapData = { ...muscleStatus };
              currentGroup.muscles.forEach((m) => {
                updated[m.id] = 1;
              });
              setMuscleStatus(updated);
            }}
            className="flex-1 py-2 rounded-xl bg-[#111111] text-gray-400 text-sm font-medium"
          >
            Set All Fresh
          </button>
          <button
            onClick={() => {
              const updated: BodyMapData = { ...muscleStatus };
              currentGroup.muscles.forEach((m) => {
                updated[m.id] = 3;
              });
              setMuscleStatus(updated);
            }}
            className="flex-1 py-2 rounded-xl bg-[#111111] text-gray-400 text-sm font-medium"
          >
            Set All Moderate
          </button>
        </div>

        {/* Summary (on last group) */}
        {isLastGroup && (
          <div className="mt-6 space-y-4">
            <div className="bg-[#111111] rounded-xl p-4">
              <h3 className="font-medium text-white mb-2">Summary</h3>
              <div className="flex justify-between text-sm mb-2">
                <span className="text-gray-400">Average Soreness</span>
                <span className="text-[#D4FF00] font-bold">{getAverageSoreness()}/5</span>
              </div>
              {getMusclesNeedingAttention().length > 0 && (
                <div className="mt-3">
                  <p className="text-xs text-gray-500 mb-2">Muscles needing attention:</p>
                  <div className="flex flex-wrap gap-2">
                    {getMusclesNeedingAttention().map(({ name, status }) => (
                      <span
                        key={name}
                        className="text-xs px-2 py-1 rounded-full"
                        style={{
                          backgroundColor: statusLabels[status].color + '20',
                          color: statusLabels[status].color,
                        }}
                      >
                        {name}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="sticky bottom-0 bg-black border-t border-[#222222] px-4 py-4 pb-[max(1rem,env(safe-area-inset-bottom))]">
        <div className="flex gap-4">
          {!isFirstGroup && (
            <button
              onClick={handleBack}
              className="flex-1 min-h-[56px] py-4 px-6 rounded-2xl bg-[#111111] text-gray-300 font-semibold text-lg flex items-center justify-center gap-2 active:bg-[#1A1A1A] active:scale-[0.98] transition-all"
            >
              <ChevronLeft className="w-6 h-6" />
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex-1 min-h-[56px] py-4 px-6 rounded-2xl bg-[#D4FF00] text-black font-bold text-lg flex items-center justify-center gap-2 active:bg-[#B8D900] active:scale-[0.98] transition-all"
          >
            {isLastGroup ? 'Save Body Map' : 'Next'}
            {!isLastGroup && <ChevronRight className="w-6 h-6" />}
          </button>
        </div>
      </footer>
    </div>
  );
}
