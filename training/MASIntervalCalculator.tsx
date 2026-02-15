'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Calculator,
  Timer,
  Zap,
  Activity,
  TrendingUp,
  ChevronDown,
  ChevronUp,
  Play,
  Info,
  Target,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Pintus MAS Training Protocols
const PROTOCOLS = {
  '30-30': {
    name: '30-30 Intermittent',
    description: '30s at 100% MAS, 30s at 50% MAS',
    workPercent: 100,
    recoveryPercent: 50,
    rounds: 10,
    totalDuration: 10, // minutes
    useCase: 'VO2max development, aerobic power',
    pintusQuote: 'Pintus uses this to push players to their anaerobic threshold',
  },
  '15-15': {
    name: '15-15 Intermittent',
    description: '15s at 110% MAS, 15s at 50% MAS',
    workPercent: 110,
    recoveryPercent: 50,
    rounds: 20,
    totalDuration: 10, // minutes
    useCase: 'Maximal aerobic power, lactate tolerance',
    pintusQuote: 'Higher intensity variant for advanced conditioning',
  },
  '1000m': {
    name: '1000m Intervals',
    description: 'Chelsea/Pintus classic - 7x1000m under 4min',
    workPercent: 95,
    recoveryPercent: 0,
    rounds: 7,
    restMinutes: 3,
    totalDuration: 28, // estimated
    useCase: 'Mitochondrial density, sustained aerobic power',
    pintusQuote: 'Chelsea players completed 1000m in under 4 minutes, 3 min rest, 7 reps',
  },
};

// Training zones based on MAS percentages
const TRAINING_ZONES = [
  { percent: 50, name: 'Recovery', hr: '60-70% max', useCase: 'Active recovery, warm-up', color: '#22c55e' },
  { percent: 60, name: 'Aerobic Base', hr: '70-80% max', useCase: 'Long steady runs', color: '#84cc16' },
  { percent: 70, name: 'Aerobic Development', hr: '75-85% max', useCase: 'Tempo runs, base building', color: '#eab308' },
  { percent: 80, name: 'Threshold', hr: '85-90% max', useCase: 'Lactate threshold training', color: '#f97316' },
  { percent: 90, name: 'VO2max', hr: '90-95% max', useCase: 'Maximum aerobic effort', color: '#ef4444' },
  { percent: 100, name: 'MAS', hr: '95-100% max', useCase: 'Max aerobic speed', color: '#dc2626' },
  { percent: 110, name: 'Supramaximal', hr: '100%+ max', useCase: 'Anaerobic capacity', color: '#b91c1c' },
];

interface MASIntervalCalculatorProps {
  mas?: number | null;
  onMASUpdate?: (mas: number) => void;
}

