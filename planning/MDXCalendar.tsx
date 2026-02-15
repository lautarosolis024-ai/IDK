'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calendar,
  ChevronLeft,
  ChevronRight,
  Trophy,
  Flame,
  Zap,
  Target,
  Activity,
  Moon,
  Sun,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Pintus MD-X structure
const MDX_DAYS = [
  {
    day: 'MD+1',
    name: 'Recovery',
    focus: 'Metabolic Clearing',
    intensity: 2,
    duration: '45-60 min',
    color: '#22c55e',
    icon: Moon,
    description: '20 min jog at 12 km/h, sauna, hydrotherapy',
    protocol: [
      '20 min light jog (12 km/h)',
      'Foam rolling & mobility',
      'Sauna or cold plunge',
      'Massage if available',
    ],
    nutrition: 'Low carb (3-5 g/kg) - Train-low adaptation',
  },
  {
    day: 'MD+2',
    name: 'Rest',
    focus: 'Total Recovery',
    intensity: 1,
    duration: '0-60 min',
    color: '#6b7280',
    icon: Moon,
    description: 'Complete rest or light technical work',
    protocol: [
      'Optional light technical ball work',
      'Glycogen replenishment',
      'Sleep focus (8-9 hours)',
      'Mental recovery',
    ],
    nutrition: 'Low carb (3-5 g/kg)',
  },
  {
    day: 'MD-4',
    name: 'PEAK SESSION',
    focus: 'Maximum Load',
    intensity: 9,
    duration: '180 min',
    color: '#ef4444',
    icon: Flame,
    description: 'THE MARATHON - Full Pintus protocol',
    protocol: [
      '00:00-00:20 Dynamic Warm-up',
      '00:20-00:50 High-intensity running',
      '00:50-01:30 Structural strength',
      '01:30-02:00 Technical drills',
      '02:00-02:30 Intermittent circuits',
      '02:30-02:50 Explosive finishers',
      '02:50-03:00 Cool-down',
    ],
    nutrition: 'HIGH carb (6-10 g/kg) - Aggressive fueling',
  },
  {
    day: 'MD-3',
    name: 'Tactical',
    focus: 'Position-Specific',
    intensity: 6,
    duration: '90-120 min',
    color: '#f59e0b',
    icon: Target,
    description: 'SSG 4v4/8v8, deceleration work',
    protocol: [
      'Position-specific drills',
      'Small-sided games (4v4, 8v8)',
      'Deceleration training',
      'Technical integration',
    ],
    nutrition: 'Moderate carb (5-7 g/kg)',
  },
  {
    day: 'MD-2',
    name: 'Speed',
    focus: 'Neuromuscular',
    intensity: 8,
    duration: '60-75 min',
    color: '#f97316',
    icon: Zap,
    description: 'Reactive agility, 5-20m sprints',
    protocol: [
      'Reactive agility drills',
      '5-20m sprints',
      'Change of direction',
      'Neural activation',
    ],
    nutrition: 'Moderate carb (5-7 g/kg)',
  },
  {
    day: 'MD-1',
    name: 'Activation',
    focus: 'CNS Priming',
    intensity: 5,
    duration: '45-60 min',
    color: '#22c55e',
    icon: Activity,
    description: 'Light ball work, brief high-intensity bursts',
    protocol: [
      'Set pieces',
      'Light ball work',
      'Brief activation sprints',
      'Mental preparation',
    ],
    nutrition: 'CARB LOADING (6-8 g/kg)',
  },
  {
    day: 'MD',
    name: 'MATCH DAY',
    focus: 'Competition',
    intensity: 10,
    duration: '90+ min',
    color: '#D4FF00',
    icon: Trophy,
    description: 'Full competitive effort',
    protocol: [
      'Pre-match meal 3-4h before',
      'Warm-up routine',
      'Full match performance',
      'Post-match recovery',
    ],
    nutrition: 'MAX carb (7-12 g/kg)',
  },
];

interface MDXCalendarProps {
  matchDay: Date | null;
  onDaySelect?: (day: typeof MDX_DAYS[0]) => void;
}

