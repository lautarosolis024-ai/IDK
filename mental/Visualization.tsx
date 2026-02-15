'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Play,
  Pause,
  SkipForward,
  RotateCcw,
  Eye,
  Clock,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface VisualizationProps {
  script: {
    id: string;
    name: string;
    category: string;
    duration: number;
    steps: Array<{ duration: number; text: string; instruction?: string }>;
  };
  onClose: () => void;
  onComplete?: () => void;
}

export default function Visualization({ script, onClose, onComplete }: VisualizationProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [stepTimer, setStepTimer] = useState(script.steps[0]?.duration || 30);
  const [totalElapsed, setTotalElapsed] = useState(0);

  const totalDuration = script.steps.reduce((sum, step) => sum + step.duration, 0);
  const progress = (totalElapsed / totalDuration) * 100;

  // Timer effect
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setStepTimer((t) => {
          if (t <= 1) {
            // Move to next step
            if (currentStep < script.steps.length - 1) {
              setCurrentStep((s) => s + 1);
              return script.steps[s + 1]?.duration || 30;
            } else {
              setIsPlaying(false);
              return 0;
            }
          }
          return t - 1;
        });
        setTotalElapsed((t) => Math.min(t + 1, totalDuration));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isPlaying, currentStep, script.steps, totalDuration]);

  const handleRestart = () => {
    setCurrentStep(0);
    setStepTimer(script.steps[0]?.duration || 30);
    setTotalElapsed(0);
    setIsPlaying(false);
  };

  const handleSkip = () => {
    if (currentStep < script.steps.length - 1) {
      setCurrentStep((s) => s + 1);
      setStepTimer(script.steps[s + 1]?.duration || 30);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const currentStepData = script.steps[currentStep];
  const remainingTime = totalDuration - totalElapsed;

  return (
    <div className="fixed inset-0 bg-black z-50 flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-[#222222]">
        <button onClick={onClose} className="p-2 rounded-lg hover:bg-[#1A1A1A]">
          <X className="w-6 h-6 text-gray-400" />
        </button>
        <div className="flex items-center gap-2">
          <Eye className="w-5 h-5 text-[#D4FF00]" />
          <span className="font-semibold">{script.name}</span>
        </div>
        <div className="w-10" />
      </div>

      {/* Progress Bar */}
      <div className="px-4 py-2">
        <div className="h-1 bg-[#1A1A1A] rounded-full overflow-hidden">
          <div
            className="h-full bg-[#D4FF00] transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>
        <div className="flex justify-between mt-1 text-xs text-gray-500">
          <span>{formatTime(totalElapsed)}</span>
          <span>{formatTime(remainingTime)}</span>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 text-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentStep}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Step Indicator */}
            <div className="flex items-center justify-center gap-2">
              {script.steps.map((_, i) => (
                <div
                  key={i}
                  className={cn(
                    'w-2 h-2 rounded-full transition-all',
                    i === currentStep
                      ? 'bg-[#D4FF00] w-4'
                      : i < currentStep
                      ? 'bg-[#D4FF00]/50'
                      : 'bg-[#333333]'
                  )}
                />
              ))}
            </div>

            {/* Timer Circle */}
            <div className="relative w-40 h-40 mx-auto">
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#1A1A1A"
                  strokeWidth="8"
                  fill="none"
                />
                <circle
                  cx="80"
                  cy="80"
                  r="70"
                  stroke="#D4FF00"
                  strokeWidth="8"
                  fill="none"
                  strokeDasharray={440}
                  strokeDashoffset={
                    440 - (440 * stepTimer) / (currentStepData?.duration || 30)
                  }
                  className="transition-all duration-1000"
                />
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-4xl font-bold font-mono">{stepTimer}</span>
              </div>
            </div>

            {/* Instruction Text */}
            <div className="max-w-md">
              <p className="text-xl font-medium mb-2">{currentStepData?.text}</p>
              {currentStepData?.instruction && (
                <p className="text-sm text-gray-400">{currentStepData.instruction}</p>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Controls */}
      <div className="p-6 border-t border-[#222222]">
        <div className="flex justify-center gap-4">
          <Button
            onClick={handleRestart}
            variant="outline"
            className="w-14 h-14 rounded-full border-[#333333]"
          >
            <RotateCcw className="w-5 h-5" />
          </Button>

          <Button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-16 h-16 rounded-full bg-[#D4FF00] text-black hover:bg-[#BFE000]"
          >
            {isPlaying ? (
              <Pause className="w-7 h-7" />
            ) : (
              <Play className="w-7 h-7 ml-1" />
            )}
          </Button>

          <Button
            onClick={handleSkip}
            variant="outline"
            className="w-14 h-14 rounded-full border-[#333333]"
          >
            <SkipForward className="w-5 h-5" />
          </Button>
        </div>

        <div className="text-center mt-4 text-xs text-gray-500">
          Step {currentStep + 1} of {script.steps.length}
        </div>
      </div>
    </div>
  );
}

// Sample visualization scripts for the library
export const visualizationScripts = [
  {
    id: '1',
    name: 'Pre-Match Visualization',
    category: 'pre_match',
    duration: 180,
    steps: [
      { duration: 30, text: 'Find a comfortable position. Close your eyes.', instruction: 'Take 3 deep breaths' },
      { duration: 30, text: 'Visualize walking onto the pitch.', instruction: 'Feel the grass under your feet' },
      { duration: 45, text: 'See yourself in your position. Feel your body strong and ready.', instruction: 'Connect with your role as CDM' },
      { duration: 45, text: 'Imagine making your first perfect tackle. The ball is yours.', instruction: 'Feel the confidence surge' },
      { duration: 30, text: 'Open your eyes when ready. You are prepared.', instruction: 'Take a final deep breath' },
    ],
  },
  {
    id: '2',
    name: 'Confidence Builder',
    category: 'confidence',
    duration: 120,
    steps: [
      { duration: 20, text: 'Close your eyes. Recall your best performance.', instruction: 'See it clearly in your mind' },
      { duration: 30, text: 'Feel the emotions of that day. The pride, the strength.', instruction: 'Let those feelings grow' },
      { duration: 40, text: 'Now see yourself today with those same qualities.', instruction: 'Transfer that excellence to now' },
      { duration: 30, text: 'You are that player. You are ready.', instruction: 'Open your eyes when ready' },
    ],
  },
  {
    id: '3',
    name: 'Recovery Visualization',
    category: 'recovery',
    duration: 300,
    steps: [
      { duration: 60, text: 'Lie down comfortably. Let your body relax.', instruction: 'Scan your body from head to toe' },
      { duration: 60, text: 'Visualize your muscles repairing. Getting stronger.', instruction: 'See the healing process' },
      { duration: 60, text: 'Feel energy returning to every part of your body.', instruction: 'Warmth spreading through you' },
      { duration: 60, text: 'You are recovering faster than ever before.', instruction: 'Trust the process' },
      { duration: 60, text: 'When ready, slowly return to full awareness.', instruction: 'Take your time' },
    ],
  },
];
