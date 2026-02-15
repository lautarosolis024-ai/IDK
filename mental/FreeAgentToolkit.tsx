'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Target,
  Heart,
  Brain,
  Zap,
  Users,
  Calendar,
  Trophy,
  ChevronRight,
  Check,
  X,
  AlertTriangle,
  Clock,
  Sparkles,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// 7 Free Agent Strategies from Abrahams methodology
const FREE_AGENT_STRATEGIES = [
  {
    id: 'motivation',
    title: 'Motivation Without Team Structure',
    icon: Zap,
    color: '#f59e0b',
    problem: 'No coach, no teammates, no external accountability',
    strategy: 'Intentional Training Model',
    description: 'You are your own Head of Performance. Treat every solo session as a Scheduled Professional Engagement.',
    actions: [
      'Wear your full kit - no shortcuts',
      'Use a whistle or timer for authenticity',
      'Set specific Mastery Goals before each session',
      'Reward yourself for completing challenging sessions',
    ],
    quote: '"What do I want? How badly do I want it? How much am I willing to suffer?"',
  },
  {
    id: 'rejection',
    title: 'Dealing with Trial Rejection',
    icon: Heart,
    color: '#ef4444',
    problem: 'Rejection feels like judgment on your worth as a player',
    strategy: 'Process Recovery Protocol',
    description: 'A rejection is simply data about a single club\'s current needs - not a verdict on your potential.',
    actions: [
      'Allow exactly 15 minutes of frustration',
      'Open your journal and ask: "What 2 technical/mental adjustments can I make?"',
      'Use STOP-SHIFT method: Stop the spiral, Shift to next instruction',
      'Remember: Even Messi was rejected by clubs',
    ],
    quote: '"A rejection is a redirection. Every \'no\' brings you closer to the right \'yes\'"',
  },
  {
    id: 'confidence',
    title: 'Maintaining Confidence When "Unwanted"',
    icon: Brain,
    color: '#ec4899',
    problem: 'No contract offer = feeling unwanted and undervalued',
    strategy: 'Inner Confidence Through Highlight Reel',
    description: 'Confidence must be self-generated through memory and imagination, not waiting for external validation.',
    actions: [
      'Spend 3 minutes every morning watching your own highlights',
      'Remind your brain: "The talent exists; the opportunity is just timing"',
      'Visualize yourself succeeding at the highest level daily',
      'Keep a "win journal" - document every small victory',
    ],
    quote: '"Your value as a player doesn\'t change based on who knows about you"',
  },
  {
    id: 'solo-training',
    title: 'Disciplined Solo Training',
    icon: Target,
    color: '#22c55e',
    problem: 'Training alone feels different from team environment',
    strategy: 'Fighter vs. Victim Choice',
    description: 'Every morning, you decide if you are a professional or an amateur.',
    actions: [
      'Ask the Bill Beswick questions each morning',
      'Use your "Body Controller" - chest up, on toes - even when alone',
      'Talk to yourself like a coach would talk to you',
      'Film your sessions for objective feedback',
    ],
    quote: '"Amateurs sit and wait for inspiration. Professionals get up and go to work"',
  },
  {
    id: 'uncertainty',
    title: 'Handling Uncertainty',
    icon: AlertTriangle,
    color: '#8b5cf6',
    problem: 'Anxiety from not knowing what comes next',
    strategy: 'The Controllables Shield',
    description: 'Anxiety is the brain trying to solve a problem it cannot control (the future).',
    actions: [
      'When "Where will I be next month?" arises, use STOP-SHIFT',
      'Shift focus to: "What is my first touch going to be like in my next drill?"',
      'Control the next 60 seconds, not the next 60 days',
      'Daily habits build the mental cage that protects from volatility',
    ],
    quote: '"Worry is a misuse of imagination. Use it to visualize success instead"',
  },
  {
    id: 'growth',
    title: 'Framing This Period as Growth',
    icon: Trophy,
    color: '#D4FF00',
    problem: 'Feeling like you\'re falling behind while others progress',
    strategy: 'The Crucible vs. The Waiting Room',
    description: 'You are building the mental resilience that players with clubs are currently neglecting.',
    actions: [
      'Identify ONE weakness a club environment would mask',
      'Commit to dominating that specific area during this period',
      'Document your journey - this story will inspire others later',
      'Remember: Many great players emerged from difficult periods',
    ],
    quote: '"The obstacle becomes the way. This period is forging your professional character"',
  },
  {
    id: 'habits',
    title: 'Daily Habits for Mental Resilience',
    icon: Calendar,
    color: '#3b82f6',
    problem: 'Without structure, mental hygiene deteriorates',
    strategy: 'The Professional Routine',
    description: 'Habits build the mental cage that protects you from emotional volatility.',
    actions: [
      'Sleep: Non-negotiable 8-9 hours',
      'Nutrition: Fuel like a pro even when no one is watching',
      'Mental training: Use the app\'s tools daily',
      'Evening Win Log: End every day on a positive note',
    ],
    quote: '"We are what we repeatedly do. Excellence is not an act, but a habit"',
  },
];

