'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { X, Calendar, Check, ChevronRight, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface WeeklyPlannerProps {
  onComplete: (plan: WeeklyPlan) => void;
  onClose: () => void;
}

interface WeeklyPlan {
  hasMatch: boolean;
  matchDay: Date | null;
  matchType: 'real' | 'simulated' | 'trial' | null;
  weekStartDate: Date;
}

export default function WeeklyPlanner({ onComplete, onClose }: WeeklyPlannerProps) {
  const [step, setStep] = useState<'hasMatch' | 'matchDay' | 'matchType' | 'summary'>('hasMatch');
  const [plan, setPlan] = useState<WeeklyPlan>({
    hasMatch: false,
    matchDay: null,
    matchType: null,
    weekStartDate: new Date(),
  });

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const today = new Date();
  const weekDates = weekDays.map((_, i) => {
    const date = new Date(today);
    date.setDate(today.getDate() - today.getDay() + 1 + i);
    return date;
  });

  const handleComplete = () => {
    localStorage.setItem('laucha_weekly_plan', JSON.stringify({
      ...plan,
      weekStartDate: plan.weekStartDate.toISOString(),
      matchDay: plan.matchDay?.toISOString() || null,
    }));
    onComplete(plan);
  };

  return (
    <div className="fixed inset-0 bg-black z-50 overflow-y-auto">
      {/* Header */}
      <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={onClose} className="p-2 -ml-2 text-gray-400 hover:text-white">
            <X className="w-6 h-6" />
          </button>
          <h2 className="font-bold text-white">Weekly Planning</h2>
          <div className="w-10" />
        </div>
      </header>

      <div className="px-4 py-6">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="space-y-6"
        >
          {step === 'hasMatch' && (
            <>
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
                  <Calendar className="w-8 h-8 text-[#D4FF00]" />
                </div>
                <h3 className="text-xl font-bold text-white">Match This Week?</h3>
                <p className="text-gray-500 text-sm mt-1">Do you have a match scheduled?</p>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button
                  onClick={() => {
                    setPlan((prev) => ({ ...prev, hasMatch: true }));
                    setStep('matchDay');
                  }}
                  className="min-h-[70px] py-5 bg-[#111111] rounded-2xl border border-[#222222] hover:border-[#D4FF00] active:bg-[#1A1A1A] active:scale-[0.98] transition-all"
                >
                  <p className="text-white font-medium">Yes</p>
                  <p className="text-xs text-gray-500 mt-1">I have a match</p>
                </button>
                <button
                  onClick={() => {
                    setPlan((prev) => ({ ...prev, hasMatch: false, matchDay: null, matchType: null }));
                    setStep('summary');
                  }}
                  className="min-h-[70px] py-5 bg-[#111111] rounded-2xl border border-[#222222] hover:border-[#D4FF00] active:bg-[#1A1A1A] active:scale-[0.98] transition-all"
                >
                  <p className="text-white font-medium">No</p>
                  <p className="text-xs text-gray-500 mt-1">Training only week</p>
                </button>
              </div>
            </>
          )}

          {step === 'matchDay' && (
            <>
              <div className="text-center">
                <h3 className="text-xl font-bold text-white">Which Day?</h3>
                <p className="text-gray-500 text-sm mt-1">Select your match day</p>
              </div>

              <div className="grid grid-cols-7 gap-2">
                {weekDates.map((date, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setPlan((prev) => ({ ...prev, matchDay: date }));
                      setStep('matchType');
                    }}
                    className={cn(
                      'py-4 rounded-xl flex flex-col items-center gap-1 transition-all',
                      plan.matchDay?.toDateString() === date.toDateString()
                        ? 'bg-[#D4FF00] text-black'
                        : 'bg-[#111111] border border-[#222222] text-white hover:border-[#D4FF00]'
                    )}
                  >
                    <span className="text-xs">{weekDays[i]}</span>
                    <span className="font-bold">{date.getDate()}</span>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 'matchType' && (
            <>
              <div className="text-center">
                <h3 className="text-xl font-bold text-white">Match Type?</h3>
                <p className="text-gray-500 text-sm mt-1">What kind of match?</p>
              </div>

              <div className="space-y-3">
                {[
                  { type: 'real', label: 'Real Match', desc: 'Actual competitive game' },
                  { type: 'simulated', label: 'Simulated Match', desc: 'Practice match or friendly' },
                  { type: 'trial', label: 'Trial', desc: 'Tryout for a club' },
                ].map((option) => (
                  <button
                    key={option.type}
                    onClick={() => {
                      setPlan((prev) => ({ ...prev, matchType: option.type as 'real' | 'simulated' | 'trial' }));
                      setStep('summary');
                    }}
                    className="w-full min-h-[60px] p-4 bg-[#111111] rounded-2xl text-left border border-[#222222] hover:border-[#D4FF00] active:bg-[#1A1A1A] active:scale-[0.98] transition-all"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-white">{option.label}</p>
                        <p className="text-sm text-gray-500">{option.desc}</p>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-500" />
                    </div>
                  </button>
                ))}
              </div>
            </>
          )}

          {step === 'summary' && (
            <>
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-green-500/20 flex items-center justify-center mx-auto mb-4">
                  <Check className="w-8 h-8 text-green-400" />
                </div>
                <h3 className="text-xl font-bold text-white">Week Planned!</h3>
                <p className="text-gray-500 text-sm mt-1">Here's your training structure</p>
              </div>

              {/* Week Overview */}
              <div className="bg-[#111111] rounded-xl p-4">
                <div className="grid grid-cols-7 gap-2">
                  {weekDates.map((date, i) => {
                    const isMatch = plan.matchDay?.toDateString() === date.toDateString();
                    const isToday = date.toDateString() === today.toDateString();
                    
                    // Calculate MD-X
                    let mdDay = '';
                    if (plan.hasMatch && plan.matchDay) {
                      const diff = Math.ceil((plan.matchDay.getTime() - date.getTime()) / (1000 * 60 * 60 * 24));
                      if (diff === 0) mdDay = 'MD';
                      else if (diff > 0) mdDay = `MD-${diff}`;
                      else mdDay = `MD+${Math.abs(diff)}`;
                    }

                    return (
                      <div
                        key={i}
                        className={cn(
                          'py-3 rounded-lg flex flex-col items-center gap-1',
                          isMatch
                            ? 'bg-[#D4FF00] text-black'
                            : isToday
                            ? 'bg-[#D4FF00]/20 border border-[#D4FF00]'
                            : 'bg-[#1A1A1A]'
                        )}
                      >
                        <span className="text-xs">{weekDays[i]}</span>
                        <span className="text-xs font-medium">{mdDay || ''}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {plan.hasMatch && (
                <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="w-4 h-4 text-[#D4FF00]" />
                    <span className="text-sm font-medium text-[#D4FF00]">Match Day Protocol</span>
                  </div>
                  <p className="text-xs text-gray-400">
                    {plan.matchType === 'trial'
                      ? 'Full mental prep + light warm-up option + peak performance nutrition'
                      : plan.matchType === 'simulated'
                      ? 'Match simulation training + game nutrition'
                      : 'Carb loading MD-1, pre-match meal, and full recovery protocol'}
                  </p>
                </div>
              )}

              {!plan.hasMatch && (
                <div className="bg-[#111111] rounded-xl p-4">
                  <p className="text-sm text-gray-400">
                    Standard training week with progressive load. The AI will adapt your sessions
                    based on your daily wellness and recovery data.
                  </p>
                </div>
              )}

              <button
                onClick={handleComplete}
                className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg active:bg-[#B8D900] active:scale-[0.98] transition-all"
              >
                Start Week
              </button>
            </>
          )}
        </motion.div>
      </div>
    </div>
  );
}
