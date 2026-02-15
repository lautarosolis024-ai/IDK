'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Clock,
  Utensils,
  Droplets,
  Coffee,
  Check,
  ChevronRight,
  AlertTriangle,
  Timer,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Collins Match Day Nutrition Timeline
const MATCH_DAY_TIMELINE = [
  {
    id: 'wake',
    time: 'Wake Up',
    timing: '-4 to -3h',
    action: 'Hydration Check',
    description: 'Drink 500ml water (5-7 ml/kg) to start euhydrated',
    amount: '500ml water',
    keyNutrient: 'Fluid',
    icon: Droplets,
    color: '#3b82f6',
  },
  {
    id: 'pre-match-meal',
    time: 'Pre-Match Meal',
    timing: '-3 to -4h',
    action: 'Carb Loading',
    description: '1-3 g/kg easy-to-digest carbohydrates. Restore liver glycogen depleted overnight.',
    amount: '70-210g carbs (for 70kg player)',
    keyNutrient: 'Carbohydrates',
    foods: ['Porridge with banana', 'Toast with jam', 'Rice with chicken', 'Pasta with light sauce'],
    icon: Utensils,
    color: '#f59e0b',
  },
  {
    id: 'warm-up-fuel',
    time: 'Warm-Up',
    timing: '-45min',
    action: 'Quick Fuel',
    description: '20-30g carbohydrates during warm-up to top up glycogen',
    amount: '20-30g carbs',
    foods: ['Sports drink', 'Energy gel', 'Banana'],
    icon: Coffee,
    color: '#22c55e',
  },
  {
    id: 'half-time',
    time: 'Half-Time',
    timing: '45min',
    action: 'Replenish',
    description: '20-40g carbohydrates to maintain blood glucose and prevent "bonking"',
    amount: '20-40g carbs',
    foods: ['Sports drink', 'Energy gel', 'Orange slices', 'Jelly babies'],
    icon: Timer,
    color: '#ef4444',
  },
  {
    id: 'post-match-immediate',
    time: 'Post-Match',
    timing: '0-30min',
    action: 'Recovery Start',
    description: 'Begin glycogen resynthesis. Co-ingest protein for muscle repair.',
    amount: '1.2 g/kg/h carbs + 0.3-0.4 g/kg protein',
    foods: ['Recovery shake', 'Chocolate milk', 'Rice cakes + protein'],
    icon: Utensils,
    color: '#8b5cf6',
  },
  {
    id: 'post-match-meal',
    time: 'Post-Match Meal',
    timing: '+1-2h',
    action: 'Full Recovery',
    description: 'Complete the 3 Rs: Replenish, Repair, Rehydrate. High-GI carbs preferred.',
    amount: '1.2 g/kg carbs + 25-30g protein',
    foods: ['Chicken and rice', 'Pasta with meat sauce', 'Salmon with potatoes'],
    icon: Utensils,
    color: '#D4FF00',
  },
];

// Carb loading targets for MD-1
const MD1_TARGETS = {
  carbsPerKg: { min: 6, max: 8, unit: 'g/kg', label: 'Carbohydrate Intake' },
  eveningCarbPercent: 50, // % of daily carbs at evening meal
  exampleFor70kg: { min: 420, max: 560, unit: 'g', label: 'Total carbs for 70kg player' },
};

// Hydration markers
const HYDRATION_MARKERS = [
  { indicator: 'Body Weight Change', threshold: '>1-2% loss', action: 'Drink 150% of loss' },
  { indicator: 'Urine Color', threshold: 'Dark yellow/amber', action: 'Drink 500ml gradually' },
  { indicator: 'Thirst', threshold: 'Strong urge', action: 'Sip electrolyte drink' },
];

interface MatchDayNutritionProps {
  bodyweight?: number;
  matchTime?: string;
}

