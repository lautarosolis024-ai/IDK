'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Coffee,
  Apple,
  Zap,
  Info,
  Check,
  X,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Ergogenic aids from Collins methodology
const ERGOGENIC_AIDS = [
  {
    id: 'caffeine',
    name: 'Caffeine',
    icon: Coffee,
    color: '#f59e0b',
    description: 'Reduces perception of effort and fatigue',
    protocol: {
      dose: '3-6 mg/kg bodyweight',
      timing: '45-60 min before exercise',
      maxDose: 'Do not exceed 9 mg/kg',
    },
    benefits: [
      'Improved endurance',
      'Enhanced technical accuracy',
      'Reduced RPE',
    ],
    warnings: [
      'May cause jitters at high doses',
      'Can disrupt sleep if taken late',
      'Tolerance builds with regular use',
    ],
    defaultOn: false,
  },
  {
    id: 'beetroot',
    name: 'Beetroot Juice',
    icon: Apple,
    color: '#ef4444',
    description: 'Improves oxygen efficiency via nitrates',
    protocol: {
      dose: '400-600 mg nitrate',
      timing: '2-3 hours before exercise',
      format: 'Concentrated juice or shots',
    },
    benefits: [
      'Reduced oxygen cost of exercise',
      'Improved power output',
      'Enhanced endurance',
    ],
    warnings: [
      'May cause red urine (harmless)',
      'Effects vary between individuals',
      'Best with consistent use',
    ],
    defaultOn: false,
  },
  {
    id: 'tart-cherry',
    name: 'Tart Cherry Juice',
    icon: Apple,
    color: '#ec4899',
    description: 'Anti-inflammatory and sleep aid',
    protocol: {
      dose: '30ml concentrate, 2x daily',
      timing: 'Morning and 30min before bed',
      duration: '3-5 days for full effect',
    },
    benefits: [
      'Reduced muscle soreness',
      'Faster recovery',
      'Improved sleep quality',
    ],
    warnings: [
      'Contains natural melatonin',
      'Best for tournament periods',
      'Sour taste for some',
    ],
    defaultOn: false,
  },
  {
    id: 'creatine',
    name: 'Creatine',
    icon: Zap,
    color: '#3b82f6',
    description: 'ATP resynthesis for explosive power',
    protocol: {
      dose: '3-5g daily',
      timing: 'Any time, consistent daily',
      loading: 'Optional 20g/day for 5 days',
    },
    benefits: [
      'Improved sprint performance',
      'Better repeated sprint ability',
      'Enhanced recovery between efforts',
    ],
    warnings: [
      'Initial weight gain (water)',
      'Stay hydrated',
      'Most researched supplement',
    ],
    defaultOn: true,
  },
  {
    id: 'beta-alanine',
    name: 'Beta-Alanine',
    icon: Zap,
    color: '#8b5cf6',
    description: 'Intramuscular buffering for high-intensity',
    protocol: {
      dose: '3.2-6.4g daily',
      timing: 'Split doses throughout day',
      duration: '4+ weeks for saturation',
    },
    benefits: [
      'Delayed muscle fatigue',
      'Improved high-intensity performance',
      'Better training quality',
    ],
    warnings: [
      'Causes tingling (paresthesia)',
      'Take with food to reduce tingling',
      'Requires consistent daily use',
    ],
    defaultOn: false,
  },
];

interface ErgogenicAidsTrackerProps {
  bodyweight?: number;
}

