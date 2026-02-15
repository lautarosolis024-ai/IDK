'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Star,
  Clock,
  Zap,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  Info,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PostSessionRatingProps {
  sessionDuration: number; // in minutes
  sessionType: string;
  onComplete: (data: SessionRatingData) => void;
  onClose: () => void;
}

export interface SessionRatingData {
  sRPE: number; // 1-10
  duration: number; // minutes
  loadAU: number; // sRPE × duration
  notes: string;
  timestamp: string;
  fatigue: number; // 1-5
  enjoyment: number; // 1-5
}

// sRPE Scale descriptions from Pintus methodology
const SRPE_SCALE = [
  { value: 1, label: 'Very, Very Easy', desc: 'Rest', color: '#22c55e' },
  { value: 2, label: 'Easy', desc: 'Minimal effort', color: '#4ade80' },
  { value: 3, label: 'Moderate', desc: 'Comfortable', color: '#84cc16' },
  { value: 4, label: 'Somewhat Hard', desc: 'Working but fine', color: '#eab308' },
  { value: 5, label: 'Hard', desc: 'Getting tough', color: '#f59e0b' },
  { value: 6, label: 'Hard+', desc: 'Challenging', color: '#f97316' },
  { value: 7, label: 'Very Hard', desc: 'Pushing limits', color: '#ef4444' },
  { value: 8, label: 'Very, Very Hard', desc: 'Near max effort', color: '#dc2626' },
  { value: 9, label: 'Near Maximal', desc: 'Almost there', color: '#b91c1c' },
  { value: 10, label: 'Maximal Effort', desc: 'Nothing left', color: '#7f1d1d' },
];

// ACWR Zone information
const getACWRZone = (acwr: number) => {
  if (acwr < 0.8) return { status: 'undertrained', color: '#3b82f6', label: 'Undertrained', advice: 'Increase load gradually' };
  if (acwr <= 1.3) return { status: 'safe', color: '#22c55e', label: 'Optimal', advice: 'Maintain current load' };
  if (acwr <= 1.5) return { status: 'caution', color: '#f59e0b', label: 'Caution', advice: 'Monitor closely' };
  return { status: 'danger', color: '#ef4444', label: 'Danger', advice: 'Reduce load immediately' };
};

