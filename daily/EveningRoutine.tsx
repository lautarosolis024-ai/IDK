'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { X, Moon, Star, ChevronRight, ChevronLeft, Check, Coffee } from 'lucide-react';
import { cn } from '@/lib/utils';

interface EveningRoutineProps {
  onComplete: () => void;
  onClose: () => void;
}

type Step = 'wins' | 'nutrition' | 'casein' | 'tomorrow';

export default function EveningRoutine({ onComplete, onClose }: EveningRoutineProps) {
  const [step, setStep] = useState<Step>('wins');
  const [data, setData] = useState({
    win1: '',
    win2: '',
    win3: '',
    nutritionFollowed: true,
    nutritionNotes: '',
    caseinTaken: false,
    tomorrowGoal: '',
  });

  const steps: Step[] = ['wins', 'nutrition', 'casein', 'tomorrow'];
  const currentStepIndex = steps.indexOf(step);

  const handleNext = () => {
    const nextIndex = currentStepIndex + 1;
    if (nextIndex < steps.length) {
      setStep(steps[nextIndex]);
    } else {
      // Save to localStorage
      const today = new Date().toDateString();
      localStorage.setItem(`laucha_evening_${today}`, JSON.stringify(data));
      onComplete();
    }
  };

  const handleBack = () => {
    const prevIndex = currentStepIndex - 1;
    if (prevIndex >= 0) {
      setStep(steps[prevIndex]);
    }
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      {/* Header */}
      <header className="bg-black border-b border-[#222222] flex-shrink-0">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={onClose} className="p-3 -ml-2 text-gray-400 active:text-white active:bg-[#1A1A1A] rounded-xl touch-manipulation">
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

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.2 }}
        >
          {step === 'wins' && (
            <WinsStep data={data} onChange={(updates) => setData((prev) => ({ ...prev, ...updates }))} />
          )}
          {step === 'nutrition' && (
            <NutritionStep data={data} onChange={(updates) => setData((prev) => ({ ...prev, ...updates }))} />
          )}
          {step === 'casein' && (
            <CaseinStep data={data} onChange={(updates) => setData((prev) => ({ ...prev, ...updates }))} />
          )}
          {step === 'tomorrow' && (
            <TomorrowStep data={data} onChange={(updates) => setData((prev) => ({ ...prev, ...updates }))} />
          )}
        </motion.div>
      </div>

      {/* Footer */}
      <footer 
        className="bg-black border-t border-[#222222] px-4 pt-4 pb-4 flex-shrink-0"
        style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
      >
        <div className="flex gap-3 max-w-lg mx-auto">
          {currentStepIndex > 0 && (
            <button
              onClick={handleBack}
              className="flex-1 min-h-[56px] py-4 px-6 rounded-2xl bg-[#111111] text-gray-300 font-semibold text-lg flex items-center justify-center gap-2 active:bg-[#1A1A1A] active:scale-[0.98] transition-all touch-manipulation"
            >
              <ChevronLeft className="w-6 h-6" />
              Back
            </button>
          )}
          <button
            onClick={handleNext}
            disabled={step === 'wins' && (!data.win1 || !data.win2 || !data.win3)}
            className={cn(
              'flex-1 min-h-[56px] py-4 px-6 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-all touch-manipulation',
              step === 'wins' && (!data.win1 || !data.win2 || !data.win3)
                ? 'bg-[#222222] text-gray-600 cursor-not-allowed'
                : 'bg-[#D4FF00] text-black active:bg-[#B8D900] active:scale-[0.98]'
            )}
          >
            {step === 'tomorrow' ? 'Complete Day' : 'Next'}
            {step !== 'tomorrow' && <ChevronRight className="w-6 h-6" />}
          </button>
        </div>
      </footer>
    </div>
  );
}

