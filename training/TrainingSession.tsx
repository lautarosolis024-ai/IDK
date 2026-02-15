'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Play,
  Pause,
  SkipForward,
  ChevronDown,
  ChevronUp,
  Check,
  Clock,
  Dumbbell,
  Timer,
  Zap,
  AlertCircle,
  Flame,
  Target,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import BodyMap, { BodyMapData } from '@/components/bodymap/BodyMap';
import { mdxMicrocycle } from '@/lib/performance-data';

interface TrainingSessionProps {
  onComplete: () => void;
  onClose: () => void;
  aiSession?: any; // AI-generated session from LLM
}

type SessionPhase = 'setup' | 'warmup' | 'main' | 'cooldown' | 'post_session';
type PostStep = 'bodymap' | 'srpe' | 'debrief' | 'complete';

interface Exercise {
  id: string;
  name: string;
  category: string;
  sets: number;
  reps: string;
  restSec: number;
  cue1?: string;
  cue2?: string;
  cue3?: string;
  duration?: number; // in seconds for timed segments
  workSeconds?: number;
  restSeconds?: number;
  intervalSets?: number;
  isPintusSegment?: boolean;
  details?: string;
}

// MD-4 Peak Load Session (180 min) from Pintus
const md4PeakLoadSession: Exercise[] = [
  { 
    id: 'p1', 
    name: 'Dynamic Warm-up', 
    category: 'warmup', 
    sets: 1, 
    reps: '20 min', 
    restSec: 0, 
    duration: 1200,
    isPintusSegment: true,
    details: 'Joint mobility, myofascial activation, dynamic stretching',
    cue1: 'Progressively increase intensity',
    cue2: 'Focus on hip mobility and ankle dorsiflexion',
    cue3: 'Activate glutes and core'
  },
  { 
    id: 'p2', 
    name: 'High-Intensity Running', 
    category: 'main', 
    sets: 1, 
    reps: '20 min', 
    restSec: 600, 
    duration: 1200,
    isPintusSegment: true,
    details: 'High-intensity running, metabolic threshold assessment',
    cue1: 'Push to metabolic threshold',
    cue2: 'Monitor breathing patterns',
    cue3: 'Stay mentally focused'
  },
  { 
    id: 'p3', 
    name: 'Rehydration & Transition', 
    category: 'main', 
    sets: 1, 
    reps: '10 min', 
    restSec: 0, 
    duration: 600,
    isPintusSegment: true,
    details: 'Fluid intake calibrated to sweat rate',
  },
  { 
    id: 'p4', 
    name: 'Structural Strength', 
    category: 'main', 
    sets: 1, 
    reps: '40 min', 
    restSec: 0, 
    duration: 2400,
    isPintusSegment: true,
    details: 'Weights, dumbbells, bars - posterior chain and core',
    cue1: 'Focus on compound movements',
    cue2: 'Maintain form under fatigue',
    cue3: 'Progressive loading where possible'
  },
  { 
    id: 'p5', 
    name: 'Technical Pressing Circuits', 
    category: 'main', 
    sets: 1, 
    reps: '30 min', 
    restSec: 0, 
    duration: 1800,
    isPintusSegment: true,
    details: '4v4 or 5v5 SSG with 1-touch restrictions',
    cue1: 'Quick decision making',
    cue2: 'Press as a unit',
    cue3: 'High intensity ball work'
  },
  { 
    id: 'p6', 
    name: 'Intermittent Circuits', 
    category: 'main', 
    sets: 1, 
    reps: '30 min', 
    restSec: 0, 
    duration: 1800,
    isPintusSegment: true,
    details: '30-30 runs at 100% MAS with active recovery at 50%',
    cue1: '100% effort during work phase',
    cue2: 'Active recovery at 50% MAS (9 km/h jog)',
    cue3: 'Clear metabolic byproducts while in motion'
  },
  { 
    id: 'p7', 
    name: 'Explosive Finishers', 
    category: 'main', 
    sets: 1, 
    reps: '20 min', 
    restSec: 0, 
    duration: 1200,
    isPintusSegment: true,
    details: 'Short-burst sprints (5-10m) and plyometric jumps under fatigue',
    cue1: 'Maximal effort despite fatigue',
    cue2: 'Quality over quantity',
    cue3: 'Explosive power focus'
  },
  { 
    id: 'p8', 
    name: 'Metabolic Cool-down', 
    category: 'cooldown', 
    sets: 1, 
    reps: '10 min', 
    restSec: 0, 
    duration: 600,
    isPintusSegment: true,
    details: 'Slow jogging and static stretching',
    cue1: 'Gradual heart rate reduction',
    cue2: 'Focus on major muscle groups',
    cue3: 'Begin recovery process'
  },
];

