'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'framer-motion';
import {
  Play,
  Pause,
  Check,
  X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { gpbtCircuits } from '@/lib/exercise-coaching';

interface GPBTCircuitPlayerProps {
  circuitId: string;
  onClose?: () => void;
}

export default function GPBTCircuitPlayer({ circuitId, onClose }: GPBTCircuitPlayerProps) {
  const [currentRound, setCurrentRound] = useState(0);
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timer, setTimer] = useState(0);
  const [phase, setPhase] = useState<'intro' | 'exercise' | 'rest' | 'complete'>('intro');
  const [completedExercises, setCompletedExercises] = useState<Set<number>>(new Set());
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);
  
  const circuit = gpbtCircuits.circuits.find(c => c.id === circuitId);
  
  const currentExercise = circuit?.exercises[currentExerciseIndex];
  
  // Timer complete handler - defined early with useCallback
  const handleTimerComplete = useCallback(() => {
    if (!circuit) return;
    
    if (phase === 'exercise') {
      setCompletedExercises(prev => new Set(prev).add(currentExerciseIndex));
      
      // Check if last exercise in round
      if (currentExerciseIndex === circuit.exercises.length - 1) {
        // Check if last round
        if (currentRound === circuit.rounds - 1) {
          setPhase('complete');
          setIsRunning(false);
        } else {
          // Next round
          setCurrentRound(r => r + 1);
          setCurrentExerciseIndex(0);
          setPhase('rest');
          // Set rest timer
          const restMatch = circuit.restBetweenRounds.match(/(\d+)s/);
          if (restMatch) {
            setTimer(parseInt(restMatch[1]));
          }
        }
      } else {
        // Next exercise
        setCurrentExerciseIndex(i => i + 1);
        setPhase('exercise');
        // Set exercise timer from details
        if (currentExercise?.duration) {
          const timeMatch = currentExercise.duration.match(/~?(\d+)s/);
          if (timeMatch) {
            setTimer(parseInt(timeMatch[1]));
          } else {
            setIsRunning(false);
          }
        }
      }
    } else if (phase === 'rest') {
      setPhase('exercise');
      if (circuit.exercises[currentExerciseIndex]?.duration) {
        const timeMatch = circuit.exercises[currentExerciseIndex].duration.match(/~?(\d+)s/);
        if (timeMatch) {
          setTimer(parseInt(timeMatch[1]));
        }
      }
    }
  }, [circuit, phase, currentExerciseIndex, currentRound, currentExercise]);
  
  // Timer logic - MUST be before any early returns
  useEffect(() => {
    if (isRunning && timer > 0) {
      timerRef.current = setTimeout(() => {
        setTimer(t => t - 1);
      }, 1000);
    } else if (isRunning && timer === 0) {
      handleTimerComplete();
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isRunning, timer, handleTimerComplete]);
  
  // Early return AFTER all hooks
  if (!circuit) return null;
  
  const startCircuit = () => {
    setPhase('exercise');
    setCurrentRound(0);
    setCurrentExerciseIndex(0);
    setIsRunning(true);
    const timeMatch = circuit.exercises[0].duration.match(/~?(\d+)s/);
    if (timeMatch) {
      setTimer(parseInt(timeMatch[1]));
    }
  };
  
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };
  
  const skipExercise = () => {
    handleTimerComplete();
  };
  
  // Intro Screen
  if (phase === 'intro') {
    return (
      <div className="bg-[#111111] rounded-xl overflow-hidden">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-white">{circuit.name}</h3>
            {onClose && (
              <button onClick={onClose} className="p-2 text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>
          
          <p className="text-gray-400 text-sm mb-6">{circuit.purpose}</p>
          
          {/* Circuit Stats */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-[#0A0A0A] rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-[#D4FF00]">{circuit.rounds}</p>
              <p className="text-xs text-gray-500">Rounds</p>
            </div>
            <div className="bg-[#0A0A0A] rounded-lg p-3 text-center">
              <p className="text-2xl font-bold text-white">{circuit.exercises.length}</p>
              <p className="text-xs text-gray-500">Exercises</p>
            </div>
            <div className="bg-[#0A0A0A] rounded-lg p-3 text-center">
              <p className="text-sm font-bold text-white">{circuit.restBetweenRounds}</p>
              <p className="text-xs text-gray-500">Rest</p>
            </div>
          </div>
          
          {/* Exercise List */}
          <div className="space-y-3 mb-6">
            <h4 className="text-sm font-medium text-gray-400">Exercises per round:</h4>
            {circuit.exercises.map((ex, i) => (
              <div key={i} className="bg-[#0A0A0A] rounded-lg p-3">
                <div className="flex items-center justify-between">
                  <p className="font-medium text-white">{ex.name}</p>
                  <span className="text-sm text-gray-500">{ex.duration}</span>
                </div>
                <p className="text-xs text-gray-500 mt-1">{ex.details}</p>
              </div>
            ))}
          </div>
          
          {/* Why Effective */}
          <div className="bg-[#D4FF00]/10 rounded-lg p-4 border border-[#D4FF00]/30 mb-6">
            <h4 className="text-sm font-medium text-[#D4FF00] mb-2">Why This Works</h4>
            <ul className="space-y-1">
              {circuit.whyEffective.map((reason, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="text-[#D4FF00]">•</span>
                  {reason}
                </li>
              ))}
            </ul>
          </div>
          
          <button
            onClick={startCircuit}
            className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5" />
            Start Circuit
          </button>
        </div>
      </div>
    );
  }
  
  // Complete Screen
  if (phase === 'complete') {
    return (
      <div className="bg-[#111111] rounded-xl p-6 text-center">
        <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto mb-4">
          <Check className="w-10 h-10 text-green-500" />
        </div>
        <h3 className="text-2xl font-bold text-white mb-2">Circuit Complete!</h3>
        <p className="text-gray-400 mb-6">
          You completed {circuit.rounds} rounds of {circuit.name}
        </p>
        
        <button
          onClick={() => {
            setPhase('intro');
            setCurrentRound(0);
            setCurrentExerciseIndex(0);
            setCompletedExercises(new Set());
          }}
          className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg"
        >
          Do Again
        </button>
        
        {onClose && (
          <button
            onClick={onClose}
            className="w-full py-3 text-gray-400 mt-2"
          >
            Close
          </button>
        )}
      </div>
    );
  }
  
  // Exercise Screen
  return (
    <div className="bg-[#111111] rounded-xl overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-xs text-gray-500">{circuit.name}</p>
            <p className="text-white font-bold">
              Round {currentRound + 1}/{circuit.rounds}
            </p>
          </div>
          {onClose && (
            <button onClick={onClose} className="p-2 text-gray-400 hover:text-white">
              <X className="w-5 h-5" />
            </button>
          )}
        </div>
        
        {/* Progress dots */}
        <div className="flex gap-1 mt-2">
          {circuit.exercises.map((_, i) => (
            <div
              key={i}
              className={cn(
                "h-1 flex-1 rounded-full transition-all",
                completedExercises.has(i) 
                  ? "bg-green-500"
                  : i === currentExerciseIndex
                  ? "bg-[#D4FF00]"
                  : "bg-[#222222]"
              )}
            />
          ))}
        </div>
      </div>
      
      {/* Main Content */}
      <div className="p-6">
        {currentExercise && (
          <motion.div
            key={currentExerciseIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-center"
          >
            <h4 className="text-xl font-bold text-white mb-2">{currentExercise.name}</h4>
            <p className="text-gray-400 text-sm mb-6">{currentExercise.details}</p>
            
            {/* Timer */}
            <div className={cn(
              "w-40 h-40 rounded-full flex items-center justify-center mx-auto mb-6 border-4",
              phase === 'rest' ? "border-blue-500" : "border-[#D4FF00]"
            )}>
              <div className="text-center">
                <p className="text-4xl font-bold text-white">{formatTime(timer)}</p>
                <p className="text-xs text-gray-500 mt-1">
                  {phase === 'rest' ? 'REST' : 'WORK'}
                </p>
              </div>
            </div>
            
            {/* Controls */}
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => setIsRunning(!isRunning)}
                className={cn(
                  "min-h-[48px] px-6 py-3 rounded-xl font-bold flex items-center gap-2",
                  isRunning 
                    ? "bg-[#0A0A0A] text-white border border-[#222222]"
                    : "bg-[#D4FF00] text-black"
                )}
              >
                {isRunning ? (
                  <>
                    <Pause className="w-5 h-5" />
                    Pause
                  </>
                ) : (
                  <>
                    <Play className="w-5 h-5" />
                    Resume
                  </>
                )}
              </button>
              
              <button
                onClick={skipExercise}
                className="min-h-[48px] px-6 py-3 bg-[#0A0A0A] text-gray-400 rounded-xl font-medium"
              >
                Skip
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