export default function PostSessionRating({
  sessionDuration,
  sessionType,
  onComplete,
  onClose,
}: PostSessionRatingProps) {
  const [step, setStep] = useState(1);
  const [sRPE, setSRPE] = useState(5);
  const [duration, setDuration] = useState(sessionDuration);
  const [fatigue, setFatigue] = useState(3);
  const [enjoyment, setEnjoyment] = useState(4);
  const [notes, setNotes] = useState('');
  const [weeklyLoad, setWeeklyLoad] = useState<number[]>([]);
  const [currentACWR, setCurrentACWR] = useState<number>(1.0);

  // Load weekly data for ACWR context
  useEffect(() => {
    const today = new Date();
    const loads: number[] = [];
    
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);
      const saved = localStorage.getItem(`laucha_session_${date.toDateString()}`);
      if (saved) {
        const data = JSON.parse(saved);
        loads.push(data.loadAU || 0);
      } else {
        loads.push(0);
      }
    }
    setWeeklyLoad(loads);
    
    // Calculate current ACWR estimate
    const totalLoad = loads.reduce((a, b) => a + b, 0);
    if (totalLoad > 0) {
      // Simplified ACWR - in reality would need 28-day chronic
      const avgLoad = totalLoad / 7;
      setCurrentACWR(avgLoad > 0 ? (totalLoad / 7) / (avgLoad || 1) : 1);
    }
  }, []);

  const calculatedLoad = sRPE * duration;

  // Calculate projected weekly load
  const projectedWeeklyLoad = weeklyLoad.reduce((a, b) => a + b, 0) + calculatedLoad;
  const projectedACWR = weeklyLoad.reduce((a, b) => a + b, 0) > 0 
    ? projectedWeeklyLoad / 7 / ((weeklyLoad.reduce((a, b) => a + b, 0) / 7) || 1)
    : 1;

  const handleSubmit = () => {
    const data: SessionRatingData = {
      sRPE,
      duration,
      loadAU: calculatedLoad,
      notes,
      timestamp: new Date().toISOString(),
      fatigue,
      enjoyment,
    };

    // Save to localStorage
    const today = new Date().toDateString();
    localStorage.setItem(`laucha_session_${today}`, JSON.stringify(data));

    // Update weekly load history
    const history = JSON.parse(localStorage.getItem('laucha_load_history') || '[]');
    history.push({
      date: today,
      ...data,
    });
    localStorage.setItem('laucha_load_history', JSON.stringify(history.slice(-90))); // Keep 90 days

    onComplete(data);
  };

  const acwrZone = getACWRZone(projectedACWR);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 overflow-y-auto"
    >
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-[#222222] z-40">
          <div className="flex items-center justify-between px-4 py-4">
            <h1 className="text-lg font-bold text-white">Session Rating</h1>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#111111] border border-[#222222]"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </header>

        <div className="flex-1 px-4 py-6 pb-32">
          {/* Step indicator */}
          <div className="flex gap-2 mb-6">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={cn(
                  'flex-1 h-1 rounded-full transition-colors',
                  s <= step ? 'bg-[#D4FF00]' : 'bg-[#222222]'
                )}
              />
            ))}
          </div>

          <AnimatePresence mode="wait">
            {/* Step 1: sRPE Rating */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    How hard was the session?
                  </h2>
                  <p className="text-gray-400">
                    sRPE (Session Rate of Perceived Exertion)
                  </p>
                </div>

                {/* Large sRPE display */}
                <div className="text-center py-8">
                  <div
                    className="text-8xl font-black"
                    style={{ color: SRPE_SCALE[sRPE - 1].color }}
                  >
                    {sRPE}
                  </div>
                  <div className="text-xl font-semibold text-white mt-2">
                    {SRPE_SCALE[sRPE - 1].label}
                  </div>
                  <div className="text-gray-400 text-sm">
                    {SRPE_SCALE[sRPE - 1].desc}
                  </div>
                </div>

                {/* Slider */}
                <div className="space-y-4">
                  <input
                    type="range"
                    min="1"
                    max="10"
                    value={sRPE}
                    onChange={(e) => setSRPE(Number(e.target.value))}
                    className="w-full h-3 bg-[#222222] rounded-lg appearance-none cursor-pointer accent-[#D4FF00]"
                  />
                  
                  {/* Scale markers */}
                  <div className="flex justify-between text-xs text-gray-500">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((v) => (
                      <span
                        key={v}
                        className={cn(
                          'w-6 text-center',
                          sRPE === v && 'text-[#D4FF00] font-bold'
                        )}
                      >
                        {v}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Quick select buttons */}
                <div className="grid grid-cols-5 gap-2 mt-6">
                  {SRPE_SCALE.filter((_, i) => i % 2 === 0).map((level) => (
                    <button
                      key={level.value}
                      onClick={() => setSRPE(level.value)}
                      className={cn(
                        'p-3 rounded-xl border transition-all',
                        sRPE === level.value
                          ? 'border-[#D4FF00] bg-[#D4FF00]/10'
                          : 'border-[#222222] bg-[#111111]'
                      )}
                    >
                      <div className="text-xl font-bold text-white">{level.value}</div>
                      <div className="text-[10px] text-gray-400 truncate">{level.label}</div>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 2: Duration & Additional Metrics */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Session Details
                  </h2>
                  <p className="text-gray-400">
                    Load = sRPE × Duration
                  </p>
                </div>

                {/* Duration */}
                <div className="bg-[#111111] rounded-2xl p-4 border border-[#222222]">
                  <label className="text-sm text-gray-400 mb-2 block">
                    <Clock className="w-4 h-4 inline mr-2" />
                    Duration (minutes)
                  </label>
                  <div className="flex items-center gap-4">
                    <button
                      onClick={() => setDuration(Math.max(15, duration - 15))}
                      className="w-12 h-12 rounded-xl bg-[#222222] text-white text-xl font-bold"
                    >
                      -
                    </button>
                    <div className="flex-1 text-center">
                      <div className="text-4xl font-black text-white">{duration}</div>
                      <div className="text-sm text-gray-400">minutes</div>
                    </div>
                    <button
                      onClick={() => setDuration(Math.min(240, duration + 15))}
                      className="w-12 h-12 rounded-xl bg-[#222222] text-white text-xl font-bold"
                    >
                      +
                    </button>
                  </div>
                </div>

                {/* Calculated Load */}
                <div className="bg-gradient-to-br from-[#D4FF00]/20 to-transparent rounded-2xl p-6 border border-[#D4FF00]/30">
                  <div className="flex items-center gap-3 mb-2">
                    <Zap className="w-6 h-6 text-[#D4FF00]" />
                    <span className="text-gray-400">Session Load</span>
                  </div>
                  <div className="text-5xl font-black text-[#D4FF00]">
                    {calculatedLoad} <span className="text-2xl text-gray-400">AU</span>
                  </div>
                  <div className="text-sm text-gray-400 mt-2">
                    {sRPE} (sRPE) × {duration} (min) = {calculatedLoad} AU
                  </div>
                </div>

                {/* Fatigue & Enjoyment */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-[#111111] rounded-2xl p-4 border border-[#222222]">
                    <label className="text-sm text-gray-400 mb-3 block">Fatigue Level</label>
                    <div className="flex justify-between gap-1">
                      {[1, 2, 3, 4, 5].map((v) => (
                        <button
                          key={v}
                          onClick={() => setFatigue(v)}
                          className={cn(
                            'flex-1 py-2 rounded-lg text-sm font-semibold transition-all',
                            fatigue === v
                              ? 'bg-[#D4FF00] text-black'
                              : 'bg-[#222222] text-gray-400'
                          )}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>Fresh</span>
                      <span>Exhausted</span>
                    </div>
                  </div>

                  <div className="bg-[#111111] rounded-2xl p-4 border border-[#222222]">
                    <label className="text-sm text-gray-400 mb-3 block">Enjoyment</label>
                    <div className="flex justify-between gap-1">
                      {[1, 2, 3, 4, 5].map((v) => (
                        <button
                          key={v}
                          onClick={() => setEnjoyment(v)}
                          className={cn(
                            'flex-1 py-2 rounded-lg text-sm font-semibold transition-all',
                            enjoyment === v
                              ? 'bg-[#D4FF00] text-black'
                              : 'bg-[#222222] text-gray-400'
                          )}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>Hated it</span>
                      <span>Loved it</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {/* Step 3: ACWR Context & Submit */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
              >
                <div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Weekly Load Impact
                  </h2>
                  <p className="text-gray-400">
                    How this session affects your training load
                  </p>
                </div>

                {/* Weekly Load Visualization */}
                <div className="bg-[#111111] rounded-2xl p-4 border border-[#222222]">
                  <h3 className="text-sm text-gray-400 mb-4">7-Day Load Distribution</h3>
                  <div className="flex items-end justify-between gap-2 h-32">
                    {weeklyLoad.map((load, i) => (
                      <div key={i} className="flex-1 flex flex-col items-center gap-1">
                        <div
                          className="w-full bg-[#D4FF00]/30 rounded-t transition-all"
                          style={{
                            height: `${Math.max(8, (load / 300) * 100)}%`,
                          }}
                        />
                        <div className="text-[10px] text-gray-500">
                          {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                        </div>
                      </div>
                    ))}
                    {/* Today's projected */}
                    <div className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className="w-full bg-[#D4FF00] rounded-t"
                        style={{
                          height: `${Math.max(8, (calculatedLoad / 300) * 100)}%`,
                        }}
                      />
                      <div className="text-[10px] text-[#D4FF00] font-bold">Today</div>
                    </div>
                  </div>
                </div>

                {/* ACWR Status */}
                <div
                  className="rounded-2xl p-4 border"
                  style={{ borderColor: acwrZone.color, backgroundColor: `${acwrZone.color}10` }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    {acwrZone.status === 'safe' ? (
                      <CheckCircle className="w-6 h-6" style={{ color: acwrZone.color }} />
                    ) : acwrZone.status === 'danger' ? (
                      <AlertTriangle className="w-6 h-6" style={{ color: acwrZone.color }} />
                    ) : (
                      <Info className="w-6 h-6" style={{ color: acwrZone.color }} />
                    )}
                    <div>
                      <div className="font-semibold text-white">ACWR: {projectedACWR.toFixed(2)}</div>
                      <div className="text-sm" style={{ color: acwrZone.color }}>
                        {acwrZone.label} Zone
                      </div>
                    </div>
                  </div>
                  <div className="text-sm text-gray-400">{acwrZone.advice}</div>
                  
                  {/* ACWR Scale */}
                  <div className="mt-4">
                    <div className="h-3 rounded-full bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 to-red-500 relative">
                      <div
                        className="absolute w-3 h-5 bg-white rounded-full -top-1 transition-all"
                        style={{
                          left: `${Math.min(100, Math.max(0, projectedACWR / 2 * 100))}%`,
                          transform: 'translateX(-50%)',
                        }}
                      />
                    </div>
                    <div className="flex justify-between text-[10px] text-gray-500 mt-1">
                      <span>0.5</span>
                      <span>0.8</span>
                      <span>1.3</span>
                      <span>1.5</span>
                      <span>2.0</span>
                    </div>
                  </div>
                </div>

                {/* Notes */}
                <div className="bg-[#111111] rounded-2xl p-4 border border-[#222222]">
                  <label className="text-sm text-gray-400 mb-2 block">
                    Session Notes (optional)
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="How did you feel? What went well?"
                    className="w-full bg-[#222222] rounded-xl p-3 text-white text-sm resize-none h-24 focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                  />
                </div>

                {/* Summary */}
                <div className="bg-[#111111] rounded-2xl p-4 border border-[#222222]">
                  <h3 className="text-sm text-gray-400 mb-3">Session Summary</h3>
                  <div className="grid grid-cols-3 gap-4 text-center">
                    <div>
                      <div className="text-2xl font-bold text-white">{sRPE}</div>
                      <div className="text-xs text-gray-500">sRPE</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-white">{duration}</div>
                      <div className="text-xs text-gray-500">Minutes</div>
                    </div>
                    <div>
                      <div className="text-2xl font-bold text-[#D4FF00]">{calculatedLoad}</div>
                      <div className="text-xs text-gray-500">Load AU</div>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Bottom Navigation */}
        <div className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-t border-[#222222] p-4">
          <div className="flex gap-4">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="flex-1 py-4 rounded-xl bg-[#111111] border border-[#222222] text-white font-semibold"
              >
                Back
              </button>
            )}
            <button
              onClick={() => {
                if (step < 3) {
                  setStep(step + 1);
                } else {
                  handleSubmit();
                }
              }}
              className="flex-1 py-4 rounded-xl bg-[#D4FF00] text-black font-bold"
            >
              {step === 3 ? 'Complete Session' : 'Continue'}
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