export default function ErgogenicAidsTracker({ bodyweight = 70 }: ErgogenicAidsTrackerProps) {
  const [enabledAids, setEnabledAids] = useState<Record<string, boolean>>({});
  const [expandedAid, setExpandedAid] = useState<string | null>(null);
  const [todayLog, setTodayLog] = useState<Record<string, boolean>>({});

  // Load saved data
  useEffect(() => {
    const saved = localStorage.getItem('laucha_ergogenic_aids');
    if (saved) {
      setEnabledAids(JSON.parse(saved));
    } else {
      // Set defaults
      const defaults: Record<string, boolean> = {};
      ERGOGENIC_AIDS.forEach((aid) => {
        defaults[aid.id] = aid.defaultOn;
      });
      setEnabledAids(defaults);
    }

    const today = new Date().toDateString();
    const savedLog = localStorage.getItem(`laucha_ergogenic_log_${today}`);
    if (savedLog) {
      setTodayLog(JSON.parse(savedLog));
    }
  }, []);

  // Save data
  useEffect(() => {
    localStorage.setItem('laucha_ergogenic_aids', JSON.stringify(enabledAids));
  }, [enabledAids]);

  useEffect(() => {
    const today = new Date().toDateString();
    localStorage.setItem(`laucha_ergogenic_log_${today}`, JSON.stringify(todayLog));
  }, [todayLog]);

  const toggleAid = (id: string) => {
    setEnabledAids((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const logIntake = (id: string) => {
    setTodayLog((prev) => ({ ...prev, [id]: true }));
  };

  // Calculate personalized doses
  const getPersonalizedDose = (aid: typeof ERGOGENIC_AIDS[0]) => {
    if (aid.id === 'caffeine') {
      const lowDose = Math.round(bodyweight * 3);
      const highDose = Math.round(bodyweight * 6);
      return `${lowDose}-${highDose} mg`;
    }
    return aid.protocol.dose;
  };

  const enabledCount = Object.values(enabledAids).filter(Boolean).length;
  const loggedCount = Object.values(todayLog).filter(Boolean).length;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Zap className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">Ergogenic Aids</div>
            <div className="text-xs text-gray-400">Collins supplementation protocol</div>
          </div>
        </div>
        
        <div className="flex justify-between text-xs text-gray-400 mt-2">
          <span>{enabledCount} supplements active</span>
          <span>{loggedCount} logged today</span>
        </div>
      </div>

      {/* Aid List */}
      <div className="divide-y divide-[#222222]">
        {ERGOGENIC_AIDS.map((aid) => {
          const Icon = aid.icon;
          const isEnabled = enabledAids[aid.id];
          const isLogged = todayLog[aid.id];
          const isExpanded = expandedAid === aid.id;

          return (
            <div key={aid.id}>
              <div
                onClick={() => setExpandedAid(isExpanded ? null : aid.id)}
                className="w-full p-4 flex items-center justify-between cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-10 h-10 rounded-xl flex items-center justify-center',
                      isEnabled ? '' : 'opacity-50'
                    )}
                    style={{ backgroundColor: `${aid.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: aid.color }} />
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-white">{aid.name}</span>
                      {isLogged && (
                        <span className="text-[10px] bg-green-500/20 text-green-400 px-1.5 py-0.5 rounded-full">
                          ✓ Today
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-400">{aid.description}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      toggleAid(aid.id);
                    }}
                    className={cn(
                      'w-12 h-6 rounded-full transition-all flex items-center',
                      isEnabled ? 'bg-[#D4FF00]' : 'bg-[#222222]'
                    )}
                  >
                    <div
                      className={cn(
                        'w-5 h-5 rounded-full bg-white transition-transform',
                        isEnabled ? 'translate-x-6' : 'translate-x-0.5'
                      )}
                    />
                  </button>
                  <ChevronDown
                    className={cn(
                      'w-4 h-4 text-gray-400 transition-transform',
                      isExpanded && 'rotate-180'
                    )}
                  />
                </div>
              </div>

              {isExpanded && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  className="bg-[#0A0A0A] overflow-hidden"
                >
                  <div className="p-4 space-y-4">
                    {/* Personalized Dose */}
                    <div className="bg-[#1A1A1A] rounded-xl p-3">
                      <div className="text-xs text-gray-400 mb-1">Your Dose ({bodyweight}kg)</div>
                      <div className="text-lg font-bold" style={{ color: aid.color }}>
                        {getPersonalizedDose(aid)}
                      </div>
                      <div className="text-xs text-gray-500 mt-1">
                        Timing: {aid.protocol.timing}
                      </div>
                    </div>

                    {/* Benefits */}
                    <div>
                      <div className="text-xs text-gray-400 mb-2">Benefits</div>
                      <div className="space-y-1">
                        {aid.benefits.map((benefit, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <Check className="w-4 h-4 text-green-500" />
                            <span className="text-gray-300">{benefit}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Warnings */}
                    <div>
                      <div className="text-xs text-gray-400 mb-2">Important Notes</div>
                      <div className="space-y-1">
                        {aid.warnings.map((warning, i) => (
                          <div key={i} className="flex items-center gap-2 text-sm">
                            <Info className="w-4 h-4 text-yellow-500" />
                            <span className="text-gray-400">{warning}</span>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Log Intake */}
                    {isEnabled && !isLogged && (
                      <button
                        onClick={() => logIntake(aid.id)}
                        className="w-full py-3 rounded-xl font-semibold"
                        style={{ backgroundColor: aid.color, color: 'black' }}
                      >
                        Log Intake Today
                      </button>
                    )}
                  </div>
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Collins Note */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Collins Principle:</span>{' '}
            Supplements are not a substitute for good nutrition. "Food first" approach - 
            use these as strategic tools for specific performance outcomes.
          </div>
        </div>
      </div>
    </div>
  );
}
