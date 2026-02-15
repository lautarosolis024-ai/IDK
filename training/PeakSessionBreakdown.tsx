'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Flame,
  Clock,
  Dumbbell,
  Heart,
  Activity,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Check,
  AlertTriangle,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// 180-minute Pintus Peak Session Breakdown
const PEAK_SESSION_SEGMENTS = [
  {
    id: 1,
    start: '00:00',
    end: '00:20',
    duration: 20,
    name: 'Dynamic Warm-up',
    focus: 'Joint mobility & myofascial activation',
    icon: Activity,
    color: '#22c55e',
    details: [
      '5 min light jogging (build to 10 km/h)',
      '5 min dynamic stretching (leg swings, hip circles)',
      '5 min activation (glute bridges, plank variations)',
      '5 min movement prep (high knees, butt kicks, skips)',
    ],
    intensity: 4,
    hrTarget: '60-70% HRmax',
  },
  {
    id: 2,
    start: '00:20',
    end: '00:50',
    duration: 30,
    name: 'Strength & Power',
    focus: 'Compound lifts for structural integrity',
    icon: Dumbbell,
    color: '#8b5cf6',
    details: [
      'Squats: 4 sets x 6 reps @ 80% 1RM',
      'Romanian Deadlifts: 3 sets x 8 reps',
      'Bulgarian Split Squats: 3 sets x 10 each',
      'Core rotation work: 3 sets',
    ],
    intensity: 7,
    hrTarget: '70-80% HRmax',
  },
  {
    id: 3,
    start: '00:50',
    end: '01:05',
    duration: 15,
    name: 'Transition & Mask Prep',
    focus: 'Hypoxia setup and baseline checks',
    icon: AlertTriangle,
    color: '#f59e0b',
    details: [
      'Hydration break (500ml water)',
      'Fit hypoxia mask (if available)',
      'Set altitude simulation valve',
      'Baseline HR and SpO2 check',
      'Mental preparation for metabolic block',
    ],
    intensity: 3,
    hrTarget: 'Recovery',
  },
  {
    id: 4,
    start: '01:05',
    end: '01:45',
    duration: 40,
    name: 'Metabolic Conditioning',
    focus: 'Intermittent running under hypoxia',
    icon: Heart,
    color: '#ef4444',
    details: [
      '30-30 Protocol: 30s @ 100% MAS, 30s jog @ 50%',
      'OR 15-15 Protocol: 15s sprint, 15s walk',
      'CDM Focus: Sustained HSR (high-speed running)',
      '4 sets x 8 minutes, 2 min rest between',
      'Target: 85-90% HRres',
    ],
    intensity: 10,
    hrTarget: '85-95% HRmax',
    isHardest: true,
  },
  {
    id: 5,
    start: '01:45',
    end: '02:30',
    duration: 45,
    name: 'Small-Sided Games',
    focus: 'Tactical-physical integration',
    icon: Flame,
    color: '#f97316',
    details: [
      '4v4 or 5v5 format',
      'One-touch restriction (max 2 touches)',
      'CDM specific: Defensive transitions focus',
      'High RAc:Dc frequency',
      'Periods: 3 x 12 min with 3 min rest',
    ],
    intensity: 8,
    hrTarget: '80-90% HRmax',
  },
  {
    id: 6,
    start: '02:30',
    end: '02:50',
    duration: 20,
    name: 'The Finisher',
    focus: 'High-speed aerobic circuits',
    icon: Flame,
    color: '#ec4899',
    details: [
      'Pitch-length intervals (105m in 15s)',
      '75-yard sprints in 12s',
      '50-yard sprints in 8s',
      '4-6 rounds, minimal rest',
      'Pintus personally leads this section',
    ],
    intensity: 9,
    hrTarget: '90-95% HRmax',
  },
  {
    id: 7,
    start: '02:50',
    end: '03:00',
    duration: 10,
    name: 'Cool Down',
    focus: 'Recovery cascade initiation',
    icon: Check,
    color: '#06b6d4',
    details: [
      '5 min light jogging (decreasing speed)',
      '3 min static stretching (major muscle groups)',
      '2 min breathing exercises',
      'Hydration and immediate nutrition',
    ],
    intensity: 2,
    hrTarget: '60% HRmax',
  },
];

