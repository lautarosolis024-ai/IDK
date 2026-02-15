'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Wheat,
  TrendingDown,
  TrendingUp,
  Minus,
  Info,
  ChevronDown,
  ChevronUp,
  Target,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface CarbPeriodizationProps {
  mdxDay: string | null;
  bodyweight: number;
  currentCarbs?: number;
  onLogCarbs?: (grams: number) => void;
}

// Collins methodology carb targets
const CARB_TARGETS = {
  recovery: { min: 3, max: 5, label: 'Recovery Day', desc: 'Train-low adaptation', color: '#22c55e' },
  moderate: { min: 5, max: 7, label: 'Moderate Session', desc: 'Maintenance fueling', color: '#84cc16' },
  high: { min: 6, max: 10, label: 'High Intensity', desc: 'Aggressive fueling', color: '#f59e0b' },
  match: { min: 7, max: 12, label: 'Match Day', desc: 'Maximal loading', color: '#ef4444' },
  loading: { min: 6, max: 8, label: 'Carb Loading', desc: 'MD-1 preparation', color: '#a855f7' },
};

// MD-X to carb periodization mapping
const MDX_TO_CARB: Record<string, keyof typeof CARB_TARGETS> = {
  'MD+1': 'recovery',
  'MD+2': 'recovery',
  'MD-4': 'high',
  'MD-3': 'moderate',
  'MD-2': 'moderate',
  'MD-1': 'loading',
  'MD': 'match',
};

