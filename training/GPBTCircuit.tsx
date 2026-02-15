'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Zap,
  Target,
  Activity,
  ChevronRight,
  Check,
  AlertTriangle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Game Profile Based Training Circuit from Pintus PDF
const GPBT_CIRCUIT = [
  {
    id: 'sprint-recover',
    name: 'Sprint-to-Recover',
    description: '10m sprint → 180° turn → 20m sprint',
    duration: 8, // seconds
    restAfter: 15, // seconds
    reps: 6,
    target: 'Match max speed',
    cdmFocus: 'Defensive transition speed',
    icon: Zap,
  },
  {
    id: 'technical-intervention',
    name: 'Technical Intervention',
    description: '10 rapid wall passes with 1-touch restriction',
    duration: 15,
    restAfter: 10,
    reps: 4,
    target: 'Technical precision under fatigue',
    cdmFocus: 'Build-up reliability',
    icon: Target,
  },
  {
    id: 'aerial-load',
    name: 'Aerial Load',
    description: '3 maximal vertical jumps (simulate headers)',
    duration: 10,
    restAfter: 20,
    reps: 5,
    target: 'Jump height consistency',
    cdmFocus: 'Set piece dominance',
    icon: Activity,
  },
  {
    id: 'recovery-phase',
    name: 'Active Recovery',
    description: '30 seconds light jogging',
    duration: 30,
    restAfter: 0,
    reps: 1,
    target: 'HR recovery',
    cdmFocus: 'Match stamina',
    icon: Timer,
  },
];

// CDM Match Demand Profile from Pintus
const CDM_PROFILE = {
  totalDistance: { min: 11, max: 13, unit: 'km', label: 'Total Distance' },
  highIntensitySprints: { min: 40, max: 60, unit: 'efforts', label: 'HI Sprints (>25 km/h)' },
  accelerations: { min: 600, max: 800, unit: 'total', label: 'Accel/Decel' },
  aerialDuels: { min: 5, max: 8, unit: 'duels', label: 'Aerial Duels' },
  passCompletion: { min: 90, unit: '%', label: 'Pass Completion' },
};

interface GPBTCircuitProps {
  onComplete?: (data: { totalTime: number; completedRounds: number }) => void;
}

