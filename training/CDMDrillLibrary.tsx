'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronRight,
  ChevronDown,
  Zap,
  AlertCircle,
  RotateCcw,
  Play,
  Check,
  Clock,
  Target,
  Info,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// CDM-Specific Drills from Pintus methodology
const DRILL_CATEGORIES = {
  acceleration: {
    name: 'Acceleration Drills',
    icon: Zap,
    color: '#ef4444',
    description: 'Build explosive first steps - critical for CDM',
    drills: [
      {
        id: 'prone-start',
        name: 'Prone Explosive Start',
        why: 'Trains getting up quickly after tackles - happens constantly in CDM role',
        how: 'Lie face down on ground. On command, explode up and sprint 10m as fast as possible.',
        sets: 5,
        reps: '10m sprint',
        rest: '60-90 sec',
        cdmRelevance: 'MAXIMUM',
        formCues: ['Explode off ground with arms', 'Drive knees up immediately', 'Stay low for first 5m'],
        commonMistakes: ['Slow rise from ground', 'Looking down during sprint', 'Upright posture too early'],
      },
      {
        id: 'lean-fall',
        name: 'Lean-Fall-Run',
        why: 'Teaches proper acceleration lean - the foundation of all sprinting',
        how: 'Stand tall, lean forward from ankles (not hips) until falling. Sprint to catch yourself.',
        sets: 6,
        reps: '15m sprint',
        rest: '45-60 sec',
        cdmRelevance: 'HIGH',
        formCues: ['Lean from ankles, not waist', 'Let gravity pull you forward', 'Punch knees forward immediately'],
        commonMistakes: ['Breaking at hips', 'Starting too early', 'Not committing to the fall'],
      },
      {
        id: 'staggered-start',
        name: 'Staggered Stance Sprints',
        why: 'Most game-realistic starting position - you rarely start from standing still',
        how: 'Start in athletic split stance (one foot forward). Explode forward on command.',
        sets: 6,
        reps: '10-20m sprint',
        rest: '60 sec',
        cdmRelevance: 'MAXIMUM',
        formCues: ['Weight on front foot', 'Drive back leg forward immediately', 'Strong arm action'],
        commonMistakes: ['False step backward', 'Standing up too quickly', 'Weak arm drive'],
      },
      {
        id: 'lateral-cross',
        name: 'Lateral Cross-Step Start',
        why: 'Lateral-to-forward transition - essential for covering ground defensively',
        how: 'Stand sideways. Cross trailing leg over lead leg, then explode forward into sprint.',
        sets: 5,
        reps: '10m sprint each side',
        rest: '60 sec',
        cdmRelevance: 'HIGH',
        formCues: ['Sharp cross-step', 'Open hips explosively', 'Drive out of crossover'],
        commonMistakes: ['Slow cross-step', 'Hips staying closed', 'No acceleration after crossover'],
      },
      {
        id: 'high-knee-sprint',
        name: 'High-Knee to Sprint',
        why: 'Moving to sprinting transition - mimics receiving ball on the move',
        how: '5m high knees at pace, then violently accelerate into 15m sprint.',
        sets: 5,
        reps: '5m high knees + 15m sprint',
        rest: '60-90 sec',
        cdmRelevance: 'HIGH',
        formCues: ['Quality high knees first', 'Violent transition to sprint', 'Drive arms hard'],
        commonMistakes: ['Lazy high knees', 'Gradual acceleration', 'Posture collapse'],
      },
      {
        id: 'backward-forward',
        name: 'Backward-to-Forward Turn',
        why: 'Defender transition - you constantly retreat then attack',
        how: 'Backpedal 3-5m, on command pivot 180° and sprint forward 10m.',
        sets: 6,
        reps: '3m backpedal + 10m sprint',
        rest: '60 sec',
        cdmRelevance: 'MAXIMUM',
        formCues: ['Low athletic stance backpedaling', 'Sharp pivot on one foot', 'Explode forward immediately'],
        commonMistakes: ['Slow backpedal', 'Extra steps in pivot', 'Upright transition'],
      },
      {
        id: 'rolling-start',
        name: 'Rolling Start (Jog-Sprint)',
        why: 'Most common match situation - you rarely sprint from standing',
        how: 'Slow jog forward, on command violently accelerate into max sprint.',
        sets: 6,
        reps: '15-20m sprint',
        rest: '60 sec',
        cdmRelevance: 'MAXIMUM',
        formCues: ['Relaxed jog', 'Violent acceleration on command', 'Drop hips and drive'],
        commonMistakes: ['Fast jog (defeats purpose)', 'Gradual speed increase', 'Looking around during sprint'],
      },
    ],
  },
  deceleration: {
    name: 'Deceleration Drills',
    icon: AlertCircle,
    color: '#f97316',
    description: 'Critical for CDM - stop and redirect faster than opponents',
    drills: [
      {
        id: 'wall-stop',
        name: 'Wall Sprint Stop',
        why: 'Builds braking ability - you must stop in tight spaces constantly',
        how: 'Sprint 10m toward wall. Dead stop 1m before wall. Don\'t touch the wall.',
        sets: 8,
        reps: '10m sprint + stop',
        rest: '45 sec',
        cdmRelevance: 'HIGH',
        formCues: ['Lean back to brake', 'Short, choppy steps', 'Low center of gravity'],
        commonMistakes: ['Overrunning the stop', 'Reaching with hands', 'High center of gravity'],
      },
      {
        id: 'z-cut',
        name: 'Z-Cut Brake',
        why: 'Brake and redirect - the essence of defensive transitions',
        how: 'Sprint to first cone, hard brake, cut 45°, sprint to next cone. Repeat for Z pattern.',
        sets: 4,
        reps: 'Full Z pattern',
        rest: '90 sec',
        cdmRelevance: 'MAXIMUM',
        formCues: ['Plant foot perpendicular to direction', 'Low into the cut', 'Drive out hard'],
        commonMistakes: ['Rounding the cuts', 'High center of gravity', 'Slow redirect'],
      },
      {
        id: 'backpedal-stop',
        name: 'Backpedal-to-Stop',
        why: 'Backward deceleration control - crucial for tracking runners',
        how: 'Rapid backpedal 5-8m. On command, freeze instantly and hold position.',
        sets: 6,
        reps: '5m backpedal + freeze',
        rest: '45 sec',
        cdmRelevance: 'MAXIMUM',
        formCues: ['Quick feet backpedaling', 'Sink hips to stop', 'Balanced freeze position'],
        commonMistakes: ['Slow backpedal', 'Extra steps to stop', 'Off-balance freeze'],
      },
      {
        id: '180-brake',
        name: '180-Degree Brake',
        why: 'Counter-attack recovery - you lose track of play, must recover instantly',
        how: 'Sprint 10m, execute 180° turn, stop within 1m. Control the rotation.',
        sets: 6,
        reps: '10m sprint + 180° + stop',
        rest: '60 sec',
        cdmRelevance: 'HIGH',
        formCues: ['Low into the turn', 'Pivot on ball of foot', 'Controlled stop after rotation'],
        commonMistakes: ['Wide turn radius', 'Off-balance rotation', 'Slow to stabilize'],
      },
      {
        id: 'triple-step',
        name: 'Triple-Step Stop',
        why: 'Efficient deceleration pattern - minimize steps to stop = faster reactions',
        how: 'Sprint 10m. Use EXACTLY 3 steps to stop dead. No extra steps.',
        sets: 8,
        reps: '10m sprint + 3-step stop',
        rest: '45 sec',
        cdmRelevance: 'MAXIMUM',
        formCues: ['Big first braking step', 'Lean back progressively', 'Sink hips each step'],
        commonMistakes: ['4+ steps to stop', 'No lean back', 'Standing tall'],
      },
    ],
  },
  cod: {
    name: 'Change of Direction',
    icon: RotateCcw,
    color: '#22c55e',
    description: 'Multi-directional agility for defensive coverage',
    drills: [
      {
        id: 't-drill',
        name: 'T-Drill',
        why: 'Multi-directional agility - forward, lateral, backward transitions',
        how: 'Sprint 10m forward, shuffle 5m right, shuffle 10m left, shuffle 5m right, backpedal 10m to start.',
        sets: 4,
        reps: 'Full T pattern',
        rest: '90-120 sec',
        cdmRelevance: 'MAXIMUM',
        formCues: ['Face forward during shuffles', 'Low athletic stance', 'Sharp transitions at cones'],
        commonMistakes: ['Crossing feet during shuffle', 'High hips', 'Slow transitions'],
      },
      {
        id: '5-10-5',
        name: '5-10-5 Pro Agility',
        why: 'Rapid direction changes - essential for covering attackers',
        how: 'Start at middle cone. Sprint 5m right, 10m left, 5m right through finish.',
        sets: 4,
        reps: 'Full 5-10-5',
        rest: '90 sec',
        cdmRelevance: 'HIGH',
        formCues: ['Touch the line at each turn', 'Plant foot perpendicular', 'Drive out of each cut'],
        commonMistakes: ['Not touching lines', 'Rounding turns', 'Slow first step'],
      },
      {
        id: 'compass',
        name: 'Compass Drill',
        why: '360-degree responsiveness - CDM must cover all angles',
        how: 'From center, sprint 5m North, return to center. Repeat for East, South, West.',
        sets: 3,
        reps: 'All 4 directions',
        rest: '90 sec',
        cdmRelevance: 'MAXIMUM',
        formCues: ['Return to center each time', 'Face the direction you\'re running', 'Explode out of center'],
        commonMistakes: ['Drifting from center', 'Lazy returns', 'Same leg lead every time'],
      },
    ],
  },
};

