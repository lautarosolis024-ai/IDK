'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  Calendar,
  Activity,
  Target,
  Brain,
  Dumbbell,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { cn } from '@/lib/utils';

type TabType = 'calendar' | 'trends' | 'tests' | 'body';

export default function ProgressModule() {
  const [activeTab, setActiveTab] = useState<TabType>('trends');

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-40">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-white">Progress</h1>
          <p className="text-gray-500 text-sm">Track your journey to elite performance</p>
        </div>
        {/* Tabs */}
        <div className="flex gap-1 px-4 pb-2">
          {[
            { id: 'trends', label: 'Trends', icon: TrendingUp },
            { id: 'calendar', label: 'Calendar', icon: Calendar },
            { id: 'tests', label: 'Tests', icon: Target },
            { id: 'body', label: 'Body', icon: Activity },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={cn(
                'flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1',
                activeTab === tab.id
                  ? 'bg-[#D4FF00] text-black'
                  : 'bg-[#111111] text-gray-400'
              )}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>
      </header>

      {/* Content */}
      <div className="px-4 py-4">
        {activeTab === 'trends' && <TrendsTab />}
        {activeTab === 'calendar' && <CalendarTab />}
        {activeTab === 'tests' && <TestsTab />}
        {activeTab === 'body' && <BodyTab />}
      </div>
    </div>
  );
}

function TrendsTab() {
  const [mounted, setMounted] = useState(false);
  const [consistencyData, setConsistencyData] = useState<{ [key: string]: boolean }>({});
  
  const [acwrData] = useState([
    { week: 'W1', value: 0.8 },
    { week: 'W2', value: 0.95 },
    { week: 'W3', value: 1.1 },
    { week: 'W4', value: 0.85 },
    { week: 'W5', value: 1.0 },
    { week: 'W6', value: 0.9 },
  ]);

  const currentACWR = acwrData[acwrData.length - 1].value;

  // Load consistency data from localStorage
  useEffect(() => {
    const data: { [key: string]: boolean } = {};
    for (let i = 0; i < 28; i++) {
      const date = new Date();
      date.setDate(date.getDate() - (27 - i));
      const dateStr = date.toDateString();
      const sessionKey = `laucha_session_${dateStr}`;
      const statusKey = `laucha_status_${dateStr}`;
      
      const hasSession = localStorage.getItem(sessionKey);
      const hasStatus = localStorage.getItem(statusKey);
      const completed = !!(hasSession || (hasStatus && JSON.parse(hasStatus).trainingComplete));
      data[i] = completed;
    }
    setConsistencyData(data);
    setMounted(true);
  }, []);

  return (
    <div className="space-y-6">
      {/* ACWR Card */}
      <div className="bg-[#111111] rounded-2xl p-4">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-sm text-gray-400">Acute:Chronic Workload Ratio</p>
            <p className="text-3xl font-bold text-[#D4FF00]">{currentACWR.toFixed(2)}</p>
          </div>
          <div
            className={cn(
              'px-3 py-1 rounded-full text-sm font-medium',
              currentACWR >= 0.8 && currentACWR <= 1.3
                ? 'bg-green-500/20 text-green-400'
                : currentACWR < 0.8
                ? 'bg-yellow-500/20 text-yellow-400'
                : 'bg-red-500/20 text-red-400'
            )}
          >
            {currentACWR >= 0.8 && currentACWR <= 1.3
              ? 'Safe Zone'
              : currentACWR < 0.8
              ? 'Undertrained'
              : 'Overreaching'}
          </div>
        </div>
        
        {/* Simple bar chart */}
        <div className="flex items-end gap-2 h-24">
          {acwrData.map((d, i) => (
            <div key={i} className="flex-1 flex flex-col items-center">
              <div
                className={cn(
                  'w-full rounded-t transition-all',
                  d.value >= 0.8 && d.value <= 1.3
                    ? 'bg-[#D4FF00]'
                    : 'bg-red-500'
                )}
                style={{ height: `${(d.value / 1.5) * 100}%` }}
              />
              <p className="text-xs text-gray-500 mt-1">{d.week}</p>
            </div>
          ))}
        </div>
        <div className="flex justify-between text-xs text-gray-600 mt-2">
          <span>0.8 (Sweet spot)</span>
          <span>1.3 (Danger zone)</span>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <StatCard
          icon={<Dumbbell className="w-5 h-5" />}
          label="Sessions This Week"
          value="4/5"
          trend="+1"
        />
        <StatCard
          icon={<Activity className="w-5 h-5" />}
          label="Weekly Load"
          value="420 AU"
          trend="+5%"
        />
        <StatCard
          icon={<Brain className="w-5 h-5" />}
          label="Mental Resilience"
          value="4.2/5"
          trend="+0.3"
        />
        <StatCard
          icon={<Target className="w-5 h-5" />}
          label="MAS Progress"
          value="4.5 m/s"
          trend="+5%"
        />
      </div>

      {/* Training Consistency */}
      <div className="bg-[#111111] rounded-2xl p-4">
        <h3 className="font-medium text-white mb-3">Training Consistency</h3>
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: 28 }).map((_, i) => {
            const date = new Date();
            date.setDate(date.getDate() - (27 - i));
            const completed = consistencyData[i];
            
            return (
              <div
                key={i}
                className={cn(
                  'w-full aspect-square rounded-sm transition-colors',
                  completed ? 'bg-[#D4FF00]' : 'bg-[#222222]'
                )}
                title={date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
              />
            );
          })}
        </div>
        <div className="flex justify-between text-xs text-gray-500 mt-2">
          <span>4 weeks ago</span>
          <span>Today</span>
        </div>
      </div>
    </div>
  );
}