interface FreeAgentToolkitProps {
  onComplete?: (strategyId: string) => void;
}

export default function FreeAgentToolkit({ onComplete }: FreeAgentToolkitProps) {
  const [selectedStrategy, setSelectedStrategy] = useState<typeof FREE_AGENT_STRATEGIES[0] | null>(null);
  const [completedStrategies, setCompletedStrategies] = useState<string[]>([]);
  const [showFrustrationTimer, setShowFrustrationTimer] = useState(false);
  const [frustrationTime, setFrustrationTime] = useState(900); // 15 minutes

  // Load completed
  useEffect(() => {
    const today = new Date().toDateString();
    const saved = localStorage.getItem(`laucha_free_agent_${today}`);
    if (saved) {
      setCompletedStrategies(JSON.parse(saved));
    }
  }, []);

  // Save completed
  useEffect(() => {
    const today = new Date().toDateString();
    localStorage.setItem(`laucha_free_agent_${today}`, JSON.stringify(completedStrategies));
  }, [completedStrategies]);

  // Frustration timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (showFrustrationTimer && frustrationTime > 0) {
      interval = setInterval(() => {
        setFrustrationTime((t) => t - 1);
      }, 1000);
    } else if (frustrationTime === 0) {
      setShowFrustrationTimer(false);
      setFrustrationTime(900);
    }
    return () => clearInterval(interval);
  }, [showFrustrationTimer, frustrationTime]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handleComplete = (strategyId: string) => {
    if (!completedStrategies.includes(strategyId)) {
      setCompletedStrategies([...completedStrategies, strategyId]);
    }
    onComplete?.(strategyId);
    setSelectedStrategy(null);
  };

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Users className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">Free Agent Toolkit</div>
            <div className="text-xs text-gray-400">7 Abrahams strategies for independence</div>
          </div>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs text-gray-400">Progress today</span>
          <span className="text-sm font-bold text-[#D4FF00]">
            {completedStrategies.length}/7
          </span>
        </div>
        <div className="h-2 bg-[#222222] rounded-full overflow-hidden mt-2">
          <div
            className="h-full bg-[#D4FF00] rounded-full transition-all"
            style={{ width: `${(completedStrategies.length / 7) * 100}%` }}
          />
        </div>
      </div>

      {/* 15-Min Frustration Rule */}
      <div className="p-4 bg-[#0A0A0A] border-b border-[#222222]">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-sm font-medium text-white">15-Min Frustration Rule</div>
            <div className="text-xs text-gray-400">After rejection, feel it fully for 15 minutes</div>
          </div>
          <button
            onClick={() => setShowFrustrationTimer(true)}
            className="px-4 py-2 rounded-lg bg-red-500/20 text-red-400 font-semibold text-sm"
          >
            Start Timer
          </button>
        </div>
      </div>

      {/* Strategy List */}
      <div className="divide-y divide-[#222222]">
        {FREE_AGENT_STRATEGIES.map((strategy) => {
          const Icon = strategy.icon;
          const isComplete = completedStrategies.includes(strategy.id);

          return (
            <button
              key={strategy.id}
              onClick={() => setSelectedStrategy(strategy)}
              className="w-full p-4 flex items-center justify-between"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${strategy.color}20` }}
                >
                  {isComplete ? (
                    <Check className="w-5 h-5" style={{ color: strategy.color }} />
                  ) : (
                    <Icon className="w-5 h-5" style={{ color: strategy.color }} />
                  )}
                </div>
                <div className="text-left">
                  <div className="font-medium text-white">{strategy.title}</div>
                  <div className="text-xs text-gray-400">{strategy.strategy}</div>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 text-gray-400" />
            </button>
          );
        })}
      </div>

      {/* Strategy Detail Modal */}
      <AnimatePresence>
        {selectedStrategy && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 overflow-y-auto"
          >
            <div className="min-h-screen flex flex-col">
              {/* Header */}
              <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-[#222222] p-4">
                <button
                  onClick={() => setSelectedStrategy(null)}
                  className="text-gray-400 hover:text-white"
                >
                  ← Back to toolkit
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 p-4 space-y-6">
                <div className="flex items-center gap-3">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${selectedStrategy.color}20` }}
                  >
                    <selectedStrategy.icon className="w-7 h-7" style={{ color: selectedStrategy.color }} />
                  </div>
                  <div>
                    <h1 className="text-xl font-bold text-white">{selectedStrategy.title}</h1>
                    <div style={{ color: selectedStrategy.color }} className="font-semibold">
                      {selectedStrategy.strategy}
                    </div>
                  </div>
                </div>

                {/* Problem */}
                <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-4">
                  <div className="text-xs text-red-400 font-semibold mb-1">THE PROBLEM</div>
                  <div className="text-gray-300">{selectedStrategy.problem}</div>
                </div>

                {/* Strategy */}
                <div className="bg-[#1A1A1A] rounded-xl p-4">
                  <div className="text-sm text-gray-400 mb-2">THE STRATEGY</div>
                  <p className="text-white">{selectedStrategy.description}</p>
                </div>

                {/* Actions */}
                <div>
                  <div className="text-sm text-gray-400 mb-3">ACTION STEPS</div>
                  <div className="space-y-3">
                    {selectedStrategy.actions.map((action, i) => (
                      <div
                        key={i}
                        className="flex items-start gap-3 bg-[#1A1A1A] rounded-xl p-3"
                      >
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold flex-shrink-0"
                          style={{ backgroundColor: `${selectedStrategy.color}20`, color: selectedStrategy.color }}
                        >
                          {i + 1}
                        </div>
                        <span className="text-gray-300">{action}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Quote */}
                <div
                  className="rounded-xl p-4 border-l-4"
                  style={{ borderColor: selectedStrategy.color, backgroundColor: `${selectedStrategy.color}10` }}
                >
                  <p className="text-white italic">{selectedStrategy.quote}</p>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-[#222222]">
                <button
                  onClick={() => handleComplete(selectedStrategy.id)}
                  className="w-full py-4 rounded-xl font-bold"
                  style={{ backgroundColor: selectedStrategy.color, color: 'black' }}
                >
                  I practiced this today ✓
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Frustration Timer Modal */}
      <AnimatePresence>
        {showFrustrationTimer && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center p-6"
          >
            <div className="text-center">
              <div className="text-sm text-gray-400 mb-2">15-MINUTE FRUSTRATION RULE</div>
              <div className="text-xs text-gray-500 mb-8">Feel it completely. Then RESET.</div>
              
              <div className="relative w-48 h-48 mx-auto mb-8">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#222222"
                    strokeWidth="12"
                    fill="none"
                  />
                  <circle
                    cx="96"
                    cy="96"
                    r="88"
                    stroke="#ef4444"
                    strokeWidth="12"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={553}
                    strokeDashoffset={553 - (frustrationTime / 900) * 553}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-5xl font-black text-white">{formatTime(frustrationTime)}</span>
                </div>
              </div>

              <p className="text-gray-300 mb-8 max-w-sm">
                Feel every emotion. Scream if you need to. Write it down. 
                When the timer ends, you RESET and return to the process.
              </p>

              <button
                onClick={() => {
                  setShowFrustrationTimer(false);
                  setFrustrationTime(900);
                }}
                className="px-8 py-4 rounded-xl bg-[#D4FF00] text-black font-bold"
              >
                Done - RESET
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
