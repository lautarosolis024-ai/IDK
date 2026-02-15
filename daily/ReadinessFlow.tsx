'use client';

import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ChevronRight,
  ChevronLeft,
  MapPin,
  Dumbbell,
  Sun,
  Cloud,
  Building,
  Home,
  Target,
  AlertCircle,
  CheckCircle,
  Zap,
  Battery,
  Brain,
  TrendingUp,
  TrendingDown,
  Minus,
  Calendar,
  Clock,
  Flame,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ReadinessFlowProps {
  morningData: {
    sleepHours: number;
    sleepQuality: number;
    bodyweight: number;
    urineColor: number;
    fatigueLevel: number;
    sorenessLevel: number;
    stressLevel: number;
    moodLevel: number;
    mentalIntent: number;
    selfBelief: number;
    resilience: number;
    bodyController: number;
  };
  onComplete: (sessionData: any) => void;
  onClose: () => void;
}

type Step = 'readiness' | 'location' | 'session';

// User's specific training locations
const trainingLocations = [
  {
    id: 'palermo',
    name: 'Palermo',
    icon: Building,
    description: 'Indoor space with all equipment + small outdoor balcony',
    equipment: ['Full gym equipment', 'Barbells', 'Dumbbells', 'Machines', 'Outdoor space'],
    capabilities: ['Strength training', 'Plyometrics', 'Conditioning', 'Mobility'],
    color: '#3B82F6',
  },
  {
    id: 'nunez',
    name: 'Nunez',
    icon: Target,
    description: 'BEST - Full equipment inside + outside + football pitch',
    equipment: ['Full gym equipment', 'Outdoor turf', 'Football pitch', 'All conditioning tools'],
    capabilities: ['Full Pintus protocols', 'Technical drills', 'SSGs', 'Match simulation', 'Full conditioning'],
    color: '#D4FF00',
    isBest: true,
  },
  {
    id: 'viamonte',
    name: 'Viamonte',
    icon: Building,
    description: 'Indoor space with full equipment',
    equipment: ['Full gym equipment', 'Barbells', 'Dumbbells', 'Machines'],
    capabilities: ['Strength training', 'Plyometrics', 'Conditioning', 'Mobility'],
    color: '#8B5CF6',
  },
  {
    id: 'nogym',
    name: 'No Gym',
    icon: Sun,
    description: 'Outdoor only - parks, streets, fields',
    equipment: ['Bodyweight only', 'Running', 'Parks'],
    capabilities: ['Running', 'Bodyweight', 'Sprints', 'Mobility', 'Recovery'],
    color: '#6B7280',
  },
];