export default function GPBTCircuit({ onComplete }: GPBTCircuitProps) {
  const [isRunning, setIsRunning] = useState(false);
  const [currentExercise, setCurrentExercise] = useState(0);
  const [currentRep, setCurrentRep] = useState(1);
  const [timeLeft, setTimeLeft] = useState(GPBT_CIRCUIT[0].duration);
  const [phase, setPhase] = useState<'work' | 'rest'>('work');
  const [completedRounds, setCompletedRounds] = useState(0);
  const [totalTime, setTotalTime] = useState(0);
  const [showResults, setShowResults] = useState(false);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    
    if (isRunning) {
      interval = setInterval(() => {
        setTotalTime(t => t + 1);
        setTimeLeft(prev => {
          if (prev <= 1) {
            const exercise = GPBT_CIRCUIT[currentExercise];
            
            if (phase === 'work') {
              // Switch to rest or next rep
              if (exercise.restAfter > 0) {
                setPhase('rest');
                return exercise.restAfter;
              } else {
                // No rest, go to next rep or exercise
                return handleNextStep();
              }
            } else {
              // Rest complete, next step
              return handleNextStep();
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    
    return () => clearInterval(interval);
  }, [isRunning, phase, currentExercise, currentRep]);

  const handleNextStep = () => {
    const exercise = GPBT_CIRCUIT[currentExercise];
    
    if (currentRep < exercise.reps) {
      setCurrentRep(r => r + 1);
      setPhase('work');
      return exercise.duration;
    } else {
      // Exercise complete
      if (currentExercise < GPBT_CIRCUIT.length - 1) {
        setCurrentExercise(e => e + 1);
        setCurrentRep(1);
        setPhase('work');
        return GPBT_CIRCUIT[currentExercise + 1].duration;
      } else {
        // Circuit complete
        setIsRunning(false);
        setCompletedRounds(r => r + 1);
        setShowResults(true);
        onComplete?.({ totalTime, completedRounds: completedRounds + 1 });
        return 0;
      }
    }
  };

  const handleStart = () => {
    if (showResults) {
      // Reset
      setCurrentExercise(0);
      setCurrentRep(1);
      setTimeLeft(GPBT_CIRCUIT[0].duration);
      setPhase('work');
      setTotalTime(0);
      setShowResults(false);
    }
    setIsRunning(true);
  };

  const handlePause = () => {
    setIsRunning(false);
  };

  const handleReset = () => {
    setIsRunning(false);
    setCurrentExercise(0);
    setCurrentRep(1);
    setTimeLeft(GPBT_CIRCUIT[0].duration);
    setPhase('work');
    setTotalTime(0);
    setShowResults(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentExerciseData = GPBT_CIRCUIT[currentExercise];
  const Icon = currentExerciseData?.icon || Timer;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Activity className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">GPBT Circuit</div>
            <div className="text-xs text-gray-400">Game Profile Based Training for Solo CDM</div>
          </div>
        </div>
      </div>

      {/* CDM Match Profile */}
      <div className="p-4 border-b border-[#222222]">
        <div className="text-xs text-gray-400 mb-3">CDM Match Demand Profile</div>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(CDM_PROFILE).slice(0, 3).map(([key, value]) => (
            <div key={key} className="bg-[#1A1A1A] rounded-lg p-2 text-center">
              <div className="text-xs text-gray-500">{value.label}</div>
              <div className="text-sm font-bold text-[#D4FF00]">
                {value.min}{value.max ? `-${value.max}` : ''} {value.unit}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Results Screen */}
      {showResults ? (
        <div className="p-6 text-center">
          <div className="w-16 h-16 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
            <Check className="w-8 h-8 text-green-500" />
          </div>
          <h3 className="text-xl font-bold text-white mb-2">Circuit Complete!</h3>
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-[#1A1A1A] rounded-xl p-4">
              <div className="text-xs text-gray-400">Total Time</div>
              <div className="text-2xl font-bold text-[#D4FF00]">{formatTime(totalTime)}</div>
            </div>
            <div className="bg-[#1A1A1A] rounded-xl p-4">
              <div className="text-xs text-gray-400">Rounds</div>
              <div className="text-2xl font-bold text-white">{completedRounds}</div>
            </div>
          </div>
          <button
            onClick={handleStart}
            className="w-full py-4 rounded-xl bg-[#D4FF00] text-black font-bold"
          >
            Start Another Round
          </button>
        </div>
      ) : (
        <>
          {/* Current Exercise */}
          <div className="p-4 border-b border-[#222222]">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <Icon className="w-5 h-5 text-[#D4FF00]" />
                <span className="font-medium text-white">{currentExerciseData?.name}</span>
              </div>
              <span className="text-sm text-gray-400">
                Rep {currentRep}/{currentExerciseData?.reps}
              </span>
            </div>

            <p className="text-sm text-gray-400 mb-4">{currentExerciseData?.description}</p>

            {/* Timer Circle */}
            <div className="flex justify-center mb-4">
              <div
                className={cn(
                  'w-32 h-32 rounded-full flex flex-col items-center justify-center border-4',
                  phase === 'work' ? 'border-red-500 bg-red-500/20' : 'border-green-500 bg-green-500/20'
                )}
              >
                <span className="text-4xl font-black text-white">{timeLeft}s</span>
                <span className="text-xs text-gray-400">{phase === 'work' ? 'WORK' : 'REST'}</span>
              </div>
            </div>

            {/* Exercise Progress */}
            <div className="flex items-center justify-between text-xs text-gray-400 mb-2">
              <span>Exercise {currentExercise + 1}/{GPBT_CIRCUIT.length}</span>
              <span>Total: {formatTime(totalTime)}</span>
            </div>

            <div className="flex gap-1 mb-4">
              {GPBT_CIRCUIT.map((ex, i) => (
                <div
                  key={ex.id}
                  className={cn(
                    'flex-1 h-2 rounded-full transition-all',
                    i < currentExercise ? 'bg-green-500' :
                    i === currentExercise ? 'bg-[#D4FF00]' : 'bg-[#222222]'
                  )}
                />
              ))}
            </div>

            {/* Control Buttons */}
            <div className="flex gap-3">
              {isRunning ? (
                <button
                  onClick={handlePause}
                  className="flex-1 py-3 rounded-xl bg-[#222222] text-white font-bold flex items-center justify-center gap-2"
                >
                  <Pause className="w-5 h-5" />
                  Pause
                </button>
              ) : (
                <button
                  onClick={handleStart}
                  className="flex-1 py-3 rounded-xl bg-[#D4FF00] text-black font-bold flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  {totalTime > 0 ? 'Resume' : 'Start Circuit'}
                </button>
              )}
              <button
                onClick={handleReset}
                className="px-4 py-3 rounded-xl bg-[#222222] text-white"
              >
                <RotateCcw className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Exercise List */}
          <div className="p-4">
            <div className="text-xs text-gray-400 mb-3">Circuit Exercises</div>
            <div className="space-y-2 max-h-48 overflow-y-auto">
              {GPBT_CIRCUIT.map((exercise, i) => {
                const ExerciseIcon = exercise.icon;
                const isCurrentExercise = i === currentExercise;
                const isCompleted = i < currentExercise;
                
                return (
                  <div
                    key={exercise.id}
                    className={cn(
                      'p-3 rounded-xl flex items-center justify-between',
                      isCurrentExercise ? 'bg-[#D4FF00]/10 border border-[#D4FF00]/30' :
                      isCompleted ? 'bg-green-500/10' : 'bg-[#1A1A1A]'
                    )}
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={cn(
                          'w-8 h-8 rounded-full flex items-center justify-center',
                          isCompleted ? 'bg-green-500' : 'bg-[#222222]'
                        )}
                      >
                        {isCompleted ? (
                          <Check className="w-4 h-4 text-black" />
                        ) : (
                          <ExerciseIcon className="w-4 h-4 text-gray-400" />
                        )}
                      </div>
                      <div>
                        <div className="text-sm font-medium text-white">{exercise.name}</div>
                        <div className="text-xs text-gray-500">{exercise.reps} reps × {exercise.duration}s</div>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  </div>
                );
              })}
            </div>
          </div>
        </>
      )}

      {/* Pintus Research Note */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-[#D4FF00] mt-0.5 flex-shrink-0" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Research:</span>{' '}
            GPBT is superior for maintaining 10m and 20m sprint speed and change-of-direction agility compared to traditional HIIT.
            Complete 2-3 rounds for match simulation.
          </div>
        </div>
      </div>
    </div>
  );
}