// Standard session (would be AI-generated in production)
const standardSession: Exercise[] = [
  { id: 'w1', name: 'Leg Swings', category: 'warmup', sets: 1, reps: '10 each side', restSec: 0 },
  { id: 'w2', name: 'Hip Circles', category: 'warmup', sets: 1, reps: '10 each direction', restSec: 0 },
  { id: 'w3', name: "World's Greatest Stretch", category: 'warmup', sets: 2, reps: '5 each side', restSec: 30 },
  { id: 'w4', name: 'Glute Bridges', category: 'warmup', sets: 2, reps: '10', restSec: 30 },
  { id: 'm1', name: 'Trap Bar Deadlift', category: 'main', sets: 4, reps: '6-8', restSec: 120, cue1: 'Hips back', cue2: 'Neutral spine', cue3: 'Drive through heels' },
  { id: 'm2', name: 'Bulgarian Split Squat', category: 'main', sets: 3, reps: '8 each', restSec: 90, cue1: 'Front knee tracks over toes', cue2: 'Control the descent', cue3: 'Drive through front heel' },
  { id: 'm3', name: 'Hip Thrust', category: 'main', sets: 4, reps: '10-12', restSec: 90, cue1: 'Squeeze glutes at top', cue2: 'Full hip extension', cue3: 'Controlled tempo' },
];

