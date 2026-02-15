'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Zap, Target, Shield, Heart, Brain, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/utils';

interface MentalCuesProps {
  onClose?: () => void;
  onSelect?: (cue: string) => void;
  category?: string;
}

interface MentalCue {
  id: string;
  cue: string;
  context: string;
  category: 'focus' | 'resilience' | 'confidence' | 'recovery';
  situation: string;
}

const mentalCues: MentalCue[] = [
  // Focus Cues
  {
    id: '1',
    cue: 'Low and loud',
    context: 'Defensive stance and communication',
    category: 'focus',
    situation: 'Before defensive actions',
  },
  {
    id: '2',
    cue: 'Scan and decide',
    context: 'Reading the game before receiving',
    category: 'focus',
    situation: 'In possession transitions',
  },
  {
    id: '3',
    cue: 'First to react',
    context: 'Transition speed and anticipation',
    category: 'focus',
    situation: 'Ball recovery moments',
  },
  {
    id: '4',
    cue: 'One touch ahead',
    context: 'Thinking beyond the current action',
    category: 'focus',
    situation: 'When building play',
  },

  // Resilience Cues
  {
    id: '5',
    cue: 'Next ball mentality',
    context: 'Move on from mistakes instantly',
    category: 'resilience',
    situation: 'After errors',
  },
  {
    id: '6',
    cue: 'Control the chaos',
    context: 'Stay calm under pressure',
    category: 'resilience',
    situation: 'High-pressure moments',
  },
  {
    id: '7',
    cue: 'Embrace the grind',
    context: 'Push through fatigue',
    category: 'resilience',
    situation: 'Late in matches',
  },
  {
    id: '8',
    cue: 'Respond, don&apos;t react',
    context: 'Measured, intelligent decisions',
    category: 'resilience',
    situation: 'Under provocation',
  },

  // Confidence Cues
  {
    id: '9',
    cue: 'I own this space',
    context: 'Dominating your defensive area',
    category: 'confidence',
    situation: 'Set pieces, aerial duels',
  },
  {
    id: '10',
    cue: 'Trust your training',
    context: 'Rely on preparation',
    category: 'confidence',
    situation: 'Big moments',
  },
  {
    id: '11',
    cue: 'Be the standard',
    context: 'Lead by example',
    category: 'confidence',
    situation: 'Team needs leadership',
  },
  {
    id: '12',
    cue: 'Make them feel you',
    context: 'Physical, imposing presence',
    category: 'confidence',
    situation: '1v1 battles',
  },

  // Recovery Cues
  {
    id: '13',
    cue: 'Reset and reload',
    context: 'Quick recovery between actions',
    category: 'recovery',
    situation: 'After sprints',
  },
  {
    id: '14',
    cue: 'Breathe and release',
    context: 'Let go of tension',
    category: 'recovery',
    situation: 'Between plays',
  },
  {
    id: '15',
    cue: 'Stay light on your feet',
    context: 'Maintain readiness',
    category: 'recovery',
    situation: 'During stoppages',
  },
];

const categoryConfig = {
  focus: { icon: <Target className="w-5 h-5" />, color: '#D4FF00', label: 'Focus' },
  resilience: { icon: <Shield className="w-5 h-5" />, color: '#3B82F6', label: 'Resilience' },
  confidence: { icon: <Zap className="w-5 h-5" />, color: '#F97316', label: 'Confidence' },
  recovery: { icon: <Heart className="w-5 h-5" />, color: '#22C55E', label: 'Recovery' },
};

export default function MentalCues({ onClose, onSelect, category }: MentalCuesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(category || null);
  const [expandedCue, setExpandedCue] = useState<string | null>(null);

  const filteredCues = selectedCategory
    ? mentalCues.filter((c) => c.category === selectedCategory)
    : mentalCues;

  const categories = ['focus', 'resilience', 'confidence', 'recovery'] as const;

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      {onClose && (
        <div className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-10">
          <div className="flex items-center justify-between p-4">
            <button onClick={onClose} className="p-2 rounded-lg hover:bg-[#1A1A1A]">
              <X className="w-6 h-6 text-gray-400" />
            </button>
            <div className="flex items-center gap-2">
              <Brain className="w-5 h-5 text-[#D4FF00]" />
              <span className="font-semibold">Mental Cues</span>
            </div>
            <div className="w-10" />
          </div>
        </div>
      )}

      {/* Category Filter */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex gap-2 overflow-x-auto pb-2">
          <button
            onClick={() => setSelectedCategory(null)}
            className={cn(
              'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all',
              !selectedCategory
                ? 'bg-[#D4FF00] text-black'
                : 'bg-[#1A1A1A] text-gray-400 hover:bg-[#222222]'
            )}
          >
            All
          </button>
          {categories.map((cat) => {
            const config = categoryConfig[cat];
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  'px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all flex items-center gap-2',
                  selectedCategory === cat
                    ? 'bg-[#D4FF00] text-black'
                    : 'bg-[#1A1A1A] text-gray-400 hover:bg-[#222222]'
                )}
              >
                <span style={{ color: selectedCategory === cat ? 'black' : config.color }}>
                  {config.icon}
                </span>
                {config.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Cues List */}
      <div className="p-4 space-y-3">
        {filteredCues.map((cue) => {
          const config = categoryConfig[cue.category];
          const isExpanded = expandedCue === cue.id;

          return (
            <motion.button
              key={cue.id}
              onClick={() => {
                if (onSelect) {
                  onSelect(cue.cue);
                } else {
                  setExpandedCue(isExpanded ? null : cue.id);
                }
              }}
              className={cn(
                'w-full text-left rounded-xl transition-all overflow-hidden',
                isExpanded ? 'bg-[#1A1A1A]' : 'bg-[#111111]'
              )}
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
            >
              <div className="p-4 flex items-center gap-4">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${config.color}20` }}
                >
                  <span style={{ color: config.color }}>{config.icon}</span>
                </div>
                <div className="flex-1">
                  <div className="font-bold text-lg">&ldquo;{cue.cue}&rdquo;</div>
                  <div className="text-sm text-gray-500">{cue.context}</div>
                </div>
                <ChevronRight
                  className={cn(
                    'w-5 h-5 text-gray-500 transition-transform',
                    isExpanded && 'rotate-90'
                  )}
                />
              </div>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="border-t border-[#222222]"
                  >
                    <div className="p-4 space-y-3">
                      <div>
                        <div className="text-xs text-gray-500 mb-1">When to use</div>
                        <div className="text-sm">{cue.situation}</div>
                      </div>
                      <div>
                        <div className="text-xs text-gray-500 mb-1">Category</div>
                        <div className="flex items-center gap-2">
                          <span style={{ color: config.color }}>{config.icon}</span>
                          <span className="text-sm">{config.label}</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

// Export the cues for use in other components
export { mentalCues, categoryConfig };