export default function PeakSessionBreakdown() {
  const [currentSegment, setCurrentSegment] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [elapsedTime, setElapsedTime] = useState(0);
  const [completedSegments, setCompletedSegments] = useState<number[]>([]);

  const totalDuration = 180; // 3 hours in minutes

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isPlaying) {
      interval = setInterval(() => {
        setElapsedTime((prev) => {
          if (prev >= totalDuration) {
            setIsPlaying(false);
            return prev;
          }
          return prev + 1;
        });
      }, 60000); // Update every minute for demo (would be seconds in real app)
    }
    return () => clearInterval(interval);
  }, [isPlaying]);

  const getCurrentSegmentFromTime = (time: number) => {
    let cumulative = 0;
    for (let i = 0; i < PEAK_SESSION_SEGMENTS.length; i++) {
      cumulative += PEAK_SESSION_SEGMENTS[i].duration;
      if (time < cumulative) return i;
    }
    return PEAK_SESSION_SEGMENTS.length - 1;
  };

  const formatTime = (minutes: number) => {
    const hrs = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hrs.toString().padStart(2, '0')}:${mins.toString().padStart(2, '0')}`;
  };

  const toggleSegmentComplete = (index: number) => {
    setCompletedSegments(prev =>
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    );
  };

  const progress = (elapsedTime / totalDuration) * 100;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-500/20 flex items-center justify-center">
              <Flame className="w-5 h-5 text-red-400" />
            </div>
            <div>
              <div className="font-semibold text-white">The 180-Min Peak Session</div>
              <div className="text-xs text-gray-400">MD-4 "The Iron Sergeant" Protocol</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-red-400">3:00:00</div>
            <div className="text-xs text-gray-400">total duration</div>
          </div>
        </div>

        {/* Player Warning */}
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-3">
          <div className="flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 text-red-400" />
            <span className="text-xs text-red-300">
              "Brutal" sessions designed to EXCEED match demands. Build up gradually.
            </span>
          </div>
        </div>
      </div>

      {/* Progress Timeline */}
      <div className="p-4 bg-[#0A0A0A] border-b border-[#222222]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs text-gray-400">Session Progress</span>
          <span className="text-sm font-bold text-[#D4FF00]">
            {completedSegments.length}/{PEAK_SESSION_SEGMENTS.length} segments
          </span>
        </div>
        <div className="h-3 bg-[#222222] rounded-full overflow-hidden relative">
          <motion.div
            className="h-full bg-gradient-to-r from-green-500 via-yellow-500 to-red-500"
            style={{ width: `${progress}%` }}
          />
          {/* Segment markers */}
          <div className="absolute inset-0 flex">
            {PEAK_SESSION_SEGMENTS.map((seg, i) => {
              const width = (seg.duration / totalDuration) * 100;
              return (
                <div
                  key={i}
                  className="border-r border-black/50"
                  style={{ width: `${width}%` }}
                />
              );
            })}
          </div>
        </div>
        <div className="flex justify-between text-[10px] text-gray-500 mt-1">
          <span>0:00</span>
          <span>0:50</span>
          <span>1:45</span>
          <span>2:30</span>
          <span>3:00</span>
        </div>
      </div>

      {/* Timer Controls */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-4">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="flex-1 py-3 rounded-xl bg-[#D4FF00] text-black font-bold flex items-center justify-center gap-2"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
            {isPlaying ? 'Pause' : 'Start Timer'}
          </button>
          <button
            onClick={() => {
              setElapsedTime(0);
              setIsPlaying(false);
            }}
            className="p-3 rounded-xl bg-[#222222] text-gray-400"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>
        <div className="text-center mt-3">
          <span className="text-3xl font-bold text-white">{formatTime(elapsedTime)}</span>
          <span className="text-gray-400"> / {formatTime(totalDuration)}</span>
        </div>
      </div>

      {/* Segment List */}
      <div className="divide-y divide-[#222222] max-h-[400px] overflow-y-auto">
        {PEAK_SESSION_SEGMENTS.map((segment, index) => {
          const Icon = segment.icon;
          const isComplete = completedSegments.includes(index);
          const isActive = currentSegment === index;

          return (
            <motion.div
              key={segment.id}
              initial={false}
              className={cn(
                'transition-all',
                isActive && 'bg-[#1A1A1A]',
                isComplete && 'bg-green-500/5'
              )}
            >
              {/* Segment Header */}
              <button
                onClick={() => setCurrentSegment(isActive ? -1 : index)}
                className="w-full p-4 flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-12 h-12 rounded-xl flex items-center justify-center relative',
                      isComplete ? 'bg-green-500/20' : ''
                    )}
                    style={{ backgroundColor: isComplete ? undefined : `${segment.color}20` }}
                  >
                    {isComplete ? (
                      <Check className="w-6 h-6 text-green-400" />
                    ) : (
                      <Icon className="w-6 h-6" style={{ color: segment.color }} />
                    )}
                    {segment.isHardest && !isComplete && (
                      <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full flex items-center justify-center">
                        <span className="text-[8px] text-white font-bold">MAX</span>
                      </div>
                    )}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{segment.name}</span>
                      {segment.isHardest && (
                        <span className="text-[10px] bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-full">
                          Hardest
                        </span>
                      )}
                    </div>
                    <div className="text-xs text-gray-400">{segment.focus}</div>
                    <div className="flex items-center gap-3 mt-1">
                      <span className="text-[10px] text-gray-500 flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {segment.start} - {segment.end}
                      </span>
                      <span className="text-[10px] text-gray-500">
                        {segment.duration} min
                      </span>
                      <span
                        className="text-[10px] font-medium"
                        style={{ color: segment.color }}
                      >
                        {segment.hrTarget}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {/* Intensity dots */}
                  <div className="hidden sm:flex gap-0.5">
                    {[...Array(10)].map((_, i) => (
                      <div
                        key={i}
                        className={cn(
                          'w-1.5 h-1.5 rounded-full',
                          i < segment.intensity ? 'bg-[#D4FF00]' : 'bg-[#222222]'
                        )}
                      />
                    ))}
                  </div>
                  <ChevronRight
                    className={cn(
                      'w-5 h-5 text-gray-400 transition-transform',
                      isActive && 'rotate-90'
                    )}
                  />
                </div>
              </button>

              {/* Expanded Details */}
              {isActive && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="overflow-hidden"
                >
                  <div className="px-4 pb-4">
                    <div className="bg-[#0A0A0A] rounded-xl p-4 space-y-3">
                      {segment.details.map((detail, i) => (
                        <div key={i} className="flex items-start gap-2">
                          <div
                            className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                            style={{
                              backgroundColor: `${segment.color}20`,
                              color: segment.color,
                            }}
                          >
                            {i + 1}
                          </div>
                          <span className="text-sm text-gray-300">{detail}</span>
                        </div>
                      ))}
                    </div>

                    <button
                      onClick={() => toggleSegmentComplete(index)}
                      className={cn(
                        'w-full mt-3 py-3 rounded-xl font-semibold transition-all',
                        isComplete
                          ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                          : 'bg-[#222222] text-gray-300'
                      )}
                    >
                      {isComplete ? '✓ Completed' : 'Mark Complete'}
                    </button>
                  </div>
                </motion.div>
              )}
            </motion.div>
          );
        })}
      </div>

      {/* Pintus Quote */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-3">
          <Flame className="w-5 h-5 text-red-400 mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-red-400 font-semibold">Pintus Philosophy:</span>{' '}
            "The sessions are intentionally designed to exceed the physical and psychological 
            demands of a match, ensuring the athlete possesses a metabolic surplus. 
            I run up to 20km myself during these sessions to demonstrate feasibility."
          </div>
        </div>
      </div>
    </div>
  );
}
