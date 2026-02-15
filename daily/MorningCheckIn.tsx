'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  ChevronRight,
  ChevronLeft,
  BedDouble,
  Scale,
  Droplets,
  Battery,
  Frown,
  Brain,
  Target,
  Zap,
  Sun,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface MorningCheckInProps {
  onComplete: (data: any) => void;
  onClose: () => void;
}

type Step = 'sleep' | 'body' | 'wellness' | 'mental' | 'summary';

export default function MorningCheckIn({ onComplete, onClose }: MorningCheckInProps) {
  const [step, setStep] = useState<Step>('sleep');
  const scrollRef = useRef<HTMLDivElement>(null);
  const [data, setData] = useState({
    // Sleep
    sleepHours: 7,
    sleepQuality: 3,
    // Body
    bodyweight: 72.5,
    urineColor: 2,
    // Wellness (1-5, 5=best) - Pintus wellness questionnaire
    fatigueLevel: 3,
    sorenessLevel: 3,
    stressLevel: 3,
    moodLevel: 3,
    // Mental (1-5, 5=best) - Abrahams mental readiness
    mentalIntent: 3,
    selfBelief: 3,
    resilience: 3,
    bodyController: 3,
  });

  const steps: Step[] = ['sleep', 'body', 'wellness', 'mental', 'summary'];
  const currentStepIndex = steps.indexOf(step);

  // Scroll to top when step changes
  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = 0;
    }
  }, [step]);

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setStep(steps[nextIndex]);
    } else {
      // Save to localStorage
      const today = new Date().toDateString();
      localStorage.setItem(`laucha_checkin_${today}`, JSON.stringify(data));
      onComplete(data);
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setStep(steps[prevIndex]);
    }
  };

  const totalWellness = data.fatigueLevel + data.sorenessLevel + data.stressLevel + data.moodLevel;
  const totalMental = data.mentalIntent + data.selfBelief + data.resilience + data.bodyController;

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      {/* Header - Fixed at top */}
      <header className="bg-black border-b border-[#222222] flex-shrink-0">
        <div className="flex items-center justify-between px-4 py-4">
          <button 
            onClick={onClose} 
            className="p-3 -ml-2 text-gray-400 active:text-white active:bg-[#1A1A1A] rounded-xl touch-manipulation"
          >
            <X className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            {steps.map((s, i) => (
              <div
                key={s}
                className={cn(
                  'w-2 h-2 rounded-full transition-all',
                  i <= currentStepIndex ? 'bg-[#D4FF00]' : 'bg-[#222222]'
                )}
              />
            ))}
          </div>
          <div className="w-10" />
        </div>
      </header>

      {/* Content - Scrollable middle */}
      <div 
        ref={scrollRef}
        className="flex-1 overflow-y-auto px-4 py-6"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {step === 'sleep' && (
            <SleepStep
              data={data}
              onChange={(updates) => setData((prev) => ({ ...prev, ...updates }))}
            />
          )}
          {step === 'body' && (
            <BodyStep
              data={data}
              onChange={(updates) => setData((prev) => ({ ...prev, ...updates }))}
            />
          )}
          {step === 'wellness' && (
            <WellnessStep
              data={data}
              onChange={(updates) => setData((prev) => ({ ...prev, ...updates }))}
            />
          )}
          {step === 'mental' && (
            <MentalStep
              data={data}
              onChange={(updates) => setData((prev) => ({ ...prev, ...updates }))}
            />
          )}
          {step === 'summary' && (
            <SummaryStep data={data} totalWellness={totalWellness} totalMental={totalMental} />
          )}
        </motion.div>
      </div>

      {/* Footer - Fixed at bottom with iOS safe area */}
      <footer 
        className="bg-black border-t border-[#222222] px-4 pt-4 pb-4 flex-shrink-0"
        style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
      >
        <div className="flex gap-3 max-w-lg mx-auto">
          {currentStepIndex > 0 && (
            <button
              onClick={handleBack}
              className="flex-1 h-14 py-3 rounded-2xl bg-[#111111] text-gray-300 font-semibold text-lg flex items-center justify-center gap-2 active:bg-[#222222] active:scale-[0.98] transition-all touch-manipulation"
            >
              <ChevronLeft className="w-5 h-5" />
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            className="flex-1 h-14 py-3 rounded-2xl bg-[#D4FF00] text-black font-bold text-lg flex items-center justify-center gap-2 active:bg-[#B8D900] active:scale-[0.98] transition-all touch-manipulation"
          >
            {step === 'summary' ? 'Complete' : 'Next'}
            {step !== 'summary' && <ChevronRight className="w-5 h-5" />}
          </button>
        </div>
      </footer>
    </div>
  );
}

