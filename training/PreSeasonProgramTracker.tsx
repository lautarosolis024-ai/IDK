'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  TrendingUp,
  Dumbbell,
  Zap,
  Target,
  Check,
  ChevronRight,
  Timer,
  Activity,
  Flame,
  Info,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Pintus 6-Week Pre-Season Program
const PRE_SEASON_PHASES = [
  {
    phase: 1,
    name: 'Foundation',
    weeks: [1, 2],
    description: 'Aerobic Base & Tissue Tolerance',
    color: '#22c55e',
    focus: 'Building tolerance to strain, conditioning ligaments and tendons',
    intensity: 4,
    volume: 9,
    ballWork: 'Rarely the protagonist',
    sessions: [
      {
        day: 'Monday',
        type: 'Aerobic Base',
        duration: '60-90 min',
        content: 'Continuous runs at 12-15 km/h, low-intensity base running',
        keyMetric: 'HR 130-150 bpm',
      },
      {
        day: 'Tuesday',
        type: 'GPP Strength',
        duration: '90 min',
        content: 'General Physical Preparation, bodyweight circuits',
        keyMetric: 'Controlled tempo',
      },
      {
        day: 'Wednesday',
        type: 'Aerobic Intervals',
        duration: '90 min',
        content: 'Extensive intervals, 1000m repeats',
        keyMetric: 'MAS development',
      },
      {
        day: 'Thursday',
        type: 'Active Recovery',
        duration: '45 min',
        content: 'Light jog, mobility work',
        keyMetric: 'Recovery focus',
      },
      {
        day: 'Friday',
        type: 'Strength + Technical',
        duration: '90 min',
        content: 'Compound lifts, light ball work',
        keyMetric: 'Movement quality',
      },
      {
        day: 'Saturday',
        type: 'Long Run',
        duration: '60-75 min',
        content: 'Extended aerobic run',
        keyMetric: 'Distance accumulation',
      },
    ],
    pintusQuote: 'The ball is rarely the protagonist. Focus is on building tolerance to the strain.',
  },
  {
    phase: 2,
    name: 'Loading',
    weeks: [3, 4],
    description: 'Metabolic Power & Hypertrophy',
    color: '#f59e0b',
    focus: 'Higher resistance, metabolic complexity, strength work',
    intensity: 7,
    volume: 10,
    ballWork: 'Double sessions introduced',
    sessions: [
      {
        day: 'Monday AM',
        type: 'Gym Strength',
        duration: '75 min',
        content: 'Hypertrophy focus, dumbbells, bars, progressive overload',
        keyMetric: 'Hypertrophy ranges',
      },
      {
        day: 'Monday PM',
        type: 'Ball Work',
        duration: '60 min',
        content: 'Technical circuits under fatigue',
        keyMetric: 'Quality under load',
      },
      {
        day: 'Tuesday AM',
        type: '30-30 Intervals',
        duration: '60 min',
        content: '30s at 100% MAS, 30s recovery',
        keyMetric: 'VO2max development',
      },
      {
        day: 'Tuesday PM',
        type: 'Small Sided Games',
        duration: '45 min',
        content: '4v4 with restrictions',
        keyMetric: 'Tactical integration',
      },
      {
        day: 'Wednesday',
        type: 'Recovery',
        duration: '45 min',
        content: 'Active recovery, massage',
        keyMetric: 'Regeneration',
      },
      {
        day: 'Thursday AM',
        type: 'Power Training',
        duration: '75 min',
        content: 'Olympic lifts, plyometrics',
        keyMetric: 'Explosive power',
      },
      {
        day: 'Thursday PM',
        type: 'Position Games',
        duration: '60 min',
        content: 'Position-specific drills',
        keyMetric: 'CDM movements',
      },
      {
        day: 'Friday',
        type: 'Metabolic Circuit',
        duration: '90 min',
        content: 'High-intensity fitness circuits',
        keyMetric: 'Lactate tolerance',
      },
      {
        day: 'Saturday',
        type: 'Match Simulation',
        duration: '90 min',
        content: 'Full match-like intensity',
        keyMetric: 'Game readiness',
      },
    ],
    pintusQuote: 'Morientes lost 4kg in 3 weeks. The load management is aggressive.',
  },
  {
    phase: 3,
    name: 'Latigo',
    weeks: [5, 6],
    description: 'Intensity & Explosiveness',
    color: '#ef4444',
    focus: 'Maximum intensity, fast-strength, CNS sharpening',
    intensity: 9,
    volume: 5,
    ballWork: 'Match-realistic protocols',
    sessions: [
      {
        day: 'Monday',
        type: 'Peak Session',
        duration: '180 min',
        content: 'The full Pintus marathon: Strength, Metabolic, SSGs, Finisher',
        keyMetric: 'Exceed match demands',
      },
      {
        day: 'Tuesday',
        type: 'Recovery',
        duration: '60 min',
        content: 'Active recovery, massage, hydrotherapy',
        keyMetric: 'CNS recovery',
      },
      {
        day: 'Wednesday',
        type: 'Speed & Power',
        duration: '75 min',
        content: '10s sprints, COD drills, reactive agility',
        keyMetric: 'Max velocity',
      },
      {
        day: 'Thursday',
        type: 'Tactical Intensity',
        duration: '90 min',
        content: 'High-intensity SSGs, position work',
        keyMetric: 'Technical under fatigue',
      },
      {
        day: 'Friday',
        type: 'Activation',
        duration: '60 min',
        content: 'Neural priming, short sprints',
        keyMetric: 'Sharp, not tired',
      },
      {
        day: 'Saturday',
        type: 'Match Preparation',
        duration: '45 min',
        content: 'Light activation, set pieces',
        keyMetric: 'Mental readiness',
      },
    ],
    pintusQuote: 'The "Whip" phase. Training shifts toward match-level parity or higher.',
  },
];

