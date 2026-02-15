'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Target,
  Timer,
  Play,
  Pause,
  RotateCcw,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface ExerciseCardProps {
  exercise: {
    id: string;
    name: string;
    sets: number;
    reps: string;
    restSec: number;
    category: string;
    cues: string[];
    description: string;
    workSeconds?: number;
    restSeconds?: number;
  };
  onCompleteSet: () => void;
  completedSets: number;
  isActive?: boolean;
}

export default function ExerciseCard({
  exercise,
  onCompleteSet,
  completedSets,
  isActive = true,
}: ExerciseCardProps) {
  const [showCues, setShowCues] = useState(false);
  const [showDescription, setShowDescription] = useState(false);

  // Timer state
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [isRestTimer, setIsRestTimer] = useState(false);

  const isCompleted = completedSets >= exercise.sets;
  const isInterval = exercise.workSeconds && exercise.restSeconds;

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isTimerRunning && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((s) => s - 1);
      }, 1000);
    } else if (timerSeconds === 0 && isRestTimer) {
      setIsTimerRunning(false);
      setIsRestTimer(false);
      if (navigator.vibrate) {
        navigator.vibrate([100, 50, 100]);
      }
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerSeconds, isRestTimer]);

  const startTimer = (seconds: number, isRest: boolean) => {
    setTimerSeconds(seconds);
    setIsRestTimer(isRest);
    setIsTimerRunning(true);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleCompleteSet = () => {
    if (!isCompleted) {
      onCompleteSet();
      if (completedSets < exercise.sets - 1) {
        startTimer(exercise.restSec, true);
      }
    }
  };

  return (
    <div
      className={cn(
        'bg-[#1A1A1A] rounded-2xl overflow-hidden transition-all',
        isCompleted && 'opacity-60',
        isActive && !isCompleted && 'ring-2 ring-[#D4FF00]/50'
      )}
    >
      {/* Header */}
      <div className="p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <div className="text-xs text-[#D4FF00] font-medium mb-1 uppercase tracking-wider">
              {exercise.category}
            </div>
            <h3 className="text-lg font-bold">{exercise.name}</h3>
          </div>
          {isCompleted && (
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center">
              <Check className="w-5 h-5 text-green-500" />
            </div>
          )}
        </div>

        {/* Sets Progress */}
        <div className="flex items-center gap-3 mb-4">
          <div className="flex-1">
            <div className="flex items-center justify-between mb-1">
              <span className="text-xs text-gray-500">Sets</span>
              <span className="text-sm font-medium">
                {completedSets}/{exercise.sets}
              </span>
            </div>
            <div className="flex gap-1">
              {Array.from({ length: exercise.sets }).map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'flex-1 h-1.5 rounded-full transition-all',
                    i < completedSets ? 'bg-[#D4FF00]' : 'bg-[#333333]'
                  )}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Reps & Rest Info */}
        <div className="flex gap-2">
          <div className="flex-1 bg-[#222222] rounded-lg p-2 text-center">
            <div className="text-xs text-gray-500">Reps</div>
            <div className="font-bold">{exercise.reps}</div>
          </div>
          <div className="flex-1 bg-[#222222] rounded-lg p-2 text-center">
            <div className="text-xs text-gray-500">Rest</div>
            <div className="font-bold">{exercise.restSec}s</div>
          </div>
          {isInterval && (
            <>
              <div className="flex-1 bg-[#222222] rounded-lg p-2 text-center">
                <div className="text-xs text-gray-500">Work</div>
                <div className="font-bold">{exercise.workSeconds}s</div>
              </div>
              <div className="flex-1 bg-[#222222] rounded-lg p-2 text-center">
                <div className="text-xs text-gray-500">Rest</div>
                <div className="font-bold">{exercise.restSeconds}s</div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Timer Display */}
      {isTimerRunning && (
        <motion.div
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: 'auto', opacity: 1 }}
          className="bg-[#D4FF00]/10 border-t border-[#D4FF00]/20 p-4"
        >
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-1">
              {isRestTimer ? 'Rest Timer' : 'Work Timer'}
            </div>
            <div className="text-4xl font-bold text-[#D4FF00] font-mono mb-3">
              {formatTime(timerSeconds)}
            </div>
            <div className="flex justify-center gap-2">
              <Button
                onClick={() => setIsTimerRunning(!isTimerRunning)}
                size="sm"
                className="bg-[#D4FF00] text-black hover:bg-[#BFE000]"
              >
                {isTimerRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              </Button>
              <Button
                onClick={() => {
                  setIsTimerRunning(false);
                  setTimerSeconds(0);
                  setIsRestTimer(false);
                }}
                size="sm"
                variant="outline"
                className="border-[#333333] text-gray-300"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </motion.div>
      )}

      {/* Expandable Sections */}
      <div className="border-t border-[#222222]">
        {/* Description Toggle */}
        <button
          onClick={() => setShowDescription(!showDescription)}
          className="w-full flex items-center justify-between p-3 hover:bg-[#222222] transition-colors"
        >
          <span className="text-sm text-gray-400">Description</span>
          {showDescription ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>

        <AnimatePresence>
          {showDescription && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <p className="px-4 pb-4 text-sm text-gray-400">{exercise.description}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Form Cues Toggle */}
        <button
          onClick={() => setShowCues(!showCues)}
          className="w-full flex items-center justify-between p-3 hover:bg-[#222222] transition-colors border-t border-[#222222]"
        >
          <div className="flex items-center gap-2">
            <Target className="w-4 h-4 text-[#D4FF00]" />
            <span className="text-sm text-gray-400">Form Cues</span>
          </div>
          {showCues ? (
            <ChevronUp className="w-4 h-4 text-gray-400" />
          ) : (
            <ChevronDown className="w-4 h-4 text-gray-400" />
          )}
        </button>

        <AnimatePresence>
          {showCues && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden"
            >
              <div className="px-4 pb-4 space-y-2">
                {exercise.cues.map((cue, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm text-gray-400">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#D4FF00]" />
                    {cue}
                  </div>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Action Button */}
      {!isCompleted && isActive && !isTimerRunning && (
        <div className="p-4 border-t border-[#222222]">
          <Button
            onClick={handleCompleteSet}
            className="w-full bg-[#D4FF00] text-black hover:bg-[#BFE000] font-bold"
          >
            <Check className="w-4 h-4 mr-2" />
            Complete Set {completedSets + 1}
          </Button>
        </div>
      )}
    </div>
  );
}
