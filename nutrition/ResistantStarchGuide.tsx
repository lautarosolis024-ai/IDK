'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  Snowflake,
  Thermometer,
  Clock,
  Check,
  Info,
  ChevronRight,
  Wheat,
  ArrowRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Resistant Starch Protocol from Collins methodology
const RESISTANT_STARCH_STEPS = [
  {
    step: 1,
    title: 'Cook Your Starch',
    icon: Thermometer,
    description: 'Cook pasta, rice, or potatoes normally. The heat gelatinizes the starch.',
    tips: [
      'White rice: Boil 15-20 minutes',
      'Pasta: Al dente is best',
      'Potatoes: Boil or bake fully',
    ],
  },
  {
    step: 2,
    title: 'Cool Rapidly',
    icon: Snowflake,
    description: 'Let cool to room temperature, then refrigerate for minimum 4 hours (overnight is best).',
    tips: [
      'Spread on a tray for faster cooling',
      'Store in airtight container',
      '12-24 hours = maximum resistant starch',
    ],
  },
  {
    step: 3,
    title: 'Reheat (Optional)',
    icon: Thermometer,
    description: 'You can reheat without losing resistant starch benefits.',
    tips: [
      'Microwave: 2-3 minutes',
      'Pan: Light fry with olive oil',
      'Best consumed within 3 days',
    ],
  },
];

const RS_FOODS = [
  { food: 'White Rice (cooked & cooled)', rs: '1.7g/100g', giDrop: '72 → 54', reduction: '25%' },
  { food: 'Pasta (cooked & cooled)', rs: '1.4g/100g', giDrop: '65 → 38', reduction: '42%' },
  { food: 'Potato (cooked & cooled)', rs: '0.8g/100g', giDrop: '85 → 56', reduction: '34%' },
  { food: 'Oats (overnight oats)', rs: '0.5g/100g', giDrop: '55 → 42', reduction: '24%' },
];

