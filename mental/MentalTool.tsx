'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  X, Brain, Play, Pause, RotateCcw, ChevronRight, ChevronLeft, 
  Target, Zap, Battery, Eye, Moon, Wind, CheckCircle, AlertCircle,
  Clock, Heart, Frown, Sun
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { mentalTools, mentalCues, visualizationScripts, journalPrompts } from '@/lib/performance-data';

interface MentalToolProps {
  onComplete: () => void;
  onClose: () => void;
}

type ToolType = 'visualization' | 'breathing' | 'cue' | 'journal';
type CueContext = 'beforeTraining' | 'duringHardSessions' | 'beforeMatchTrial' | 'afterBadDay';

export default function MentalTool({ onComplete, onClose }: MentalToolProps) {
  const [activeTab, setActiveTab] = useState<'tools' | 'cues' | 'journal'>('tools');
  const [selectedTool, setSelectedTool] = useState<typeof mentalTools[0] | null>(null);
  const [selectedVisualization, setSelectedVisualization] = useState<keyof typeof visualizationScripts | null>(null);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [isRunning, setIsRunning] = useState(false);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [stepTimeRemaining, setStepTimeRemaining] = useState(0);
  
  // Breathing exercise state
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold1' | 'exhale' | 'hold2'>('inhale');
  const [breathingCount, setBreathingCount] = useState(4);
  const [breathingCycles, setBreathingCycles] = useState(0);
  
  // Cues state
  const [cueContext, setCueContext] = useState<CueContext>('beforeTraining');
  const [selectedCues, setSelectedCues] = useState<string[]>([]);
  
  // Journal state
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [journalEntry, setJournalEntry] = useState('');

  const timerRef = useRef<NodeJS.Timeout | null>(null);
  const breathingRef = useRef<NodeJS.Timeout | null>(null);

  // Timer logic for tools
  useEffect(() => {
    if (isRunning && stepTimeRemaining > 0) {
      timerRef.current = setTimeout(() => {
        setStepTimeRemaining((t) => t - 1);
        setTimeRemaining((t) => t - 1);
      }, 1000);
    } else if (isRunning && stepTimeRemaining === 0 && selectedTool) {
      // Move to next step
      const durationMinutes = parseInt(selectedTool.duration);
      const totalSeconds = durationMinutes * 60;
      const stepDuration = totalSeconds / 3; // Divide into 3 steps
      
      if (currentStepIndex < 2) {
        setCurrentStepIndex((i) => i + 1);
        setStepTimeRemaining(stepDuration);
      } else {
        setIsRunning(false);
      }
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isRunning, stepTimeRemaining, currentStepIndex, selectedTool]);

  // Breathing exercise logic
  useEffect(() => {
    if (isRunning && selectedTool?.name === "Regulated Breathing (Box Breathing)") {
      const phases: ('inhale' | 'hold1' | 'exhale' | 'hold2')[] = ['inhale', 'hold1', 'exhale', 'hold2'];
      const currentIndex = phases.indexOf(breathingPhase);
      
      breathingRef.current = setTimeout(() => {
        if (breathingCount > 1) {
          setBreathingCount((c) => c - 1);
        } else {
          // Move to next phase
          const nextIndex = (currentIndex + 1) % 4;
          setBreathingPhase(phases[nextIndex]);
          setBreathingCount(4);
          
          if (nextIndex === 0) {
            setBreathingCycles((c) => c + 1);
            if (breathingCycles >= 3) { // 4 complete cycles = ~2 minutes
              setIsRunning(false);
            }
          }
        }
      }, 1000);
    }
    return () => {
      if (breathingRef.current) clearTimeout(breathingRef.current);
    };
  }, [isRunning, breathingPhase, breathingCount, breathingCycles, selectedTool]);

  const startTool = (tool: typeof mentalTools[0]) => {
    setSelectedTool(tool);
    const durationMinutes = parseInt(tool.duration);
    const totalSeconds = durationMinutes * 60;
    setTimeRemaining(totalSeconds);
    setCurrentStepIndex(0);
    setStepTimeRemaining(totalSeconds / 3);
    setIsRunning(true);
    setBreathingPhase('inhale');
    setBreathingCount(4);
    setBreathingCycles(0);
  };

  const togglePause = () => {
    setIsRunning(!isRunning);
  };

  const resetTool = () => {
    if (selectedTool) {
      const durationMinutes = parseInt(selectedTool.duration);
      const totalSeconds = durationMinutes * 60;
      setTimeRemaining(totalSeconds);
      setCurrentStepIndex(0);
      setStepTimeRemaining(totalSeconds / 3);
      setIsRunning(false);
      setBreathingCycles(0);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const parseDuration = (duration: string) => {
    const match = duration.match(/(\d+)/);
    return match ? parseInt(match[1]) : 2;
  };

  // Tool running screen
  if (selectedTool && isRunning) {
    const progress = selectedTool.duration.includes('minute') 
      ? ((parseDuration(selectedTool.duration) * 60 - timeRemaining) / (parseDuration(selectedTool.duration) * 60)) * 100
      : 50;

    // Special breathing exercise UI
    if (selectedTool.name === "Regulated Breathing (Box Breathing)") {
      return (
        <div className="fixed inset-0 bg-black z-[100] flex flex-col">
          <header className="flex items-center justify-between px-4 py-4 border-b border-[#222222]">
            <button onClick={() => setSelectedTool(null)} className="p-2 -ml-2 text-gray-400">
              <X className="w-6 h-6" />
            </button>
            <h2 className="font-medium text-white">Box Breathing</h2>
            <button onClick={resetTool} className="p-2 -mr-2 text-gray-400">
              <RotateCcw className="w-5 h-5" />
            </button>
          </header>

          <div className="flex-1 flex flex-col items-center justify-center px-8">
            <div className="relative w-64 h-64 mb-8">
              <div 
                className={cn(
                  "absolute inset-0 rounded-2xl border-4 transition-all duration-1000",
                  breathingPhase === 'inhale' ? "border-[#D4FF00] scale-100" :
                  breathingPhase === 'hold1' ? "border-[#D4FF00] scale-100" :
                  breathingPhase === 'exhale' ? "border-blue-400 scale-75" :
                  "border-blue-400 scale-75"
                )}
                style={{
                  animation: breathingPhase === 'inhale' ? 'grow 4s ease-in-out' :
                           breathingPhase === 'exhale' ? 'shrink 4s ease-in-out' : 'none'
                }}
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-6xl font-bold text-[#D4FF00]">{breathingCount}</p>
                  <p className="text-lg text-white mt-2 capitalize">{breathingPhase === 'hold1' ? 'Hold' : breathingPhase === 'hold2' ? 'Hold' : breathingPhase}</p>
                </div>
              </div>
            </div>

            <p className="text-gray-400 text-sm mb-4">
              Cycle {breathingCycles + 1} of 4
            </p>

            <div className="flex gap-4">
              {[1, 2, 3, 4].map((phase, i) => (
                <div
                  key={i}
                  className={cn(
                    "w-12 h-12 rounded-full flex items-center justify-center text-sm font-bold",
                    i < breathingCycles ? "bg-[#D4FF00] text-black" :
                    i === breathingCycles ? "bg-[#D4FF00]/20 border-2 border-[#D4FF00] text-[#D4FF00]" :
                    "bg-[#222222] text-gray-500"
                  )}
                >
                  {phase}
                </div>
              ))}
            </div>
          </div>

          <div className="px-8 pb-8">
            <button
              onClick={togglePause}
              className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
            >
              <Pause className="w-5 h-5" /> Pause
            </button>
          </div>
        </div>
      );
    }

    // Regular tool UI
    const steps = selectedTool.protocol.split('.').filter(s => s.trim());

    return (
      <div className="fixed inset-0 bg-black z-[100] flex flex-col">
        <header className="flex items-center justify-between px-4 py-4 border-b border-[#222222]">
          <button onClick={() => setSelectedTool(null)} className="p-2 -ml-2 text-gray-400">
            <X className="w-6 h-6" />
          </button>
          <h2 className="font-medium text-white text-center max-w-[200px]">{selectedTool.name}</h2>
          <button onClick={resetTool} className="p-2 -mr-2 text-gray-400">
            <RotateCcw className="w-5 h-5" />
          </button>
        </header>

        <div className="h-1 bg-[#222222]">
          <div
            className="h-full bg-[#D4FF00] transition-all duration-1000"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex-1 flex flex-col items-center justify-center px-8">
          <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mb-6">
            <Brain className="w-8 h-8 text-[#D4FF00]" />
          </div>
          
          <motion.div
            key={currentStepIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <p className="text-xl text-white leading-relaxed mb-4">
              {steps[currentStepIndex] || selectedTool.protocol}
            </p>
            <p className="text-sm text-gray-500">{selectedTool.purpose}</p>
          </motion.div>
        </div>

        <div className="px-8 pb-8">
          <div className="text-center mb-4">
            <p className="text-5xl font-bold text-[#D4FF00]">{formatTime(timeRemaining)}</p>
            <p className="text-sm text-gray-500 mt-1">
              Step {currentStepIndex + 1}/3
            </p>
          </div>
          <button
            onClick={togglePause}
            className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg flex items-center justify-center gap-2"
          >
            {isRunning ? (
              <>
                <Pause className="w-5 h-5" /> Pause
              </>
            ) : (
              <>
                <Play className="w-5 h-5" /> Resume
              </>
            )}
          </button>
        </div>
      </div>
    );
  }

  // Visualization screen
  if (selectedVisualization) {
    const viz = visualizationScripts[selectedVisualization];
    
    return (
      <div className="fixed inset-0 bg-black z-[100] overflow-y-auto">
        <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-10">
          <div className="flex items-center justify-between px-4 py-4">
            <button onClick={() => setSelectedVisualization(null)} className="p-2 -ml-2 text-gray-400">
              <X className="w-6 h-6" />
            </button>
            <h2 className="font-bold text-white">{viz.name}</h2>
            <div className="w-10" />
          </div>
        </header>

        <div className="px-4 py-6 space-y-4">
          {viz.steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#111111] rounded-2xl p-5"
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-full bg-[#D4FF00] text-black flex items-center justify-center font-bold">
                  {step.step}
                </div>
                <div>
                  <p className="font-medium text-white">{step.name}</p>
                  <p className="text-xs text-gray-500">{step.duration}</p>
                </div>
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">{step.details}</p>
              {step.scenarios && (
                <ul className="mt-3 space-y-2">
                  {step.scenarios.map((scenario, i) => (
                    <li key={i} className="text-sm text-gray-400 flex items-start gap-2">
                      <Eye className="w-4 h-4 mt-0.5 text-[#D4FF00] flex-shrink-0" />
                      {scenario}
                    </li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}

          <button
            onClick={onComplete}
            className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg mt-6"
          >
            Complete Visualization
          </button>
        </div>
      </div>
    );
  }

  // Main screen
  return (
    <div className="fixed inset-0 bg-black z-[100] overflow-y-auto">
      <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={onClose} className="p-2 -ml-2 text-gray-400">
            <X className="w-6 h-6" />
          </button>
          <h2 className="font-bold text-white">Mental Prep</h2>
          <button
            onClick={onComplete}
            className="text-[#D4FF00] font-medium text-sm"
          >
            Skip
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-[#222222]">
          {[
            { id: 'tools', label: 'Tools' },
            { id: 'cues', label: 'Cues' },
            { id: 'journal', label: 'Journal' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={cn(
                'flex-1 py-3 text-sm font-medium transition-all',
                activeTab === tab.id
                  ? 'text-[#D4FF00] border-b-2 border-[#D4FF00]'
                  : 'text-gray-500'
              )}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      <div className="px-4 py-6">
        <AnimatePresence mode="wait">
          {activeTab === 'tools' && (
            <motion.div
              key="tools"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              {/* Quick Tools */}
              <div className="space-y-3">
                {mentalTools.slice(0, 5).map((tool) => (
                  <button
                    key={tool.name}
                    onClick={() => startTool(tool)}
                    className="w-full p-4 bg-[#111111] rounded-xl text-left border border-[#222222] hover:border-[#D4FF00] transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">{tool.name}</p>
                        <p className="text-sm text-gray-500">{tool.duration} • {tool.whenToUse}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-500" />
                    </div>
                    <p className="text-xs text-gray-600 mt-2">{tool.purpose}</p>
                  </button>
                ))}
              </div>

              {/* Visualization Scripts */}
              <div className="mt-6">
                <h3 className="text-sm font-medium text-gray-400 mb-3">Visualization Scripts</h3>
                {Object.entries(visualizationScripts).map(([key, viz]) => (
                  <button
                    key={key}
                    onClick={() => setSelectedVisualization(key as keyof typeof visualizationScripts)}
                    className="w-full p-4 bg-[#111111] rounded-xl text-left border border-[#222222] mb-3 hover:border-[#D4FF00] transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">{viz.name}</p>
                        <p className="text-sm text-gray-500">{viz.duration}</p>
                      </div>
                      <Eye className="w-5 h-5 text-[#D4FF00]" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'cues' && (
            <motion.div
              key="cues"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
            >
              {/* Context Tabs */}
              <div className="flex gap-2 overflow-x-auto pb-4 mb-4">
                {Object.keys(mentalCues).map((ctx) => (
                  <button
                    key={ctx}
                    onClick={() => setCueContext(ctx as CueContext)}
                    className={cn(
                      'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
                      cueContext === ctx
                        ? 'bg-[#D4FF00] text-black'
                        : 'bg-[#111111] text-gray-400 border border-[#222222]'
                    )}
                  >
                    {ctx.replace(/([A-Z])/g, ' $1').trim()}
                  </button>
                ))}
              </div>

              {/* Cues List */}
              <div className="space-y-3">
                {mentalCues[cueContext].map((cueObj) => (
                  <button
                    key={cueObj.cue}
                    onClick={() => {
                      if (selectedCues.includes(cueObj.cue)) {
                        setSelectedCues(selectedCues.filter((c) => c !== cueObj.cue));
                      } else {
                        setSelectedCues([...selectedCues, cueObj.cue]);
                      }
                    }}
                    className={cn(
                      'w-full p-4 rounded-xl text-left transition-all',
                      selectedCues.includes(cueObj.cue)
                        ? 'bg-[#D4FF00]/20 border-2 border-[#D4FF00]'
                        : 'bg-[#111111] border border-[#222222]'
                    )}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <p className="font-medium text-white">{cueObj.cue}</p>
                      {selectedCues.includes(cueObj.cue) && (
                        <CheckCircle className="w-5 h-5 text-[#D4FF00]" />
                      )}
                    </div>
                    <p className="text-sm text-gray-400">{cueObj.when}</p>
                    <p className="text-xs text-gray-600 mt-1">{cueObj.purpose}</p>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'journal' && (
            <motion.div
              key="journal"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-4"
            >
              <div className="bg-[#111111] rounded-2xl p-5">
                <div className="flex items-center justify-between mb-3">
                  <span className="text-xs text-gray-500 px-2 py-1 bg-[#222222] rounded-full">
                    {journalPrompts[currentPromptIndex].timing}
                  </span>
                  <div className="flex gap-2">
                    <button
                      onClick={() => setCurrentPromptIndex(Math.max(0, currentPromptIndex - 1))}
                      className="p-1 text-gray-400 disabled:opacity-30"
                      disabled={currentPromptIndex === 0}
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      onClick={() => setCurrentPromptIndex(Math.min(journalPrompts.length - 1, currentPromptIndex + 1))}
                      className="p-1 text-gray-400 disabled:opacity-30"
                      disabled={currentPromptIndex === journalPrompts.length - 1}
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>
                  </div>
                </div>
                
                <p className="text-lg text-white font-medium mb-1">
                  {journalPrompts[currentPromptIndex].prompt}
                </p>
                <p className="text-sm text-gray-500">
                  Purpose: {journalPrompts[currentPromptIndex].purpose}
                </p>
              </div>

              <textarea
                value={journalEntry}
                onChange={(e) => setJournalEntry(e.target.value)}
                placeholder="Write your reflection here..."
                rows={6}
                className="w-full bg-[#111111] border border-[#222222] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-[#D4FF00] focus:outline-none resize-none"
              />

              <button
                onClick={onComplete}
                disabled={!journalEntry.trim()}
                className={cn(
                  'w-full min-h-[56px] py-4 rounded-2xl font-bold text-lg transition-all',
                  journalEntry.trim()
                    ? 'bg-[#D4FF00] text-black'
                    : 'bg-[#222222] text-gray-600'
                )}
              >
                Save Entry
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