export default function MASIntervalCalculator({ mas: propMas, onMASUpdate }: MASIntervalCalculatorProps) {
  const [mas, setMas] = useState<number>(propMas || 17.1);
  const [selectedProtocol, setSelectedProtocol] = useState<keyof typeof PROTOCOLS>('30-30');
  const [showZones, setShowZones] = useState(false);
  const [timerRunning, setTimerRunning] = useState(false);
  const [currentRound, setCurrentRound] = useState(1);
  const [phase, setPhase] = useState<'work' | 'recovery'>('work');
  const [timeLeft, setTimeLeft] = useState(30);

  // Load saved MAS
  useEffect(() => {
    const savedMAS = localStorage.getItem('laucha_mas');
    if (savedMAS && !propMas) {
      setMas(parseFloat(savedMAS));
    }
  }, [propMas]);

  // Timer logic for protocols
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timerRunning) {
      const protocol = PROTOCOLS[selectedProtocol];
      const workTime = selectedProtocol === '15-15' ? 15 : selectedProtocol === '30-30' ? 30 : 0;
      const recoveryTime = workTime;
      
      interval = setInterval(() => {
        setTimeLeft((prev) => {
          if (prev <= 1) {
            if (phase === 'work') {
              setPhase('recovery');
              return recoveryTime;
            } else {
              if (currentRound < protocol.rounds) {
                setCurrentRound((r) => r + 1);
                setPhase('work');
                return workTime;
              } else {
                setTimerRunning(false);
                return 0;
              }
            }
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [timerRunning, phase, currentRound, selectedProtocol]);

  // Calculate distances based on MAS
  const masMps = mas / 3.6; // Convert km/h to m/s
  
  // Distance calculations for each protocol
  const getProtocolDistances = (protocol: keyof typeof PROTOCOLS) => {
    const p = PROTOCOLS[protocol];
    
    if (protocol === '30-30') {
      const workDist = Math.round(masMps * 30 * (p.workPercent / 100));
      const recoveryDist = Math.round(masMps * 30 * (p.recoveryPercent / 100));
      const totalDist = (workDist + recoveryDist) * p.rounds;
      return { workDist, recoveryDist, totalDist };
    }
    
    if (protocol === '15-15') {
      const workDist = Math.round(masMps * 15 * (p.workPercent / 100));
      const recoveryDist = Math.round(masMps * 15 * (p.recoveryPercent / 100));
      const totalDist = (workDist + recoveryDist) * p.rounds;
      return { workDist, recoveryDist, totalDist };
    }
    
    if (protocol === '1000m') {
      const timePerKm = (1000 / masMps) * (100 / p.workPercent);
      const targetTime = timePerKm < 240 ? 'Under 4:00' : `${Math.floor(timePerKm / 60)}:${Math.floor(timePerKm % 60).toString().padStart(2, '0')}`;
      const totalDist = 7000;
      return { workDist: 1000, recoveryDist: 0, totalDist, targetTime };
    }
    
    return { workDist: 0, recoveryDist: 0, totalDist: 0 };
  };

  const distances = getProtocolDistances(selectedProtocol);
  const protocol = PROTOCOLS[selectedProtocol];

  // Format time display
  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return mins > 0 ? `${mins}:${secs.toString().padStart(2, '0')}` : `${secs}s`;
  };

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Calculator className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">MAS Interval Calculator</div>
            <div className="text-xs text-gray-400">Pintus protocol distances</div>
          </div>
        </div>
      </div>

      {/* MAS Input */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-gray-400 mb-1">Your MAS (km/h)</div>
            <div className="flex items-center gap-2">
              <input
                type="number"
                value={mas}
                onChange={(e) => {
                  const val = parseFloat(e.target.value);
                  setMas(val);
                  localStorage.setItem('laucha_mas', val.toString());
                  onMASUpdate?.(val);
                }}
                step="0.1"
                min="10"
                max="25"
                className="w-24 bg-[#1A1A1A] rounded-xl px-3 py-2 text-2xl font-bold text-white text-center focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
              />
              <span className="text-gray-400">km/h</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-xs text-gray-400">MAS in m/s</div>
            <div className="text-2xl font-bold text-[#D4FF00]">{masMps.toFixed(2)}</div>
          </div>
        </div>
        
        {mas >= 17.1 && (
          <div className="mt-2 text-xs text-green-400">
            ✓ Elite level MAS (≥17.1 km/h)
          </div>
        )}
      </div>

      {/* Protocol Selector */}
      <div className="p-4 border-b border-[#222222]">
        <div className="text-xs text-gray-400 mb-3">Select Protocol</div>
        <div className="grid grid-cols-3 gap-2">
          {Object.entries(PROTOCOLS).map(([key, p]) => (
            <button
              key={key}
              onClick={() => setSelectedProtocol(key as keyof typeof PROTOCOLS)}
              className={cn(
                'p-3 rounded-xl border text-center transition-all',
                selectedProtocol === key
                  ? 'border-[#D4FF00] bg-[#D4FF00]/10'
                  : 'border-[#222222] bg-[#1A1A1A]'
              )}
            >
              <div className="text-sm font-bold text-white">{p.name}</div>
              <div className="text-[10px] text-gray-400">{p.rounds} rounds</div>
            </button>
          ))}
        </div>
      </div>

      {/* Protocol Details */}
      <div className="p-4 border-b border-[#222222]">
        <div className="bg-[#1A1A1A] rounded-xl p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-white">{protocol.name}</h3>
            <span className="text-xs text-[#D4FF00]">{protocol.useCase}</span>
          </div>
          <p className="text-sm text-gray-400 mb-3">{protocol.description}</p>
          
          {/* Distance Calculations */}
          {selectedProtocol !== '1000m' ? (
            <div className="grid grid-cols-3 gap-3 text-center">
              <div className="bg-[#0A0A0A] rounded-lg p-3">
                <div className="text-xs text-gray-500">Work Dist</div>
                <div className="text-xl font-bold text-red-400">{distances.workDist}m</div>
                <div className="text-[10px] text-gray-500">{selectedProtocol === '30-30' ? '30s @ 100%' : '15s @ 110%'}</div>
              </div>
              <div className="bg-[#0A0A0A] rounded-lg p-3">
                <div className="text-xs text-gray-500">Recovery</div>
                <div className="text-xl font-bold text-green-400">{distances.recoveryDist}m</div>
                <div className="text-[10px] text-gray-500">@ 50% MAS</div>
              </div>
              <div className="bg-[#0A0A0A] rounded-lg p-3">
                <div className="text-xs text-gray-500">Total Dist</div>
                <div className="text-xl font-bold text-[#D4FF00]">{distances.totalDist}m</div>
                <div className="text-[10px] text-gray-500">{protocol.rounds} rounds</div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 text-center">
              <div className="bg-[#0A0A0A] rounded-lg p-3">
                <div className="text-xs text-gray-500">Each Rep</div>
                <div className="text-xl font-bold text-red-400">1000m</div>
                <div className="text-[10px] text-gray-500">{(distances as any).targetTime || 'Under 4:00'}</div>
              </div>
              <div className="bg-[#0A0A0A] rounded-lg p-3">
                <div className="text-xs text-gray-500">Rest Between</div>
                <div className="text-xl font-bold text-yellow-400">3 min</div>
                <div className="text-[10px] text-gray-500">7 reps total</div>
              </div>
            </div>
          )}
          
          {/* Pintus Quote */}
          <div className="mt-3 p-2 bg-[#D4FF00]/5 rounded-lg border border-[#D4FF00]/20">
            <div className="flex items-start gap-2">
              <Target className="w-4 h-4 text-[#D4FF00] mt-0.5 flex-shrink-0" />
              <p className="text-xs text-gray-400">{protocol.pintusQuote}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Live Timer (for 30-30 and 15-15) */}
      {(selectedProtocol === '30-30' || selectedProtocol === '15-15') && (
        <div className="p-4 border-b border-[#222222]">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs text-gray-400">Live Interval Timer</span>
            <span className="text-xs text-[#D4FF00]">Round {currentRound}/{protocol.rounds}</span>
          </div>
          
          <div className="flex items-center justify-center gap-4 mb-4">
            <div className={cn(
              'w-24 h-24 rounded-full flex flex-col items-center justify-center border-4',
              phase === 'work' ? 'border-red-500 bg-red-500/20' : 'border-green-500 bg-green-500/20'
            )}>
              <span className="text-2xl font-black text-white">{timeLeft}s</span>
              <span className="text-xs text-gray-400">{phase === 'work' ? 'WORK' : 'REST'}</span>
            </div>
          </div>
          
          <div className="flex gap-3">
            <button
              onClick={() => {
                if (!timerRunning) {
                  setCurrentRound(1);
                  setPhase('work');
                  setTimeLeft(selectedProtocol === '15-15' ? 15 : 30);
                }
                setTimerRunning(!timerRunning);
              }}
              className={cn(
                'flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2',
                timerRunning
                  ? 'bg-[#222222] text-white'
                  : 'bg-[#D4FF00] text-black'
              )}
            >
              {timerRunning ? 'Pause' : 'Start Timer'}
            </button>
            <button
              onClick={() => {
                setTimerRunning(false);
                setCurrentRound(1);
                setPhase('work');
                setTimeLeft(selectedProtocol === '15-15' ? 15 : 30);
              }}
              className="px-4 py-3 rounded-xl bg-[#222222] text-white"
            >
              Reset
            </button>
          </div>
        </div>
      )}

      {/* Training Zones Toggle */}
      <button
        onClick={() => setShowZones(!showZones)}
        className="w-full p-4 flex items-center justify-between border-t border-[#222222]"
      >
        <div className="flex items-center gap-2">
          <Activity className="w-4 h-4 text-[#D4FF00]" />
          <span className="text-sm text-gray-400">Training Zones by MAS</span>
        </div>
        {showZones ? (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {showZones && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          className="border-t border-[#222222] overflow-hidden"
        >
          <div className="p-4 space-y-2">
            {TRAINING_ZONES.map((zone) => {
              const zoneKmh = mas * (zone.percent / 100);
              const zoneMs = masMps * (zone.percent / 100);
              const dist30s = zoneMs * 30;
              
              return (
                <div
                  key={zone.percent}
                  className="bg-[#1A1A1A] rounded-xl p-3 flex items-center justify-between"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: zone.color }}
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-white">{zone.percent}% MAS</span>
                        <span className="text-xs text-gray-400">{zone.name}</span>
                      </div>
                      <div className="text-xs text-gray-500">{zone.useCase}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold" style={{ color: zone.color }}>
                      {zoneKmh.toFixed(1)} km/h
                    </div>
                    <div className="text-xs text-gray-500">{dist30s.toFixed(0)}m / 30s</div>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Quick Reference */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="text-xs text-gray-400 mb-2">Quick Distance Reference (30s work)</div>
        <div className="grid grid-cols-4 gap-2 text-center">
          {[100, 110, 120, 130].map((percent) => {
            const dist = Math.round(masMps * 30 * (percent / 100));
            return (
              <div key={percent} className="bg-[#1A1A1A] rounded-lg p-2">
                <div className="text-sm font-bold text-[#D4FF00]">{dist}m</div>
                <div className="text-[10px] text-gray-500">{percent}% MAS</div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
