'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  ChevronRight,
  Target,
  Flame,
  Zap,
  Trophy,
  Check,
  Info,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Pintus 6-Week Pre-Season Phases
const PRE_SEASON_PHASES = [
  {
    id: 'foundation',
    name: 'Foundation',
    weeks: 'Weeks 1-2',
    color: '#3b82f6',
    icon: Target,
    focus: 'Aerobic Base & Tissue Tolerance',
    description: 'Build the engine. High volume, low intensity. The ball is rarely the protagonist.',
    objectives: [
      'Establish massive aerobic base',
      'Condition ligaments and tendons',
      'Quantify metabolic profile (MAS testing)',
      'Build tolerance to strain',
    ],
    sessions: {
      volume: 'High (9/10)',
      intensity: 'Low (4/10)',
      type: 'Continuous runs, GPP',
    },
    keyWorkouts: [
      '1000m intervals (under 4 min, 7 reps)',
      'Steady-state runs at 12-15 km/h',
      'General strength circuits',
    ],
  },
  {
    id: 'loading',
    name: 'Loading',
    weeks: 'Weeks 3-4',
    color: '#f59e0b',
    icon: Zap,
    focus: 'Metabolic Power & Hypertrophy',
    description: 'Double sessions. Morning gym, afternoon pitch. Morientes lost 4kg in 3 weeks.',
    objectives: [
      'Introduce double sessions',
      'Build lower-limb strength for decelerations',
      'Increase metabolic complexity',
      'Develop power-to-weight ratio',
    ],
    sessions: {
      volume: 'Maximum (10/10)',
      intensity: 'High (7/10)',
      type: '30-30 intervals, strength work',
    },
    keyWorkouts: [
      '30-30 intervals at 100% MAS',
      'Compound lifts (squats, deadlifts)',
      'Afternoon ball work + circuits',
    ],
  },
  {
    id: 'latigo',
    name: 'The Latigo (Whip)',
    weeks: 'Weeks 5-6',
    color: '#ef4444',
    icon: Flame,
    focus: 'Intensity & Explosiveness',
    description: 'The Whip. Match-level intensity or higher. Fast-strength and explosive areas.',
    objectives: [
      'Peak metabolic conditioning',
      'Sharpen nervous system reactivity',
      'Match-specific explosiveness',
      'Final body composition optimization',
    ],
    sessions: {
      volume: 'Reduced (5/10)',
      intensity: 'Maximum (9/10)',
      type: 'Sprints, COD, SSG',
    },
    keyWorkouts: [
      '15-15 intermittent running',
      'Reactive agility drills',
      'High-intensity SSG (4v4)',
      'Short-burst sprints',
    ],
  },
];

interface PreSeasonTrackerProps {
  onPhaseSelect?: (phase: typeof PRE_SEASON_PHASES[0]) => void;
}

