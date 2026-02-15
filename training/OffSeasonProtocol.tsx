'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  Target,
  Scale,
  Activity,
  Check,
  ChevronRight,
  AlertTriangle,
  TrendingDown,
  Dumbbell,
  Timer,
  Moon,
  Sun,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Pintus Off-Season Protocol
const OFF_SEASON_RULES = {
  trainingFrequency: {
    min: 2,
    max: 3,
    unit: 'sessions/week',
    label: 'Training Frequency',
    description: 'Active rest - not total cessation',
  },
  bodyFatTarget: {
    min: 8,
    max: 10,
    unit: '%',
    label: 'Body Fat Target',
    elite: 'Elite standard for peak performance',
  },
  dailyControls: [
    { name: 'Strength', icon: Dumbbell, description: 'Basic strength maintenance' },
    { name: 'Speed', icon: Timer, description: 'Keep neuromuscular pathways active' },
    { name: 'Resistance', icon: Activity, description: 'Maintain aerobic base' },
    { name: 'Flexibility', icon: Target, description: 'Mobility work daily' },
  ],
};

// The "Morientes Rule" - aggressive weight management
const MORIENTES_RULE = {
  weightLoss: 4, // kg
  duration: 21, // days
  startWeight: 83, // kg
  endWeight: 79, // kg
  quote: 'Fernando Morientes lost 4kg in 3 weeks under Pintus. Any excess weight is a liability.',
};

// Active rest session templates
const ACTIVE_REST_SESSIONS = [
  {
    id: 'aerobic-maintenance',
    name: 'Aerobic Maintenance',
    type: 'Low Intensity',
    duration: '45-60 min',
    description: 'Steady-state run at 12-14 km/h to maintain mitochondrial density',
    frequency: '2x per week',
    intensity: 3,
    color: '#22c55e',
  },
  {
    id: 'strength-maintenance',
    name: 'Strength Maintenance',
    type: 'Resistance',
    duration: '45 min',
    description: 'Compound movements to preserve muscle mass during calorie deficit',
    frequency: '2x per week',
    intensity: 5,
    color: '#f59e0b',
  },
  {
    id: 'mobility-core',
    name: 'Mobility & Core',
    type: 'Recovery',
    duration: '30 min',
    description: 'Foam rolling, dynamic stretching, core stability',
    frequency: 'Daily',
    intensity: 2,
    color: '#3b82f6',
  },
  {
    id: 'neural-activation',
    name: 'Neural Activation',
    type: 'Speed',
    duration: '20 min',
    description: 'Short sprints, plyometrics to maintain CNS sharpness',
    frequency: '1-2x per week',
    intensity: 7,
    color: '#ef4444',
  },
];

// Body composition tracking
interface BodyCompEntry {
  date: string;
  weight: number;
  bodyFat?: number;
  leanMass?: number;
}

interface OffSeasonProtocolProps {
  currentWeight?: number;
  targetWeight?: number;
}

