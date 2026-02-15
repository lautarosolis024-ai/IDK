'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Timer,
  Play,
  Pause,
  RotateCcw,
  Target,
  Zap,
  Check,
  Info,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// MAS Protocol from Pintus methodology
const MAS_INFO = {
  definition: 'Maximal Aerobic Speed - the fastest speed you can maintain using aerobic energy',
  testProtocol: '5-minute maximum effort run. Distance covered / 300 seconds = MAS (m/s)',
  eliteStandard: 'Elite players typically have MAS of ~17.1 km/h (4.75 m/s)',
  usage: [
    'Calculate interval distances (30s at 100% MAS = 30 × MAS in meters)',
    'Determine training zones (50%, 75%, 100%, 110% MAS)',
    'Track aerobic capacity improvements over time',
  ],
};

// MAS-based training zones
const MAS_ZONES = [
  { percent: 50, name: 'Recovery', useCase: 'Active recovery, warm-up jog' },
  { percent: 75, name: 'Aerobic Base', useCase: 'Steady-state running' },
  { percent: 100, name: 'MAS', useCase: '30-30 intervals' },
  { percent: 110, name: 'VO2max', useCase: '15-15 intervals' },
];

interface MASTestingCenterProps {
  currentMAS?: number;
  onMASUpdate?: (mas: number) => void;
}