function StatCard({
  icon,
  label,
  value,
  trend,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  trend?: string;
}) {
  return (
    <div className="bg-[#111111] rounded-xl p-4">
      <div className="flex items-center gap-2 text-gray-400 mb-2">
        {icon}
        <span className="text-xs">{label}</span>
      </div>
      <div className="flex items-end justify-between">
        <p className="text-2xl font-bold text-white">{value}</p>
        {trend && (
          <span className={cn(
            'text-xs font-medium',
            trend.startsWith('+') ? 'text-green-400' : 'text-red-400'
          )}>
            {trend}
          </span>
        )}
      </div>
    </div>
  );
}

function CalendarTab() {
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [sessions, setSessions] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    // Load sessions from localStorage
    const loaded: { [key: string]: string } = {};
    for (let i = 0; i < 30; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = `laucha_session_${date.toDateString()}`;
      const session = localStorage.getItem(key);
      if (session) {
        loaded[date.toDateString()] = 'completed';
      }
    }
    setSessions(loaded);
  }, []);

  const daysInMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth() + 1,
    0
  ).getDate();

  const firstDayOfMonth = new Date(
    currentMonth.getFullYear(),
    currentMonth.getMonth(),
    1
  ).getDay();

  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  return (
    <div className="space-y-4">
      {/* Month Navigation */}
      <div className="flex items-center justify-between">
        <button
          onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() - 1)))}
          className="p-2 text-gray-400 hover:text-white"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h3 className="font-medium text-white">{monthName}</h3>
        <button
          onClick={() => setCurrentMonth(new Date(currentMonth.setMonth(currentMonth.getMonth() + 1)))}
          className="p-2 text-gray-400 hover:text-white"
        >
          <ChevronRight className="w-5 h-5" />
        </button>
      </div>

      {/* Calendar Grid */}
      <div className="bg-[#111111] rounded-xl p-4">
        {/* Day Headers */}
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
            <div key={i} className="text-center text-xs text-gray-500 py-1">
              {d}
            </div>
          ))}
        </div>

        {/* Days */}
        <div className="grid grid-cols-7 gap-1">
          {Array.from({ length: firstDayOfMonth }).map((_, i) => (
            <div key={`empty-${i}`} className="aspect-square" />
          ))}
          {Array.from({ length: daysInMonth }).map((_, i) => {
            const day = i + 1;
            const date = new Date(currentMonth.getFullYear(), currentMonth.getMonth(), day);
            const isToday = date.toDateString() === new Date().toDateString();
            const hasSession = sessions[date.toDateString()];

            return (
              <button
                key={day}
                className={cn(
                  'aspect-square rounded-lg flex items-center justify-center text-sm transition-all',
                  isToday
                    ? 'bg-[#D4FF00] text-black font-bold'
                    : hasSession
                    ? 'bg-green-500/20 text-green-400'
                    : 'text-gray-400 hover:bg-[#1A1A1A]'
                )}
              >
                {day}
              </button>
            );
          })}
        </div>
      </div>

      {/* Legend */}
      <div className="flex gap-4 text-xs text-gray-500">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-[#D4FF00]" />
          <span>Today</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded bg-green-500/20" />
          <span>Session completed</span>
        </div>
      </div>
    </div>
  );
}