export default function MDXCalendar({ matchDay, onDaySelect }: MDXCalendarProps) {
  const [currentWeekStart, setCurrentWeekStart] = useState(new Date());
  const [selectedDay, setSelectedDay] = useState<typeof MDX_DAYS[0] | null>(null);
  const [currentMDX, setCurrentMDX] = useState<string | null>(null);

  // Calculate current MD-X day
  useEffect(() => {
    if (matchDay) {
      const today = new Date();
      const diff = Math.ceil((matchDay.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
      if (diff === 0) setCurrentMDX('MD');
      else if (diff > 0) setCurrentMDX(`MD-${diff}`);
      else setCurrentMDX(`MD+${Math.abs(diff)}`);
    }
  }, [matchDay]);

  // Get day of week for MD
  const matchDayOfWeek = matchDay ? matchDay.getDay() : 0;

  // Map MD-X to days of week
  const getMDXForDay = (dayOfWeek: number): typeof MDX_DAYS[0] => {
    // Normalize dayOfWeek to 0-6 range (0=Sunday, 1=Monday, etc.)
    const normalizedDay = dayOfWeek % 7;
    
    if (!matchDay) {
      // Default: Sunday match
      const mapping: Record<number, number> = {
        1: 0, // Monday = MD+1
        2: 1, // Tuesday = MD+2
        3: 2, // Wednesday = MD-4
        4: 3, // Thursday = MD-3
        5: 4, // Friday = MD-2
        6: 5, // Saturday = MD-1
        0: 6, // Sunday = MD
      };
      return MDX_DAYS[mapping[normalizedDay] ?? 3];
    }

    // Calculate based on actual match day
    const daysUntilMatch = (matchDayOfWeek - normalizedDay + 7) % 7;
    const dayAfterMatch = (normalizedDay - matchDayOfWeek + 7) % 7;

    if (normalizedDay === matchDayOfWeek) return MDX_DAYS[6]; // MD
    if (dayAfterMatch === 1) return MDX_DAYS[0]; // MD+1
    if (dayAfterMatch === 2) return MDX_DAYS[1]; // MD+2
    if (daysUntilMatch === 4) return MDX_DAYS[2]; // MD-4
    if (daysUntilMatch === 3) return MDX_DAYS[3]; // MD-3
    if (daysUntilMatch === 2) return MDX_DAYS[4]; // MD-2
    if (daysUntilMatch === 1) return MDX_DAYS[5]; // MD-1

    return MDX_DAYS[3]; // Default to tactical
  };

  const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const today = new Date();

  const getDayDate = (dayIndex: number) => {
    const date = new Date(currentWeekStart);
    const currentDay = date.getDay();
    const diff = dayIndex - (currentDay === 0 ? 6 : currentDay - 1);
    date.setDate(date.getDate() + diff);
    return date;
  };

  const isToday = (dayIndex: number) => {
    const date = getDayDate(dayIndex);
    return date.toDateString() === today.toDateString();
  };

  const handleDayClick = (dayIndex: number) => {
    const mdxDay = getMDXForDay(dayIndex + 1); // +1 because Mon = 1
    setSelectedDay(mdxDay);
    onDaySelect?.(mdxDay);
  };

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
              <Calendar className="w-5 h-5 text-[#D4FF00]" />
            </div>
            <div>
              <div className="font-semibold text-white">MD-X Microcycle</div>
              <div className="text-xs text-gray-400">Pintus Weekly Periodization</div>
            </div>
          </div>
          {currentMDX && (
            <div
              className="px-3 py-1 rounded-full text-sm font-bold"
              style={{
                backgroundColor: `${MDX_DAYS.find(d => d.day === currentMDX)?.color || '#D4FF00'}20`,
                color: MDX_DAYS.find(d => d.day === currentMDX)?.color || '#D4FF00',
              }}
            >
              {currentMDX}
            </div>
          )}
        </div>

        {/* Week navigation */}
        <div className="flex items-center justify-between">
          <button
            onClick={() => {
              const newDate = new Date(currentWeekStart);
              newDate.setDate(newDate.getDate() - 7);
              setCurrentWeekStart(newDate);
            }}
            className="p-2 rounded-lg bg-[#222222] text-gray-400"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <span className="text-sm text-gray-400">
            Week of {currentWeekStart.toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
          <button
            onClick={() => {
              const newDate = new Date(currentWeekStart);
              newDate.setDate(newDate.getDate() + 7);
              setCurrentWeekStart(newDate);
            }}
            className="p-2 rounded-lg bg-[#222222] text-gray-400"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Calendar Grid */}
      <div className="p-4">
        {/* Day headers */}
        <div className="grid grid-cols-7 gap-2 mb-2">
          {weekDays.map((day) => (
            <div key={day} className="text-center text-xs text-gray-500">
              {day}
            </div>
          ))}
        </div>

        {/* Day cells */}
        <div className="grid grid-cols-7 gap-2">
          {weekDays.map((_, dayIndex) => {
            const mdxDay = getMDXForDay(dayIndex + 1);
            const Icon = mdxDay.icon;
            const todayClass = isToday(dayIndex);

            return (
              <motion.button
                key={dayIndex}
                onClick={() => handleDayClick(dayIndex)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={cn(
                  'p-2 rounded-xl border transition-all',
                  todayClass
                    ? 'border-[#D4FF00] ring-2 ring-[#D4FF00]/30'
                    : 'border-[#222222]',
                  selectedDay?.day === mdxDay.day && 'bg-[#1A1A1A]'
                )}
                style={{
                  backgroundColor: todayClass ? `${mdxDay.color}10` : 'transparent',
                }}
              >
                <div className="text-center">
                  <div
                    className="w-8 h-8 rounded-lg mx-auto mb-1 flex items-center justify-center"
                    style={{ backgroundColor: `${mdxDay.color}20` }}
                  >
                    <Icon className="w-4 h-4" style={{ color: mdxDay.color }} />
                  </div>
                  <div
                    className="text-[10px] font-bold"
                    style={{ color: mdxDay.color }}
                  >
                    {mdxDay.day}
                  </div>
                  <div className="text-[9px] text-gray-500">{mdxDay.name}</div>
                  <div className="mt-1 flex justify-center">
                    {[...Array(10)].map((_, i) => (
                      <div
                        key={i}
                        className={cn(
                          'w-1 h-1 rounded-full mx-px',
                          i < mdxDay.intensity ? 'bg-[#D4FF00]' : 'bg-[#222222]'
                        )}
                      />
                    ))}
                  </div>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Details */}
      {selectedDay && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          className="border-t border-[#222222]"
        >
          <div className="p-4">
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center"
                style={{ backgroundColor: `${selectedDay.color}20` }}
              >
                <selectedDay.icon className="w-6 h-6" style={{ color: selectedDay.color }} />
              </div>
              <div>
                <div className="font-bold text-white text-lg">{selectedDay.day}: {selectedDay.name}</div>
                <div className="text-sm text-gray-400">{selectedDay.focus}</div>
              </div>
            </div>

            {/* Intensity bar */}
            <div className="mb-4">
              <div className="flex justify-between text-xs text-gray-400 mb-1">
                <span>Intensity</span>
                <span>{selectedDay.intensity}/10</span>
              </div>
              <div className="h-2 bg-[#222222] rounded-full overflow-hidden">
                <div
                  className="h-full rounded-full"
                  style={{
                    width: `${selectedDay.intensity * 10}%`,
                    backgroundColor: selectedDay.color,
                  }}
                />
              </div>
            </div>

            {/* Session info */}
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="bg-[#1A1A1A] rounded-xl p-3">
                <div className="text-xs text-gray-400">Duration</div>
                <div className="text-lg font-bold text-white">{selectedDay.duration}</div>
              </div>
              <div className="bg-[#1A1A1A] rounded-xl p-3">
                <div className="text-xs text-gray-400">Focus</div>
                <div className="text-lg font-bold text-white">{selectedDay.focus}</div>
              </div>
            </div>

            {/* Protocol */}
            <div className="mb-4">
              <div className="text-xs text-gray-400 mb-2">Protocol</div>
              <div className="space-y-2">
                {selectedDay.protocol.map((step, i) => (
                  <div key={i} className="flex items-center gap-2 text-sm">
                    <div
                      className="w-5 h-5 rounded-full flex items-center justify-center text-xs font-bold"
                      style={{
                        backgroundColor: `${selectedDay.color}20`,
                        color: selectedDay.color,
                      }}
                    >
                      {i + 1}
                    </div>
                    <span className="text-gray-300">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Nutrition note */}
            <div
              className="p-3 rounded-xl"
              style={{ backgroundColor: `${selectedDay.color}10` }}
            >
              <div className="text-xs font-semibold mb-1" style={{ color: selectedDay.color }}>
                Nutrition Focus
              </div>
              <div className="text-sm text-gray-300">{selectedDay.nutrition}</div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Legend */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="text-xs text-gray-400 mb-2">Intensity Scale</div>
        <div className="flex justify-between gap-1">
          {MDX_DAYS.map((day) => (
            <div key={day.day} className="flex items-center gap-1">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: day.color }}
              />
              <span className="text-[10px] text-gray-500">{day.intensity}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