export default function MASTestingCenter({ currentMAS, onMASUpdate }: MASTestingCenterProps) {
  const [mas, setMas] = useState<number | null>(null);
  const [testDistance, setTestDistance] = useState('');
  const [testPhase, setTestPhase] = useState<'setup' | 'running' | 'result'>('setup');
  const [timer, setTimer] = useState(300); // 5 minutes in seconds
  const [isRunning, setIsRunning] = useState(false);
  const [showHistory, setShowHistory] = useState(false);
  const [testHistory, setTestHistory] = useState<{ date: string; mas: number }[]>([]);

  // Load saved data
  useEffect(() => {
    const savedMAS = localStorage.getItem('laucha_mas');
    if (savedMAS) {
      setMas(parseFloat(savedMAS));
    }
    const savedHistory = localStorage.getItem('laucha_mas_history');
    if (savedHistory) {
      setTestHistory(JSON.parse(savedHistory));
    }
  }, []);

  // Timer logic
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isRunning && timer > 0) {
      interval = setInterval(() => {
        setTimer((t) => t - 1);
      }, 1000);
    } else if (timer === 0) {
      setIsRunning(false);
      setTestPhase('result');
    }
    return () => clearInterval(interval);
  }, [isRunning, timer]);

  const handleCalculateMAS = () => {
    const distance = parseFloat(testDistance);
    if (distance > 0) {
      const calculatedMAS = distance / 300; // 5 minutes = 300 seconds
      setMas(calculatedMAS);
      localStorage.setItem('laucha_mas', calculatedMAS.toString());
      
      // Save to history
      const newHistory = [
        ...testHistory,
        { date: new Date().toISOString(), mas: calculatedMAS },
      ].slice(-10); // Keep last 10 tests
      setTestHistory(newHistory);
      localStorage.setItem('laucha_mas_history', JSON.stringify(newHistory));
      
      onMASUpdate?.(calculatedMAS);
      setTestPhase('result');
    }
  };

  const handleStartTest = () => {
    setTestPhase('running');
    setTimer(300);
    setIsRunning(true);
  };

  const handleReset = () => {
    setTestPhase('setup');
    setTestDistance('');
    setTimer(300);
    setIsRunning(false);
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const masKmh = mas ? mas * 3.6 : 0;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Timer className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">MAS Testing Center</div>
            <div className="text-xs text-gray-400">Maximal Aerobic Speed</div>
          </div>
        </div>
      </div>

      {/* Current MAS Display */}
      {mas && (
        <div className="p-4 border-b border-[#222222]" style={{ backgroundColor: 'rgba(212, 255, 0, 0.05)' }}>
          <div className="text-center">
            <div className="text-xs text-gray-400 mb-1">Your Current MAS</div>
            <div className="flex items-center justify-center gap-4">
              <div>
                <div className="text-4xl font-black text-[#D4FF00]">{mas.toFixed(2)}</div>
                <div className="text-xs text-gray-400">m/s</div>
              </div>
              <div className="text-gray-500">=</div>
              <div>
                <div className="text-4xl font-black text-white">{masKmh.toFixed(1)}</div>
                <div className="text-xs text-gray-400">km/h</div>
              </div>
            </div>
            <div className="mt-3 text-sm text-gray-400">
              {mas >= 4.75 ? (
                <span className="text-green-400">✓ Elite level (≥17.1 km/h)</span>
              ) : mas >= 4.2 ? (
                <span className="text-yellow-400">~ Good level (15-17 km/h)</span>
              ) : (
                <span className="text-orange-400">↑ Below elite - room to improve</span>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Test Protocol */}
      {testPhase === 'setup' && (
        <div className="p-4 space-y-4">
          <div className="bg-[#1A1A1A] rounded-xl p-4">
            <div className="flex items-center gap-2 mb-2">
              <Info className="w-4 h-4 text-[#D4FF00]" />
              <span className="font-semibold text-white">5-Minute Test Protocol</span>
            </div>
            <ol className="text-sm text-gray-300 space-y-2">
              <li>1. Warm up properly (10-15 min light jog + dynamic stretches)</li>
              <li>2. Run as FAR AS POSSIBLE in exactly 5 minutes</li>
              <li>3. Record total distance covered (in meters)</li>
              <li>4. MAS = Distance ÷ 300 seconds</li>
            </ol>
          </div>

          <button
            onClick={handleStartTest}
            className="w-full py-4 rounded-xl bg-[#D4FF00] text-black font-bold flex items-center justify-center gap-2"
          >
            <Play className="w-5 h-5" />
            Start 5-Min Timer
          </button>

          <div className="text-center text-xs text-gray-500">or enter distance directly</div>

          <div>
            <label className="text-xs text-gray-400 mb-1 block">
              Distance covered in 5 min (meters)
            </label>
            <input
              type="number"
              value={testDistance}
              onChange={(e) => setTestDistance(e.target.value)}
              placeholder="e.g., 1425"
              className="w-full bg-[#1A1A1A] rounded-xl px-4 py-3 text-white text-center text-2xl font-bold focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
            />
          </div>

          <button
            onClick={handleCalculateMAS}
            disabled={!testDistance}
            className="w-full py-3 rounded-xl bg-[#222222] text-white font-semibold disabled:opacity-50"
          >
            Calculate MAS
          </button>
        </div>
      )}

      {/* Running Timer */}
      {testPhase === 'running' && (
        <div className="p-6 flex flex-col items-center justify-center">
          <div className="text-sm text-gray-400 mb-4">Run as far as possible!</div>
          
          <div className="relative w-48 h-48 mb-6">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#222222"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="96"
                cy="96"
                r="88"
                stroke="#D4FF00"
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={553}
                strokeDashoffset={553 - (timer / 300) * 553}
                className="transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-5xl font-black text-white">{formatTime(timer)}</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => setIsRunning(!isRunning)}
              className="px-6 py-3 rounded-xl bg-[#D4FF00] text-black font-bold flex items-center gap-2"
            >
              {isRunning ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
              {isRunning ? 'Pause' : 'Resume'}
            </button>
            <button
              onClick={handleReset}
              className="px-6 py-3 rounded-xl bg-[#222222] text-white font-semibold"
            >
              Cancel
            </button>
          </div>

          {timer === 0 && (
            <button
              onClick={() => setTestPhase('result')}
              className="mt-6 px-8 py-4 rounded-xl bg-[#D4FF00] text-black font-bold text-lg"
            >
              Enter Distance →
            </button>
          )}
        </div>
      )}

      {/* Result Entry */}
      {testPhase === 'result' && !mas && (
        <div className="p-4 space-y-4">
          <div className="text-center text-sm text-gray-400">Enter your distance</div>
          <input
            type="number"
            value={testDistance}
            onChange={(e) => setTestDistance(e.target.value)}
            placeholder="Distance in meters"
            className="w-full bg-[#1A1A1A] rounded-xl px-4 py-3 text-white text-center text-2xl font-bold focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
          />
          <button
            onClick={handleCalculateMAS}
            disabled={!testDistance}
            className="w-full py-3 rounded-xl bg-[#D4FF00] text-black font-bold disabled:opacity-50"
          >
            Calculate MAS
          </button>
        </div>
      )}

      {/* MAS Training Zones */}
      {mas && (
        <div className="p-4 border-t border-[#222222]">
          <div className="text-xs text-gray-400 mb-3">Your Training Zones</div>
          <div className="space-y-2">
            {MAS_ZONES.map((zone) => {
              const zoneSpeed = mas * (zone.percent / 100);
              const zoneKmh = zoneSpeed * 3.6;
              const distance30s = zoneSpeed * 30;

              return (
                <div
                  key={zone.percent}
                  className="bg-[#1A1A1A] rounded-xl p-3 flex items-center justify-between"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white">{zone.percent}% MAS</span>
                      <span className="text-xs text-gray-400">{zone.name}</span>
                    </div>
                    <div className="text-xs text-gray-500 mt-1">{zone.useCase}</div>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-bold text-[#D4FF00]">{zoneKmh.toFixed(1)} km/h</div>
                    <div className="text-xs text-gray-500">{distance30s.toFixed(0)}m / 30s</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Test History */}
      {testHistory.length > 1 && (
        <div className="border-t border-[#222222]">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="w-full p-4 flex items-center justify-between"
          >
            <span className="text-sm text-gray-400">Test History ({testHistory.length})</span>
            <ChevronRight
              className={cn(
                'w-4 h-4 text-gray-400 transition-transform',
                showHistory && 'rotate-90'
              )}
            />
          </button>
          {showHistory && (
            <div className="px-4 pb-4 space-y-2">
              {testHistory.slice().reverse().map((test, i) => (
                <div
                  key={i}
                  className="bg-[#1A1A1A] rounded-lg p-3 flex items-center justify-between"
                >
                  <div>
                    <div className="text-sm text-white">{(test.mas * 3.6).toFixed(1)} km/h</div>
                    <div className="text-xs text-gray-500">
                      {new Date(test.date).toLocaleDateString()}
                    </div>
                  </div>
                  {i === 0 && (
                    <span className="text-xs bg-[#D4FF00]/20 text-[#D4FF00] px-2 py-1 rounded">
                      Latest
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Pintus Info */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Target className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Pintus on MAS:</span>{' '}
            "MAS is critical for the CDM role. Use it to calculate all interval distances. 
            Test every 4-6 weeks during pre-season."
          </div>
        </div>
      </div>
    </div>
  );
}
