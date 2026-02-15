'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  RotateCcw,
  Droplets,
  Dumbbell,
  Clock,
  Check,
  Info,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Collins 3 Rs Recovery Protocol
const RECOVERY_PROTOCOL = {
  replenish: {
    name: 'REPLENISH',
    icon: Droplets,
    color: '#3b82f6',
    timing: 'First 4 hours post-match',
    protocol: [
      { text: 'High-GI carbs at 1.2 g/kg/hour', detail: 'Fast glycogen resynthesis' },
      { text: 'Sucrose preferred over glucose', detail: 'Better liver glycogen restoration' },
      { text: 'Example: 84g carbs for 70kg player', detail: 'Sports drinks, gels, white rice' },
    ],
    checklist: [
      'Consumed carbs within 30 min of final whistle',
      'Second carb feed at 2 hours post-match',
      'Total carbs consumed: ___g (target based on bodyweight)',
    ],
  },
  repair: {
    name: 'REPAIR',
    icon: Dumbbell,
    color: '#22c55e',
    timing: 'Within 2 hours post-match',
    protocol: [
      { text: 'High-quality protein: 0.3-0.4 g/kg', detail: 'Start muscle remodeling' },
      { text: 'Leucine-rich sources preferred', detail: 'Whey, chicken, eggs, fish' },
      { text: 'Example: 21-28g protein for 70kg player', detail: 'About 1 large chicken breast' },
    ],
    checklist: [
      'Protein consumed within 2 hours',
      'Protein source: _______',
      'Grams of protein: ___g',
    ],
  },
  rehydrate: {
    name: 'REHYDRATE',
    icon: Droplets,
    color: '#06b6d4',
    timing: 'Ongoing - 125-150% of fluid lost',
    protocol: [
      { text: 'Weigh before and after match', detail: 'Know your fluid loss' },
      { text: 'Drink 1.25-1.5L per kg lost', detail: 'Replace + extra for urine losses' },
      { text: 'Include sodium for retention', detail: 'Electrolytes or salted foods' },
    ],
    checklist: [
      'Pre-match weight: ___kg',
      'Post-match weight: ___kg',
      'Fluid lost: ___kg (___L)',
      'Target intake: ___L (125-150% of loss)',
      'Sodium included? Yes / No',
    ],
  },
};

interface ThreeRsRecoveryProps {
  bodyweight?: number;
  matchDuration?: number;
  onComplete?: () => void;
}

