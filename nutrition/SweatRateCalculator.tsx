'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Droplets,
  Scale,
  Timer,
  AlertCircle,
  Check,
  Info,
  Plus,
  Minus,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Collins hydration guidelines
const HYDRATION_GUIDELINES = {
  preTraining: '500ml 2 hours before',
  duringTraining: 'Match fluid loss as closely as possible',
  postTraining: '125-150% of weight lost',
  urineTarget: 'Clear to pale yellow',
};

// Sweat rate categories
const SWEAT_RATE_CATEGORIES = [
  { min: 0, max: 0.5, label: 'Low Sweater', color: '#3b82f6', advice: 'Standard hydration protocol' },
  { min: 0.5, max: 1.0, label: 'Moderate Sweater', color: '#22c55e', advice: 'Monitor fluid intake carefully' },
  { min: 1.0, max: 1.5, label: 'High Sweater', color: '#f59e0b', advice: 'Proactive hydration required' },
  { min: 1.5, max: 3.0, label: 'Very High Sweater', color: '#ef4444', advice: 'Consider salty sweater protocol' },
];

interface SweatRateCalculatorProps {
  onResult?: (sweatRate: number) => void;
}

export default function SweatRateCalculator({ onResult }: SweatRateCalculatorProps) {
  const [preWeight, setPreWeight] = useState('');
  const [postWeight, setPostWeight] = useState('');
  const [duration, setDuration] = useState('60');
  const [fluidConsumed, setFluidConsumed] = useState('0');
  const [sweatRate, setSweatRate] = useState<number | null>(null);
  const [history, setHistory] = useState<{ date: string; rate: number }[]>([]);

  // Load history
  useEffect(() => {
    const saved = localStorage.getItem('laucha_sweat_rate_history');
    if (saved) {
      setHistory(JSON.parse(saved));
    }
  }, []);

  const calculateSweatRate = () => {
    const pre = parseFloat(preWeight);
    const post = parseFloat(postWeight);
    const dur = parseFloat(duration);
    const fluid = parseFloat(fluidConsumed);

    if (pre > 0 && post > 0 && dur > 0) {
      // Sweat rate = (pre-weight - post-weight + fluid consumed) / duration in hours
      const weightLoss = pre - post;
      const totalFluidLoss = weightLoss + (fluid / 1000); // Convert ml to L
      const rate = totalFluidLoss / (dur / 60); // L per hour
      
      setSweatRate(rate);
      onResult?.(rate);

      // Save to history
      const newHistory = [
        ...history,
        { date: new Date().toISOString(), rate },
      ].slice(-10);
      setHistory(newHistory);
      localStorage.setItem('laucha_sweat_rate_history', JSON.stringify(newHistory));
    }
  };

  const getCategory = (rate: number) => {
    return SWEAT_RATE_CATEGORIES.find((cat) => rate >= cat.min && rate < cat.max) || SWEAT_RATE_CATEGORIES[3];
  };

  const category = sweatRate ? getCategory(sweatRate) : null;

  // Calculate recommended fluid intake
  const recommendations = useMemo(() => {
    if (!sweatRate) return null;

    return {
      perHour: `${Math.round(sweatRate * 1000)} ml`,
      per15min: `${Math.round(sweatRate * 250)} ml`,
      postSession: `${Math.round(sweatRate * 1.25 * 1000)} ml`,
      isSaltySweater: sweatRate > 1.5,
    };
  }, [sweatRate]);

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Droplets className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">Sweat Rate Calculator</div>
            <div className="text-xs text-gray-400">Collins individualized hydration</div>
          </div>
        </div>
      </div>

      {/* Input Form */}
      <div className="p-4 space-y-4">
        {/* Pre-weight */}
        <div>
          <label className="text-xs text-gray-400 mb-2 block flex items-center gap-2">
            <Scale className="w-3 h-3" />
            Pre-training weight (kg)
          </label>
          <input
            type="number"
            step="0.1"
            value={preWeight}
            onChange={(e) => setPreWeight(e.target.value)}
            placeholder="e.g., 72.5"
            className="w-full bg-[#1A1A1A] rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
          />
        </div>

        {/* Post-weight */}
        <div>
          <label className="text-xs text-gray-400 mb-2 block flex items-center gap-2">
            <Scale className="w-3 h-3" />
            Post-training weight (kg)
          </label>
          <input
            type="number"
            step="0.1"
            value={postWeight}
            onChange={(e) => setPostWeight(e.target.value)}
            placeholder="e.g., 71.8"
            className="w-full bg-[#1A1A1A] rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
          />
        </div>

        {/* Duration */}
        <div>
          <label className="text-xs text-gray-400 mb-2 block flex items-center gap-2">
            <Timer className="w-3 h-3" />
            Training duration (minutes)
          </label>
          <div className="flex gap-2">
            <input
              type="number"
              value={duration}
              onChange={(e) => setDuration(e.target.value)}
              className="flex-1 bg-[#1A1A1A] rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
            />
            <div className="flex gap-1">
              {[60, 90, 120].map((mins) => (
                <button
                  key={mins}
                  onClick={() => setDuration(mins.toString())}
                  className={cn(
                    'px-3 py-2 rounded-lg text-sm',
                    duration === mins.toString()
                      ? 'bg-[#D4FF00] text-black'
                      : 'bg-[#222222] text-gray-400'
                  )}
                >
                  {mins}m
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Fluid consumed */}
        <div>
          <label className="text-xs text-gray-400 mb-2 block flex items-center gap-2">
            <Droplets className="w-3 h-3" />
            Fluid consumed during training (ml)
          </label>
          <input
            type="number"
            value={fluidConsumed}
            onChange={(e) => setFluidConsumed(e.target.value)}
            placeholder="e.g., 500"
            className="w-full bg-[#1A1A1A] rounded-xl px-4 py-3 text-white focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
          />
        </div>

        <button
          onClick={calculateSweatRate}
          disabled={!preWeight || !postWeight}
          className="w-full py-4 rounded-xl bg-[#D4FF00] text-black font-bold disabled:opacity-50"
        >
          Calculate Sweat Rate
        </button>
      </div>

      {/* Results */}
      {sweatRate && category && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="border-t border-[#222222]"
        >
          <div className="p-4" style={{ backgroundColor: `${category.color}10` }}>
            <div className="text-center mb-4">
              <div className="text-xs text-gray-400">Your Sweat Rate</div>
              <div className="text-4xl font-black" style={{ color: category.color }}>
                {(sweatRate * 1000).toFixed(0)} ml/hr
              </div>
              <div
                className="text-sm font-semibold mt-1"
                style={{ color: category.color }}
              >
                {category.label}
              </div>
            </div>

            <div className="text-sm text-gray-400 text-center mb-4">
              {category.advice}
            </div>

            {/* Recommendations */}
            {recommendations && (
              <div className="space-y-2">
                <div className="bg-[#1A1A1A] rounded-xl p-3 flex items-center justify-between">
                  <span className="text-sm text-gray-400">During training (per 15 min)</span>
                  <span className="font-bold text-white">{recommendations.per15min}</span>
                </div>
                <div className="bg-[#1A1A1A] rounded-xl p-3 flex items-center justify-between">
                  <span className="text-sm text-gray-400">Post-training replacement</span>
                  <span className="font-bold text-white">{recommendations.postSession}</span>
                </div>
                {recommendations.isSaltySweater && (
                  <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-xl p-3">
                    <div className="flex items-start gap-2">
                      <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5" />
                      <div className="text-xs text-yellow-200">
                        <span className="font-semibold">Salty Sweater Alert:</span>{' '}
                        Consider adding electrolytes to your hydration. 
                        Watch for white marks on dark clothing.
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>
      )}

      {/* History */}
      {history.length > 0 && (
        <div className="p-4 border-t border-[#222222]">
          <div className="text-xs text-gray-400 mb-2">Recent Tests</div>
          <div className="flex flex-wrap gap-2">
            {history.slice().reverse().slice(0, 5).map((test, i) => (
              <div
                key={i}
                className="bg-[#1A1A1A] rounded-lg px-3 py-2 text-center"
              >
                <div className="text-sm font-bold text-white">
                  {(test.rate * 1000).toFixed(0)} ml/hr
                </div>
                <div className="text-[10px] text-gray-500">
                  {new Date(test.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Collins Hydration Tips */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Collins on Hydration:</span>{' '}
            2% body weight loss from sweat significantly impairs performance. 
            Know your sweat rate to train and compete optimally hydrated.
          </div>
        </div>
      </div>
    </div>
  );
}