export default function ResistantStarchGuide() {
  const [activeStep, setActiveStep] = useState(0);
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);

  const toggleStepComplete = (step: number) => {
    setCompletedSteps(prev =>
      prev.includes(step) ? prev.filter(s => s !== step) : [...prev, step]
    );
  };

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center">
            <Snowflake className="w-5 h-5 text-blue-400" />
          </div>
          <div>
            <div className="font-semibold text-white">Resistant Starch Protocol</div>
            <div className="text-xs text-gray-400">Collins cooling technique</div>
          </div>
        </div>

        {/* What is RS */}
        <div className="bg-[#1A1A1A] rounded-xl p-4">
          <div className="text-sm text-gray-300 mb-2">
            <span className="text-[#D4FF00] font-semibold">What is Resistant Starch?</span>
          </div>
          <p className="text-xs text-gray-400 leading-relaxed">
            When you cool cooked starches (rice, pasta, potatoes), the starch molecules 
            recrystallize into a form that resists digestion. This lowers the glycemic index 
            and acts like fiber—feeding your gut bacteria and providing more stable energy.
          </p>
        </div>
      </div>

      {/* Progress */}
      <div className="p-4 bg-[#0A0A0A] border-b border-[#222222]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400">Protocol Progress</span>
          <span className="text-sm font-bold text-[#D4FF00]">
            {completedSteps.length}/3 steps
          </span>
        </div>
        <div className="flex gap-2">
          {[0, 1, 2].map((step) => (
            <div
              key={step}
              className={cn(
                'flex-1 h-2 rounded-full transition-all',
                completedSteps.includes(step) ? 'bg-[#D4FF00]' : 'bg-[#222222]'
              )}
            />
          ))}
        </div>
      </div>

      {/* Steps */}
      <div className="p-4 space-y-4">
        {RESISTANT_STARCH_STEPS.map((stepData, index) => {
          const Icon = stepData.icon;
          const isComplete = completedSteps.includes(index);
          const isActive = activeStep === index;

          return (
            <motion.div
              key={stepData.step}
              initial={false}
              animate={{ scale: isActive ? 1.02 : 1 }}
              className={cn(
                'rounded-xl border transition-all cursor-pointer',
                isComplete
                  ? 'bg-green-500/10 border-green-500/30'
                  : isActive
                  ? 'bg-[#1A1A1A] border-[#D4FF00]/30'
                  : 'bg-[#0A0A0A] border-[#222222]'
              )}
              onClick={() => setActiveStep(index)}
            >
              {/* Step Header */}
              <div className="p-4 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center',
                      isComplete
                        ? 'bg-green-500/20'
                        : isActive
                        ? 'bg-[#D4FF00]/20'
                        : 'bg-[#222222]'
                    )}
                  >
                    {isComplete ? (
                      <Check className="w-5 h-5 text-green-400" />
                    ) : (
                      <Icon
                        className={cn(
                          'w-5 h-5',
                          isActive ? 'text-[#D4FF00]' : 'text-gray-400'
                        )}
                      />
                    )}
                  </div>
                  <div>
                    <div className="font-semibold text-white">
                      Step {stepData.step}: {stepData.title}
                    </div>
                    <div className="text-xs text-gray-400">{stepData.description}</div>
                  </div>
                </div>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    toggleStepComplete(index);
                  }}
                  className={cn(
                    'px-3 py-1 rounded-lg text-xs font-medium',
                    isComplete
                      ? 'bg-green-500/20 text-green-400'
                      : 'bg-[#222222] text-gray-400'
                  )}
                >
                  {isComplete ? 'Done' : 'Mark Done'}
                </button>
              </div>

              {/* Expanded Tips */}
              {isActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="px-4 pb-4"
                >
                  <div className="bg-[#1A1A1A] rounded-lg p-3 space-y-2">
                    {stepData.tips.map((tip, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#D4FF00]" />
                        <span className="text-gray-300">{tip}</span>
                      </div>
                    ))}
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* GI Reduction Table */}
      <div className="p-4 border-t border-[#222222]">
        <div className="text-xs text-gray-400 mb-3">GI Reduction by Food</div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-[#222222]">
                <th className="text-left py-2 text-gray-400 font-medium">Food</th>
                <th className="text-center py-2 text-gray-400 font-medium">GI Change</th>
                <th className="text-right py-2 text-gray-400 font-medium">Drop</th>
              </tr>
            </thead>
            <tbody>
              {RS_FOODS.map((item, i) => (
                <tr key={i} className="border-b border-[#1A1A1A]">
                  <td className="py-3 text-white">{item.food}</td>
                  <td className="py-3 text-center">
                    <span className="text-red-400">{item.giDrop.split(' → ')[0]}</span>
                    <ArrowRight className="w-3 h-3 inline mx-1 text-gray-500" />
                    <span className="text-green-400">{item.giDrop.split(' → ')[1]}</span>
                  </td>
                  <td className="py-3 text-right text-[#D4FF00] font-semibold">
                    {item.reduction}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Practical Example */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-3">
          <Wheat className="w-5 h-5 text-[#D4FF00] mt-0.5" />
          <div>
            <div className="text-sm font-semibold text-white mb-1">
              Practical Example
            </div>
            <p className="text-xs text-gray-400 leading-relaxed">
              Cook a batch of rice on Sunday. Cool and refrigerate overnight. 
              Portion into containers for the week. Reheat each portion as needed—
              you've now got low-GI rice ready for any meal!
            </p>
          </div>
        </div>
      </div>

      {/* Collins Quote */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Collins Insight:</span>{' '}
            "An innovative recommendation within the system is the refrigeration of cooked starches; 
            cooling pasta, rice, and potatoes after cooking increases their resistant starch content 
            and lowers their GI, providing more stable energy levels."
          </div>
        </div>
      </div>
    </div>
  );
}