// Body composition targets from Pintus
const BODY_TARGETS = {
  bodyFat: { min: 8, max: 10, unit: '%', label: 'Body Fat', elite: 8 },
  weightLoss: { target: 4, weeks: 3, unit: 'kg', label: 'Target Weight Loss (Morientes Rule)' },
};

interface PreSeasonProgramTrackerProps {
  currentWeek?: number;
  onWeekUpdate?: (week: number) => void;
}

export default function PreSeasonProgramTracker({ currentWeek = 1, onWeekUpdate }: PreSeasonProgramTrackerProps) {
  const [selectedPhase, setSelectedPhase] = useState(0);
  const [expandedSession, setExpandedSession] = useState<string | null>(null);
  const [completedSessions, setCompletedSessions] = useState<string[]>([]);
  const [userWeight, setUserWeight] = useState(75);
  const [targetWeight, setTargetWeight] = useState(71);

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem('laucha_preseason_progress');
    if (saved) {
      const data = JSON.parse(saved);
      setCompletedSessions(data.completedSessions || []);
      setUserWeight(data.userWeight || 75);
      setTargetWeight(data.targetWeight || 71);
    }
  }, []);

  // Save progress
  useEffect(() => {
    localStorage.setItem('laucha_preseason_progress', JSON.stringify({
      completedSessions,
      userWeight,
      targetWeight,
    }));
  }, [completedSessions, userWeight, targetWeight]);

  // Calculate current phase from week
  useEffect(() => {
    if (currentWeek <= 2) setSelectedPhase(0);
    else if (currentWeek <= 4) setSelectedPhase(1);
    else setSelectedPhase(2);
  }, [currentWeek]);

  const currentPhase = PRE_SEASON_PHASES[selectedPhase];

  const toggleSession = (sessionId: string) => {
    setCompletedSessions(prev => 
      prev.includes(sessionId)
        ? prev.filter(id => id !== sessionId)
        : [...prev, sessionId]
    );
  };

  const getPhaseProgress = (phaseIndex: number) => {
    const phase = PRE_SEASON_PHASES[phaseIndex];
    const phaseSessions = phase.sessions.map((_, i) => `phase${phaseIndex}_session${i}`);
    const completed = phaseSessions.filter(id => completedSessions.includes(id)).length;
    return { completed, total: phaseSessions.length };
  };

  const totalProgress = PRE_SEASON_PHASES.reduce((acc, _, i) => {
    const progress = getPhaseProgress(i);
    return { completed: acc.completed + progress.completed, total: acc.total + progress.total };
  }, { completed: 0, total: 0 });

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">6-Week Pre-Season</div>
            <div className="text-xs text-gray-400">Pintus Methodology</div>
          </div>
        </div>

        {/* Week Selector */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-400">Current Week:</span>
            <div className="flex items-center bg-[#1A1A1A] rounded-lg">
              {[1, 2, 3, 4, 5, 6].map((week) => (
                <button
                  key={week}
                  onClick={() => onWeekUpdate?.(week)}
                  className={cn(
                    'w-8 h-8 text-sm font-medium rounded-lg transition-all',
                    currentWeek === week
                      ? 'bg-[#D4FF00] text-black'
                      : 'text-gray-400 hover:text-white'
                  )}
                >
                  {week}
                </button>
              ))}
            </div>
          </div>
          <div className="text-sm text-gray-400">
            Phase {selectedPhase + 1}: {currentPhase.name}
          </div>
        </div>
      </div>

      {/* Overall Progress */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Overall Progress</span>
          <span className="text-sm font-bold text-[#D4FF00]">
            {totalProgress.completed}/{totalProgress.total} sessions
          </span>
        </div>
        <div className="h-2 bg-[#222222] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${(totalProgress.completed / totalProgress.total) * 100}%` }}
            className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"
          />
        </div>
      </div>

      {/* Phase Selector */}
      <div className="flex border-b border-[#222222]">
        {PRE_SEASON_PHASES.map((phase, i) => {
          const progress = getPhaseProgress(i);
          return (
            <button
              key={phase.phase}
              onClick={() => setSelectedPhase(i)}
              className={cn(
                'flex-1 py-3 px-2 text-center transition-all',
                selectedPhase === i && 'border-b-2'
              )}
              style={{
                borderColor: selectedPhase === i ? phase.color : 'transparent',
              }}
            >
              <div className="text-sm font-medium" style={{ color: selectedPhase === i ? phase.color : '#9ca3af' }}>
                Phase {phase.phase}
              </div>
              <div className="text-xs text-gray-500">{phase.name}</div>
              <div className="text-[10px] text-gray-600 mt-1">
                {progress.completed}/{progress.total} done
              </div>
            </button>
          );
        })}
      </div>

      {/* Phase Details */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-3">
          <div>
            <h3 className="font-bold text-white text-lg">{currentPhase.name}</h3>
            <p className="text-sm text-gray-400">{currentPhase.description}</p>
          </div>
          <div
            className="px-3 py-1 rounded-full text-xs font-bold"
            style={{ backgroundColor: `${currentPhase.color}20`, color: currentPhase.color }}
          >
            Weeks {currentPhase.weeks[0]}-{currentPhase.weeks[1]}
          </div>
        </div>

        {/* Phase Metrics */}
        <div className="grid grid-cols-3 gap-3 mb-3">
          <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400 mb-1">Intensity</div>
            <div className="flex items-center justify-center gap-1">
              <span className="text-xl font-bold" style={{ color: currentPhase.color }}>
                {currentPhase.intensity}
              </span>
              <span className="text-gray-500">/10</span>
            </div>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400 mb-1">Volume</div>
            <div className="flex items-center justify-center gap-1">
              <span className="text-xl font-bold" style={{ color: currentPhase.color }}>
                {currentPhase.volume}
              </span>
              <span className="text-gray-500">/10</span>
            </div>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400 mb-1">Ball Work</div>
            <div className="text-sm font-medium text-white">
              {currentPhase.intensity >= 9 ? 'Match-real' : currentPhase.volume >= 9 ? 'Doubles' : 'Minimal'}
            </div>
          </div>
        </div>

        {/* Pintus Quote */}
        <div className="bg-[#0A0A0A] rounded-xl p-3 border border-[#222222]">
          <div className="flex items-start gap-2">
            <Info className="w-4 h-4 text-[#D4FF00] mt-0.5 flex-shrink-0" />
            <p className="text-xs text-gray-400 italic">{currentPhase.pintusQuote}</p>
          </div>
        </div>
      </div>

      {/* Weekly Sessions */}
      <div className="p-4">
        <div className="text-sm text-gray-400 mb-3">Weekly Schedule</div>
        <div className="space-y-2">
          {currentPhase.sessions.map((session, i) => {
            const sessionId = `phase${selectedPhase}_session${i}`;
            const isCompleted = completedSessions.includes(sessionId);
            const isExpanded = expandedSession === sessionId;

            return (
              <motion.div
                key={sessionId}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <button
                  onClick={() => setExpandedSession(isExpanded ? null : sessionId)}
                  className={cn(
                    'w-full p-3 rounded-xl flex items-center justify-between transition-all',
                    isCompleted ? 'bg-green-500/10 border border-green-500/30' : 'bg-[#1A1A1A]'
                  )}
                >
                  <div className="flex items-center gap-3">
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        toggleSession(sessionId);
                      }}
                      className={cn(
                        'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
                        isCompleted
                          ? 'bg-green-500 border-green-500'
                          : 'border-gray-600 hover:border-[#D4FF00]'
                      )}
                    >
                      {isCompleted && <Check className="w-4 h-4 text-black" />}
                    </button>
                    <div className="text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-gray-500">{session.day}</span>
                        <span className="text-sm font-medium text-white">{session.type}</span>
                      </div>
                      <div className="text-xs text-gray-400">{session.duration}</div>
                    </div>
                  </div>
                  <ChevronRight
                    className={cn(
                      'w-4 h-4 text-gray-400 transition-transform',
                      isExpanded && 'rotate-90'
                    )}
                  />
                </button>

                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 bg-[#0A0A0A] rounded-b-xl border-x border-b border-[#222222] -mt-1">
                      <div className="text-sm text-gray-300 mb-2">{session.content}</div>
                      <div className="flex items-center gap-2 text-xs">
                        <Target className="w-3 h-3 text-[#D4FF00]" />
                        <span className="text-gray-400">Key Metric:</span>
                        <span className="text-white">{session.keyMetric}</span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Body Composition Targets */}
      <div className="p-4 border-t border-[#222222]">
        <div className="text-sm text-gray-400 mb-3">Body Composition Goals</div>
        
        {/* Weight Tracker */}
        <div className="bg-[#1A1A1A] rounded-xl p-4 mb-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Current Weight</span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={userWeight}
                onChange={(e) => setUserWeight(parseFloat(e.target.value) || 0)}
                className="w-16 bg-[#222222] rounded-lg px-2 py-1 text-white text-right"
              />
              <span className="text-gray-400">kg</span>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-gray-400">Target Weight</span>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={targetWeight}
                onChange={(e) => setTargetWeight(parseFloat(e.target.value) || 0)}
                className="w-16 bg-[#222222] rounded-lg px-2 py-1 text-white text-right"
              />
              <span className="text-gray-400">kg</span>
            </div>
          </div>
          <div className="mt-3 h-2 bg-[#222222] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#D4FF00] transition-all"
              style={{
                width: `${Math.min(100, Math.max(0, ((userWeight - targetWeight) / (75 - targetWeight)) * 100))}%`
              }}
            />
          </div>
          <div className="text-xs text-gray-500 mt-1">
            Goal: Lose {userWeight - targetWeight}kg ({BODY_TARGETS.weightLoss.target}kg in {BODY_TARGETS.weightLoss.weeks} weeks - Morientes Rule)
          </div>
        </div>

        {/* Body Fat Target */}
        <div className="bg-[#1A1A1A] rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-gray-400">Body Fat Target</span>
            <span className="text-[#D4FF00] font-bold">{BODY_TARGETS.bodyFat.min}-{BODY_TARGETS.bodyFat.max}%</span>
          </div>
          <div className="text-xs text-gray-500">
            Elite standard: {BODY_TARGETS.bodyFat.elite}% body fat for peak performance
          </div>
        </div>
      </div>

      {/* Phase Comparison Table */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="text-sm text-gray-400 mb-3">Phase Comparison</div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-[#222222]">
                <th className="text-left py-2 text-gray-400">Phase</th>
                <th className="text-center py-2 text-gray-400">Intensity</th>
                <th className="text-center py-2 text-gray-400">Volume</th>
                <th className="text-center py-2 text-gray-400">Focus</th>
              </tr>
            </thead>
            <tbody>
              {PRE_SEASON_PHASES.map((phase) => (
                <tr
                  key={phase.phase}
                  className={cn(
                    'border-b border-[#222222]',
                    selectedPhase === phase.phase - 1 && 'bg-[#1A1A1A]'
                  )}
                >
                  <td className="py-2" style={{ color: phase.color }}>{phase.name}</td>
                  <td className="text-center py-2 text-white">{phase.intensity}/10</td>
                  <td className="text-center py-2 text-white">{phase.volume}/10</td>
                  <td className="text-center py-2 text-gray-400">{phase.focus.split(',')[0]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