export default function TrainingSession({ onComplete, onClose, aiSession }: TrainingSessionProps) {
  // Determine session type based on what's provided
  const initialSessionType = aiSession ? 'ai' : 'standard';
  const [sessionType, setSessionType] = useState<'standard' | 'md4_peak' | 'ai'>(initialSessionType);
  const [phase, setPhase] = useState<SessionPhase>(aiSession ? 'warmup' : 'setup');
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [completedExercises, setCompletedExercises] = useState<Set<string>>(new Set());
  const [showFormCues, setShowFormCues] = useState(true);
  
  // Timer state
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [timerSeconds, setTimerSeconds] = useState(0);
  const [timerMode, setTimerMode] = useState<'work' | 'rest' | 'countdown' | 'segment'>('countdown');
  const [intervalSet, setIntervalSet] = useState(0);
  
  // Session timing
  const [sessionStartTime, setSessionStartTime] = useState<Date | null>(null);
  const [totalElapsed, setTotalElapsed] = useState(0);
  
  // Post-session state
  const [postStep, setPostStep] = useState<PostStep>('bodymap');
  const [sRPE, setSRPE] = useState(5);
  const [performanceRating, setPerformanceRating] = useState(5);
  const [positiveNote, setPositiveNote] = useState('');
  const [bodyMapData, setBodyMapData] = useState<BodyMapData | null>(null);
  
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Convert AI session to Exercise format
  const convertAISessionToExercises = useCallback((aiSession: any): Exercise[] => {
    if (!aiSession?.exercises) return standardSession;
    
    return aiSession.exercises.map((ex: any, i: number) => ({
      id: ex.id || `ai_${i}`,
      name: ex.name,
      category: ex.category || 'main',
      sets: ex.sets || 1,
      reps: ex.reps || '',
      restSec: ex.restSec || 60,
      duration: ex.duration ? ex.duration * 60 : undefined,
      cue1: ex.formCues?.[0] || ex.how?.substring(0, 50),
      cue2: ex.formCues?.[1],
      cue3: ex.formCues?.[2],
      details: ex.why ? `WHY: ${ex.why}` : undefined,
      isPintusSegment: false,
    }));
  }, []);

  // Get session based on type
  const currentSession = sessionType === 'ai' 
    ? convertAISessionToExercises(aiSession) 
    : sessionType === 'md4_peak' 
      ? md4PeakLoadSession 
      : standardSession;
  
  // Session metadata
  const sessionName = aiSession?.sessionName || (sessionType === 'md4_peak' ? 'MD-4 Peak Load' : 'Standard Session');
  const totalSessionDuration = aiSession?.duration || (sessionType === 'md4_peak' ? 180 : 60);

  // Get current exercises based on phase
  const currentExercises = currentSession.filter((e) => {
    if (phase === 'warmup') return e.category === 'warmup';
    if (phase === 'main') return e.category === 'main';
    if (phase === 'cooldown') return e.category === 'cooldown';
    return false;
  });

  const currentExercise = currentExercises[currentExerciseIndex];
  const isTimedSegment = currentExercise?.duration !== undefined;

  // Handle exercise completion - defined early with useCallback
  const handleExerciseComplete = useCallback(() => {
    if (currentExercise) {
      setCompletedExercises((prev) => new Set(prev).add(currentExercise.id));
    }
    
    if (currentExerciseIndex < currentExercises.length - 1) {
      setCurrentExerciseIndex((i) => i + 1);
      setIsTimerRunning(false);
      setTimerSeconds(0);
      setShowFormCues(false);
    } else {
      // Phase complete
      if (phase === 'warmup') {
        setPhase('main');
        setCurrentExerciseIndex(0);
      } else if (phase === 'main') {
        const hasCooldown = currentSession.some(e => e.category === 'cooldown');
        if (hasCooldown) {
          setPhase('cooldown');
          setCurrentExerciseIndex(0);
        } else {
          setPhase('post_session');
        }
      } else if (phase === 'cooldown') {
        setPhase('post_session');
      }
    }
  }, [currentExercise, currentExerciseIndex, currentExercises.length, phase, currentSession]);

  // Start session timer
  useEffect(() => {
    if (phase !== 'setup' && !sessionStartTime) {
      setSessionStartTime(new Date());
    }
  }, [phase, sessionStartTime]);

  // Total elapsed timer
  useEffect(() => {
    const interval = setInterval(() => {
      if (sessionStartTime) {
        setTotalElapsed(Math.floor((Date.now() - sessionStartTime.getTime()) / 1000));
      }
    }, 1000);
    return () => clearInterval(interval);
  }, [sessionStartTime]);

  // Timer logic
  useEffect(() => {
    if (isTimerRunning && timerSeconds > 0) {
      timerRef.current = setTimeout(() => {
        setTimerSeconds((s) => s - 1);
      }, 1000);
    } else if (isTimerRunning && timerSeconds === 0) {
      // Timer complete - vibrate if available
      if (navigator.vibrate) {
        navigator.vibrate([200, 100, 200]);
      }
      
      if (isTimedSegment) {
        setIsTimerRunning(false);
        handleExerciseComplete();
      } else if (timerMode === 'countdown') {
        setIsTimerRunning(false);
      }
    }
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, [isTimerRunning, timerSeconds, timerMode, isTimedSegment, handleExerciseComplete]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    if (mins >= 60) {
      const hours = Math.floor(mins / 60);
      const remainingMins = mins % 60;
      return `${hours}:${remainingMins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const startSession = (type: 'standard' | 'md4_peak') => {
    setSessionType(type);
    setPhase('warmup');
    setCurrentExerciseIndex(0);
  };

  const startSegmentTimer = () => {
    if (currentExercise?.duration) {
      setTimerMode('segment');
      setTimerSeconds(currentExercise.duration);
      setIsTimerRunning(true);
    }
  };

  const startRestTimer = () => {
    if (currentExercise?.restSec) {
      setTimerMode('countdown');
      setTimerSeconds(currentExercise.restSec);
      setIsTimerRunning(true);
    }
  };

  const handlePostSessionComplete = () => {
    const sessionData = {
      date: new Date().toISOString(),
      duration: totalElapsed,
      sRPE,
      loadAU: sRPE * Math.floor(totalElapsed / 60),
      performanceRating,
      positiveNote,
      bodyMap: bodyMapData,
      sessionType,
    };
    localStorage.setItem(`laucha_session_${new Date().toDateString()}`, JSON.stringify(sessionData));
    onComplete();
  };

  // Session type selection
  if (phase === 'setup') {
    // Determine today's MD-X day
    const getMDDay = () => {
      const weeklyPlan = localStorage.getItem('laucha_weekly_plan');
      if (weeklyPlan) {
        const plan = JSON.parse(weeklyPlan);
        const today = new Date();
        const matchDay = plan.matchDay ? new Date(plan.matchDay) : null;
        if (matchDay) {
          const diff = Math.ceil((matchDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
          if (diff === 0) return 'MD';
          if (diff > 0) return `MD-${diff}`;
          return `MD+${Math.abs(diff)}`;
        }
      }
      return null;
    };

    const mdDay = getMDDay();
    const isMD4 = mdDay === 'MD-4';

    return (
      <div className="fixed inset-0 bg-black z-[100] flex flex-col">
        <header className="flex items-center justify-between px-4 py-4 border-b border-[#222222]">
          <button onClick={onClose} className="p-2 -ml-2 text-gray-400">
            <X className="w-6 h-6" />
          </button>
          <h2 className="font-bold text-white">Select Session</h2>
          <div className="w-10" />
        </header>

        <div className="flex-1 px-4 py-6 space-y-4">
          {isMD4 && (
            <div className="bg-[#D4FF00]/10 border border-[#D4FF00] rounded-xl p-4 mb-4">
              <div className="flex items-center gap-2 mb-2">
                <Flame className="w-5 h-5 text-[#D4FF00]" />
                <span className="text-[#D4FF00] font-bold">MD-4 Peak Load Detected</span>
              </div>
              <p className="text-sm text-gray-400">
                Today is your highest volume day. The Marathon session is recommended.
              </p>
            </div>
          )}

          {/* Pintus MD-4 Peak Load Session */}
          <button
            onClick={() => startSession('md4_peak')}
            className={cn(
              "w-full p-5 rounded-2xl text-left border transition-all",
              isMD4 
                ? "bg-[#D4FF00]/10 border-[#D4FF00]" 
                : "bg-[#111111] border-[#222222] hover:border-[#D4FF00]/50"
            )}
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className={cn(
                  "w-12 h-12 rounded-xl flex items-center justify-center",
                  isMD4 ? "bg-[#D4FF00]/20" : "bg-[#222222]"
                )}>
                  <Flame className={cn("w-6 h-6", isMD4 ? "text-[#D4FF00]" : "text-gray-400")} />
                </div>
                <div>
                  <p className="font-bold text-white">MD-4 Peak Load</p>
                  <p className="text-sm text-gray-500">Pintus "The Marathon" Session</p>
                </div>
              </div>
              <span className="text-[#D4FF00] font-bold">180 min</span>
            </div>
            <div className="flex gap-2 mt-3 flex-wrap">
              <span className="text-xs px-2 py-1 bg-[#1A1A1A] rounded-full text-gray-400">Intensity: 9/10</span>
              <span className="text-xs px-2 py-1 bg-[#1A1A1A] rounded-full text-gray-400">Volume: 10/10</span>
              <span className="text-xs px-2 py-1 bg-[#1A1A1A] rounded-full text-gray-400">CNS: 8/10</span>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Maximum metabolic conditioning with high-intensity running, strength work, SSGs, and intermittent circuits.
            </p>
          </button>

          {/* Standard Session */}
          <button
            onClick={() => startSession('standard')}
            className="w-full p-5 rounded-2xl text-left bg-[#111111] border border-[#222222] hover:border-[#D4FF00]/50 transition-all"
          >
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-[#222222] flex items-center justify-center">
                  <Dumbbell className="w-6 h-6 text-gray-400" />
                </div>
                <div>
                  <p className="font-bold text-white">Standard Session</p>
                  <p className="text-sm text-gray-500">Strength & Conditioning</p>
                </div>
              </div>
              <span className="text-gray-400 font-bold">60 min</span>
            </div>
            <p className="text-xs text-gray-500 mt-3">
              Compound lifts, unilateral work, and metabolic conditioning.
            </p>
          </button>

          {/* Session Info */}
          <div className="bg-[#111111] rounded-xl p-4 mt-6">
            <h3 className="font-medium text-white mb-3 flex items-center gap-2">
              <Target className="w-4 h-4 text-[#D4FF00]" />
              Today's Focus
            </h3>
            <p className="text-sm text-gray-400">
              {isMD4 
                ? "Peak Load: This is your highest volume day of the microcycle. Embrace the marathon mindset - 180 minutes of maximum metabolic conditioning."
                : "Focus on quality movement and progressive overload. Listen to your body and adjust intensity as needed."
              }
            </p>
          </div>
        </div>
      </div>
    );
  }

  // Render post-session flow
  if (phase === 'post_session') {
    return (
      <div className="fixed inset-0 bg-black z-[100] overflow-y-auto">
        <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-10">
          <div className="px-4 py-4">
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">Session Complete</h2>
              <span className="text-[#D4FF00] font-medium">{formatTime(totalElapsed)}</span>
            </div>
            <div className="flex gap-2 mt-2">
              {(['bodymap', 'srpe', 'debrief', 'complete'] as PostStep[]).map((s, i) => (
                <div
                  key={s}
                  className={cn(
                    'h-1 flex-1 rounded-full transition-all',
                    ['bodymap', 'srpe', 'debrief', 'complete'].indexOf(postStep) >= i
                      ? 'bg-[#D4FF00]'
                      : 'bg-[#222222]'
                  )}
                />
              ))}
            </div>
          </div>
        </header>

        <div className="px-4 py-6">
          <AnimatePresence mode="wait">
            {postStep === 'bodymap' && (
              <motion.div
                key="bodymap"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-white">Body Map</h3>
                  <p className="text-gray-500 text-sm">Mark any soreness from today's session</p>
                </div>
                <BodyMap
                  timing="post_session"
                  onComplete={(data) => {
                    setBodyMapData(data);
                    setPostStep('srpe');
                  }}
                  onClose={() => setPostStep('srpe')}
                />
              </motion.div>
            )}

            {postStep === 'srpe' && (
              <motion.div
                key="srpe"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
                    <Timer className="w-8 h-8 text-[#D4FF00]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Session RPE</h3>
                  <p className="text-gray-500 text-sm">How hard was this session overall?</p>
                </div>

                <div className="bg-[#111111] rounded-xl p-4">
                  <div className="grid grid-cols-5 gap-2 mb-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((val) => (
                      <button
                        key={val}
                        onClick={() => setSRPE(val)}
                        className={cn(
                          'py-3 rounded-lg font-medium transition-all',
                          sRPE === val
                            ? 'bg-[#D4FF00] text-black'
                            : 'bg-[#1A1A1A] text-gray-500'
                        )}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                  <div className="flex justify-between text-xs text-gray-600">
                    <span>Very Easy</span>
                    <span>Max Effort</span>
                  </div>
                </div>

                <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
                  <p className="text-sm text-gray-300">
                    Session Load: <span className="text-[#D4FF00] font-bold">{sRPE * Math.floor(totalElapsed / 60)} AU</span>
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    sRPE ({sRPE}) × Duration ({Math.floor(totalElapsed / 60)} min)
                  </p>
                </div>

                <button
                  onClick={() => setPostStep('debrief')}
                  className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg active:bg-[#B8D900] active:scale-[0.98] transition-all"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {postStep === 'debrief' && (
              <motion.div
                key="debrief"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
                    <Zap className="w-8 h-8 text-[#D4FF00]" />
                  </div>
                  <h3 className="text-xl font-bold text-white">Mental Debrief</h3>
                  <p className="text-gray-500 text-sm">Rate your performance</p>
                </div>

                <div className="bg-[#111111] rounded-xl p-4">
                  <label className="block text-sm text-gray-400 mb-3">Performance Rating</label>
                  <div className="grid grid-cols-5 gap-2 mb-2">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((val) => (
                      <button
                        key={val}
                        onClick={() => setPerformanceRating(val)}
                        className={cn(
                          'py-2 rounded-lg font-medium transition-all text-sm',
                          performanceRating === val
                            ? 'bg-[#D4FF00] text-black'
                            : 'bg-[#1A1A1A] text-gray-500'
                        )}
                      >
                        {val}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-[#111111] rounded-xl p-4">
                  <label className="block text-sm text-gray-400 mb-2">
                    Why as high as {performanceRating}? (Find the positive)
                  </label>
                  <textarea
                    value={positiveNote}
                    onChange={(e) => setPositiveNote(e.target.value)}
                    placeholder="What went well today?"
                    rows={3}
                    className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-3 py-2 text-white placeholder-gray-600 focus:border-[#D4FF00] focus:outline-none resize-none"
                  />
                </div>

                <button
                  onClick={handlePostSessionComplete}
                  className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg active:bg-[#B8D900] active:scale-[0.98] transition-all"
                >
                  Complete Session
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    );
  }

  // Main training UI
  return (
    <div className="fixed inset-0 bg-black z-[100]">
      {/* Header */}
      <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-10">
        <div className="flex items-center justify-between px-4 py-3">
          <button onClick={onClose} className="p-2 -ml-2 text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
          <div className="text-center">
            <p className="text-xs text-gray-500 uppercase tracking-wider">{phase}</p>
            <p className="text-white font-medium">
              {currentExerciseIndex + 1}/{currentExercises.length}
            </p>
          </div>
          <div className="text-right">
            <p className="text-[#D4FF00] font-medium">{formatTime(totalElapsed)}</p>
            {sessionType === 'md4_peak' && (
              <p className="text-xs text-gray-500">/ 3:00:00</p>
            )}
          </div>
        </div>
        {/* Exercise progress dots */}
        <div className="flex gap-1 px-4 pb-2 overflow-x-auto">
          {currentExercises.map((e, i) => (
            <div
              key={e.id}
              className={cn(
                'w-2 h-2 rounded-full flex-shrink-0 transition-all',
                completedExercises.has(e.id)
                  ? 'bg-green-500'
                  : i === currentExerciseIndex
                  ? 'bg-[#D4FF00]'
                  : 'bg-[#222222]'
              )}
            />
          ))}
        </div>
      </header>

      {/* Main Content */}
      <div className="flex flex-col items-center justify-center min-h-[60vh] px-4 py-6">
        {currentExercise && (
          <>
            {/* Exercise Name */}
            <motion.h2
              key={currentExercise.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-2xl font-bold text-white text-center mb-2"
            >
              {currentExercise.name}
            </motion.h2>

            {/* Pintus Segment Details */}
            {currentExercise.isPintusSegment && currentExercise.details && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-gray-400 text-center text-sm mb-6 max-w-xs"
              >
                {currentExercise.details}
              </motion.p>
            )}

            {/* Timer */}
            <div className="relative mb-8">
              <div
                className={cn(
                  'w-48 h-48 rounded-full flex items-center justify-center border-4',
                  timerMode === 'segment' && isTimerRunning
                    ? 'border-[#D4FF00]'
                    : timerMode === 'countdown' && isTimerRunning
                    ? 'border-blue-500'
                    : 'border-[#333333]'
                )}
              >
                <div className="text-center">
                  <p className="text-5xl font-bold text-white">{formatTime(timerSeconds || 0)}</p>
                  {isTimedSegment && (
                    <p className="text-sm text-gray-500 mt-1">
                      {currentExercise.reps}
                    </p>
                  )}
                </div>
              </div>
            </div>

            {/* Sets/Reps Info for non-timed exercises */}
            {!isTimedSegment && (
              <div className="flex gap-8 mb-6">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">{currentExercise.sets}</p>
                  <p className="text-xs text-gray-500">Sets</p>
                </div>
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">{currentExercise.reps}</p>
                  <p className="text-xs text-gray-500">Reps</p>
                </div>
                {currentExercise.restSec > 0 && (
                  <div className="text-center">
                    <p className="text-3xl font-bold text-white">{currentExercise.restSec}s</p>
                    <p className="text-xs text-gray-500">Rest</p>
                  </div>
                )}
              </div>
            )}

            {/* Controls */}
            <div className="flex gap-4">
              {isTimedSegment && !isTimerRunning && timerSeconds === 0 && (
                <button
                  onClick={startSegmentTimer}
                  className="min-h-[56px] px-8 py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg active:bg-[#B8D900] active:scale-[0.98] transition-all"
                >
                  <Play className="w-5 h-5 inline mr-2" />
                  Start Segment
                </button>
              )}
              {!isTimedSegment && !isTimerRunning && currentExercise.restSec > 0 && (
                <button
                  onClick={startRestTimer}
                  className="min-h-[56px] px-8 py-4 bg-[#111111] text-white rounded-2xl font-semibold text-lg border border-[#222222] active:bg-[#1A1A1A] active:scale-[0.98] transition-all"
                >
                  Start Rest
                </button>
              )}
              {isTimerRunning && (
                <button
                  onClick={() => setIsTimerRunning(false)}
                  className="min-h-[56px] px-8 py-4 bg-[#111111] text-white rounded-2xl font-bold text-lg border border-[#D4FF00] active:bg-[#1A1A1A] active:scale-[0.98] transition-all"
                >
                  <Pause className="w-6 h-6" />
                </button>
              )}
              {!isTimerRunning && timerSeconds === 0 && !isTimedSegment && (
                <button
                  onClick={handleExerciseComplete}
                  className="px-8 py-4 bg-green-500 text-black rounded-xl font-bold text-lg flex items-center gap-2"
                >
                  <Check className="w-6 h-6" />
                  Done
                </button>
              )}
              {isTimedSegment && !isTimerRunning && timerSeconds > 0 && (
                <button
                  onClick={() => setIsTimerRunning(true)}
                  className="px-8 py-4 bg-[#D4FF00] text-black rounded-xl font-bold text-lg flex items-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Resume
                </button>
              )}
              {isTimedSegment && !isTimerRunning && timerSeconds === 0 && (
                <button
                  onClick={handleExerciseComplete}
                  className="px-8 py-4 bg-green-500 text-black rounded-xl font-bold text-lg flex items-center gap-2"
                >
                  <Check className="w-6 h-6" />
                  Next
                </button>
              )}
            </div>
          </>
        )}
      </div>

      {/* Form Cues */}
      {currentExercise && (currentExercise.cue1 || currentExercise.cue2 || currentExercise.cue3) && (
        <div className="absolute bottom-24 left-0 right-0 px-4">
          <button
            onClick={() => setShowFormCues(!showFormCues)}
            className="w-full py-3 bg-[#111111] text-gray-400 rounded-xl font-medium flex items-center justify-center gap-2"
          >
            {showFormCues ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            Form Cues
          </button>
          <AnimatePresence>
            {showFormCues && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="bg-[#111111] rounded-xl mt-2 overflow-hidden"
              >
                <div className="p-4 space-y-2">
                  {currentExercise.cue1 && (
                    <p className="text-white text-sm">• {currentExercise.cue1}</p>
                  )}
                  {currentExercise.cue2 && (
                    <p className="text-white text-sm">• {currentExercise.cue2}</p>
                  )}
                  {currentExercise.cue3 && (
                    <p className="text-white text-sm">• {currentExercise.cue3}</p>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      )}

      {/* Skip Button */}
      <div className="absolute bottom-4 right-4">
        <button
          onClick={handleExerciseComplete}
          className="p-3 bg-[#111111] text-gray-400 rounded-full"
        >
          <SkipForward className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}
