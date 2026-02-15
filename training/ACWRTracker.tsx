'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  TrendingUp,
  TrendingDown,
  AlertTriangle,
  CheckCircle,
  Activity,
  Calendar,
  BarChart3
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { acwrSystem, srpeScale } from '@/lib/exercise-coaching';

interface SessionLoad {
  date: string;
  load: number;
  duration: number;
  srpe: number;
}

export default function ACWRTracker() {
  const [sessions, setSessions] = useState<SessionLoad[]>([]);
  const [todayLoad, setTodayLoad] = useState({ duration: 60, srpe: 5 });
  
  useEffect(() => {
    // Load past sessions from localStorage
    const loadedSessions: SessionLoad[] = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('laucha_session_')) {
        try {
          const data = JSON.parse(localStorage.getItem(key) || '{}');
          if (data.loadAU) {
            loadedSessions.push({
              date: data.date,
              load: data.loadAU,
              duration: data.duration,
              srpe: data.sRPE
            });
          }
        } catch (e) {}
      }
    }
    
    // Sort by date
    loadedSessions.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    setSessions(loadedSessions);
  }, []);
  
  // Calculate ACWR
  const calculateACWR = () => {
    if (sessions.length < 7) return null;
    
    // Acute = last 7 days
    const last7Days = sessions.slice(0, 7);
    const acuteLoad = last7Days.reduce((sum, s) => sum + s.load, 0);
    
    // Chronic = 28-day average (need at least 14 days)
    if (sessions.length < 14) return { acuteLoad, chronicLoad: null, ratio: null };
    
    const last28Days = sessions.slice(0, 28);
    const total28Days = last28Days.reduce((sum, s) => sum + s.load, 0);
    const chronicLoad = total28Days / 4; // Average weekly load
    
    const ratio = chronicLoad > 0 ? acuteLoad / chronicLoad : null;
    
    return { acuteLoad, chronicLoad, ratio };
  };
  
  const acwr = calculateACWR();
  
  // Get zone status
  const getZoneStatus = (ratio: number | null) => {
    if (!ratio) return acwrSystem.zones.safe;
    if (ratio < 0.8) return acwrSystem.zones.undertrained;
    if (ratio <= 1.3) return acwrSystem.zones.safe;
    if (ratio <= 1.5) return acwrSystem.zones.caution;
    return acwrSystem.zones.danger;
  };
  
  const zone = getZoneStatus(acwr?.ratio ?? null);
  
  // Calculate today's potential load
  const todayPotentialLoad = todayLoad.duration * todayLoad.srpe;
  
  return (
    <div className="space-y-6">
      {/* ACWR Display */}
      <div className="bg-[#111111] rounded-xl p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-[#D4FF00]" />
            ACWR Status
          </h3>
          <span className={cn(
            "px-3 py-1 rounded-full text-sm font-bold",
            zone.status === 'OPTIMAL' && "bg-green-500/20 text-green-400",
            zone.status === 'CAUTION' && "bg-yellow-500/20 text-yellow-400",
            zone.status === 'DANGER' && "bg-red-500/20 text-red-400",
            zone.status === 'UNDERTRAINED' && "bg-blue-500/20 text-blue-400"
          )}>
            {zone.status}
          </span>
        </div>
        
        {acwr?.ratio ? (
          <>
            {/* Ratio Display */}
            <div className="text-center mb-6">
              <p className="text-5xl font-bold text-white mb-2">{acwr.ratio.toFixed(2)}</p>
              <p className="text-sm text-gray-500">Acute:Chronic Workload Ratio</p>
            </div>
            
            {/* Zone Bar */}
            <div className="relative h-4 bg-gradient-to-r from-blue-500 via-green-500 via-yellow-500 to-red-500 rounded-full mb-6">
              <div 
                className="absolute w-4 h-6 bg-white rounded-full shadow-lg -top-1 transition-all"
                style={{ left: `${Math.min(Math.max((acwr.ratio / 2) * 100, 0), 100)}%`, transform: 'translateX(-50%)' }}
              />
            </div>
            
            {/* Load Breakdown */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#0A0A0A] rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Acute Load (7 days)</p>
                <p className="text-2xl font-bold text-white">{acwr.acuteLoad}</p>
                <p className="text-xs text-gray-600">AU</p>
              </div>
              <div className="bg-[#0A0A0A] rounded-lg p-4">
                <p className="text-xs text-gray-500 mb-1">Chronic Load (avg/week)</p>
                <p className="text-2xl font-bold text-white">{acwr.chronicLoad?.toFixed(0) || '--'}</p>
                <p className="text-xs text-gray-600">AU</p>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-6">
            <AlertTriangle className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
            <p className="text-gray-400 mb-2">Not enough data</p>
            <p className="text-sm text-gray-600">
              Log at least 14 training sessions to calculate ACWR
            </p>
            <p className="text-xs text-gray-500 mt-2">
              Current sessions: {sessions.length}/14
            </p>
          </div>
        )}
        
        {/* Zone Advice */}
        <div className={cn(
          "mt-4 p-4 rounded-lg",
          zone.status === 'OPTIMAL' && "bg-green-500/10 border border-green-500/30",
          zone.status === 'CAUTION' && "bg-yellow-500/10 border border-yellow-500/30",
          zone.status === 'DANGER' && "bg-red-500/10 border border-red-500/30",
          zone.status === 'UNDERTRAINED' && "bg-blue-500/10 border border-blue-500/30"
        )}>
          <p className="text-sm text-gray-300">{zone.advice}</p>
        </div>
      </div>
      
      {/* Today's Load Calculator */}
      <div className="bg-[#111111] rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Calendar className="w-5 h-5 text-[#D4FF00]" />
          Today's Load Calculator
        </h3>
        
        <div className="space-y-4">
          {/* Duration */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Planned Duration: {todayLoad.duration} min
            </label>
            <input
              type="range"
              min="15"
              max="180"
              step="5"
              value={todayLoad.duration}
              onChange={(e) => setTodayLoad({ ...todayLoad, duration: parseInt(e.target.value) })}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-600">
              <span>15 min</span>
              <span>180 min</span>
            </div>
          </div>
          
          {/* sRPE */}
          <div>
            <label className="block text-sm text-gray-400 mb-2">
              Expected Intensity (sRPE): {todayLoad.srpe}
            </label>
            <div className="grid grid-cols-10 gap-1">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((val) => (
                <button
                  key={val}
                  onClick={() => setTodayLoad({ ...todayLoad, srpe: val })}
                  className={cn(
                    "py-2 rounded text-sm font-medium transition-all",
                    todayLoad.srpe === val
                      ? "bg-[#D4FF00] text-black"
                      : "bg-[#1A1A1A] text-gray-500"
                  )}
                >
                  {val}
                </button>
              ))}
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {srpeScale.find(s => s.value === todayLoad.srpe)?.descriptor} - 
              {srpeScale.find(s => s.value === todayLoad.srpe)?.description}
            </p>
          </div>
          
          {/* Calculated Load */}
          <div className="bg-[#D4FF00]/10 rounded-lg p-4 border border-[#D4FF00]/30">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-gray-500">Projected Session Load</p>
                <p className="text-3xl font-bold text-[#D4FF00]">{todayPotentialLoad} AU</p>
              </div>
              <BarChart3 className="w-8 h-8 text-[#D4FF00]" />
            </div>
            <p className="text-xs text-gray-500 mt-2">
              {todayLoad.duration} min × sRPE {todayLoad.srpe} = {todayPotentialLoad} AU
            </p>
          </div>
        </div>
      </div>
      
      {/* sRPE Reference */}
      <div className="bg-[#111111] rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">sRPE Scale Reference</h3>
        <div className="space-y-2 max-h-64 overflow-y-auto">
          {srpeScale.map((level) => (
            <div key={level.value} className="flex items-center gap-3 py-2 border-b border-[#222222] last:border-0">
              <span className={cn(
                "w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold",
                level.value <= 3 ? "bg-green-500/20 text-green-400" :
                level.value <= 6 ? "bg-yellow-500/20 text-yellow-400" :
                "bg-red-500/20 text-red-400"
              )}>
                {level.value}
              </span>
              <div className="flex-1">
                <p className="text-sm font-medium text-white">{level.descriptor}</p>
                <p className="text-xs text-gray-500">{level.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
      {/* Weekly Targets */}
      <div className="bg-[#111111] rounded-xl p-6">
        <h3 className="text-lg font-bold text-white mb-4">Weekly Load Targets</h3>
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-[#0A0A0A] rounded-lg p-3">
            <p className="text-xs text-gray-500">Base Week</p>
            <p className="text-lg font-bold text-white">1200-1500 AU</p>
          </div>
          <div className="bg-[#0A0A0A] rounded-lg p-3">
            <p className="text-xs text-gray-500">Build Week</p>
            <p className="text-lg font-bold text-yellow-400">1500-1800 AU</p>
          </div>
          <div className="bg-[#0A0A0A] rounded-lg p-3">
            <p className="text-xs text-gray-500">Peak Week</p>
            <p className="text-lg font-bold text-red-400">1800-2200 AU</p>
          </div>
          <div className="bg-[#0A0A0A] rounded-lg p-3">
            <p className="text-xs text-gray-500">Recovery Week</p>
            <p className="text-lg font-bold text-blue-400">800-1000 AU</p>
          </div>
        </div>
      </div>
    </div>
  );
}