function TestsTab() {
  const [tests, setTests] = useState([
    { type: 'MAS', date: '2024-01-15', value: 4.5, unit: 'm/s', improvement: 5.2 },
    { type: 'CMJ', date: '2024-01-15', value: 38, unit: 'cm', improvement: 3.1 },
    { type: '1RM Squat', date: '2024-01-10', value: 120, unit: 'kg', improvement: 8.5 },
    { type: '1RM Deadlift', date: '2024-01-10', value: 140, unit: 'kg', improvement: 6.2 },
  ]);

  return (
    <div className="space-y-4">
      <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
        <p className="text-sm text-[#D4FF00]">Next scheduled test: MAS</p>
        <p className="text-xs text-gray-400 mt-1">In 12 days</p>
      </div>

      {tests.map((test, i) => (
        <div key={i} className="bg-[#111111] rounded-xl p-4">
          <div className="flex items-center justify-between mb-2">
            <span className="font-medium text-white">{test.type}</span>
            <span className="text-xs text-gray-500">{test.date}</span>
          </div>
          <div className="flex items-end justify-between">
            <div>
              <span className="text-3xl font-bold text-[#D4FF00]">{test.value}</span>
              <span className="text-gray-400 ml-1">{test.unit}</span>
            </div>
            <span className="text-green-400 text-sm font-medium">+{test.improvement}%</span>
          </div>
        </div>
      ))}

      <button className="w-full py-3 bg-[#111111] rounded-xl text-gray-400 font-medium border border-[#222222]">
        + Log New Test Result
      </button>
    </div>
  );
}

function BodyTab() {
  const [bodyMapHistory, setBodyMapHistory] = useState<{ [key: string]: { [muscle: string]: number } }>({});

  useEffect(() => {
    // Load body map history
    const history: { [key: string]: { [muscle: string]: number } } = {};
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const key = `laucha_bodymap_${date.toDateString()}`;
      const data = localStorage.getItem(key);
      if (data) {
        history[date.toDateString()] = JSON.parse(data);
      }
    }
    setBodyMapHistory(history);
  }, []);

  const muscles = [
    { id: 'quads_left', name: 'Quads (L)', group: 'Lower Body' },
    { id: 'quads_right', name: 'Quads (R)', group: 'Lower Body' },
    { id: 'hamstrings_left', name: 'Hamstrings (L)', group: 'Lower Body' },
    { id: 'hamstrings_right', name: 'Hamstrings (R)', group: 'Lower Body' },
    { id: 'lower_back', name: 'Lower Back', group: 'Core' },
    { id: 'shoulders_left', name: 'Shoulders (L)', group: 'Upper Body' },
  ];

  const getMuscleStatusColor = (status: number) => {
    const colors = ['#34C759', '#8BC34A', '#FFC107', '#FF9800', '#F44336'];
    return colors[status - 1] || colors[0];
  };

  return (
    <div className="space-y-4">
      <div className="bg-[#111111] rounded-xl p-4">
        <h3 className="font-medium text-white mb-3">7-Day Muscle Status</h3>
        <p className="text-xs text-gray-500 mb-4">Average soreness by muscle group</p>

        <div className="space-y-3">
          {muscles.map((muscle) => {
            // Calculate average over 7 days
            let total = 0;
            let count = 0;
            Object.values(bodyMapHistory).forEach((day) => {
              if (day[muscle.id]) {
                total += day[muscle.id];
                count++;
              }
            });
            const avg = count > 0 ? total / count : 1;

            return (
              <div key={muscle.id} className="flex items-center justify-between">
                <span className="text-sm text-gray-400">{muscle.name}</span>
                <div className="flex items-center gap-2">
                  <div
                    className="w-16 h-2 rounded-full"
                    style={{
                      background: `linear-gradient(to right, ${getMuscleStatusColor(Math.round(avg))} ${((avg / 5) * 100)}%, #222222 ${((avg / 5) * 100)}%)`,
                    }}
                  />
                  <span className="text-xs text-gray-500 w-8">{avg.toFixed(1)}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div className="bg-[#111111] rounded-xl p-4">
        <h3 className="font-medium text-white mb-3">Body Composition</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-2xl font-bold text-white">72.5 kg</p>
            <p className="text-xs text-gray-500">Current Weight</p>
          </div>
          <div>
            <p className="text-2xl font-bold text-[#D4FF00]">-0.5 kg</p>
            <p className="text-xs text-gray-500">From Start</p>
          </div>
        </div>
      </div>
    </div>
  );
}