interface CDMDrillLibraryProps {
  onDrillSelect?: (drill: typeof DRILL_CATEGORIES.acceleration.drills[0]) => void;
}

export default function CDMDrillLibrary({ onDrillSelect }: CDMDrillLibraryProps) {
  const [expandedCategory, setExpandedCategory] = useState<string | null>(null);
  const [selectedDrill, setSelectedDrill] = useState<typeof DRILL_CATEGORIES.acceleration.drills[0] | null>(null);

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Target className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">CDM Drill Library</div>
            <div className="text-xs text-gray-400">Position-specific from Pintus methodology</div>
          </div>
        </div>
      </div>

      {/* Category Accordion */}
      <div className="divide-y divide-[#222222]">
        {Object.entries(DRILL_CATEGORIES).map(([key, category]) => {
          const Icon = category.icon;
          const isExpanded = expandedCategory === key;

          return (
            <div key={key}>
              <button
                onClick={() => setExpandedCategory(isExpanded ? null : key)}
                className="w-full p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center"
                    style={{ backgroundColor: `${category.color}20` }}
                  >
                    <Icon className="w-5 h-5" style={{ color: category.color }} />
                  </div>
                  <div className="text-left">
                    <div className="font-semibold text-white">{category.name}</div>
                    <div className="text-xs text-gray-400">{category.drills.length} drills</div>
                  </div>
                </div>
                <ChevronDown
                  className={cn(
                    'w-5 h-5 text-gray-400 transition-transform',
                    isExpanded && 'rotate-180'
                  )}
                />
              </button>

              <AnimatePresence>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0 }}
                    animate={{ height: 'auto' }}
                    exit={{ height: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="p-4 bg-[#0A0A0A] space-y-2">
                      {category.drills.map((drill) => (
                        <button
                          key={drill.id}
                          onClick={() => setSelectedDrill(drill)}
                          className="w-full p-3 rounded-xl bg-[#1A1A1A] border border-[#222222] text-left hover:border-[#D4FF00]/30 transition-colors"
                        >
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <div
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                                style={{
                                  backgroundColor:
                                    drill.cdmRelevance === 'MAXIMUM'
                                      ? '#D4FF00'
                                      : drill.cdmRelevance === 'HIGH'
                                      ? '#4ade80'
                                      : '#6b7280',
                                  color: drill.cdmRelevance === 'MAXIMUM' ? 'black' : 'white',
                                }}
                              >
                                {drill.cdmRelevance === 'MAXIMUM' ? '★' : drill.cdmRelevance === 'HIGH' ? '◆' : '○'}
                              </div>
                              <div>
                                <div className="text-sm font-medium text-white">{drill.name}</div>
                                <div className="text-xs text-gray-500">
                                  {drill.sets} sets × {drill.reps}
                                </div>
                              </div>
                            </div>
                            <ChevronRight className="w-4 h-4 text-gray-400" />
                          </div>
                        </button>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          );
        })}
      </div>

      {/* Drill Detail Modal */}
      <AnimatePresence>
        {selectedDrill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 overflow-y-auto"
          >
            <div className="min-h-screen flex flex-col">
              {/* Modal Header */}
              <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-[#222222] p-4">
                <div className="flex items-center justify-between">
                  <button
                    onClick={() => setSelectedDrill(null)}
                    className="text-gray-400 hover:text-white"
                  >
                    ← Back
                  </button>
                  <div
                    className="px-3 py-1 rounded-full text-xs font-bold"
                    style={{
                      backgroundColor:
                        selectedDrill.cdmRelevance === 'MAXIMUM'
                          ? '#D4FF00'
                          : selectedDrill.cdmRelevance === 'HIGH'
                          ? '#4ade80'
                          : '#6b7280',
                      color: selectedDrill.cdmRelevance === 'MAXIMUM' ? 'black' : 'white',
                    }}
                  >
                    CDM: {selectedDrill.cdmRelevance}
                  </div>
                </div>
              </div>

              {/* Drill Content */}
              <div className="flex-1 p-4 space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-white mb-2">{selectedDrill.name}</h1>
                  <div className="flex items-center gap-4 text-sm text-gray-400">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {selectedDrill.sets} sets
                    </span>
                    <span>{selectedDrill.reps}</span>
                    <span>Rest: {selectedDrill.rest}</span>
                  </div>
                </div>

                {/* WHY Section */}
                <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Info className="w-4 h-4 text-[#D4FF00]" />
                    <span className="font-semibold text-[#D4FF00]">WHY This Matters for CDM</span>
                  </div>
                  <p className="text-gray-300">{selectedDrill.why}</p>
                </div>

                {/* HOW Section */}
                <div className="bg-[#111111] rounded-xl p-4 border border-[#222222]">
                  <div className="font-semibold text-white mb-3">HOW to Execute</div>
                  <p className="text-gray-300">{selectedDrill.how}</p>
                </div>

                {/* Form Cues */}
                <div className="bg-[#111111] rounded-xl p-4 border border-[#222222]">
                  <div className="font-semibold text-white mb-3">Form Cues</div>
                  <div className="space-y-2">
                    {selectedDrill.formCues.map((cue, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <Check className="w-4 h-4 text-[#D4FF00]" />
                        <span className="text-gray-300">{cue}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Common Mistakes */}
                <div className="bg-[#111111] rounded-xl p-4 border border-[#222222]">
                  <div className="font-semibold text-white mb-3">Common Mistakes to Avoid</div>
                  <div className="space-y-2">
                    {selectedDrill.commonMistakes.map((mistake, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <span className="text-red-500">✕</span>
                        <span className="text-gray-400">{mistake}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-[#222222]">
                <button
                  onClick={() => {
                    onDrillSelect?.(selectedDrill);
                    setSelectedDrill(null);
                  }}
                  className="w-full py-4 rounded-xl bg-[#D4FF00] text-black font-bold flex items-center justify-center gap-2"
                >
                  <Play className="w-5 h-5" />
                  Add to Today's Session
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Info */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-white font-semibold">CDM Relevance:</span>{' '}
            ★ MAXIMUM = Essential for position | ◆ HIGH = Very useful | ○ MEDIUM = Supportive
          </div>
        </div>
      </div>
    </div>
  );
}