export default function OffSeasonProtocol({ currentWeight = 75, targetWeight = 72 }: OffSeasonProtocolProps) {
  const [selectedWeek, setSelectedWeek] = useState(1);
  const [weightLog, setWeightLog] = useState<BodyCompEntry[]>([]);
  const [newWeight, setNewWeight] = useState('');
  const [newBodyFat, setNewBodyFat] = useState('');
  const [showWeightInput, setShowWeightInput] = useState(false);

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem('laucha_offseason_bodycomp');
    if (saved) {
      setWeightLog(JSON.parse(saved));
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem('laucha_offseason_bodycomp', JSON.stringify(weightLog));
  }, [weightLog]);

  const addWeightEntry = () => {
    if (newWeight) {
      const entry: BodyCompEntry = {
        date: new Date().toISOString(),
        weight: parseFloat(newWeight),
        bodyFat: newBodyFat ? parseFloat(newBodyFat) : undefined,
      };
      setWeightLog(prev => [...prev.slice(-29), entry]); // Keep last 30 entries
      setNewWeight('');
      setNewBodyFat('');
      setShowWeightInput(false);
    }
  };

  const latestWeight = weightLog.length > 0 ? weightLog[weightLog.length - 1].weight : currentWeight;
  const weightToLose = latestWeight - targetWeight;
  const weightProgress = currentWeight - latestWeight;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Calendar className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">Off-Season Protocol</div>
            <div className="text-xs text-gray-400">Pintus Active Rest Method</div>
          </div>
        </div>
      </div>

      {/* The Morientes Rule */}
      <div className="p-4 border-b border-[#222222] bg-gradient-to-r from-red-500/10 to-transparent">
        <div className="flex items-start gap-3">
          <AlertTriangle className="w-5 h-5 text-red-500 mt-0.5 flex-shrink-0" />
          <div>
            <div className="font-semibold text-white mb-1">The "Morientes Rule"</div>
            <p className="text-sm text-gray-400 mb-2">{MORIENTES_RULE.quote}</p>
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-[#1A1A1A] rounded-lg p-2">
                <div className="text-lg font-bold text-red-400">-{MORIENTES_RULE.weightLoss}kg</div>
                <div className="text-xs text-gray-500">in {MORIENTES_RULE.duration} days</div>
              </div>
              <div className="bg-[#1A1A1A] rounded-lg p-2">
                <div className="text-lg font-bold text-white">{MORIENTES_RULE.startWeight}kg</div>
                <div className="text-xs text-gray-500">starting</div>
              </div>
              <div className="bg-[#1A1A1A] rounded-lg p-2">
                <div className="text-lg font-bold text-green-400">{MORIENTES_RULE.endWeight}kg</div>
                <div className="text-xs text-gray-500">target</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Body Composition Tracker */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-3">
          <div className="text-sm font-semibold text-white">Body Composition</div>
          <button
            onClick={() => setShowWeightInput(!showWeightInput)}
            className="text-xs text-[#D4FF00]"
          >
            + Log Weight
          </button>
        </div>

        {showWeightInput && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            className="mb-3 p-3 bg-[#1A1A1A] rounded-xl"
          >
            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-xs text-gray-400">Weight (kg)</label>
                <input
                  type="number"
                  value={newWeight}
                  onChange={(e) => setNewWeight(e.target.value)}
                  placeholder={latestWeight.toString()}
                  className="w-full bg-[#0A0A0A] rounded-lg px-3 py-2 text-white mt-1"
                />
              </div>
              <div>
                <label className="text-xs text-gray-400">Body Fat % (optional)</label>
                <input
                  type="number"
                  value={newBodyFat}
                  onChange={(e) => setNewBodyFat(e.target.value)}
                  placeholder="e.g., 12"
                  className="w-full bg-[#0A0A0A] rounded-lg px-3 py-2 text-white mt-1"
                />
              </div>
            </div>
            <button
              onClick={addWeightEntry}
              className="w-full py-2 rounded-lg bg-[#D4FF00] text-black font-bold text-sm"
            >
              Save Entry
            </button>
          </motion.div>
        )}

        {/* Current Stats */}
        <div className="grid grid-cols-3 gap-3 mb-3">
          <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400">Current</div>
            <div className="text-2xl font-bold text-white">{latestWeight}kg</div>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400">Target</div>
            <div className="text-2xl font-bold text-[#D4FF00]">{targetWeight}kg</div>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
            <div className="text-xs text-gray-400">To Go</div>
            <div className={cn(
              'text-2xl font-bold',
              weightToLose <= 0 ? 'text-green-400' : 'text-red-400'
            )}>
              {weightToLose <= 0 ? '✓' : `-${weightToLose.toFixed(1)}kg`}
            </div>
          </div>
        </div>

        {/* Body Fat Target */}
        <div className="bg-[#0A0A0A] rounded-xl p-3">
          <div className="flex items-center justify-between">
            <div>
              <div className="text-xs text-gray-400">Body Fat Target</div>
              <div className="text-sm font-bold text-white">{OFF_SEASON_RULES.bodyFatTarget.min}-{OFF_SEASON_RULES.bodyFatTarget.max}%</div>
            </div>
            <div className="text-xs text-gray-500">{OFF_SEASON_RULES.bodyFatTarget.elite}</div>
          </div>
        </div>
      </div>

      {/* Daily Controls */}
      <div className="p-4 border-b border-[#222222]">
        <div className="text-sm font-semibold text-white mb-3">Daily Controls</div>
        <div className="grid grid-cols-2 gap-2">
          {OFF_SEASON_RULES.dailyControls.map((control) => {
            const Icon = control.icon;
            return (
              <div key={control.name} className="bg-[#1A1A1A] rounded-xl p-3 flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-[#D4FF00]/20 flex items-center justify-center">
                  <Icon className="w-4 h-4 text-[#D4FF00]" />
                </div>
                <div>
                  <div className="text-sm font-medium text-white">{control.name}</div>
                  <div className="text-xs text-gray-500">{control.description}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Active Rest Sessions */}
      <div className="p-4 border-b border-[#222222]">
        <div className="text-sm font-semibold text-white mb-3">Active Rest Sessions</div>
        <div className="space-y-2">
          {ACTIVE_REST_SESSIONS.map((session) => (
            <div
              key={session.id}
              className="bg-[#1A1A1A] rounded-xl p-3"
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div
                    className="w-3 h-3 rounded-full"
                    style={{ backgroundColor: session.color }}
                  />
                  <span className="font-medium text-white">{session.name}</span>
                </div>
                <span className="text-xs text-gray-400">{session.duration}</span>
              </div>
              <p className="text-xs text-gray-400 mb-2">{session.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-[#D4FF00]">{session.frequency}</span>
                <div className="flex items-center gap-1">
                  {[...Array(10)].map((_, i) => (
                    <div
                      key={i}
                      className={cn(
                        'w-2 h-2 rounded-full',
                        i < session.intensity ? '' : 'bg-[#222222]'
                      )}
                      style={{
                        backgroundColor: i < session.intensity ? session.color : undefined,
                      }}
                    />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Training Frequency */}
      <div className="p-4 border-b border-[#222222]">
        <div className="text-sm font-semibold text-white mb-3">Training Frequency</div>
        <div className="bg-[#1A1A1A] rounded-xl p-4 text-center">
          <div className="text-3xl font-bold text-[#D4FF00]">
            {OFF_SEASON_RULES.trainingFrequency.min}-{OFF_SEASON_RULES.trainingFrequency.max}
          </div>
          <div className="text-sm text-gray-400">{OFF_SEASON_RULES.trainingFrequency.unit}</div>
          <div className="text-xs text-gray-500 mt-2">{OFF_SEASON_RULES.trainingFrequency.description}</div>
        </div>
      </div>

      {/* Weight History */}
      {weightLog.length > 1 && (
        <div className="p-4 border-t border-[#222222]">
          <div className="text-sm font-semibold text-white mb-3">Weight History</div>
          <div className="max-h-32 overflow-y-auto space-y-1">
            {weightLog.slice().reverse().slice(0, 10).map((entry, i) => (
              <div
                key={i}
                className="flex items-center justify-between bg-[#1A1A1A] rounded-lg p-2 text-xs"
              >
                <span className="text-gray-400">
                  {new Date(entry.date).toLocaleDateString()}
                </span>
                <div className="flex items-center gap-3">
                  <span className="text-white font-medium">{entry.weight}kg</span>
                  {entry.bodyFat && (
                    <span className="text-yellow-400">{entry.bodyFat}%</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Pintus Quote */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <TrendingDown className="w-4 h-4 text-[#D4FF00] mt-0.5 flex-shrink-0" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Pintus Philosophy:</span>{' '}
            "The off-season is not a period of total cessation but of 'active rest.' 
            Players must maintain daily controls and arrive at pre-season in the Pintus Window."
          </div>
        </div>
      </div>
    </div>
  );
}