export default function PreSeasonTracker({ onPhaseSelect }: PreSeasonTrackerProps) {
  const [currentPhase, setCurrentPhase] = useState<string | null>(null);
  const [weekInPhase, setWeekInPhase] = useState(1);
  const [startDate, setStartDate] = useState<string | null>(null);
  const [expandedPhase, setExpandedPhase] = useState<string | null>(null);

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem('laucha_preseason');
    if (saved) {
      const data = JSON.parse(saved);
      setCurrentPhase(data.currentPhase);
      setWeekInPhase(data.weekInPhase || 1);
      setStartDate(data.startDate);
    }
  }, []);

  // Save data
  useEffect(() => {
    if (currentPhase) {
      localStorage.setItem(
        'laucha_preseason',
        JSON.stringify({
          currentPhase,
          weekInPhase,
          startDate,
        })
      );
    }
  }, [currentPhase, weekInPhase, startDate]);

  const handleStartPhase = (phaseId: string) => {
    setCurrentPhase(phaseId);
    setWeekInPhase(1);
    setStartDate(new Date().toISOString());
  };

  const handleAdvanceWeek = () => {
    const phaseIndex = PRE_SEASON_PHASES.findIndex((p) => p.id === currentPhase);
    const phase = PRE_SEASON_PHASES[phaseIndex];
    
    if (weekInPhase < 2) {
      setWeekInPhase(weekInPhase + 1);
    } else if (phaseIndex < PRE_SEASON_PHASES.length - 1) {
      // Move to next phase
      const nextPhase = PRE_SEASON_PHASES[phaseIndex + 1];
      setCurrentPhase(nextPhase.id);
      setWeekInPhase(1);
    } else {
      // Pre-season complete
      setCurrentPhase(null);
      setStartDate(null);
    }
  };

  const getCurrentPhaseData = () => {
    return PRE_SEASON_PHASES.find((p) => p.id === currentPhase);
  };

  const phaseData = getCurrentPhaseData();

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Trophy className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">6-Week Pre-Season</div>
            <div className="text-xs text-gray-400">Pintus Phase Architecture</div>
          </div>
        </div>
      </div>

      {/* Current Phase Status */}
      {phaseData && (
        <div className="p-4 border-b border-[#222222]" style={{ backgroundColor: `${phaseData.color}10` }}>
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <phaseData.icon className="w-5 h-5" style={{ color: phaseData.color }} />
              <span className="font-semibold text-white">{phaseData.name}</span>
            </div>
            <span className="text-sm" style={{ color: phaseData.color }}>
              Week {weekInPhase}/2
            </span>
          </div>
          
          {/* Progress bar */}
          <div className="h-2 bg-[#222222] rounded-full overflow-hidden mb-3">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: phaseData.color }}
              initial={{ width: 0 }}
              animate={{ width: `${(weekInPhase / 2) * 100}%` }}
            />
          </div>

          <div className="text-sm text-gray-400">{phaseData.focus}</div>

          <button
            onClick={handleAdvanceWeek}
            className="mt-3 w-full py-2 rounded-lg font-semibold text-sm"
            style={{ backgroundColor: phaseData.color, color: 'black' }}
          >
            Complete Week {weekInPhase} →
          </button>
        </div>
      )}

      {/* Overall Progress */}
      <div className="p-4 border-b border-[#222222]">
        <div className="text-xs text-gray-400 mb-2">Overall Pre-Season Progress</div>
        <div className="flex gap-2">
          {PRE_SEASON_PHASES.map((phase, i) => {
            const isActive = currentPhase === phase.id;
            const isComplete = currentPhase && 
              PRE_SEASON_PHASES.findIndex((p) => p.id === currentPhase) > i;
            
            return (
              <div
                key={phase.id}
                className="flex-1 flex flex-col items-center gap-1"
              >
                <div
                  className={cn(
                    'w-full h-2 rounded-full',
                    isComplete || isActive ? '' : 'bg-[#222222]'
                  )}
                  style={{
                    backgroundColor: isComplete || isActive ? phase.color : undefined,
                  }}
                />
                <span className="text-[10px] text-gray-500">{phase.name}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Phase Cards */}
      <div className="divide-y divide-[#222222]">
        {PRE_SEASON_PHASES.map((phase) => {
          const Icon = phase.icon;
          const isActive = currentPhase === phase.id;
          const isExpanded = expandedPhase === phase.id;

          return (
            <div key={phase.id}>
              <button
                onClick={() => setExpandedPhase(isExpanded ? null : phase.id)}
                className="w-full p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${phase.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: phase.color }} />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{phase.name}</span>
                      {isActive && (
                        <span
                          className="text-[10px] px-2 py-0.5 rounded-full"
                          style={{ backgroundColor: phase.color, color: 'black' }}
                        >
                          ACTIVE
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-400">{phase.weeks}</span>
                  </div>
                </div>
                <ChevronRight
                  className={cn(
                    'w-5 h-5 text-gray-400 transition-transform',
                    isExpanded && 'rotate-90'
                  )}
                />
              </button>

              {isExpanded && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  className="bg-[#0A0A0A] overflow-hidden"
                >
                  <div className="p-4 space-y-4">
                    {/* Focus */}
                    <div>
                      <div className="text-xs text-gray-400 mb-1">Focus</div>
                      <div className="text-white">{phase.focus}</div>
                    </div>

                    {/* Description */}
                    <div className="bg-[#1A1A1A] rounded-xl p-3">
                      <p className="text-sm text-gray-300">{phase.description}</p>
                    </div>

                    {/* Objectives */}
                    <div>
                      <div className="text-xs text-gray-400 mb-2">Objectives</div>
                      <div className="space-y-2">
                        {phase.objectives.map((obj, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4" style={{ color: phase.color }} />
                            <span className="text-gray-300">{obj}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Session Info */}
                    <div className="grid grid-cols-3 gap-2">
                      <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
                        <div className="text-xs text-gray-400">Volume</div>
                        <div className="text-sm font-semibold text-white">{phase.sessions.volume}</div>
                      </div>
                      <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
                        <div className="text-xs text-gray-400">Intensity</div>
                        <div className="text-sm font-semibold text-white">{phase.sessions.intensity}</div>
                      </div>
                      <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
                        <div className="text-xs text-gray-400">Type</div>
                        <div className="text-sm font-semibold text-white">{phase.sessions.type}</div>
                      </div>
                    </div>

                    {/* Key Workouts */}
                    <div>
                      <div className="text-xs text-gray-400 mb-2">Key Workouts</div>
                      <div className="space-y-2">
                        {phase.keyWorkouts.map((workout, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <div
                              className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                              style={{ backgroundColor: `${phase.color}20`, color: phase.color }}
                            >
                              {i + 1}
                            </div>
                            <span className="text-gray-300">{workout}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Start Button */}
                    {!currentPhase && (
                      <button
                        onClick={() => handleStartPhase(phase.id)}
                        className="w-full py-3 rounded-xl font-bold"
                        style={{ backgroundColor: phase.color, color: 'black' }}
                      >
                        Start {phase.name} Phase
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pintus Quote */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Pintus Philosophy:</span>{' '}
            "The ball is rarely the protagonist in Foundation. We build the engine first, 
            then we add the football."
          </div>
        </div>
      </div>
    </div>
  );
}