export default function CarbPeriodization({
  mdxDay,
  bodyweight,
  currentCarbs = 0,
  onLogCarbs,
}: CarbPeriodizationProps) {
  const [expanded, setExpanded] = useState(false);
  const [loggedCarbs, setLoggedCarbs] = useState(currentCarbs);
  const [carbMeals, setCarbMeals] = useState<{ time: string; grams: number; food: string }[]>([]);

  // Determine today's carb category
  const carbCategory = mdxDay ? MDX_TO_CARB[mdxDay] || 'moderate' : 'moderate';
  const target = CARB_TARGETS[carbCategory];

  // Calculate targets based on bodyweight
  const minTarget = Math.round(bodyweight * target.min);
  const maxTarget = Math.round(bodyweight * target.max);
  const midpointTarget = Math.round((minTarget + maxTarget) / 2);
  const progress = loggedCarbs / maxTarget;

  // FFTWR explanation
  const getFFTWRExplanation = () => {
    switch (carbCategory) {
      case 'recovery':
        return {
          title: 'Train-Low Adaptation',
          desc: 'Reduced carbs enhance mitochondrial biogenesis. Your body learns to burn fat more efficiently.',
          tip: 'Focus on protein and vegetables today. Save carbs for tomorrow\'s session.',
        };
      case 'moderate':
        return {
          title: 'Maintenance Fueling',
          desc: 'Moderate carb intake supports training without over-fueling.',
          tip: 'Balanced meals with complex carbs: oats, rice, quinoa.',
        };
      case 'high':
        return {
          title: 'Aggressive Fueling',
          desc: 'High-intensity sessions require maximum glycogen availability.',
          tip: 'Front-load carbs before your session. Include simple sugars post-workout.',
        };
      case 'match':
        return {
          title: 'Match Day Loading',
          desc: 'Maximum carb stores for 90+ minutes of competition.',
          tip: 'Pre-match: 1-3 g/kg 3-4h before. Half-time: 20-40g. Post: 1.2 g/kg/h.',
        };
      case 'loading':
        return {
          title: 'Carb Loading (MD-1)',
          desc: 'Supercompensation strategy: fill glycogen stores to maximum.',
          tip: '6-8 g/kg today. Eat 50% of carbs at evening meal.',
        };
      default:
        return { title: '', desc: '', tip: '' };
    }
  };

  const fftwr = getFFTWRExplanation();

  const handleAddCarbs = (grams: number, food: string) => {
    const newMeal = {
      time: new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      grams,
      food,
    };
    setCarbMeals([...carbMeals, newMeal]);
    const newTotal = loggedCarbs + grams;
    setLoggedCarbs(newTotal);
    onLogCarbs?.(newTotal);
  };

  // Quick add buttons
  const QUICK_CARBS = [
    { food: 'Banana', grams: 27 },
    { food: 'Oats (50g)', grams: 30 },
    { food: 'Rice (150g)', grams: 45 },
    { food: 'Pasta (150g)', grams: 48 },
    { food: 'Bread (2 slices)', grams: 30 },
    { food: 'Sports Drink', grams: 35 },
  ];

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setExpanded(!expanded)}
        className="w-full p-4 flex items-center justify-between"
      >
        <div className="flex items-center gap-3">
          <div
            className="w-10 h-10 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${target.color}20` }}
          >
            <Wheat className="w-5 h-5" style={{ color: target.color }} />
          </div>
          <div className="text-left">
            <div className="font-semibold text-white">{target.label}</div>
            <div className="text-xs text-gray-400">{target.desc}</div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <div className="text-lg font-bold text-white">{loggedCarbs}g</div>
            <div className="text-xs text-gray-400">of {midpointTarget}g target</div>
          </div>
          {expanded ? (
            <ChevronUp className="w-5 h-5 text-gray-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-gray-400" />
          )}
        </div>
      </button>

      {/* Progress bar */}
      <div className="px-4 pb-2">
        <div className="h-2 bg-[#222222] rounded-full overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: `${Math.min(100, progress * 100)}%` }}
            className="h-full rounded-full transition-all"
            style={{
              backgroundColor: progress > 1 ? '#ef4444' : target.color,
            }}
          />
        </div>
        <div className="flex justify-between text-[10px] text-gray-500 mt-1">
          <span>0g</span>
          <span>{minTarget}g</span>
          <span>{midpointTarget}g</span>
          <span>{maxTarget}g</span>
        </div>
      </div>

      {/* Expanded content */}
      {expanded && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          className="border-t border-[#222222]"
        >
          {/* FFTWR Explanation */}
          <div className="p-4 bg-[#0A0A0A]">
            <div className="flex items-start gap-3">
              <Info className="w-5 h-5 text-[#D4FF00] mt-0.5" />
              <div>
                <div className="font-semibold text-white mb-1">{fftwr.title}</div>
                <div className="text-sm text-gray-400 mb-2">{fftwr.desc}</div>
                <div className="text-sm text-[#D4FF00]">💡 {fftwr.tip}</div>
              </div>
            </div>
          </div>

          {/* Targets by bodyweight */}
          <div className="p-4 border-b border-[#222222]">
            <div className="text-xs text-gray-400 mb-2">Your targets ({bodyweight}kg)</div>
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#1A1A1A] rounded-xl p-3">
                <div className="text-xl font-bold text-white">{minTarget}g</div>
                <div className="text-[10px] text-gray-500">Minimum</div>
              </div>
              <div className="bg-[#1A1A1A] rounded-xl p-3 border border-[#D4FF00]/30">
                <div className="text-xl font-bold text-[#D4FF00]">{midpointTarget}g</div>
                <div className="text-[10px] text-[#D4FF00]">Target</div>
              </div>
              <div className="bg-[#1A1A1A] rounded-xl p-3">
                <div className="text-xl font-bold text-white">{maxTarget}g</div>
                <div className="text-[10px] text-gray-500">Maximum</div>
              </div>
            </div>
          </div>

          {/* Quick add */}
          <div className="p-4">
            <div className="text-xs text-gray-400 mb-3">Quick Add Carbs</div>
            <div className="grid grid-cols-3 gap-2">
              {QUICK_CARBS.map((item) => (
                <button
                  key={item.food}
                  onClick={() => handleAddCarbs(item.grams, item.food)}
                  className="bg-[#1A1A1A] rounded-xl p-2 text-center hover:bg-[#222222] transition-colors"
                >
                  <div className="text-sm text-white">{item.food}</div>
                  <div className="text-xs text-[#D4FF00]">+{item.grams}g</div>
                </button>
              ))}
            </div>
          </div>

          {/* Logged meals */}
          {carbMeals.length > 0 && (
            <div className="p-4 border-t border-[#222222]">
              <div className="text-xs text-gray-400 mb-3">Today's Carbs</div>
              <div className="space-y-2 max-h-32 overflow-y-auto">
                {carbMeals.map((meal, i) => (
                  <div key={i} className="flex items-center justify-between bg-[#1A1A1A] rounded-lg p-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs text-gray-500">{meal.time}</span>
                      <span className="text-sm text-white">{meal.food}</span>
                    </div>
                    <span className="text-sm font-semibold text-[#D4FF00]">{meal.grams}g</span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* MD-X Week View */}
          <div className="p-4 border-t border-[#222222]">
            <div className="text-xs text-gray-400 mb-3">Week Carb Periodization</div>
            <div className="grid grid-cols-7 gap-1">
              {['MD+1', 'MD+2', 'MD-4', 'MD-3', 'MD-2', 'MD-1', 'MD'].map((day) => {
                const cat = MDX_TO_CARB[day] || 'moderate';
                const t = CARB_TARGETS[cat];
                const isToday = day === mdxDay;
                return (
                  <div
                    key={day}
                    className={cn(
                      'rounded-lg p-2 text-center',
                      isToday ? 'ring-2 ring-[#D4FF00]' : ''
                    )}
                    style={{ backgroundColor: `${t.color}20` }}
                  >
                    <div className="text-[10px] text-gray-400">{day}</div>
                    <div className="w-3 h-3 rounded-full mx-auto mt-1" style={{ backgroundColor: t.color }} />
                    <div className="text-[9px] text-gray-500 mt-1">{t.min}-{t.max}g/kg</div>
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