// Sleep Step
function SleepStep({
  data,
  onChange,
}: {
  data: any;
  onChange: (updates: any) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
          <BedDouble className="w-8 h-8 text-[#D4FF00]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Sleep Quality</h2>
        <p className="text-gray-500 mt-1">How did you sleep last night?</p>
      </div>

      <div className="space-y-6">
        <div className="bg-[#111111] rounded-2xl p-5">
          <label className="block text-sm text-gray-400 mb-3">
            Hours of sleep
          </label>
          <div className="text-center mb-3">
            <span className="text-5xl font-bold text-[#D4FF00]">{data.sleepHours}</span>
            <span className="text-xl text-gray-400 ml-1">hours</span>
          </div>
          <input
            type="range"
            min="4"
            max="12"
            step="0.5"
            value={data.sleepHours}
            onChange={(e) => onChange({ sleepHours: parseFloat(e.target.value) })}
            className="w-full h-3 bg-[#222222] rounded-full appearance-none cursor-pointer accent-[#D4FF00]"
          />
          <div className="flex justify-between text-xs text-gray-600 mt-2">
            <span>4h</span>
            <span>8h</span>
            <span>12h</span>
          </div>
        </div>

        <div className="bg-[#111111] rounded-2xl p-5">
          <label className="block text-sm text-gray-400 mb-3">Sleep Quality (1-5)</label>
          <div className="grid grid-cols-5 gap-3">
            {[1, 2, 3, 4, 5].map((val) => (
              <button
                key={val}
                onClick={() => onChange({ sleepQuality: val })}
                className={cn(
                  'h-14 rounded-xl font-bold text-xl transition-all active:scale-95 touch-manipulation',
                  data.sleepQuality === val
                    ? 'bg-[#D4FF00] text-black'
                    : 'bg-[#1A1A1A] text-gray-400 active:bg-[#222222]'
                )}
              >
                {val}
              </button>
            ))}
          </div>
          <div className="flex justify-between text-xs text-gray-600 mt-3">
            <span>Terrible</span>
            <span>Excellent</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// Body Step
function BodyStep({
  data,
  onChange,
}: {
  data: any;
  onChange: (updates: any) => void;
}) {
  const urineColors = [
    { value: 1, label: 'Clear', color: '#F0E68C', hydration: 'Hydrated' },
    { value: 2, label: 'Pale', color: '#FFFACD', hydration: 'Good' },
    { value: 3, label: 'Light', color: '#FFD700', hydration: 'Normal' },
    { value: 4, label: 'Normal', color: '#FFA500', hydration: 'OK' },
    { value: 5, label: 'Amber', color: '#FF8C00', hydration: 'Low' },
    { value: 6, label: 'Dark', color: '#FF6600', hydration: 'Dehydrated' },
    { value: 7, label: 'Orange', color: '#FF4500', hydration: 'Very Low' },
    { value: 8, label: 'Brown', color: '#8B4513', hydration: 'Critical' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
          <Scale className="w-8 h-8 text-[#D4FF00]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Body State</h2>
        <p className="text-gray-500 mt-1">Your physical baseline this morning</p>
      </div>

      <div className="space-y-4">
        <div className="bg-[#111111] rounded-2xl p-5">
          <label className="block text-sm text-gray-400 mb-3">
            Morning Bodyweight (kg)
          </label>
          <input
            type="number"
            step="0.1"
            value={data.bodyweight}
            onChange={(e) => onChange({ bodyweight: parseFloat(e.target.value) || 0 })}
            className="w-full bg-[#0A0A0A] border border-[#222222] rounded-xl px-4 py-4 text-white text-center text-3xl font-bold focus:border-[#D4FF00] focus:outline-none"
          />
        </div>

        <div className="bg-[#111111] rounded-2xl p-5">
          <label className="block text-sm text-gray-400 mb-3">
            <Droplets className="w-4 h-4 inline mr-1" />
            Urine Color (Hydration Check - Collins)
          </label>
          <div className="grid grid-cols-4 gap-2">
            {urineColors.map((uc) => (
              <button
                key={uc.value}
                onClick={() => onChange({ urineColor: uc.value })}
                className={cn(
                  'h-16 rounded-xl font-medium transition-all flex flex-col items-center justify-center gap-1 active:scale-95 touch-manipulation',
                  data.urineColor === uc.value
                    ? 'bg-[#D4FF00]/20 border-2 border-[#D4FF00]'
                    : 'bg-[#1A1A1A] border border-[#222222] active:bg-[#222222]'
                )}
              >
                <div
                  className="w-6 h-6 rounded-full"
                  style={{ backgroundColor: uc.color }}
                />
                <span className="text-[10px] text-gray-400">{uc.label}</span>
              </button>
            ))}
          </div>
          <p className="text-xs text-center text-gray-500 mt-3">
            {data.urineColor <= 2 ? 'Well hydrated' : 
             data.urineColor <= 4 ? 'Normal hydration' : 
             'Drink more water'}
          </p>
        </div>
      </div>
    </div>
  );
}

// Wellness Step - Pintus Methodology
function WellnessStep({
  data,
  onChange,
}: {
  data: any;
  onChange: (updates: any) => void;
}) {
  const metrics = [
    { key: 'fatigueLevel', label: 'Fatigue', icon: Battery, low: 'Very Tired', high: 'Fresh' },
    { key: 'sorenessLevel', label: 'Muscle Soreness', icon: Frown, low: 'Very Sore', high: 'Fresh' },
    { key: 'stressLevel', label: 'Stress', icon: Brain, low: 'High Stress', high: 'Relaxed' },
    { key: 'moodLevel', label: 'Mood', icon: Sun, low: 'Low', high: 'Great' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
          <Battery className="w-8 h-8 text-[#D4FF00]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Wellness Check</h2>
        <p className="text-gray-500 mt-1">Pintus wellness questionnaire</p>
      </div>

      <div className="space-y-4">
        {metrics.map((metric) => (
          <div key={metric.key} className="bg-[#111111] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <metric.icon className="w-5 h-5 text-gray-400" />
                <span className="font-medium text-white">{metric.label}</span>
              </div>
              <span className="text-[#D4FF00] font-bold text-lg">{data[metric.key]}/5</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((val) => (
                <button
                  key={val}
                  onClick={() => onChange({ [metric.key]: val })}
                  className={cn(
                    'h-12 rounded-xl font-bold text-lg transition-all active:scale-95 touch-manipulation',
                    data[metric.key] === val
                      ? 'bg-[#D4FF00] text-black'
                      : 'bg-[#1A1A1A] text-gray-500 active:bg-[#222222]'
                  )}
                >
                  {val}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span>{metric.low}</span>
              <span>{metric.high}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Mental Step - Abrahams Methodology
function MentalStep({
  data,
  onChange,
}: {
  data: any;
  onChange: (updates: any) => void;
}) {
  const metrics = [
    { key: 'mentalIntent', label: 'Mental Intent', icon: Target, low: 'Distracted', high: 'Focused' },
    { key: 'selfBelief', label: 'Self-Belief', icon: Zap, low: 'Doubt', high: 'Certainty' },
    { key: 'resilience', label: 'Resilience', icon: Brain, low: 'Overwhelmed', high: 'Calm' },
    { key: 'bodyController', label: 'Body Controller', icon: Battery, low: 'Lethargic', high: 'Explosive' },
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
          <Brain className="w-8 h-8 text-[#D4FF00]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Mental State</h2>
        <p className="text-gray-500 mt-1">Abrahams mental readiness check</p>
      </div>

      <div className="space-y-4">
        {metrics.map((metric) => (
          <div key={metric.key} className="bg-[#111111] rounded-2xl p-5">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <metric.icon className="w-5 h-5 text-gray-400" />
                <span className="font-medium text-white">{metric.label}</span>
              </div>
              <span className="text-[#D4FF00] font-bold text-lg">{data[metric.key]}/5</span>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {[1, 2, 3, 4, 5].map((val) => (
                <button
                  key={val}
                  onClick={() => onChange({ [metric.key]: val })}
                  className={cn(
                    'h-12 rounded-xl font-bold text-lg transition-all active:scale-95 touch-manipulation',
                    data[metric.key] === val
                      ? 'bg-[#D4FF00] text-black'
                      : 'bg-[#1A1A1A] text-gray-500 active:bg-[#222222]'
                  )}
                >
                  {val}
                </button>
              ))}
            </div>
            <div className="flex justify-between text-xs text-gray-600 mt-2">
              <span>{metric.low}</span>
              <span>{metric.high}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Summary Step
function SummaryStep({
  data,
  totalWellness,
  totalMental,
}: {
  data: any;
  totalWellness: number;
  totalMental: number;
}) {
  const getRecommendation = () => {
    // Pintus wellness threshold: <15 is concerning
    if (totalWellness >= 16 && totalMental >= 16) {
      return {
        type: 'high',
        message: 'Excellent readiness. Full training capacity today.',
        color: 'green',
      };
    } else if (totalWellness >= 12 && totalMental >= 12) {
      return {
        type: 'moderate',
        message: 'Good state. Proceed with moderate intensity.',
        color: 'yellow',
      };
    } else {
      return {
        type: 'low',
        message: 'Recovery recommended. Reduce training load.',
        color: 'red',
      };
    }
  };

  const rec = getRecommendation();
  const totalScore = totalWellness + totalMental;

  return (
    <div className="space-y-4">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
          <Target className="w-8 h-8 text-[#D4FF00]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Morning Summary</h2>
        <p className="text-gray-500 mt-1">Your readiness assessment</p>
      </div>

      {/* Total Score */}
      <div className="bg-[#111111] rounded-2xl p-6 text-center">
        <p className="text-gray-400 text-sm mb-2">Total Score</p>
        <p className="text-5xl font-bold text-[#D4FF00]">{totalScore}<span className="text-2xl text-gray-500">/40</span></p>
      </div>

      {/* Breakdown */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-[#111111] rounded-xl p-4 text-center">
          <p className="text-gray-400 text-xs mb-1">Wellness</p>
          <p className="text-2xl font-bold text-white">{totalWellness}<span className="text-sm text-gray-500">/20</span></p>
        </div>
        <div className="bg-[#111111] rounded-xl p-4 text-center">
          <p className="text-gray-400 text-xs mb-1">Mental</p>
          <p className="text-2xl font-bold text-white">{totalMental}<span className="text-sm text-gray-500">/20</span></p>
        </div>
      </div>

      {/* Recommendation */}
      <div
        className={cn(
          'rounded-2xl p-5',
          rec.color === 'green' ? 'bg-green-500/10 border border-green-500/30' :
          rec.color === 'yellow' ? 'bg-yellow-500/10 border border-yellow-500/30' :
          'bg-red-500/10 border border-red-500/30'
        )}
      >
        <p className={cn(
          'font-semibold',
          rec.color === 'green' ? 'text-green-400' :
          rec.color === 'yellow' ? 'text-yellow-400' :
          'text-red-400'
        )}>
          AI Recommendation
        </p>
        <p className="text-white mt-1">{rec.message}</p>
      </div>

      {/* Quick Stats */}
      <div className="bg-[#111111] rounded-2xl p-5">
        <h3 className="font-medium text-white mb-3">Quick Stats</h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-gray-400">Sleep</span>
            <span className="text-white">{data.sleepHours}h (Q: {data.sleepQuality}/5)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Bodyweight</span>
            <span className="text-white">{data.bodyweight} kg</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Hydration</span>
            <span className={cn(
              data.urineColor <= 2 ? 'text-green-400' :
              data.urineColor <= 4 ? 'text-yellow-400' :
              'text-red-400'
            )}>
              {data.urineColor <= 2 ? 'Well hydrated' : 
               data.urineColor <= 4 ? 'Normal' : 
               'Dehydrated'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
