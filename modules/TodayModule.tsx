'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun,
  Dumbbell,
  Utensils,
  Brain,
  ChevronRight,
  Moon,
  Check,
  RotateCcw,
  Calendar,
  BarChart3,
  Target,
  Settings,
  Sparkles,
  Zap,
  Scale,
  Timer,
  Droplets,
  Trophy,
  Users,
  Coffee,
  Flame,
  Activity,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import MorningCheckIn from '@/components/daily/MorningCheckIn';
import ReadinessFlow from '@/components/daily/ReadinessFlow';
import TrainingSession from '@/components/training/TrainingSession';
import EveningRoutine from '@/components/daily/EveningRoutine';

// High-Priority Components
import PostSessionRating, { SessionRatingData } from '@/components/training/PostSessionRating';
import CarbPeriodization from '@/components/nutrition/CarbPeriodization';
import ProteinDistribution from '@/components/nutrition/ProteinDistribution';
import MentalToolsHub from '@/components/mental/MentalToolsHub';
import MDXCalendar from '@/components/planning/MDXCalendar';
import WeeklyLoadDashboard from '@/components/training/WeeklyLoadDashboard';
import CDMDrillLibrary from '@/components/training/CDMDrillLibrary';
import PerformancePlate from '@/components/nutrition/PerformancePlate';
import RecipeLibrary from '@/components/nutrition/RecipeLibrary';
import VisualizationScripts from '@/components/mental/VisualizationScripts';

// Medium-Priority Components
import PreSessionChecklist from '@/components/training/PreSessionChecklist';
import PreSeasonTracker from '@/components/planning/PreSeasonTracker';
import BodyComposition from '@/components/tracking/BodyComposition';
import MASTestingCenter from '@/components/training/MASTestingCenter';
import ErgogenicAidsTracker from '@/components/nutrition/ErgogenicAidsTracker';
import SweatRateCalculator from '@/components/nutrition/SweatRateCalculator';
import FreeAgentToolkit from '@/components/mental/FreeAgentToolkit';

// Low-Priority Components
import GameFaceConfig from '@/components/mental/GameFaceConfig';
import PerformanceMetrics from '@/components/tracking/PerformanceMetrics';

// NEW: Complete Methodology Components
import InteractiveJournal from '@/components/mental/InteractiveJournal';
import ThreeRsRecovery from '@/components/nutrition/ThreeRsRecovery';
import GIFoodDatabase from '@/components/nutrition/GIFoodDatabase';
import ResistantStarchGuide from '@/components/nutrition/ResistantStarchGuide';
import PeakSessionBreakdown from '@/components/training/PeakSessionBreakdown';
import PlayerTestimonials from '@/components/training/PlayerTestimonials';
import MASIntervalCalculator from '@/components/training/MASIntervalCalculator';
import GPBTCircuit from '@/components/training/GPBTCircuit';
import MatchDayNutrition from '@/components/nutrition/MatchDayNutrition';
import OffSeasonProtocol from '@/components/training/OffSeasonProtocol';

interface TodayModuleProps {
  userName: string;
  onModalStateChange?: (isOpen: boolean) => void;
}

export type DailyStatus = 'morning' | 'training' | 'post_training' | 'evening' | 'complete';

type ActiveScreen = 
  | 'checkin' 
  | 'readiness' 
  | 'training' 
  | 'post-rating' 
  | 'mental' 
  | 'visualization'
  | 'nutrition' 
  | 'evening'
  | 'mdx-calendar'
  | 'load-dashboard'
  | 'drill-library'
  | 'performance-plate'
  | 'recipe-library'
  | 'protein-clock'
  | 'carb-tracker'
  // Medium Priority
  | 'pre-session-checklist'
  | 'pre-season-tracker'
  | 'body-composition'
  | 'mas-testing'
  | 'ergogenic-aids'
  | 'sweat-rate'
  | 'free-agent-toolkit'
  // Low Priority
  | 'game-face-config'
  | 'performance-metrics'
  // NEW: Complete Methodology
  | 'interactive-journal'
  | 'three-rs-recovery'
  | 'gi-food-database'
  | 'resistant-starch'
  | 'peak-session'
  | 'player-testimonials'
  | 'mas-intervals'
  | 'gpbt-circuit'
  | 'match-day-nutrition'
  | 'off-season-protocol'
  | null;