// Wins Step - Abrahams "Evening Win Log"
function WinsStep({ data, onChange }: { data: any; onChange: (updates: any) => void }) {
  const promptSuggestions = [
    'Completed my training session',
    'Hit my protein target',
    'Stayed focused during drills',
    'Made good decisions',
    'Practiced visualization',
    'Stayed hydrated',
    'Got 8 hours of sleep',
    'Maintained positive self-talk',
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
          <Star className="w-8 h-8 text-[#D4FF00]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Evening Win Log</h2>
        <p className="text-gray-500 mt-1">What went well today? (Abrahams method)</p>
      </div>

      <div className="space-y-4">
        {[1, 2, 3].map((num) => (
          <div key={num}>
            <label className="block text-sm text-gray-400 mb-2">
              Win #{num}
            </label>
            <input
              type="text"
              value={data[`win${num}`]}
              onChange={(e) => onChange({ [`win${num}`]: e.target.value })}
              placeholder={`What's one positive from today?`}
              className="w-full bg-[#111111] border border-[#222222] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-[#D4FF00] focus:outline-none"
            />
          </div>
        ))}
      </div>

      <div>
        <p className="text-xs text-gray-500 mb-2">Quick suggestions:</p>
        <div className="flex flex-wrap gap-2">
          {promptSuggestions.map((suggestion) => (
            <button
              key={suggestion}
              onClick={() => {
                const emptyWin = [1, 2, 3].find((n) => !data[`win${n}`]);
                if (emptyWin) {
                  onChange({ [`win${emptyWin}`]: suggestion });
                }
              }}
              className="text-xs px-3 py-1.5 rounded-full bg-[#111111] text-gray-400 border border-[#222222] hover:border-[#D4FF00] hover:text-[#D4FF00] transition-all"
            >
              {suggestion}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}

// Nutrition Confirmation Step
function NutritionStep({ data, onChange }: { data: any; onChange: (updates: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
          <Moon className="w-8 h-8 text-[#D4FF00]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Nutrition Check</h2>
        <p className="text-gray-500 mt-1">Did you follow today's nutrition plan?</p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <button
          onClick={() => onChange({ nutritionFollowed: true })}
          className={cn(
            'py-4 rounded-xl font-medium transition-all flex flex-col items-center gap-2',
            data.nutritionFollowed
              ? 'bg-green-500/20 border-2 border-green-500 text-green-400'
              : 'bg-[#111111] border border-[#222222] text-gray-400'
          )}
        >
          <Check className="w-6 h-6" />
          Yes
        </button>
        <button
          onClick={() => onChange({ nutritionFollowed: false })}
          className={cn(
            'py-4 rounded-xl font-medium transition-all flex flex-col items-center gap-2',
            !data.nutritionFollowed
              ? 'bg-red-500/20 border-2 border-red-500 text-red-400'
              : 'bg-[#111111] border border-[#222222] text-gray-400'
          )}
        >
          <X className="w-6 h-6" />
          No
        </button>
      </div>

      {!data.nutritionFollowed && (
        <div>
          <label className="block text-sm text-gray-400 mb-2">
            What did you do differently?
          </label>
          <textarea
            value={data.nutritionNotes}
            onChange={(e) => onChange({ nutritionNotes: e.target.value })}
            placeholder="Any notes on your nutrition today..."
            rows={3}
            className="w-full bg-[#111111] border border-[#222222] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-[#D4FF00] focus:outline-none resize-none"
          />
        </div>
      )}
    </div>
  );
}

// Pre-Sleep Casein Step - Collins Protocol
function CaseinStep({ data, onChange }: { data: any; onChange: (updates: any) => void }) {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
          <Coffee className="w-8 h-8 text-[#D4FF00]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Pre-Sleep Nutrition</h2>
        <p className="text-gray-500 mt-1">Collins Protocol: Overnight Recovery</p>
      </div>

      {/* Research-backed info */}
      <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
        <p className="text-sm text-[#D4FF00] font-medium mb-2">Why Casein Before Bed?</p>
        <p className="text-xs text-gray-300 leading-relaxed">
          Research shows pre-sleep casein (40g) increases overnight muscle protein synthesis 
          and next-morning metabolic rate. The slow-digesting protein provides sustained amino 
          acid release throughout the night for optimal recovery.
        </p>
      </div>

      {/* Casein options */}
      <div className="bg-[#111111] rounded-xl p-4">
        <p className="text-sm text-gray-400 mb-3">Recommended Options:</p>
        <ul className="space-y-3 text-sm text-gray-300">
          <li className="flex items-start gap-2">
            <span className="text-[#D4FF00]">•</span>
            <span><strong className="text-white">Casein Shake:</strong> 40g casein protein + 250ml water/almond milk</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#D4FF00]">•</span>
            <span><strong className="text-white">Greek Yogurt:</strong> 200g low-fat Greek yogurt (20g protein)</span>
          </li>
          <li className="flex items-start gap-2">
            <span className="text-[#D4FF00]">•</span>
            <span><strong className="text-white">Cottage Cheese:</strong> 200g low-fat cottage cheese (25g protein)</span>
          </li>
        </ul>
      </div>

      {/* Timing reminder */}
      <div className="bg-[#111111] rounded-xl p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-[#222222] flex items-center justify-center">
            <Moon className="w-5 h-5 text-gray-400" />
          </div>
          <div>
            <p className="text-white font-medium">Timing</p>
            <p className="text-xs text-gray-500">30 minutes before sleep</p>
          </div>
        </div>
      </div>

      {/* Confirmation */}
      <button
        onClick={() => onChange({ caseinTaken: !data.caseinTaken })}
        className={cn(
          'w-full py-4 rounded-xl font-medium transition-all flex items-center justify-center gap-2',
          data.caseinTaken
            ? 'bg-green-500/20 border-2 border-green-500 text-green-400'
            : 'bg-[#111111] border border-[#222222] text-gray-400'
        )}
      >
        <Check className={cn("w-5 h-5", data.caseinTaken && "opacity-100")} />
        {data.caseinTaken ? 'Casein logged for tonight' : 'Mark casein as taken'}
      </button>

      {!data.caseinTaken && (
        <p className="text-xs text-center text-gray-500">
          You can still complete this step if you're taking casein later
        </p>
      )}
    </div>
  );
}

// Tomorrow Preview Step
function TomorrowStep({ data, onChange }: { data: any; onChange: (updates: any) => void }) {
  const tomorrowGoals = [
    'Focus on compound movements',
    'Improve my first touch',
    'Stay disciplined with nutrition',
    'Practice visualization before training',
    'Push through the fatigue',
    'Work on weaker foot',
  ];

  return (
    <div className="space-y-6">
      <div className="text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
          <ChevronRight className="w-8 h-8 text-[#D4FF00]" />
        </div>
        <h2 className="text-2xl font-bold text-white">Tomorrow's Focus</h2>
        <p className="text-gray-500 mt-1">Set your intention for tomorrow</p>
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">
          What's your main goal for tomorrow?
        </label>
        <textarea
          value={data.tomorrowGoal}
          onChange={(e) => onChange({ tomorrowGoal: e.target.value })}
          placeholder="I will..."
          rows={3}
          className="w-full bg-[#111111] border border-[#222222] rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:border-[#D4FF00] focus:outline-none resize-none"
        />
      </div>

      <div>
        <p className="text-xs text-gray-500 mb-2">Quick suggestions:</p>
        <div className="flex flex-wrap gap-2">
          {tomorrowGoals.map((goal) => (
            <button
              key={goal}
              onClick={() => onChange({ tomorrowGoal: goal })}
              className={cn(
                'text-xs px-3 py-1.5 rounded-full transition-all',
                data.tomorrowGoal === goal
                  ? 'bg-[#D4FF00] text-black'
                  : 'bg-[#111111] text-gray-400 border border-[#222222] hover:border-[#D4FF00] hover:text-[#D4FF00]'
              )}
            >
              {goal}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
        <p className="text-sm text-[#D4FF00] font-medium mb-1">End of Day Complete!</p>
        <p className="text-xs text-gray-400">
          You've finished your daily routine. Rest well, Laucha. Tomorrow is another chance to improve.
        </p>
      </div>
    </div>
  );
}