export default function ReadinessFlow({ morningData, onComplete, onClose }: ReadinessFlowProps) {
  const [step, setStep] = useState<Step>('readiness');
  const [selectedLocation, setSelectedLocation] = useState<string | null>(null);
  const [generatedSession, setGeneratedSession] = useState<any>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Load ALL saved data
  const [savedData, setSavedData] = useState<{
    mas: number | null;
    matchDay: string | null;
    gameFace: any;
    weeklyPlan: any;
    pastSessions: any[];
    journals: any[];
    morningCheckIns: any[];
    eveningRoutines: any[];
    matchDays: any[];
  }>({
    mas: null,
    matchDay: null,
    gameFace: null,
    weeklyPlan: null,
    pastSessions: [],
    journals: [],
    morningCheckIns: [],
    eveningRoutines: [],
    matchDays: [],
  });

  useEffect(() => {
    // Load ALL relevant saved data from localStorage
    const mas = localStorage.getItem('laucha_mas');
    const weeklyPlan = localStorage.getItem('laucha_weekly_plan');
    const gameFace = localStorage.getItem('laucha_gameface');
    const pastSessions = localStorage.getItem('laucha_training_sessions');
    const journals = localStorage.getItem('laucha_journals');
    const morningCheckIns = localStorage.getItem('laucha_morning_checkins');
    const eveningRoutines = localStorage.getItem('laucha_evening_routines');
    const matchDays = localStorage.getItem('laucha_match_days');
    
    setSavedData({
      mas: mas ? parseFloat(mas) : null,
      matchDay: weeklyPlan ? JSON.parse(weeklyPlan).matchDay : null,
      gameFace: gameFace ? JSON.parse(gameFace) : null,
      weeklyPlan: weeklyPlan ? JSON.parse(weeklyPlan) : null,
      pastSessions: pastSessions ? JSON.parse(pastSessions) : [],
      journals: journals ? JSON.parse(journals) : [],
      morningCheckIns: morningCheckIns ? JSON.parse(morningCheckIns) : [],
      eveningRoutines: eveningRoutines ? JSON.parse(eveningRoutines) : [],
      matchDays: matchDays ? JSON.parse(matchDays) : [],
    });
  }, []);

  // Calculate readiness scores
  const scores = useMemo(() => {
    const totalWellness = morningData.fatigueLevel + morningData.sorenessLevel + 
                         morningData.stressLevel + morningData.moodLevel;
    const totalMental = morningData.mentalIntent + morningData.selfBelief + 
                       morningData.resilience + morningData.bodyController;
    const totalScore = totalWellness + totalMental;

    // Pintus thresholds: <15 wellness is concerning, >16 is good
    const readinessLevel = totalScore >= 32 ? 'high' : totalScore >= 24 ? 'moderate' : 'low';
    
    return {
      wellness: totalWellness,
      mental: totalMental,
      total: totalScore,
      readinessLevel,
    };
  }, [morningData]);

  // Calculate MD-X day
  const mdxDay = useMemo(() => {
    if (!savedData.matchDay) return null;
    const today = new Date();
    const match = new Date(savedData.matchDay);
    const diff = Math.ceil((match.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff === 0) return 'MD';
    if (diff > 0) return `MD-${diff}`;
    return `MD+${Math.abs(diff)}`;
  }, [savedData.matchDay]);

  // Generate analysis based on Pintus/Abrahams data
  const analysis = useMemo(() => {
    const insights: string[] = [];
    const concerns: string[] = [];
    const positives: string[] = [];

    // Sleep analysis (Pintus: 8-10 hours optimal)
    if (morningData.sleepHours < 7) {
      concerns.push(`Sleep was ${morningData.sleepHours}h - below Pintus optimal (8-10h). CNS may not be fully recovered.`);
    } else if (morningData.sleepHours >= 8) {
      positives.push(`Excellent sleep duration (${morningData.sleepHours}h) - optimal for recovery.`);
    }

    // Sleep quality
    if (morningData.sleepQuality <= 2) {
      concerns.push('Poor sleep quality reported. Monitor energy during session.');
    }

    // Hydration (Collins: urine color 1-2 = well hydrated)
    if (morningData.urineColor >= 5) {
      concerns.push('Dehydration detected. Priority: Drink 500ml water before training.');
    } else if (morningData.urineColor <= 2) {
      positives.push('Well hydrated - good baseline for training.');
    }

    // Fatigue (Pintus wellness questionnaire)
    if (morningData.fatigueLevel <= 2) {
      concerns.push('High fatigue reported. Consider reducing training volume.');
    }

    // Soreness (Pintus: affects training load decisions)
    if (morningData.sorenessLevel <= 2) {
      concerns.push('Elevated muscle soreness. Add extra warm-up, consider recovery focus.');
    } else if (morningData.sorenessLevel >= 4) {
      positives.push('Low muscle soreness - body is ready for loading.');
    }

    // Stress (Abrahams: affects mental performance)
    if (morningData.stressLevel <= 2) {
      concerns.push('High stress detected. Use breathing exercises before training.');
    }

    // Mental Intent (Abrahams: key for intentional training)
    if (morningData.mentalIntent >= 4) {
      positives.push('High mental intent - ready for "Intentional Training".');
    } else if (morningData.mentalIntent <= 2) {
      concerns.push('Low mental intent. Use mindset statement before session.');
    }

    // Self-belief (Abrahams: confidence indicator)
    if (morningData.selfBelief >= 4) {
      positives.push('Strong self-belief - confidence is high for challenging work.');
    }

    // Body Controller (Abrahams: physical-mental alignment)
    if (morningData.bodyController <= 2) {
      concerns.push('Body feels lethargic. Activation exercises recommended.');
    }

    // Overall readiness interpretation (Pintus thresholds)
    if (scores.total >= 32) {
      insights.push('EXCELLENT READINESS: Full training capacity. Go hard.');
    } else if (scores.total >= 24) {
      insights.push('GOOD READINESS: Proceed with moderate-high intensity. Monitor during session.');
    } else if (scores.total >= 16) {
      insights.push('MODERATE READINESS: Reduce volume by 25-50%. Focus on quality over quantity.');
    } else {
      insights.push('LOW READINESS: Recovery day recommended. Light technical work only.');
    }

    // MD-X specific advice
    if (mdxDay === 'MD-4') {
      if (scores.total >= 28) {
        insights.push('MD-4 PEAK LOAD: You\'re ready for "The Marathon" (180 min) if at Nunez.');
      } else {
        insights.push('MD-4 PEAK LOAD: Reduced readiness - modify to 90-120 min session.');
      }
    } else if (mdxDay === 'MD-2') {
      insights.push('MD-2 SPEED DAY: Focus on neuromuscular reactivity, not volume.');
    } else if (mdxDay === 'MD-1') {
      insights.push('MD-1 PREP: CNS priming only. Brief, sharp, ready for tomorrow.');
    } else if (mdxDay === 'MD') {
      insights.push('MATCH DAY: Game time! Trust your preparation.');
    } else if (mdxDay?.startsWith('MD+')) {
      insights.push('RECOVERY DAY: Focus on metabolic clearing and rest.');
    }

    return { insights, concerns, positives };
  }, [morningData, scores, mdxDay]);

  // Generate session using LLM API
  const generateSession = async (locationId: string) => {
    setIsGenerating(true);
    setGenerationError(null);
    
    try {
      const response = await fetch('/api/generate-session', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          morningData,
          mdxDay,
          location: locationId,
          mas: savedData.mas,
          pastSessions: savedData.pastSessions,
          matchDay: savedData.matchDay,
          journals: savedData.journals,
          gymLocation: locationId,
        }),
      });

      const data = await response.json();
      // Always use the session data if available (even on error)
      if (data.session) {
        const location = trainingLocations.find(l => l.id === locationId);
        setGeneratedSession({
          ...data.session,
          location: location?.name || locationId,
          gymId: locationId,
          generatedBy: data.usedLLM ? 'AI Coach' : 'System (fallback)',
        });
        setStep('session');
      } else {
        // No session at all, use local fallback
        const fallbackSession = generateFallbackSessionData(locationId);
        setGeneratedSession(fallbackSession);
        setStep('session');
      }
    } catch (error) {
      console.error('Session generation error:', error);
      setGenerationError(error instanceof Error ? error.message : 'Failed to generate session');
      // Use local fallback session
      const fallbackSession = generateFallbackSessionData(locationId);
      setGeneratedSession(fallbackSession);
      setStep('session');
    } finally {
      setIsGenerating(false);
    }
  };

  // Fallback session if API fails
  const generateFallbackSessionData = (locationId: string) => {
    const location = trainingLocations.find(l => l.id === locationId);
    const intensity = scores.readinessLevel === 'high' ? 8 : 
                      scores.readinessLevel === 'moderate' ? 6 : 4;

    return {
      sessionName: `${mdxDay || 'Standard'} Training Session`,
      sessionType: mdxDay || 'standard',
      duration: mdxDay === 'MD-4' ? 120 : 60,
      intensity,
      mdxDay,
      location: location?.name || locationId,
      gymId: locationId,
      exercises: [
        {
          id: 'w1',
          name: 'Dynamic Warm-up',
          category: 'warmup',
          why: 'Prepares body for training, activates nervous system',
          how: 'Leg swings, hip circles, lunges, glute bridges',
          sets: 1,
          reps: '10 min',
          restSec: 0,
          cdmRelevance: 'HIGH',
          formCues: ['Progressive intensity', 'Focus on hip mobility'],
          commonMistakes: ['Rushing through', 'Skipping hip activation'],
        },
        {
          id: 'm1',
          name: 'Trap Bar Deadlift',
          category: 'main',
          why: 'Builds total body power for explosive first steps',
          how: 'Step inside hex frame, grip handles, push floor away',
          sets: 4,
          reps: '6-8',
          restSec: 120,
          cdmRelevance: 'MAXIMUM',
          formCues: ['Chest up', 'Push floor away', 'Arms stay straight'],
          commonMistakes: ['Rounding back', 'Pulling with arms'],
        },
        {
          id: 'm2',
          name: 'Bulgarian Split Squat',
          category: 'main',
          why: 'Single-leg power for sprinting, corrects imbalances',
          how: 'Rear foot elevated, front foot forward, drop straight down',
          sets: 3,
          reps: '8 each leg',
          restSec: 90,
          cdmRelevance: 'MAXIMUM',
          formCues: ['Knee tracks over toes', 'Drive through front heel'],
          commonMistakes: ['Knee caving inward', 'Leaning forward'],
        },
        {
          id: 'c1',
          name: 'Cool-down & Stretch',
          category: 'cooldown',
          why: 'Begin recovery process, reduce muscle tension',
          how: 'Light jog, static stretching for major muscle groups',
          sets: 1,
          reps: '10 min',
          restSec: 0,
          cdmRelevance: 'MEDIUM',
          formCues: ['Hold stretches 30s', 'Breathe deeply'],
          commonMistakes: ['Skipping', 'Rushing'],
        },
      ],
      mentalCues: ['Game Face On', 'Practice on Purpose', 'Embrace the Burn'],
      nutritionNotes: {
        preSession: 'Eat 1-2 hours before, include carbs and protein',
        postSession: 'Protein shake within 30 min, meal within 2 hours',
      },
      adaptations: [],
      motivationalNote: 'Every session counts. You\'re building toward something great.',
      readinessScore: scores.total,
      mas: savedData.mas,
    };
  };

  // Helper functions for session generation
  const generateAdaptedSession = (locationId: string, dayType: string, intensity: string) => {
    const exercises: any[] = [];
    
    // Warm-up (always included - from Pintus protocol)
    exercises.push({ 
      name: 'Warm-up Protocol', 
      duration: '12-15 min', 
      details: 'Tissue quality → Neural fire → Joint mobilization → Core bracing → Reactive primer' 
    });

    if (locationId === 'nunez' || locationId === 'palermo' || locationId === 'viamonte') {
      // Full equipment available at all three gyms
      if (intensity !== 'recovery') {
        exercises.push({ name: 'Trap Bar Deadlift', sets: 4, reps: '6-8', rest: '120s' });
        exercises.push({ name: 'Bulgarian Split Squat', sets: 3, reps: '8 each', rest: '90s' });
        exercises.push({ name: 'Hip Thrust', sets: 4, reps: '10-12', rest: '90s' });
      }
      if (locationId === 'nunez') {
        // Only Nunez has football pitch
        exercises.push({ name: 'SSG 4v4', duration: '20 min', details: '1-touch restrictions' });
        exercises.push({ name: 'Conditioning', duration: '15 min', details: 'Based on MAS' });
      } else {
        // Palermo and Viamonte: indoor conditioning alternatives
        exercises.push({ name: 'Indoor Conditioning', duration: '15 min', details: 'Bike/rower or bodyweight circuits' });
      }
    } else {
      // No gym
      exercises.push({ name: 'Running Intervals', duration: '20 min', details: '30-30 at MAS' });
      exercises.push({ name: 'Bodyweight Strength', sets: 4, reps: '12-15', details: 'Push-ups, squats, lunges, burpees' });
      exercises.push({ name: 'Sprint Work', sets: 6, distance: '30m', rest: '60s' });
    }

    exercises.push({ name: 'Cool-down & Stretch', duration: '10 min' });
    return exercises;
  };

  const generateSpeedSession = (locationId: string, intensity: string) => {
    const exercises: any[] = [
      { name: 'Dynamic Warm-up', duration: '15 min' },
      { name: 'Reactive Agility Drills', sets: 4, reps: '5 each', details: 'From Pintus acceleration drills' },
    ];

    if (locationId === 'nunez' || locationId === 'palermo' || locationId === 'viamonte') {
      exercises.push({ name: '5-20m Sprints', sets: 6, details: 'Explosive start variations' });
      exercises.push({ name: 'Plyometric Box Jumps', sets: 3, reps: 5 });
    } else {
      exercises.push({ name: 'Short Sprints', sets: 8, distance: '10-20m', rest: '90s' });
      exercises.push({ name: 'Bounds', sets: 4, distance: '20m' });
    }

    exercises.push({ name: 'CNS Activation Finisher', duration: '5 min', details: 'Brief, sharp, explosive' });
    return exercises;
  };

  const generateActivationSession = (locationId: string) => {
    return [
      { name: 'Light Ball Work', duration: '15 min', details: 'Technical touches, no fatigue' },
      { name: 'CNS Priming', sets: 3, details: 'Brief high-intensity bursts at 100%' },
      { name: 'Set Pieces', duration: '10 min', details: 'Practice specific scenarios' },
      { name: 'Activation Finisher', duration: '5 min', details: 'Sharp and ready' },
    ];
  };

  const generateRecoverySession = (locationId: string) => {
    return [
      { name: 'Light Jog', duration: '15 min', details: '12 km/h for metabolic clearing' },
      { name: 'Mobility Work', duration: '15 min', details: 'Focus on tight areas' },
      { name: 'Foam Rolling', duration: '10 min' },
      { name: 'Stretching', duration: '10 min', details: 'Static holds' },
    ];
  };

  // Handle location selection
  const handleLocationSelect = async (locationId: string) => {
    setSelectedLocation(locationId);
    await generateSession(locationId);
  };

  // Handle session confirmation
  const handleConfirmSession = () => {
    onComplete({
      ...generatedSession,
      morningData,
      location: selectedLocation,
      startedAt: new Date().toISOString(),
    });
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] flex flex-col">
      {/* Header */}
      <header className="bg-black border-b border-[#222222] flex-shrink-0">
        <div className="flex items-center justify-between px-4 py-4">
          <button 
            onClick={step === 'readiness' ? onClose : () => setStep(step === 'location' ? 'readiness' : 'location')} 
            className="p-3 -ml-2 text-gray-400 active:text-white active:bg-[#1A1A1A] rounded-xl touch-manipulation"
          >
            <ChevronLeft className="w-6 h-6" />
          </button>
          <div className="flex gap-2">
            {(['readiness', 'location', 'session'] as Step[]).map((s, i) => (
              <div
                key={s}
                className={cn(
                  'w-8 h-2 rounded-full transition-all',
                  ['readiness', 'location', 'session'].indexOf(step) >= i ? 'bg-[#D4FF00]' : 'bg-[#222222]'
                )}
              />
            ))}
          </div>
          <div className="w-10" />
        </div>
      </header>

      {/* Content */}
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <AnimatePresence mode="wait">
          {step === 'readiness' && (
            <motion.div
              key="readiness"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              {/* Readiness Score */}
              <div className="text-center">
                <div className={cn(
                  "w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-4",
                  scores.readinessLevel === 'high' ? 'bg-green-500/20' :
                  scores.readinessLevel === 'moderate' ? 'bg-yellow-500/20' : 'bg-red-500/20'
                )}>
                  <div className="text-center">
                    <p className={cn(
                      "text-3xl font-bold",
                      scores.readinessLevel === 'high' ? 'text-green-500' :
                      scores.readinessLevel === 'moderate' ? 'text-yellow-500' : 'text-red-500'
                    )}>{scores.total}</p>
                    <p className="text-xs text-gray-500">/40</p>
                  </div>
                </div>
                <h2 className="text-xl font-bold text-white">Today's Readiness</h2>
                <p className={cn(
                  "text-sm font-medium mt-1",
                  scores.readinessLevel === 'high' ? 'text-green-400' :
                  scores.readinessLevel === 'moderate' ? 'text-yellow-400' : 'text-red-400'
                )}>
                  {scores.readinessLevel === 'high' ? 'Excellent - Full Capacity' :
                   scores.readinessLevel === 'moderate' ? 'Good - Moderate Intensity' : 
                   'Low - Recovery Focus'}
                </p>
              </div>

              {/* Score Breakdown */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-[#111111] rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Battery className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-500">Wellness</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{scores.wellness}<span className="text-sm text-gray-500">/20</span></p>
                  <div className="h-1 bg-[#222222] rounded-full mt-2">
                    <div 
                      className={cn("h-full rounded-full", scores.wellness >= 14 ? 'bg-green-500' : scores.wellness >= 10 ? 'bg-yellow-500' : 'bg-red-500')}
                      style={{ width: `${(scores.wellness / 20) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="bg-[#111111] rounded-xl p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <Brain className="w-4 h-4 text-gray-400" />
                    <span className="text-xs text-gray-500">Mental</span>
                  </div>
                  <p className="text-2xl font-bold text-white">{scores.mental}<span className="text-sm text-gray-500">/20</span></p>
                  <div className="h-1 bg-[#222222] rounded-full mt-2">
                    <div 
                      className={cn("h-full rounded-full", scores.mental >= 14 ? 'bg-green-500' : scores.mental >= 10 ? 'bg-yellow-500' : 'bg-red-500')}
                      style={{ width: `${(scores.mental / 20) * 100}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* MD-X Day Indicator */}
              {mdxDay && (
                <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-gray-400">Match Day Position</p>
                      <p className="text-xl font-bold text-[#D4FF00]">{mdxDay}</p>
                    </div>
                    <Calendar className="w-8 h-8 text-[#D4FF00]" />
                  </div>
                  {savedData.matchDay && (
                    <p className="text-xs text-gray-500 mt-2">
                      Match: {new Date(savedData.matchDay).toLocaleDateString('en-US', { 
                        weekday: 'short', month: 'short', day: 'numeric' 
                      })}
                    </p>
                  )}
                </div>
              )}

              {/* Analysis */}
              <div className="space-y-3">
                <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Analysis</h3>
                
                {/* Positives */}
                {analysis.positives.length > 0 && (
                  <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/20">
                    {analysis.positives.map((p, i) => (
                      <div key={i} className="flex items-start gap-2 mb-2 last:mb-0">
                        <CheckCircle className="w-4 h-4 text-green-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-300">{p}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Concerns */}
                {analysis.concerns.length > 0 && (
                  <div className="bg-yellow-500/10 rounded-xl p-4 border border-yellow-500/20">
                    {analysis.concerns.map((c, i) => (
                      <div key={i} className="flex items-start gap-2 mb-2 last:mb-0">
                        <AlertCircle className="w-4 h-4 text-yellow-500 mt-0.5 flex-shrink-0" />
                        <p className="text-sm text-gray-300">{c}</p>
                      </div>
                    ))}
                  </div>
                )}

                {/* Insights */}
                <div className="bg-[#111111] rounded-xl p-4">
                  {analysis.insights.map((insight, i) => (
                    <p key={i} className="text-sm text-white mb-2 last:mb-0">{insight}</p>
                  ))}
                </div>
              </div>

              {/* MAS Indicator */}
              {savedData.mas && (
                <div className="bg-[#111111] rounded-xl p-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs text-gray-500">Current MAS</p>
                      <p className="text-lg font-bold text-white">{savedData.mas} m/s</p>
                    </div>
                    <Zap className="w-6 h-6 text-[#D4FF00]" />
                  </div>
                </div>
              )}
            </motion.div>
          )}

          {step === 'location' && isGenerating && (
            <motion.div
              key="generating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="flex flex-col items-center justify-center py-20"
            >
              <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mb-4 animate-pulse">
                <Dumbbell className="w-8 h-8 text-[#D4FF00]" />
              </div>
              <h2 className="text-xl font-bold text-white mb-2">Generating Your Session</h2>
              <p className="text-gray-500 text-center max-w-xs">AI Coach is analyzing your data and creating a personalized training session...</p>
            </motion.div>
          )}

          {step === 'location' && !isGenerating && (
            <motion.div
              key="location"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center">
                <h2 className="text-xl font-bold text-white">Where are you training?</h2>
                <p className="text-gray-500 mt-1">Select your location for today</p>
              </div>

              <div className="space-y-3">
                {trainingLocations.map((location) => (
                  <button
                    key={location.id}
                    onClick={() => handleLocationSelect(location.id)}
                    disabled={isGenerating}
                    className={cn(
                      "w-full p-5 rounded-2xl text-left border transition-all",
                      location.isBest 
                        ? "bg-[#D4FF00]/10 border-[#D4FF00]" 
                        : "bg-[#111111] border-[#222222] hover:border-[#D4FF00]/50",
                      isGenerating && "opacity-50 cursor-not-allowed"
                    )}
                  >
                    <div className="flex items-start gap-4">
                      <div 
                        className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0"
                        style={{ backgroundColor: `${location.color}20` }}
                      >
                        <location.icon className="w-6 h-6" style={{ color: location.color }} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <p className="font-bold text-white">{location.name}</p>
                          {location.isBest && (
                            <span className="text-xs px-2 py-0.5 bg-[#D4FF00] text-black rounded-full font-medium">BEST</span>
                          )}
                        </div>
                        <p className="text-sm text-gray-500 mt-0.5">{location.description}</p>
                        <div className="flex flex-wrap gap-1 mt-2">
                          {location.capabilities.slice(0, 3).map((cap, i) => (
                            <span key={i} className="text-xs px-2 py-1 bg-[#1A1A1A] rounded-full text-gray-400">
                              {cap}
                            </span>
                          ))}
                        </div>
                      </div>
                      <ChevronRight className="w-5 h-5 text-gray-500 flex-shrink-0" />
                    </div>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {step === 'session' && generatedSession && (
            <motion.div
              key="session"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-6"
            >
              <div className="text-center">
                <div className="w-16 h-16 rounded-2xl bg-[#D4FF00]/10 flex items-center justify-center mx-auto mb-4">
                  <Dumbbell className="w-8 h-8 text-[#D4FF00]" />
                </div>
                <h2 className="text-xl font-bold text-white">{generatedSession.sessionName || generatedSession.name}</h2>
                <p className="text-gray-500 mt-1">Generated for you by AI Coach</p>
              </div>

              {/* Session Stats */}
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-[#111111] rounded-xl p-3 text-center">
                  <Clock className="w-5 h-5 text-[#D4FF00] mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">{generatedSession.duration}</p>
                  <p className="text-xs text-gray-500">minutes</p>
                </div>
                <div className="bg-[#111111] rounded-xl p-3 text-center">
                  <Flame className="w-5 h-5 text-orange-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">{typeof generatedSession.intensity === 'number' ? `${generatedSession.intensity}/10` : generatedSession.intensity}</p>
                  <p className="text-xs text-gray-500">intensity</p>
                </div>
                <div className="bg-[#111111] rounded-xl p-3 text-center">
                  <MapPin className="w-5 h-5 text-blue-500 mx-auto mb-1" />
                  <p className="text-lg font-bold text-white">{generatedSession.location}</p>
                  <p className="text-xs text-gray-500">location</p>
                </div>
              </div>

              {/* Session Details with WHY/HOW */}
              <div className="bg-[#111111] rounded-xl p-4">
                <h3 className="font-medium text-white mb-3">Session Plan</h3>
                <div className="space-y-4">
                  {generatedSession.exercises.map((exercise: any, i: number) => (
                    <div key={exercise.id || i} className="border-b border-[#222222] last:border-0 pb-4 last:pb-0">
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <p className="text-white font-medium">{exercise.name}</p>
                            {exercise.cdmRelevance && (
                              <span className={cn(
                                "text-xs px-2 py-0.5 rounded-full",
                                exercise.cdmRelevance === 'MAXIMUM' ? 'bg-[#D4FF00] text-black' :
                                exercise.cdmRelevance === 'HIGH' ? 'bg-green-500/20 text-green-400' :
                                'bg-gray-500/20 text-gray-400'
                              )}>
                                {exercise.cdmRelevance}
                              </span>
                            )}
                          </div>
                          {exercise.why && (
                            <p className="text-xs text-[#D4FF00] mb-1">WHY: {exercise.why}</p>
                          )}
                          {exercise.how && (
                            <p className="text-xs text-gray-500">HOW: {exercise.how}</p>
                          )}
                        </div>
                        <p className="text-sm text-[#D4FF00] font-medium">
                          {exercise.duration ? `${exercise.duration} min` : `${exercise.sets || ''} ${exercise.reps || ''}`}
                        </p>
                      </div>
                      {exercise.formCues && exercise.formCues.length > 0 && (
                        <div className="flex flex-wrap gap-1 mt-2">
                          {exercise.formCues.map((cue: string, j: number) => (
                            <span key={j} className="text-xs px-2 py-1 bg-[#1A1A1A] rounded-full text-gray-400">
                              {cue}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Mental Cues */}
              {generatedSession.mentalCues && generatedSession.mentalCues.length > 0 && (
                <div className="bg-purple-500/10 rounded-xl p-4 border border-purple-500/30">
                  <h4 className="font-medium text-purple-400 mb-2">Mental Cues for Today</h4>
                  {generatedSession.mentalCues.map((cue: string, i: number) => (
                    <p key={i} className="text-sm text-gray-300 mb-1">• {cue}</p>
                  ))}
                </div>
              )}

              {/* Nutrition Notes */}
              {generatedSession.nutritionNotes && (
                <div className="bg-green-500/10 rounded-xl p-4 border border-green-500/30">
                  <h4 className="font-medium text-green-400 mb-2">Nutrition Notes</h4>
                  <p className="text-sm text-gray-300 mb-1">Before: {generatedSession.nutritionNotes.preSession}</p>
                  <p className="text-sm text-gray-300">After: {generatedSession.nutritionNotes.postSession}</p>
                </div>
              )}

              {/* Motivational Note */}
              {generatedSession.motivationalNote && (
                <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
                  <p className="text-sm text-[#D4FF00] italic">"{generatedSession.motivationalNote}"</p>
                </div>
              )}

              {/* Adaptations */}
              {generatedSession.adaptations && generatedSession.adaptations.length > 0 && (
                <div className="bg-yellow-500/10 rounded-xl p-4 border border-yellow-500/30">
                  <h4 className="font-medium text-yellow-400 mb-2">Today's Adaptations</h4>
                  {generatedSession.adaptations.map((adaptation: string, i: number) => (
                    <p key={i} className="text-sm text-gray-300">• {adaptation}</p>
                  ))}
                </div>
              )}

              {/* Data Summary */}
              <div className="bg-[#111111] rounded-xl p-4">
                <h4 className="font-medium text-white mb-3">Based On</h4>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-500">Readiness</span>
                    <span className="text-white">{generatedSession.readinessScore || scores.total}/40</span>
                  </div>
                  {generatedSession.mdxDay && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">Match Position</span>
                      <span className="text-[#D4FF00]">{generatedSession.mdxDay}</span>
                    </div>
                  )}
                  {generatedSession.mas && (
                    <div className="flex justify-between">
                      <span className="text-gray-500">MAS</span>
                      <span className="text-white">{generatedSession.mas} m/s</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-gray-500">Past Sessions</span>
                    <span className="text-white">{savedData.pastSessions.length}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <footer 
        className="bg-black border-t border-[#222222] px-4 pt-4 pb-4 flex-shrink-0"
        style={{ paddingBottom: 'max(16px, env(safe-area-inset-bottom))' }}
      >
        <div className="flex gap-3 max-w-lg mx-auto">
          {step === 'readiness' && (
            <button
              onClick={() => setStep('location')}
              className="w-full min-h-[56px] py-4 rounded-2xl bg-[#D4FF00] text-black font-bold text-lg flex items-center justify-center gap-2 active:bg-[#B8D900] active:scale-[0.98] transition-all touch-manipulation"
            >
              Choose Location
              <ChevronRight className="w-5 h-5" />
            </button>
          )}
          {step === 'session' && (
            <>
              <button
                onClick={() => setStep('location')}
                className="flex-1 min-h-[56px] py-4 rounded-2xl bg-[#111111] text-gray-300 font-semibold text-lg active:bg-[#1A1A1A] transition-all touch-manipulation"
              >
                Change Location
              </button>
              <button
                onClick={handleConfirmSession}
                className="flex-1 min-h-[56px] py-4 rounded-2xl bg-[#D4FF00] text-black font-bold text-lg flex items-center justify-center gap-2 active:bg-[#B8D900] active:scale-[0.98] transition-all touch-manipulation"
              >
                Start Training
                <ChevronRight className="w-5 h-5" />
              </button>
            </>
          )}
        </div>
      </footer>
    </div>
  );
}