export default function TodayModule({ userName, onModalStateChange }: TodayModuleProps) {
  const [dailyStatus, setDailyStatus] = useState<DailyStatus>('morning');
  const [activeScreen, setActiveScreen] = useState<ActiveScreen>(null);
  
  // Morning data from check-in
  const [morningData, setMorningData] = useState<any>(null);
  
  // Generated session from readiness flow
  const [sessionData, setSessionData] = useState<any>(null);
  
  // Session rating data
  const [sessionRating, setSessionRating] = useState<SessionRatingData | null>(null);

  // Today's data
  const [todayData, setTodayData] = useState({
    checkInComplete: false,
    trainingComplete: false,
    postRatingComplete: false,
    mentalComplete: false,
    nutritionComplete: false,
    eveningComplete: false,
    sessionType: 'strength',
    matchDay: null as string | null,
  });

  // User settings
  const [userSettings, setUserSettings] = useState({
    bodyweight: 70,
    mas: 17.1,
    gymLocation: 'nogym',
  });

  // Check if any modal is open
  const isAnyModalOpen = activeScreen !== null;

  // Notify parent when modal state changes
  useEffect(() => {
    onModalStateChange?.(isAnyModalOpen);
  }, [isAnyModalOpen, onModalStateChange]);

  // Load today's status from localStorage
  useEffect(() => {
    const today = new Date().toDateString();
    const savedStatus = localStorage.getItem(`laucha_status_${today}`);
    if (savedStatus) {
      const parsed = JSON.parse(savedStatus);
      setTodayData(parsed);
      if (parsed.eveningComplete) setDailyStatus('complete');
      else if (parsed.trainingComplete) setDailyStatus('post_training');
      else if (parsed.checkInComplete) setDailyStatus('training');
    }
    
    // Load morning data if exists
    const savedCheckIn = localStorage.getItem(`laucha_checkin_${today}`);
    if (savedCheckIn) {
      setMorningData(JSON.parse(savedCheckIn));
    }

    // Load session rating if exists
    const savedSession = localStorage.getItem(`laucha_session_${today}`);
    if (savedSession) {
      setSessionRating(JSON.parse(savedSession));
    }

    // Load user settings
    const savedSettings = localStorage.getItem('laucha_settings');
    if (savedSettings) {
      setUserSettings(JSON.parse(savedSettings));
    }
  }, []);

  // Save status to localStorage
  useEffect(() => {
    const today = new Date().toDateString();
    localStorage.setItem(`laucha_status_${today}`, JSON.stringify(todayData));
  }, [todayData]);

  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  const getMDDay = () => {
    const weeklyPlan = localStorage.getItem('laucha_weekly_plan');
    if (weeklyPlan) {
      const plan = JSON.parse(weeklyPlan);
      const matchDay = plan.matchDay ? new Date(plan.matchDay) : null;
      if (matchDay) {
        const diff = Math.ceil((matchDay.getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24));
        if (diff === 0) return 'MD';
        if (diff > 0) return `MD-${diff}`;
        return `MD+${Math.abs(diff)}`;
      }
    }
    return null;
  };

  const mdDay = getMDDay();

  // Calculate readiness score
  const getReadinessScore = () => {
    if (!morningData) return 20;
    const wellness = (morningData.fatigueLevel || 3) + 
                     (morningData.sorenessLevel || 3) + 
                     (morningData.stressLevel || 3) + 
                     (morningData.moodLevel || 3);
    const mental = (morningData.mentalIntent || 3) + 
                   (morningData.selfBelief || 3) + 
                   (morningData.resilience || 3) + 
                   (morningData.bodyController || 3);
    return wellness + mental;
  };

  // Reset today's data for testing
  const handleResetDay = () => {
    const today = new Date().toDateString();
    localStorage.removeItem(`laucha_status_${today}`);
    localStorage.removeItem(`laucha_checkin_${today}`);
    localStorage.removeItem(`laucha_session_${today}`);
    setTodayData({
      checkInComplete: false,
      trainingComplete: false,
      postRatingComplete: false,
      mentalComplete: false,
      nutritionComplete: false,
      eveningComplete: false,
      sessionType: 'strength',
      matchDay: null,
    });
    setMorningData(null);
    setSessionData(null);
    setSessionRating(null);
    setDailyStatus('morning');
  };

  // Handle morning check-in completion - go to readiness flow
  const handleCheckInComplete = (data: any) => {
    setMorningData(data);
    setActiveScreen('readiness');
  };

  // Handle readiness flow completion - start training
  const handleReadinessComplete = (session: any) => {
    setSessionData(session);
    setActiveScreen(null);
    setTodayData((prev) => ({ ...prev, checkInComplete: true }));
    setDailyStatus('training');
    // Auto-start training
    setActiveScreen('training');
  };

  // Handle training completion - show post-session rating
  const handleTrainingComplete = () => {
    setActiveScreen('post-rating');
  };

  // Handle post-session rating completion
  const handlePostRatingComplete = (rating: SessionRatingData) => {
    setSessionRating(rating);
    setActiveScreen(null);
    setTodayData((prev) => ({ ...prev, trainingComplete: true, postRatingComplete: true }));
    setDailyStatus('post_training');
  };

  // Completed items count
  const completedCount = [
    todayData.checkInComplete,
    todayData.trainingComplete,
    todayData.postRatingComplete,
    todayData.nutritionComplete,
    todayData.mentalComplete,
    todayData.eveningComplete,
  ].filter(Boolean).length;

  return (
    <div className="min-h-screen bg-black pb-24">
      {/* Header */}
      <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-40">
        <div className="px-4 py-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">{getGreeting()}</p>
              <h1 className="text-2xl font-bold text-white">{userName}</h1>
            </div>
            <div className="flex items-center gap-2">
              {mdDay && (
                <div className="bg-[#D4FF00] text-black px-3 py-1 rounded-full text-sm font-bold">
                  {mdDay}
                </div>
              )}
              <button
                onClick={handleResetDay}
                className="p-2 rounded-full bg-[#111111] border border-[#222222] text-gray-400 hover:text-[#D4FF00] hover:border-[#D4FF00]/30 transition-all"
                title="Reset day for testing"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            </div>
          </div>
          <p className="text-gray-500 text-xs mt-1">
            {new Date().toLocaleDateString('en-US', {
              weekday: 'long',
              month: 'long',
              day: 'numeric',
            })}
          </p>
        </div>
      </header>

      {/* Main Content */}
      <div className="px-4 py-4 space-y-4">
        {/* Daily Progress Bar */}
        <DailyProgressBar
          completed={completedCount}
          total={6}
        />

        {/* Quick Access Cards - NEW! */}
        <div className="grid grid-cols-2 gap-3">
          <QuickAccessCard
            icon={<Calendar className="w-5 h-5" />}
            title="MD-X Calendar"
            subtitle="Weekly periodization"
            onClick={() => setActiveScreen('mdx-calendar')}
          />
          <QuickAccessCard
            icon={<BarChart3 className="w-5 h-5" />}
            title="Load Dashboard"
            subtitle="ACWR tracking"
            onClick={() => setActiveScreen('load-dashboard')}
          />
          <QuickAccessCard
            icon={<Target className="w-5 h-5" />}
            title="CDM Drills"
            subtitle="Position-specific"
            onClick={() => setActiveScreen('drill-library')}
          />
          <QuickAccessCard
            icon={<Sparkles className="w-5 h-5" />}
            title="Visualization"
            subtitle="Mental prep"
            onClick={() => setActiveScreen('visualization')}
          />
        </div>

        {/* Medium Priority Quick Access */}
        <div className="grid grid-cols-3 gap-2">
          <QuickAccessCard
            icon={<Trophy className="w-4 h-4" />}
            title="Pre-Season"
            subtitle="6-week phases"
            onClick={() => setActiveScreen('pre-season-tracker')}
          />
          <QuickAccessCard
            icon={<Timer className="w-4 h-4" />}
            title="MAS Test"
            subtitle="Max aerobic speed"
            onClick={() => setActiveScreen('mas-testing')}
          />
          <QuickAccessCard
            icon={<Scale className="w-4 h-4" />}
            title="Body Comp"
            subtitle="Weight tracking"
            onClick={() => setActiveScreen('body-composition')}
          />
        </div>

        {/* MAS Interval Calculator - NEW! */}
        <div className="bg-gradient-to-r from-[#D4FF00]/10 to-transparent rounded-xl p-4 border border-[#D4FF00]/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
                <Zap className="w-5 h-5 text-[#D4FF00]" />
              </div>
              <div>
                <div className="font-semibold text-white">MAS Interval Calculator</div>
                <div className="text-xs text-gray-400">30-30, 15-15, 1000m protocols</div>
              </div>
            </div>
            <button
              onClick={() => setActiveScreen('mas-intervals')}
              className="px-4 py-2 rounded-lg bg-[#D4FF00] text-black font-bold text-sm"
            >
              Calculate
            </button>
          </div>
        </div>

        {/* Free Agent & Performance Tools */}
        <div className="grid grid-cols-2 gap-3">
          <QuickAccessCard
            icon={<Users className="w-5 h-5" />}
            title="Free Agent Toolkit"
            subtitle="7 Abrahams strategies"
            onClick={() => setActiveScreen('free-agent-toolkit')}
          />
          <QuickAccessCard
            icon={<BarChart3 className="w-5 h-5" />}
            title="Performance Metrics"
            subtitle="Historical data"
            onClick={() => setActiveScreen('performance-metrics')}
          />
        </div>

        {/* Morning Check-In Card */}
        {!todayData.checkInComplete && (
          <ActionCard
            icon={<Sun className="w-6 h-6" />}
            title="Morning Check-In"
            subtitle="Sleep, wellness, mental state"
            isComplete={false}
            onClick={() => setActiveScreen('checkin')}
            highlight
          />
        )}

        {/* Training Card */}
        {todayData.checkInComplete && !todayData.trainingComplete && (
          <ActionCard
            icon={<Dumbbell className="w-6 h-6" />}
            title="Today's Training"
            subtitle={sessionData?.name || 'AI-generated based on your data'}
            isComplete={false}
            onClick={() => setActiveScreen('training')}
            highlight
          />
        )}

        {/* Post-Session Rating - NEW! */}
        {todayData.trainingComplete && !todayData.postRatingComplete && (
          <ActionCard
            icon={<Zap className="w-6 h-6" />}
            title="Rate Your Session"
            subtitle="Log sRPE and load"
            isComplete={false}
            onClick={() => setActiveScreen('post-rating')}
            highlight
          />
        )}

        {/* Nutrition Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Nutrition</h2>
          
          {/* Carb Periodization - NEW! */}
          <ActionCard
            icon={<Utensils className="w-6 h-6" />}
            title="Carb Periodization"
            subtitle={`${userSettings.bodyweight}kg • ${mdDay || 'Standard'} day`}
            isComplete={false}
            onClick={() => setActiveScreen('carb-tracker')}
            variant="secondary"
          />

          {/* Protein Clock - NEW! */}
          <ActionCard
            icon={<Brain className="w-6 h-6" />}
            title="Protein Clock"
            subtitle="6-meal distribution"
            isComplete={false}
            onClick={() => setActiveScreen('protein-clock')}
            variant="secondary"
          />

          {/* Performance Plate - NEW! */}
          <ActionCard
            icon={<Utensils className="w-6 h-6" />}
            title="Performance Plate"
            subtitle="Visual nutrition guide"
            isComplete={false}
            onClick={() => setActiveScreen('performance-plate')}
            variant="secondary"
          />

          {/* Recipe Library - NEW! */}
          <ActionCard
            icon={<Utensils className="w-6 h-6" />}
            title="Recipe Library"
            subtitle="Collins performance recipes"
            isComplete={false}
            onClick={() => setActiveScreen('recipe-library')}
            variant="secondary"
          />
        </div>

        {/* Mental Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Mental Performance</h2>
          
          {/* Mental Tools Hub - NEW! */}
          <ActionCard
            icon={<Brain className="w-6 h-6" />}
            title="Mental Tools"
            subtitle="10 Abrahams techniques"
            isComplete={todayData.mentalComplete}
            onClick={() => setActiveScreen('mental')}
            variant="secondary"
          />

          {/* Visualization Scripts - NEW! */}
          <ActionCard
            icon={<Sparkles className="w-6 h-6" />}
            title="Visualization Scripts"
            subtitle="Guided imagery sessions"
            isComplete={false}
            onClick={() => setActiveScreen('visualization')}
            variant="secondary"
          />

          {/* Game Face Config */}
          <ActionCard
            icon={<Sparkles className="w-6 h-6" />}
            title="Game Face"
            subtitle="Your professional identity"
            isComplete={false}
            onClick={() => setActiveScreen('game-face-config')}
            variant="secondary"
          />
        </div>

        {/* Advanced Nutrition Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Advanced Nutrition</h2>
          
          <ActionCard
            icon={<Coffee className="w-6 h-6" />}
            title="Ergogenic Aids"
            subtitle="Caffeine, Creatine, Beetroot"
            isComplete={false}
            onClick={() => setActiveScreen('ergogenic-aids')}
            variant="secondary"
          />

          <ActionCard
            icon={<Droplets className="w-6 h-6" />}
            title="Sweat Rate Calculator"
            subtitle="Personalized hydration"
            isComplete={false}
            onClick={() => setActiveScreen('sweat-rate')}
            variant="secondary"
          />

          <ActionCard
            icon={<Utensils className="w-6 h-6" />}
            title="GI Food Database"
            subtitle="Low-GI food lookup"
            isComplete={false}
            onClick={() => setActiveScreen('gi-food-database')}
            variant="secondary"
          />

          <ActionCard
            icon={<Utensils className="w-6 h-6" />}
            title="Resistant Starch Guide"
            subtitle="Cooling carbs technique"
            isComplete={false}
            onClick={() => setActiveScreen('resistant-starch')}
            variant="secondary"
          />

          <ActionCard
            icon={<RotateCcw className="w-6 h-6" />}
            title="3 Rs Recovery"
            subtitle="Post-match protocol"
            isComplete={false}
            onClick={() => setActiveScreen('three-rs-recovery')}
            variant="secondary"
          />

          <ActionCard
            icon={<Clock className="w-6 h-6" />}
            title="Match Day Nutrition"
            subtitle="Full MD timeline"
            isComplete={false}
            onClick={() => setActiveScreen('match-day-nutrition')}
            variant="secondary"
          />
        </div>

        {/* Mental Deep Dive Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Mental Deep Dive</h2>
          
          <ActionCard
            icon={<Brain className="w-6 h-6" />}
            title="Interactive Journal"
            subtitle="10 Abrahams prompts"
            isComplete={false}
            onClick={() => setActiveScreen('interactive-journal')}
            variant="secondary"
          />
        </div>

        {/* Pintus Deep Dive Section */}
        <div className="space-y-3">
          <h2 className="text-sm font-semibold text-gray-400 uppercase tracking-wide">Pintus Deep Dive</h2>
          
          <ActionCard
            icon={<Flame className="w-6 h-6" />}
            title="180-Min Peak Session"
            subtitle="Full MD-4 breakdown"
            isComplete={false}
            onClick={() => setActiveScreen('peak-session')}
            variant="secondary"
          />

          <ActionCard
            icon={<Activity className="w-6 h-6" />}
            title="GPBT Circuit"
            subtitle="Solo CDM training"
            isComplete={false}
            onClick={() => setActiveScreen('gpbt-circuit')}
            variant="secondary"
          />

          <ActionCard
            icon={<Trophy className="w-6 h-6" />}
            title="Player Testimonials"
            subtitle="Motivation from pros"
            isComplete={false}
            onClick={() => setActiveScreen('player-testimonials')}
            variant="secondary"
          />

          <ActionCard
            icon={<Calendar className="w-6 h-6" />}
            title="Off-Season Protocol"
            subtitle="Active rest & body comp"
            isComplete={false}
            onClick={() => setActiveScreen('off-season-protocol')}
            variant="secondary"
          />
        </div>

        {/* Evening Routine Card */}
        {todayData.trainingComplete && !todayData.eveningComplete && (
          <ActionCard
            icon={<Moon className="w-6 h-6" />}
            title="Evening Win Log"
            subtitle="3 wins from today"
            isComplete={todayData.eveningComplete}
            onClick={() => setActiveScreen('evening')}
            highlight
          />
        )}
      </div>

      {/* Modals/Screens */}
      <AnimatePresence>
        {activeScreen === 'checkin' && (
          <MorningCheckIn
            onComplete={handleCheckInComplete}
            onClose={() => setActiveScreen(null)}
          />
        )}

        {activeScreen === 'readiness' && morningData && (
          <ReadinessFlow
            morningData={morningData}
            onComplete={handleReadinessComplete}
            onClose={() => setActiveScreen(null)}
          />
        )}

        {activeScreen === 'training' && (
          <TrainingSession
            aiSession={sessionData}
            onComplete={handleTrainingComplete}
            onClose={() => setActiveScreen(null)}
          />
        )}

        {activeScreen === 'post-rating' && (
          <PostSessionRating
            sessionDuration={sessionRating?.duration || sessionData?.duration || 60}
            sessionType={sessionData?.sessionType || 'training'}
            onComplete={handlePostRatingComplete}
            onClose={() => setActiveScreen(null)}
          />
        )}

        {activeScreen === 'mental' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <MentalToolsHub />
            </div>
          </div>
        )}

        {activeScreen === 'visualization' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <VisualizationScripts />
            </div>
          </div>
        )}

        {activeScreen === 'carb-tracker' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <CarbPeriodization
                mdxDay={mdDay}
                bodyweight={userSettings.bodyweight}
              />
            </div>
          </div>
        )}

        {activeScreen === 'protein-clock' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <ProteinDistribution bodyweight={userSettings.bodyweight} />
            </div>
          </div>
        )}

        {activeScreen === 'performance-plate' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <PerformancePlate mdxDay={mdDay} />
            </div>
          </div>
        )}

        {activeScreen === 'recipe-library' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <RecipeLibrary />
            </div>
          </div>
        )}

        {activeScreen === 'mdx-calendar' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <MDXCalendar 
                matchDay={todayData.matchDay ? new Date(todayData.matchDay) : null}
              />
            </div>
          </div>
        )}

        {activeScreen === 'load-dashboard' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <WeeklyLoadDashboard />
            </div>
          </div>
        )}

        {activeScreen === 'drill-library' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <CDMDrillLibrary />
            </div>
          </div>
        )}

        {/* Medium Priority Modal Screens */}
        {activeScreen === 'pre-season-tracker' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <PreSeasonTracker />
            </div>
          </div>
        )}

        {activeScreen === 'body-composition' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <BodyComposition />
            </div>
          </div>
        )}

        {activeScreen === 'mas-testing' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <MASTestingCenter 
                currentMAS={userSettings.mas}
                onMASUpdate={(mas) => setUserSettings(prev => ({ ...prev, mas }))}
              />
            </div>
          </div>
        )}

        {activeScreen === 'ergogenic-aids' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <ErgogenicAidsTracker bodyweight={userSettings.bodyweight} />
            </div>
          </div>
        )}

        {activeScreen === 'sweat-rate' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <SweatRateCalculator />
            </div>
          </div>
        )}

        {activeScreen === 'free-agent-toolkit' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <FreeAgentToolkit />
            </div>
          </div>
        )}

        {/* Low Priority Modal Screens */}
        {activeScreen === 'game-face-config' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <GameFaceConfig />
            </div>
          </div>
        )}

        {activeScreen === 'performance-metrics' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <PerformanceMetrics />
            </div>
          </div>
        )}

        {activeScreen === 'evening' && (
          <EveningRoutine
            onComplete={() => {
              setTodayData((prev) => ({ ...prev, eveningComplete: true }));
              setActiveScreen(null);
              setDailyStatus('complete');
            }}
            onClose={() => setActiveScreen(null)}
          />
        )}

        {/* NEW: Complete Methodology Modal Screens */}
        {activeScreen === 'interactive-journal' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <InteractiveJournal />
            </div>
          </div>
        )}

        {activeScreen === 'three-rs-recovery' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <ThreeRsRecovery bodyweight={userSettings.bodyweight} />
            </div>
          </div>
        )}

        {activeScreen === 'gi-food-database' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <GIFoodDatabase />
            </div>
          </div>
        )}

        {activeScreen === 'resistant-starch' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <ResistantStarchGuide />
            </div>
          </div>
        )}

        {activeScreen === 'peak-session' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <PeakSessionBreakdown />
            </div>
          </div>
        )}

        {activeScreen === 'player-testimonials' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <PlayerTestimonials />
            </div>
          </div>
        )}

        {activeScreen === 'mas-intervals' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <MASIntervalCalculator 
                mas={userSettings.mas}
                onMASUpdate={(mas) => setUserSettings(prev => ({ ...prev, mas }))}
              />
            </div>
          </div>
        )}

        {activeScreen === 'gpbt-circuit' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <GPBTCircuit />
            </div>
          </div>
        )}

        {activeScreen === 'match-day-nutrition' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <MatchDayNutrition bodyweight={userSettings.bodyweight} />
            </div>
          </div>
        )}

        {activeScreen === 'off-season-protocol' && (
          <div className="fixed inset-0 bg-black z-50 overflow-y-auto p-4">
            <div className="max-w-lg mx-auto py-8">
              <button
                onClick={() => setActiveScreen(null)}
                className="text-gray-400 hover:text-white mb-4"
              >
                ← Back to Today
              </button>
              <OffSeasonProtocol 
                currentWeight={userSettings.bodyweight}
                targetWeight={userSettings.bodyweight - 3}
              />
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Daily Progress Bar Component
function DailyProgressBar({ completed, total }: { completed: number; total: number }) {
  return (
    <div className="bg-[#111111] rounded-2xl p-4">
      <div className="flex justify-between items-center mb-3">
        <span className="text-sm text-gray-400">Daily Progress</span>
        <span className="text-sm font-bold text-[#D4FF00]">{completed}/{total}</span>
      </div>
      <div className="flex gap-2">
        {[...Array(total)].map((_, i) => (
          <div key={i} className="flex-1">
            <div
              className={cn(
                'h-2 rounded-full transition-all duration-500',
                i < completed ? 'bg-[#D4FF00]' : 'bg-[#222222]'
              )}
            />
          </div>
        ))}
      </div>
    </div>
  );
}

// Quick Access Card Component
function QuickAccessCard({
  icon,
  title,
  subtitle,
  onClick,
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  onClick: () => void;
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="bg-[#111111] border border-[#222222] rounded-xl p-3 text-left"
    >
      <div className="flex items-center gap-2 mb-1">
        <div className="text-[#D4FF00]">{icon}</div>
        <span className="text-sm font-medium text-white">{title}</span>
      </div>
      <span className="text-xs text-gray-500">{subtitle}</span>
    </motion.button>
  );
}

// Action Card Component
function ActionCard({
  icon,
  title,
  subtitle,
  isComplete,
  onClick,
  highlight = false,
  variant = 'primary',
}: {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
  isComplete: boolean;
  onClick: () => void;
  highlight?: boolean;
  variant?: 'primary' | 'secondary';
}) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.01 }}
      whileTap={{ scale: 0.99 }}
      className={cn(
        'w-full text-left rounded-2xl p-4 transition-all duration-200',
        variant === 'primary'
          ? 'bg-[#111111] border border-[#222222]'
          : 'bg-[#0A0A0A] border border-[#1A1A1A]',
        highlight && 'border-[#D4FF00]/30 bg-[#D4FF00]/5',
        isComplete && 'opacity-60'
      )}
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div
            className={cn(
              'w-12 h-12 rounded-xl flex items-center justify-center',
              isComplete
                ? 'bg-green-500/20 text-green-500'
                : highlight
                ? 'bg-[#D4FF00]/20 text-[#D4FF00]'
                : 'bg-[#222222] text-gray-400'
            )}
          >
            {isComplete ? <Check className="w-6 h-6" /> : icon}
          </div>
          <div>
            <h3 className="font-semibold text-white">{title}</h3>
            <p className="text-sm text-gray-500">{subtitle}</p>
          </div>
        </div>
        <ChevronRight className="w-5 h-5 text-gray-500" />
      </div>
    </motion.button>
  );
}