export default function ThreeRsRecovery({
  bodyweight = 70,
  matchDuration = 90,
  onComplete,
}: ThreeRsRecoveryProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>('replenish');
  const [checklist, setChecklist] = useState<Record<string, boolean[]>>({
    replenish: [false, false, false],
    repair: [false, false, false],
    rehydrate: [false, false, false, false, false],
  });
  const [showTiming, setShowTiming] = useState(true);

  // Calculate targets
  const carbTarget = Math.round(bodyweight * 1.2);
  const proteinTarget = Math.round(bodyweight * 0.35);
  const totalTimeElapsed = 0; // Would be tracked in real app

  const toggleCheck = (section: string, index: number) => {
    setChecklist(prev => ({
      ...prev,
      [section]: prev[section].map((checked, i) => (i === index ? !checked : checked)),
    }));
  };

  const completedSections = Object.entries(checklist).filter(([_, items]) =>
    items.every(Boolean)
  ).length;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
              <RotateCcw className="w-5 h-5 text-[#D4FF00]" />
            </div>
            <div>
              <div className="font-semibold text-white">The 3 Rs of Recovery</div>
              <div className="text-xs text-gray-400">Collins Post-Match Protocol</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-[#D4FF00]">{completedSections}/3</div>
            <div className="text-xs text-gray-400">completed</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-[#222222] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#D4FF00] rounded-full"
            style={{ width: `${(completedSections / 3) * 100}%` }}
          />
        </div>
      </div>

      {/* Timing Alert */}
      {showTiming && (
        <div className="p-4 bg-blue-500/10 border-b border-blue-500/30">
          <div className="flex items-start gap-3">
            <Clock className="w-5 h-5 text-blue-400 mt-0.5" />
            <div className="flex-1">
              <div className="text-sm font-semibold text-blue-400">Recovery Window Active</div>
              <div className="text-xs text-gray-300 mt-1">
                The first 4 hours post-match are critical. Complete REPLENISH and REPAIR within 2 hours for optimal recovery.
              </div>
            </div>
            <button onClick={() => setShowTiming(false)} className="text-gray-400 hover:text-white">
              ✕
            </button>
          </div>
        </div>
      )}

      {/* Quick Stats */}
      <div className="p-4 bg-[#0A0A0A] border-b border-[#222222]">
        <div className="text-xs text-gray-400 mb-2">Your Targets ({bodyweight}kg)</div>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="bg-[#1A1A1A] rounded-xl p-3">
            <div className="text-xl font-bold text-blue-400">{carbTarget}g</div>
            <div className="text-[10px] text-gray-500">Carbs/hour</div>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-3">
            <div className="text-xl font-bold text-green-400">{proteinTarget}g</div>
            <div className="text-[10px] text-gray-500">Protein</div>
          </div>
          <div className="bg-[#1A1A1A] rounded-xl p-3">
            <div className="text-xl font-bold text-cyan-400">1.5L+</div>
            <div className="text-[10px] text-gray-500">Per kg lost</div>
          </div>
        </div>
      </div>

      {/* Recovery Sections */}
      <div className="divide-y divide-[#222222]">
        {Object.entries(RECOVERY_PROTOCOL).map(([key, section]) => {
          const Icon = section.icon;
          const isExpanded = expandedSection === key;
          const completedCount = checklist[key].filter(Boolean).length;
          const totalItems = checklist[key].length;
          const allComplete = completedCount === totalItems;

          return (
            <div key={key}>
              {/* Section Header */}
              <button
                onClick={() => setExpandedSection(isExpanded ? null : key)}
                className="w-full p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center',
                      allComplete ? 'bg-green-500/20' : ''
                    )}
                    style={{ backgroundColor: allComplete ? undefined : `${section.color}20` }}
                  >
                    {allComplete ? (
                      <Check className="w-5 h-5 text-green-400" />
                    ) : (
                      <Icon className="w-5 h-5" style={{ color: section.color }} />
                    )}
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white">{section.name}</div>
                    <div className="text-xs text-gray-400">{section.timing}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-gray-400">
                    {completedCount}/{totalItems}
                  </span>
                  {isExpanded ? (
                    <ChevronUp className="w-5 h-5 text-gray-400" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-gray-400" />
                  )}
                </div>
              </button>

              {/* Expanded Content */}
              {isExpanded && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  className="bg-[#0A0A0A] overflow-hidden"
                >
                  <div className="p-4 space-y-4">
                    {/* Protocol Details */}
                    <div>
                      <div className="text-xs text-gray-400 mb-2">Protocol</div>
                      <div className="space-y-2">
                        {section.protocol.map((item, i) => (
                          <div key={i} className="bg-[#1A1A1A] rounded-lg p-3">
                            <div className="text-sm text-white">{item.text}</div>
                            <div className="text-xs text-gray-400 mt-1">{item.detail}</div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Checklist */}
                    <div>
                      <div className="text-xs text-gray-400 mb-2">Checklist</div>
                      <div className="space-y-2">
                        {section.checklist.map((item, i) => (
                          <button
                            key={i}
                            onClick={() => toggleCheck(key, i)}
                            className={cn(
                              'w-full flex items-start gap-3 p-3 rounded-lg text-left transition-all',
                              checklist[key][i]
                                ? 'bg-green-500/10 border border-green-500/30'
                                : 'bg-[#1A1A1A] border border-transparent hover:border-[#D4FF00]/30'
                            )}
                          >
                            <div
                              className={cn(
                                'w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5',
                                checklist[key][i] ? 'bg-green-500' : 'bg-[#222222]'
                              )}
                            >
                              {checklist[key][i] && <Check className="w-3 h-3 text-black" />}
                            </div>
                            <span
                              className={cn(
                                'text-sm',
                                checklist[key][i] ? 'text-green-300' : 'text-gray-300'
                              )}
                            >
                              {item}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Collins Quote */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Collins Principle:</span>{' '}
            Post-match recovery is not passive—it's an active process. The 3 Rs maximize adaptation and prepare you for the next training stimulus.
          </div>
        </div>
      </div>
    </div>
  );
}