export default function MatchDayNutrition({ bodyweight = 70, matchTime = '15:00' }: MatchDayNutritionProps) {
  const [completedSteps, setCompletedSteps] = useState<string[]>([]);
  const [showMD1Info, setShowMD1Info] = useState(false);

  // Load saved data
  useEffect(() => {
    const today = new Date().toDateString();
    const saved = localStorage.getItem(`laucha_matchday_${today}`);
    if (saved) {
      setCompletedSteps(JSON.parse(saved));
    }
  }, []);

  // Save progress
  useEffect(() => {
    const today = new Date().toDateString();
    localStorage.setItem(`laucha_matchday_${today}`, JSON.stringify(completedSteps));
  }, [completedSteps]);

  const toggleStep = (id: string) => {
    setCompletedSteps(prev =>
      prev.includes(id)
        ? prev.filter(s => s !== id)
        : [...prev, id]
    );
  };

  const progress = (completedSteps.length / MATCH_DAY_TIMELINE.length) * 100;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Clock className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">Match Day Nutrition</div>
            <div className="text-xs text-gray-400">Collins protocol for MD</div>
          </div>
        </div>

        {/* Match Time Display */}
        <div className="flex items-center justify-between bg-[#1A1A1A] rounded-xl p-3">
          <div>
            <div className="text-xs text-gray-400">Kick-off Time</div>
            <div className="text-xl font-bold text-white">{matchTime}</div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400">Bodyweight</div>
            <div className="text-xl font-bold text-[#D4FF00]">{bodyweight}kg</div>
          </div>
        </div>
      </div>

      {/* Progress */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Nutrition Progress</span>
          <span className="text-sm font-bold text-[#D4FF00]">
            {completedSteps.length}/{MATCH_DAY_TIMELINE.length}
          </span>
        </div>
        <div className="h-2 bg-[#222222] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            className="h-full bg-gradient-to-r from-blue-500 via-yellow-500 to-green-500"
          />
        </div>
      </div>

      {/* MD-1 Loading Info */}
      <button
        onClick={() => setShowMD1Info(!showMD1Info)}
        className="w-full p-4 border-b border-[#222222] flex items-center justify-between"
      >
        <div className="flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-yellow-500" />
          <span className="text-sm text-gray-400">MD-1 Carb Loading Guide</span>
        </div>
        <ChevronRight
          className={cn(
            'w-4 h-4 text-gray-400 transition-transform',
            showMD1Info && 'rotate-90'
          )}
        />
      </button>

      {showMD1Info && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          className="bg-[#1A1A1A] border-b border-[#222222] overflow-hidden"
        >
          <div className="p-4 space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-[#0A0A0A] rounded-xl p-3 text-center">
                <div className="text-xs text-gray-400">Carb Target</div>
                <div className="text-lg font-bold text-yellow-400">
                  {MD1_TARGETS.carbsPerKg.min}-{MD1_TARGETS.carbsPerKg.max} {MD1_TARGETS.carbsPerKg.unit}
                </div>
              </div>
              <div className="bg-[#0A0A0A] rounded-xl p-3 text-center">
                <div className="text-xs text-gray-400">For {bodyweight}kg</div>
                <div className="text-lg font-bold text-[#D4FF00]">
                  {bodyweight * MD1_TARGETS.carbsPerKg.min}-{bodyweight * MD1_TARGETS.carbsPerKg.max}g
                </div>
              </div>
            </div>
            <div className="bg-[#D4FF00]/10 rounded-xl p-3 border border-[#D4FF00]/20">
              <div className="text-xs text-[#D4FF00] font-medium">Evening Meal</div>
              <div className="text-sm text-gray-300">
                Consume {MD1_TARGETS.eveningCarbPercent}% of daily carbs at evening meal for maximal overnight storage.
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Timeline */}
      <div className="p-4">
        <div className="text-xs text-gray-400 mb-3">Match Day Timeline</div>
        <div className="space-y-3">
          {MATCH_DAY_TIMELINE.map((step, i) => {
            const Icon = step.icon;
            const isCompleted = completedSteps.includes(step.id);
            
            return (
              <motion.div
                key={step.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.05 }}
                className={cn(
                  'p-4 rounded-xl border transition-all',
                  isCompleted
                    ? 'bg-green-500/10 border-green-500/30'
                    : 'bg-[#1A1A1A] border-[#222222]'
                )}
              >
                <div className="flex items-start gap-3">
                  {/* Time Indicator */}
                  <div
                    className="w-16 text-center flex-shrink-0"
                  >
                    <div
                      className="text-xs font-bold"
                      style={{ color: step.color }}
                    >
                      {step.timing}
                    </div>
                  </div>

                  {/* Icon */}
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: `${step.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: step.color }} />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-semibold text-white">{step.time}</span>
                      <button
                        onClick={() => toggleStep(step.id)}
                        className={cn(
                          'w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all',
                          isCompleted
                            ? 'bg-green-500 border-green-500'
                            : 'border-gray-600 hover:border-[#D4FF00]'
                        )}
                      >
                        {isCompleted && <Check className="w-4 h-4 text-black" />}
                      </button>
                    </div>
                    
                    <div className="text-sm text-gray-400 mb-2">{step.action}</div>
                    <div className="text-xs text-gray-500 mb-2">{step.description}</div>
                    
                    {/* Amount */}
                    <div className="bg-[#0A0A0A] rounded-lg px-3 py-2 inline-block mb-2">
                      <span className="text-xs text-gray-400">Target: </span>
                      <span className="text-sm font-medium text-white">{step.amount}</span>
                    </div>

                    {/* Food suggestions */}
                    {step.foods && (
                      <div className="flex flex-wrap gap-1">
                        {step.foods.map((food, fi) => (
                          <span
                            key={fi}
                            className="text-[10px] px-2 py-1 rounded-full bg-[#222222] text-gray-400"
                          >
                            {food}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Hydration Markers */}
      <div className="p-4 border-t border-[#222222]">
        <div className="text-xs text-gray-400 mb-3">Hydration Check Markers</div>
        <div className="space-y-2">
          {HYDRATION_MARKERS.map((marker, i) => (
            <div key={i} className="bg-[#1A1A1A] rounded-xl p-3 flex items-center justify-between">
              <div>
                <div className="text-sm font-medium text-white">{marker.indicator}</div>
                <div className="text-xs text-red-400">If {marker.threshold}</div>
              </div>
              <div className="text-xs text-gray-400 text-right">
                {marker.action}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Collins Quote */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Droplets className="w-4 h-4 text-[#D4FF00] mt-0.5 flex-shrink-0" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Collins on Hydration:</span>{' '}
            "A loss of just 2% body mass through sweat can significantly impair high-intensity sprints and technical skills."
          </div>
        </div>
      </div>
    </div>
  );
}
