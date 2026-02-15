'use client';

import { useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  AlertTriangle,
  CheckCircle,
  Activity,
  BarChart3,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface WeeklyLoadDashboardProps {
  onLoadUpdate?: (load: number) => void;
}

interface LoadData {
  date: string;
  loadAU: number;
  sRPE: number;
  duration: number;
  sessionType: string;
}

// ACWR zones from Pintus methodology
const ACWR_ZONES = {
  undertrained: { min: 0, max: 0.8, label: 'Undertrained', color: '#3b82f6', advice: 'Increase load gradually' },
  safe: { min: 0.8, max: 1.3, label: 'Optimal', color: '#22c55e', advice: 'Maintain current load' },
  caution: { min: 1.3, max: 1.5, label: 'Caution', color: '#f59e0b', advice: 'Monitor closely, consider reducing' },
  danger: { min: 1.5, max: 3, label: 'Danger', color: '#ef4444', advice: 'Reduce load immediately' },
};

// CDM weekly targets from Pintus
const CDM_TARGETS = {
  weeklyLoad: { min: 800, max: 1200, optimal: 1000 }, // AU (arbitrary units)
  sessionsPerWeek: { min: 4, max: 6, optimal: 5 },
  highIntensitySessions: 2,
};

// Helper function to load data from localStorage
function loadWeeklyData(): {
  weeklyLoads: LoadData[];
  acuteLoad: number;
  chronicLoad: number;
  acwr: number;
  fourWeekLoads: number[];
} {
  if (typeof window === 'undefined') {
    return {
      weeklyLoads: [],
      acuteLoad: 0,
      chronicLoad: 0,
      acwr: 1.0,
      fourWeekLoads: [0, 0, 0, 0],
    };
  }

  const today = new Date();
  const last28Days: LoadData[] = [];
  
  // Get last 28 days of data
  for (let i = 27; i >= 0; i--) {
    const date = new Date(today);
    date.setDate(date.getDate() - i);
    const dateStr = date.toDateString();
    
    const saved = localStorage.getItem(`laucha_session_${dateStr}`);
    if (saved) {
      const data = JSON.parse(saved);
      last28Days.push({
        date: dateStr,
        loadAU: data.loadAU || 0,
        sRPE: data.sRPE || 5,
        duration: data.duration || 60,
        sessionType: data.sessionType || 'training',
      });
    } else {
      last28Days.push({
        date: dateStr,
        loadAU: 0,
        sRPE: 0,
        duration: 0,
        sessionType: 'rest',
      });
    }
  }

  // Get last 7 days (acute)
  const last7Days = last28Days.slice(-7);

  // Calculate acute load (7-day sum)
  const acute = last7Days.reduce((sum, d) => sum + d.loadAU, 0);

  // Calculate chronic load (28-day average × 7)
  const chronicAvg = last28Days.reduce((sum, d) => sum + d.loadAU, 0) / 28;
  const chronic = chronicAvg * 7;

  // Calculate ACWR
  const acwr = chronic > 0 ? acute / chronic : 1.0;

  // Four week breakdown
  const weeks = [
    last28Days.slice(0, 7).reduce((s, d) => s + d.loadAU, 0),
    last28Days.slice(7, 14).reduce((s, d) => s + d.loadAU, 0),
    last28Days.slice(14, 21).reduce((s, d) => s + d.loadAU, 0),
    last28Days.slice(21, 28).reduce((s, d) => s + d.loadAU, 0),
  ];

  return {
    weeklyLoads: last7Days,
    acuteLoad: acute,
    chronicLoad: chronic,
    acwr,
    fourWeekLoads: weeks,
  };
}

export default function WeeklyLoadDashboard({ onLoadUpdate }: WeeklyLoadDashboardProps) {
  // Calculate all values using useMemo
  const data = useMemo(() => loadWeeklyData(), []);

  const { weeklyLoads, acuteLoad, chronicLoad, acwr, fourWeekLoads } = data;

  // Determine ACWR zone
  const getACWRZone = () => {
    if (acwr < 0.8) return ACWR_ZONES.undertrained;
    if (acwr <= 1.3) return ACWR_ZONES.safe;
    if (acwr <= 1.5) return ACWR_ZONES.caution;
    return ACWR_ZONES.danger;
  };

  const zone = getACWRZone();

  // Progress towards weekly target
  const daysTrained = weeklyLoads.filter(d => d.loadAU > 0).length;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
              <BarChart3 className="w-5 h-5 text-[#D4FF00]" />
            </div>
            <div>
              <div className="font-semibold text-white">Weekly Load</div>
              <div className="text-xs text-gray-400">ACWR Monitoring</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-white">{acuteLoad}</div>
            <div className="text-xs text-gray-400">AU this week</div>
          </div>
        </div>
      </div>

      {/* ACWR Gauge */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-2">
          <span className="text-sm text-gray-400">Acute:Chronic Workload Ratio</span>
          <span
            className="text-lg font-bold"
            style={{ color: zone.color }}
          >
            {acwr.toFixed(2)}
          </span>
        </div>

        {/* ACWR Bar */}
        <div className="relative h-8 bg-[#222222] rounded-full overflow-hidden">
          <div className="absolute inset-0 flex">
            <div className="flex-[0.4] bg-blue-500/30" />
            <div className="flex-[0.5] bg-green-500/30" />
            <div className="flex-[0.2] bg-yellow-500/30" />
            <div className="flex-[0.5] bg-red-500/30" />
          </div>
          
          {/* Marker */}
          <motion.div
            className="absolute top-1 bottom-1 w-3 bg-white rounded-full shadow-lg"
            style={{
              left: `${Math.min(100, Math.max(0, acwr / 2.5 * 100))}%`,
              transform: 'translateX(-50%)',
            }}
            animate={{
              left: `${Math.min(100, Math.max(0, acwr / 2.5 * 100))}%`,
            }}
          />
        </div>

        {/* Zone labels */}
        <div className="flex justify-between text-[10px] mt-1">
          <span className="text-blue-400">Undertrained</span>
          <span className="text-green-400">Optimal</span>
          <span className="text-yellow-400">Caution</span>
          <span className="text-red-400">Danger</span>
        </div>

        {/* Zone status */}
        <div
          className="mt-4 p-3 rounded-xl flex items-center gap-3"
          style={{ backgroundColor: `${zone.color}15` }}
        >
          {zone.label === 'Optimal' ? (
            <CheckCircle className="w-5 h-5" style={{ color: zone.color }} />
          ) : (
            <AlertTriangle className="w-5 h-5" style={{ color: zone.color }} />
          )}
          <div>
            <div className="font-semibold text-white">{zone.label} Zone</div>
            <div className="text-sm text-gray-400">{zone.advice}</div>
          </div>
        </div>
      </div>

      {/* 7-Day Load Chart */}
      <div className="p-4 border-b border-[#222222]">
        <div className="text-xs text-gray-400 mb-3">7-Day Load Distribution</div>
        <div className="flex items-end justify-between gap-2 h-32">
          {weeklyLoads.map((day, i) => {
            const height = day.loadAU > 0 ? Math.max(10, (day.loadAU / 300) * 100) : 5;
            const isToday = i === 6;
            
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-2">
                <div className="text-[10px] text-gray-400">
                  {day.loadAU > 0 ? day.loadAU : '-'}
                </div>
                <motion.div
                  className="w-full rounded-t"
                  style={{
                    height: `${height}%`,
                    backgroundColor: isToday ? '#D4FF00' : day.loadAU > 0 ? '#4ade80' : '#333',
                  }}
                  initial={{ height: 0 }}
                  animate={{ height: `${height}%` }}
                  transition={{ delay: i * 0.1 }}
                />
                <div className={cn(
                  'text-[10px]',
                  isToday ? 'text-[#D4FF00] font-bold' : 'text-gray-500'
                )}>
                  {['M', 'T', 'W', 'T', 'F', 'S', 'S'][i]}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Weekly Stats Grid */}
      <div className="grid grid-cols-2 gap-px bg-[#222222]">
        <div className="bg-[#111111] p-4">
          <div className="flex items-center gap-2 mb-2">
            <Activity className="w-4 h-4 text-[#D4FF00]" />
            <span className="text-xs text-gray-400">Sessions</span>
          </div>
          <div className="text-2xl font-bold text-white">{daysTrained}</div>
          <div className="text-xs text-gray-500">of {CDM_TARGETS.sessionsPerWeek.optimal} target</div>
        </div>
        <div className="bg-[#111111] p-4">
          <div className="flex items-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-[#D4FF00]" />
            <span className="text-xs text-gray-400">Avg Intensity</span>
          </div>
          <div className="text-2xl font-bold text-white">
            {weeklyLoads.filter(d => d.sRPE > 0).length > 0
              ? (weeklyLoads.filter(d => d.sRPE > 0).reduce((s, d) => s + d.sRPE, 0) / 
                 weeklyLoads.filter(d => d.sRPE > 0).length).toFixed(1)
              : '-'}
          </div>
          <div className="text-xs text-gray-500">sRPE average</div>
        </div>
      </div>

      {/* 4-Week Trend */}
      <div className="p-4 border-t border-[#222222]">
        <div className="text-xs text-gray-400 mb-3">4-Week Load Trend</div>
        <div className="flex items-end gap-2">
          {fourWeekLoads.map((load, i) => {
            const maxLoad = Math.max(...fourWeekLoads, 1);
            const height = (load / maxLoad) * 100;
            const isCurrentWeek = i === 3;
            
            return (
              <div key={i} className="flex-1 flex flex-col items-center gap-1">
                <div className="text-[10px] text-gray-400">W{i + 1}</div>
                <div
                  className="w-full h-20 rounded flex items-end justify-center"
                  style={{ backgroundColor: '#1A1A1A' }}
                >
                  <motion.div
                    className="w-full rounded-t"
                    style={{
                      height: `${height}%`,
                      backgroundColor: isCurrentWeek ? '#D4FF00' : '#4ade80',
                    }}
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                  />
                </div>
                <div className="text-[10px] text-gray-500">{load} AU</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Load Calculator */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="text-xs text-gray-400 mb-2">Load Formula</div>
        <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
          <span className="text-white font-mono">
            Load (AU) = sRPE × Duration (min)
          </span>
        </div>
        <div className="mt-3 text-xs text-gray-500">
          <span className="text-white">CDM Weekly Target:</span>{' '}
          {CDM_TARGETS.weeklyLoad.min}-{CDM_TARGETS.weeklyLoad.max} AU
          (optimal: {CDM_TARGETS.weeklyLoad.optimal} AU)
        </div>
      </div>

      {/* Pintus Injury Prevention Note */}
      <div className="p-4 bg-[#D4FF00]/5 border-t border-[#D4FF00]/20">
        <div className="flex items-start gap-2">
          <AlertTriangle className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Pintus Injury Prevention:</span>{' '}
            Keep ACWR in the 0.8-1.3 safe zone to minimize injury risk. 
            Spikes above 1.5 increase injury probability by 2-4x.
          </div>
        </div>
      </div>
    </div>
  );
}
