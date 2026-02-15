'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Dumbbell,
  Utensils,
  Brain,
  Calculator,
  ChevronRight,
  X,
  Clock,
  Flame,
  Target,
  Activity,
  Gauge,
  Calendar,
  User,
  Save,
  TrendingUp,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { recipes as fullRecipes, strengthBenchmarks, conditioningMethods } from '@/lib/performance-data';

type TabType = 'exercises' | 'recipes' | 'mental' | 'tools';

// Sample exercise data based on Pintus methodology
const exercises = [
  { id: '1', name: 'Trap Bar Deadlift', category: 'bilateral', primaryMuscle: 'Hamstrings, Glutes', sets: 4, reps: '6-8', rest: '120s', phase: 'all' },
  { id: '2', name: 'Barbell Back Squat', category: 'bilateral', primaryMuscle: 'Quads, Glutes', sets: 4, reps: '6-8', rest: '120s', phase: 'all' },
  { id: '3', name: 'Barbell Hip Thrust', category: 'bilateral', primaryMuscle: 'Glutes', sets: 4, reps: '10-12', rest: '90s', phase: 'all' },
  { id: '4', name: 'Barbell RDL', category: 'bilateral', primaryMuscle: 'Hamstrings', sets: 3, reps: '8-10', rest: '90s', phase: 'all' },
  { id: '5', name: 'Bulgarian Split Squat', category: 'unilateral', primaryMuscle: 'Quads, Glutes', sets: 3, reps: '8 each', rest: '90s', phase: 'all' },
  { id: '6', name: 'Single-Leg RDL', category: 'unilateral', primaryMuscle: 'Hamstrings', sets: 3, reps: '8 each', rest: '90s', phase: 'all' },
  { id: '7', name: 'Single-Leg Hip Thrust', category: 'unilateral', primaryMuscle: 'Glutes', sets: 3, reps: '10 each', rest: '60s', phase: 'all' },
  { id: '8', name: 'Reverse Lunge', category: 'unilateral', primaryMuscle: 'Quads, Glutes', sets: 3, reps: '10 each', rest: '60s', phase: 'all' },
  { id: '9', name: 'Romanian Deadlift', category: 'posterior', primaryMuscle: 'Hamstrings, Lower Back', sets: 4, reps: '8-10', rest: '90s', phase: 'all' },
  { id: '10', name: 'Good Mornings', category: 'posterior', primaryMuscle: 'Hamstrings, Lower Back', sets: 3, reps: '10-12', rest: '60s', phase: 'all' },
  { id: '11', name: 'Glute Ham Raise', category: 'posterior', primaryMuscle: 'Hamstrings', sets: 3, reps: '8-10', rest: '90s', phase: 'all' },
  { id: '12', name: 'Box Jump', category: 'plyometric', primaryMuscle: 'Full Body', sets: 4, reps: '5', rest: '60s', phase: 'loading' },
  { id: '13', name: 'Broad Jump', category: 'plyometric', primaryMuscle: 'Full Body', sets: 4, reps: '5', rest: '60s', phase: 'loading' },
  { id: '14', name: 'Drop Jump', category: 'plyometric', primaryMuscle: 'Full Body', sets: 3, reps: '5', rest: '90s', phase: 'latigo' },
  { id: '15', name: 'Lateral Bounds', category: 'plyometric', primaryMuscle: 'Full Body', sets: 3, reps: '6 each', rest: '60s', phase: 'loading' },
  { id: '16', name: 'Bench Press', category: 'upper', primaryMuscle: 'Chest, Triceps', sets: 4, reps: '8-10', rest: '90s', phase: 'all' },
  { id: '17', name: 'Pull-Ups', category: 'upper', primaryMuscle: 'Back, Biceps', sets: 4, reps: '8-10', rest: '90s', phase: 'all' },
  { id: '18', name: 'Overhead Press', category: 'upper', primaryMuscle: 'Shoulders', sets: 3, reps: '8-10', rest: '90s', phase: 'all' },
  { id: '19', name: 'Bent Over Row', category: 'upper', primaryMuscle: 'Back', sets: 4, reps: '8-10', rest: '90s', phase: 'all' },
  { id: '20', name: 'Dead Bug', category: 'core', primaryMuscle: 'Core', sets: 3, reps: '10 each', rest: '45s', phase: 'all' },
  { id: '21', name: 'Pallof Press', category: 'core', primaryMuscle: 'Core', sets: 3, reps: '10 each', rest: '45s', phase: 'all' },
  { id: '22', name: 'Plank', category: 'core', primaryMuscle: 'Core', sets: 3, reps: '45s hold', rest: '30s', phase: 'all' },
];

// Mental tools based on Abrahams methodology
const mentalTools = [
  { id: '1', name: 'Mindset Statement', category: 'priming', duration: '2 min', description: 'Recite your pre-written statement of intent' },
  { id: '2', name: 'BAM Trigger', category: 'priming', duration: '1 min', description: 'Body-Action-Move: Rapidly enter present state' },
  { id: '3', name: 'Match Script Visualization', category: 'visualization', duration: '5 min', description: 'Visualize 3 controllable tasks' },
  { id: '4', name: 'Post-Session Scaling', category: 'recovery', duration: '3 min', description: 'Rate performance, find the positive' },
  { id: '5', name: 'Confidence Reel', category: 'confidence', duration: '3 min', description: 'Replay 3 best bits from your career' },
  { id: '6', name: 'ANT Squash (SPOT-STOP-SHIFT)', category: 'focus', duration: '30 sec', description: 'Neutralize automatic negative thoughts' },
  { id: '7', name: 'Solo-Mastery Protocol', category: 'focus', duration: '2 min', description: 'Set one stretch goal for the session' },
  { id: '8', name: 'The CDM Clock Scan', category: 'focus', duration: 'Ongoing', description: 'Every 5 seconds, simulate scanning' },
  { id: '9', name: 'Regulated Breathing', category: 'recovery', duration: '2 min', description: '4-4-4-4 box breathing' },
  { id: '10', name: 'Evening Win Log', category: 'recovery', duration: '3 min', description: 'Write down 3 wins from the day' },
];

const mentalCues = [
  { cue: 'Game Face On', context: 'before_training', description: 'Immediate identity shift to competitor' },
  { cue: 'Practice on Purpose', context: 'before_training', description: 'Commitment to Intentional Intensity' },
  { cue: 'Own the Pitch', context: 'before_training', description: 'Asserting dominance and responsibility' },
  { cue: 'Squash the ANT', context: 'during_hard', description: 'Neutralize negative thoughts immediately' },
  { cue: 'Next Instruction', context: 'during_hard', description: 'Focus on the immediate task ahead' },
  { cue: 'Embrace the Burn', context: 'during_hard', description: 'Reframe discomfort as progress' },
  { cue: 'Controllables Only', context: 'pre_match', description: 'Detach from external outcomes' },
  { cue: 'Shoulders Back, Toes On', context: 'pre_match', description: 'Physiological trigger for confidence' },
];

// Simplified recipes for list view
const recipes = fullRecipes.fuelling.concat(fullRecipes.maintenance, fullRecipes.breakfast, fullRecipes.snack).map((r, i) => ({
  id: String(i + 1),
  name: r.name,
  category: r.goal.toLowerCase(),
  protein: r.protein,
  carbs: r.carbs,
  fat: r.fat,
  calories: r.kcal,
  timing: r.goal === 'Fuelling' ? ['pre-training', 'match day'] : ['recovery', 'rest day'],
}));

export default function LibraryModule() {
  const [activeTab, setActiveTab] = useState<TabType>('exercises');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<any>(null);

  const filteredExercises = exercises.filter((e) =>
    e.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    e.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredRecipes = recipes.filter((r) =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    r.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredMental = mentalTools.filter((m) =>
    m.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    m.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-black">
      {/* Header */}
      <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-40">
        <div className="px-4 py-4">
          <h1 className="text-2xl font-bold text-white">Library</h1>
          <p className="text-gray-500 text-sm">Exercises, recipes, mental tools & calculators</p>
        </div>

        {/* Search */}
        <div className="px-4 pb-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search..."
              className="w-full bg-[#111111] border border-[#222222] rounded-xl pl-10 pr-4 py-2 text-white placeholder-gray-500 focus:border-[#D4FF00] focus:outline-none"
            />
          </div>
        </div>

        {/* Tabs */}
        <div className="flex gap-1 px-4 pb-2 overflow-x-auto">
          {[
            { id: 'exercises', label: 'Exercises', icon: Dumbbell, count: exercises.length },
            { id: 'recipes', label: 'Recipes', icon: Utensils, count: recipes.length },
            { id: 'mental', label: 'Mental', icon: Brain, count: mentalTools.length },
            { id: 'tools', label: 'Tools', icon: Calculator, count: 4 },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as TabType)}
              className={cn(
                'flex-1 py-2 px-3 rounded-lg text-sm font-medium transition-all flex items-center justify-center gap-1 whitespace-nowrap',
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
        {activeTab === 'exercises' && (
          <ExerciseList
            exercises={filteredExercises}
            onSelect={setSelectedItem}
          />
        )}
        {activeTab === 'recipes' && (
          <RecipeList
            recipes={filteredRecipes}
            onSelect={setSelectedItem}
          />
        )}
        {activeTab === 'mental' && (
          <MentalList
            tools={filteredMental}
            cues={mentalCues}
            onSelect={setSelectedItem}
          />
        )}
        {activeTab === 'tools' && (
          <ToolsSection onSelect={setSelectedItem} />
        )}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-[100]"
          >
            <div className="h-full flex flex-col">
              <header className="flex items-center justify-between px-4 py-4 border-b border-[#222222]">
                <button
                  onClick={() => setSelectedItem(null)}
                  className="p-2 -ml-2 text-gray-400"
                >
                  <X className="w-6 h-6" />
                </button>
                <h2 className="font-bold text-white">{selectedItem.name}</h2>
                <div className="w-10" />
              </header>
              <div className="flex-1 overflow-y-auto px-4 py-4">
                {selectedItem.type === 'mas' && <MASCalculator onClose={() => setSelectedItem(null)} />}
                {selectedItem.type === 'gameface' && <GameFaceBuilder onClose={() => setSelectedItem(null)} />}
                {selectedItem.type === 'benchmarks' && <BenchmarksTracker />}
                {selectedItem.type === 'weekly' && <WeeklyPlanner onClose={() => setSelectedItem(null)} />}
                {selectedItem.category === 'fuelling' || selectedItem.category === 'recovery' || selectedItem.category === 'maintenance' || selectedItem.protein ? (
                  <RecipeDetail recipe={selectedItem} />
                ) : selectedItem.duration ? (
                  <MentalDetail tool={selectedItem} />
                ) : selectedItem.sets ? (
                  <ExerciseDetail exercise={selectedItem} />
                ) : null}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Tools Section with MAS Calculator, Game Face Builder, etc.
function ToolsSection({ onSelect }: { onSelect: (item: any) => void }) {
  const tools = [
    {
      id: 'mas',
      name: 'MAS Calculator',
      description: 'Calculate your Maximum Aerobic Speed from test results',
      icon: Gauge,
      type: 'mas',
      color: '#D4FF00',
    },
    {
      id: 'gameface',
      name: 'Game Face Builder',
      description: 'Create your personal identity statement (Abrahams)',
      icon: User,
      type: 'gameface',
      color: '#8B5CF6',
    },
    {
      id: 'benchmarks',
      name: 'Strength Benchmarks',
      description: 'Track progress toward elite targets (Pintus)',
      icon: Target,
      type: 'benchmarks',
      color: '#EF4444',
    },
    {
      id: 'weekly',
      name: 'Weekly Planner',
      description: 'Set match day and generate MD-X microcycle',
      icon: Calendar,
      type: 'weekly',
      color: '#3B82F6',
    },
  ];

  return (
    <div className="space-y-4">
      {tools.map((tool) => (
        <button
          key={tool.id}
          onClick={() => onSelect(tool)}
          className="w-full bg-[#111111] rounded-2xl p-5 text-left border border-[#222222] hover:border-[#D4FF00] transition-all"
        >
          <div className="flex items-center gap-4">
            <div
              className="w-14 h-14 rounded-xl flex items-center justify-center"
              style={{ backgroundColor: `${tool.color}20` }}
            >
              <tool.icon className="w-7 h-7" style={{ color: tool.color }} />
            </div>
            <div className="flex-1">
              <p className="font-bold text-white text-lg">{tool.name}</p>
              <p className="text-sm text-gray-500">{tool.description}</p>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-500" />
          </div>
        </button>
      ))}

      {/* Conditioning Methods Quick Reference */}
      <div className="mt-6">
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
          Conditioning Methods (Pintus)
        </h3>
        <div className="space-y-2">
          {conditioningMethods.slice(0, 5).map((method) => (
            <div
              key={method.id}
              className="bg-[#111111] rounded-xl p-4 border border-[#222222]"
            >
              <p className="font-medium text-white">{method.name}</p>
              <p className="text-sm text-gray-500 mt-1">{method.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// MAS Calculator Component
function MASCalculator({ onClose }: { onClose: () => void }) {
  const [testType, setTestType] = useState<'beep' | 'distance' | 'time'>('beep');
  const [beepLevel, setBeepLevel] = useState(10);
  const [beepShuttle, setBeepShuttle] = useState(5);
  const [distance, setDistance] = useState(1500);
  const [timeMinutes, setTimeMinutes] = useState(5);
  const [timeSeconds, setTimeSeconds] = useState(30);
  const [mas, setMas] = useState<number | null>(null);
  const [savedMAS, setSavedMAS] = useState<number | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('laucha_mas');
    if (saved) setSavedMAS(parseFloat(saved));
  }, []);

  const calculateMAS = () => {
    let calculatedMAS = 0;

    if (testType === 'beep') {
      // Beep test MAS calculation
      // Approximate formula: MAS = 8 + 0.5 * (level - 1) + (shuttle - 1) * 0.083
      calculatedMAS = 8 + 0.5 * (beepLevel - 1) + (beepShuttle - 1) * 0.083;
    } else if (testType === 'distance') {
      // Distance time trial: MAS = distance (m) / time (s)
      const timeInSeconds = timeMinutes * 60 + timeSeconds;
      calculatedMAS = distance / timeInSeconds;
    } else {
      // Time trial for fixed distance: MAS = distance / time
      const timeInSeconds = timeMinutes * 60 + timeSeconds;
      calculatedMAS = distance / timeInSeconds;
    }

    setMas(parseFloat(calculatedMAS.toFixed(2)));
  };

  const saveMAS = () => {
    if (mas) {
      localStorage.setItem('laucha_mas', mas.toString());
      localStorage.setItem('laucha_mas_date', new Date().toISOString());
      setSavedMAS(mas);
    }
  };

  // Generate training zones based on MAS
  const getTrainingZones = (masValue: number) => {
    return {
      recovery: { min: (masValue * 0.5).toFixed(2), max: (masValue * 0.6).toFixed(2), label: '50-60% MAS' },
      aerobic: { min: (masValue * 0.6).toFixed(2), max: (masValue * 0.75).toFixed(2), label: '60-75% MAS' },
      threshold: { min: (masValue * 0.85).toFixed(2), max: (masValue * 0.95).toFixed(2), label: '85-95% MAS' },
      vo2max: { min: (masValue * 1.0).toFixed(2), max: (masValue * 1.1).toFixed(2), label: '100-110% MAS' },
      sprint: { min: (masValue * 1.2).toFixed(2), max: (masValue * 1.4).toFixed(2), label: '120-140% MAS' },
    };
  };

  const trainingZones = mas ? getTrainingZones(mas) : null;

  return (
    <div className="space-y-6">
      {/* Current MAS */}
      {savedMAS && (
        <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-400">Current MAS</p>
              <p className="text-3xl font-bold text-[#D4FF00]">{savedMAS} m/s</p>
            </div>
            <Activity className="w-8 h-8 text-[#D4FF00]" />
          </div>
        </div>
      )}

      {/* Test Type Selection */}
      <div className="bg-[#111111] rounded-xl p-4">
        <p className="text-sm text-gray-400 mb-3">Test Type</p>
        <div className="grid grid-cols-3 gap-2">
          {[
            { id: 'beep', label: 'Beep Test' },
            { id: 'distance', label: 'Time Trial' },
            { id: 'time', label: 'Distance Trial' },
          ].map((type) => (
            <button
              key={type.id}
              onClick={() => setTestType(type.id as typeof testType)}
              className={cn(
                'py-2 rounded-lg text-sm font-medium transition-all',
                testType === type.id
                  ? 'bg-[#D4FF00] text-black'
                  : 'bg-[#1A1A1A] text-gray-400'
              )}
            >
              {type.label}
            </button>
          ))}
        </div>
      </div>

      {/* Input Fields based on test type */}
      {testType === 'beep' && (
        <div className="bg-[#111111] rounded-xl p-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Level Reached</label>
            <input
              type="number"
              value={beepLevel}
              onChange={(e) => setBeepLevel(parseInt(e.target.value) || 0)}
              className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white text-center text-2xl font-bold focus:border-[#D4FF00] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-sm text-gray-400 mb-2">Shuttle Number</label>
            <input
              type="number"
              value={beepShuttle}
              onChange={(e) => setBeepShuttle(parseInt(e.target.value) || 0)}
              className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white text-center text-2xl font-bold focus:border-[#D4FF00] focus:outline-none"
            />
          </div>
        </div>
      )}

      {(testType === 'distance' || testType === 'time') && (
        <div className="bg-[#111111] rounded-xl p-4 space-y-4">
          <div>
            <label className="block text-sm text-gray-400 mb-2">Distance (meters)</label>
            <input
              type="number"
              value={distance}
              onChange={(e) => setDistance(parseInt(e.target.value) || 0)}
              className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white text-center text-2xl font-bold focus:border-[#D4FF00] focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-gray-400 mb-2">Minutes</label>
              <input
                type="number"
                value={timeMinutes}
                onChange={(e) => setTimeMinutes(parseInt(e.target.value) || 0)}
                className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white text-center text-2xl font-bold focus:border-[#D4FF00] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-sm text-gray-400 mb-2">Seconds</label>
              <input
                type="number"
                value={timeSeconds}
                onChange={(e) => setTimeSeconds(parseInt(e.target.value) || 0)}
                className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white text-center text-2xl font-bold focus:border-[#D4FF00] focus:outline-none"
              />
            </div>
          </div>
        </div>
      )}

      {/* Calculate Button */}
      <button
        onClick={calculateMAS}
        className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg active:bg-[#B8D900] active:scale-[0.98] transition-all"
      >
        Calculate MAS
      </button>

      {/* Results */}
      {mas && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-4"
        >
          <div className="bg-[#111111] rounded-xl p-6 text-center">
            <p className="text-sm text-gray-400 mb-2">Your Maximum Aerobic Speed</p>
            <p className="text-5xl font-bold text-[#D4FF00]">{mas} <span className="text-xl text-gray-400">m/s</span></p>
            <p className="text-sm text-gray-500 mt-2">
              {(mas * 3.6).toFixed(1)} km/h
            </p>
          </div>

          {/* Training Zones */}
          {trainingZones && (
            <div className="bg-[#111111] rounded-xl p-4">
              <h3 className="font-medium text-white mb-4">Training Zones (Pintus)</h3>
              <div className="space-y-3">
                {Object.entries(trainingZones).map(([key, zone]) => (
                  <div key={key} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm text-white capitalize">{key}</p>
                      <p className="text-xs text-gray-500">{zone.label}</p>
                    </div>
                    <p className="text-sm text-[#D4FF00]">{zone.min} - {zone.max} m/s</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Save Button */}
          <button
            onClick={saveMAS}
            className="w-full py-3 bg-[#111111] text-[#D4FF00] rounded-xl font-medium border border-[#D4FF00] flex items-center justify-center gap-2"
          >
            <Save className="w-4 h-4" />
            Save as Current MAS
          </button>
        </motion.div>
      )}

      {/* Info */}
      <div className="bg-[#111111] rounded-xl p-4">
        <h4 className="font-medium text-white mb-2">About MAS</h4>
        <p className="text-sm text-gray-400">
          Maximum Aerobic Speed is the lowest speed at which you reach VO2max. 
          It's used in Pintus conditioning protocols like the 30-30 intervals 
          (30s at 100% MAS, 30s at 50% MAS) to train your aerobic system.
        </p>
      </div>
    </div>
  );
}

// Game Face Builder Component
function GameFaceBuilder({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState(1);
  const [identityStatement, setIdentityStatement] = useState('');
  const [lookPhrase, setLookPhrase] = useState('');
  const [feelPhrase, setFeelPhrase] = useState('');
  const [savedStatement, setSavedStatement] = useState<string | null>(null);

  useEffect(() => {
    const saved = localStorage.getItem('laucha_gameface');
    if (saved) {
      setSavedStatement(saved);
      const parsed = JSON.parse(saved);
      setIdentityStatement(parsed.statement || '');
      setLookPhrase(parsed.look || '');
      setFeelPhrase(parsed.feel || '');
    }
  }, []);

  const exampleStatements = [
    "I am vocal, alert, and tactically dominant.",
    "I am the engine that drives the team forward.",
    "I am relentless in pursuit of every ball.",
    "I am calm under pressure and explosive in attack.",
    "I control the midfield with intelligence and intensity.",
  ];

  const lookExamples = ["Predator", "Assassin", "General", "Machine", "Warrior"];
  const feelExamples = ["Composed", "Explosive", "Dominant", "Focused", "Unstoppable"];

  const saveGameFace = () => {
    const gameFace = {
      statement: identityStatement,
      look: lookPhrase,
      feel: feelPhrase,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('laucha_gameface', JSON.stringify(gameFace));
    setSavedStatement(JSON.stringify(gameFace));
    setStep(4);
  };

  return (
    <div className="space-y-6">
      {step === 1 && (
        <>
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-purple-400" />
            </div>
            <h2 className="text-xl font-bold text-white">Your Game Face</h2>
            <p className="text-gray-500 mt-1">Create your identity statement (Abrahams method)</p>
          </div>

          {savedStatement && (
            <div className="bg-purple-500/10 rounded-xl p-4 border border-purple-500/30">
              <p className="text-sm text-purple-400 mb-1">Current Game Face</p>
              <p className="text-white font-medium">{JSON.parse(savedStatement).statement}</p>
            </div>
          )}

          <div className="bg-[#111111] rounded-xl p-4">
            <label className="block text-sm text-gray-400 mb-3">
              Write your identity statement. Start with "I am..."
            </label>
            <textarea
              value={identityStatement}
              onChange={(e) => setIdentityStatement(e.target.value)}
              placeholder="I am..."
              rows={3}
              className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white placeholder-gray-600 focus:border-[#D4FF00] focus:outline-none resize-none"
            />
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-2">Examples:</p>
            <div className="space-y-2">
              {exampleStatements.map((stmt, i) => (
                <button
                  key={i}
                  onClick={() => setIdentityStatement(stmt)}
                  className="w-full text-left px-3 py-2 bg-[#111111] rounded-lg text-sm text-gray-400 hover:text-white transition-colors"
                >
                  "{stmt}"
                </button>
              ))}
            </div>
          </div>

          <button
            onClick={() => setStep(2)}
            disabled={!identityStatement.trim()}
            className={cn(
              'w-full min-h-[56px] py-4 rounded-2xl font-bold text-lg transition-all',
              identityStatement.trim()
                ? 'bg-[#D4FF00] text-black'
                : 'bg-[#222222] text-gray-600'
            )}
          >
            Continue
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-purple-400" />
            </div>
            <h2 className="text-xl font-bold text-white">How do you LOOK?</h2>
            <p className="text-gray-500 mt-1">The physical presence you project</p>
          </div>

          <div className="bg-[#111111] rounded-xl p-4">
            <label className="block text-sm text-gray-400 mb-3">
              One word: How do you look on the pitch?
            </label>
            <input
              type="text"
              value={lookPhrase}
              onChange={(e) => setLookPhrase(e.target.value)}
              placeholder="e.g., Predator"
              className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white text-center text-xl font-bold placeholder-gray-600 focus:border-[#D4FF00] focus:outline-none"
            />
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-2">Suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {lookExamples.map((word) => (
                <button
                  key={word}
                  onClick={() => setLookPhrase(word)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-all',
                    lookPhrase === word
                      ? 'bg-[#D4FF00] text-black'
                      : 'bg-[#111111] text-gray-400 border border-[#222222]'
                  )}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(1)}
              className="flex-1 py-4 bg-[#111111] text-gray-300 rounded-xl font-medium"
            >
              Back
            </button>
            <button
              onClick={() => setStep(3)}
              disabled={!lookPhrase.trim()}
              className={cn(
                'flex-1 py-4 rounded-xl font-bold transition-all',
                lookPhrase.trim()
                  ? 'bg-[#D4FF00] text-black'
                  : 'bg-[#222222] text-gray-600'
              )}
            >
              Continue
            </button>
          </div>
        </>
      )}

      {step === 3 && (
        <>
          <div className="text-center">
            <div className="w-16 h-16 rounded-2xl bg-purple-500/10 flex items-center justify-center mx-auto mb-4">
              <User className="w-8 h-8 text-purple-400" />
            </div>
            <h2 className="text-xl font-bold text-white">How do you FEEL?</h2>
            <p className="text-gray-500 mt-1">The internal state you embody</p>
          </div>

          <div className="bg-[#111111] rounded-xl p-4">
            <label className="block text-sm text-gray-400 mb-3">
              One word: How do you feel on the pitch?
            </label>
            <input
              type="text"
              value={feelPhrase}
              onChange={(e) => setFeelPhrase(e.target.value)}
              placeholder="e.g., Unstoppable"
              className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white text-center text-xl font-bold placeholder-gray-600 focus:border-[#D4FF00] focus:outline-none"
            />
          </div>

          <div>
            <p className="text-xs text-gray-500 mb-2">Suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {feelExamples.map((word) => (
                <button
                  key={word}
                  onClick={() => setFeelPhrase(word)}
                  className={cn(
                    'px-4 py-2 rounded-full text-sm font-medium transition-all',
                    feelPhrase === word
                      ? 'bg-[#D4FF00] text-black'
                      : 'bg-[#111111] text-gray-400 border border-[#222222]'
                  )}
                >
                  {word}
                </button>
              ))}
            </div>
          </div>

          {/* Preview */}
          <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
            <p className="text-xs text-gray-400 mb-2">Your Game Face Preview</p>
            <p className="text-white font-medium">"{identityStatement}"</p>
            <p className="text-sm text-[#D4FF00] mt-2">
              I LOOK {lookPhrase}. I FEEL {feelPhrase || '...'}.
            </p>
          </div>

          <div className="flex gap-3">
            <button
              onClick={() => setStep(2)}
              className="flex-1 py-4 bg-[#111111] text-gray-300 rounded-xl font-medium"
            >
              Back
            </button>
            <button
              onClick={saveGameFace}
              disabled={!feelPhrase.trim()}
              className={cn(
                'flex-1 py-4 rounded-xl font-bold transition-all',
                feelPhrase.trim()
                  ? 'bg-[#D4FF00] text-black'
                  : 'bg-[#222222] text-gray-600'
              )}
            >
              Save Game Face
            </button>
          </div>
        </>
      )}

      {step === 4 && (
        <div className="text-center space-y-6">
          <div className="w-20 h-20 rounded-full bg-green-500/20 flex items-center justify-center mx-auto">
            <Target className="w-10 h-10 text-green-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold text-white">Game Face Set!</h2>
            <p className="text-gray-400 mt-2">Recite this every morning and before training</p>
          </div>

          <div className="bg-[#111111] rounded-xl p-6">
            <p className="text-lg text-white font-medium leading-relaxed">
              "{identityStatement}"
            </p>
            <div className="mt-4 pt-4 border-t border-[#222222]">
              <p className="text-[#D4FF00] font-bold text-lg">
                I LOOK {lookPhrase}. I FEEL {feelPhrase}.
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="w-full min-h-[56px] py-4 bg-[#D4FF00] text-black rounded-2xl font-bold text-lg"
          >
            Done
          </button>
        </div>
      )}
    </div>
  );
}

// Benchmarks Tracker Component
function BenchmarksTracker() {
  const [benchmarks, setBenchmarks] = useState<{ [key: string]: number }>({});
  const [bodyweight, setBodyweight] = useState(72.5);

  useEffect(() => {
    const saved = localStorage.getItem('laucha_benchmarks');
    if (saved) setBenchmarks(JSON.parse(saved));
    const savedBw = localStorage.getItem('laucha_bodyweight');
    if (savedBw) setBodyweight(parseFloat(savedBw));
  }, []);

  const saveBenchmark = (lift: string, value: number) => {
    const updated = { ...benchmarks, [lift]: value };
    setBenchmarks(updated);
    localStorage.setItem('laucha_benchmarks', JSON.stringify(updated));
  };

  const getProgress = (lift: string, target: number) => {
    const current = benchmarks[lift] || 0;
    return Math.min(100, (current / target) * 100);
  };

  const getPercentageOfBodyweight = (lift: string, multiplier: number) => {
    const current = benchmarks[lift] || 0;
    return (current / bodyweight).toFixed(2);
  };

  return (
    <div className="space-y-6">
      <div className="bg-[#111111] rounded-xl p-4">
        <label className="block text-sm text-gray-400 mb-2">Current Bodyweight (kg)</label>
        <input
          type="number"
          step="0.1"
          value={bodyweight}
          onChange={(e) => {
            const bw = parseFloat(e.target.value) || 0;
            setBodyweight(bw);
            localStorage.setItem('laucha_bodyweight', bw.toString());
          }}
          className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white text-center text-2xl font-bold focus:border-[#D4FF00] focus:outline-none"
        />
      </div>

      <div className="space-y-4">
        {strengthBenchmarks.map((benchmark) => (
          <div key={benchmark.lift} className="bg-[#111111] rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="font-medium text-white">{benchmark.lift}</p>
                <p className="text-xs text-gray-500">Target: {benchmark.ratio}</p>
              </div>
              <div className="text-right">
                <p className="text-lg font-bold text-[#D4FF00]">
                  {benchmarks[benchmark.lift] || 0} kg
                </p>
                <p className="text-xs text-gray-500">
                  {getPercentageOfBodyweight(benchmark.lift, 1)}x BW
                </p>
              </div>
            </div>

            {/* Progress bar */}
            <div className="h-2 bg-[#222222] rounded-full overflow-hidden mb-3">
              <div
                className="h-full bg-[#D4FF00] transition-all"
                style={{ width: `${getProgress(benchmark.lift, parseFloat(benchmark.eliteTarget.split('-')[0]))}%` }}
              />
            </div>

            {/* Quick input */}
            <div className="flex gap-2">
              <input
                type="number"
                placeholder="New PR"
                className="flex-1 bg-[#0A0A0A] border border-[#222222] rounded-lg px-3 py-2 text-white text-sm focus:border-[#D4FF00] focus:outline-none"
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    const value = parseFloat((e.target as HTMLInputElement).value);
                    if (value > 0) {
                      saveBenchmark(benchmark.lift, value);
                      (e.target as HTMLInputElement).value = '';
                    }
                  }
                }}
              />
              <button
                onClick={() => {
                  const input = document.querySelector(`input[placeholder="New PR"]`) as HTMLInputElement;
                  const value = parseFloat(input?.value || '0');
                  if (value > 0) {
                    saveBenchmark(benchmark.lift, value);
                    if (input) input.value = '';
                  }
                }}
                className="px-4 py-2 bg-[#D4FF00] text-black rounded-lg text-sm font-medium"
              >
                Save
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="bg-[#111111] rounded-xl p-4">
        <h4 className="font-medium text-white mb-2">Pintus Elite Standards</h4>
        <p className="text-sm text-gray-400">
          These are the strength targets for elite footballers. Focus on progressive overload 
          during Phase 2 (Loading) of your pre-season program.
        </p>
      </div>
    </div>
  );
}

// Weekly Planner Component
function WeeklyPlanner({ onClose }: { onClose: () => void }) {
  const [matchDay, setMatchDay] = useState<string>('');
  const [savedPlan, setSavedPlan] = useState<any>(null);

  useEffect(() => {
    const saved = localStorage.getItem('laucha_weekly_plan');
    if (saved) {
      const parsed = JSON.parse(saved);
      setSavedPlan(parsed);
      setMatchDay(parsed.matchDay || '');
    }
  }, []);

  const savePlan = () => {
    const plan = {
      matchDay,
      createdAt: new Date().toISOString(),
    };
    localStorage.setItem('laucha_weekly_plan', JSON.stringify(plan));
    setSavedPlan(plan);
  };

  // Generate next 7 days
  const getNextDays = () => {
    const days = [];
    for (let i = 0; i < 14; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);
      days.push(date.toISOString().split('T')[0]);
    }
    return days;
  };

  const getMDXForDate = (dateStr: string) => {
    if (!matchDay) return null;
    const selected = new Date(dateStr);
    const match = new Date(matchDay);
    const diff = Math.ceil((match.getTime() - selected.getTime()) / (1000 * 60 * 60 * 24));
    
    if (diff === 0) return 'MD';
    if (diff > 0) return `MD-${diff}`;
    return `MD+${Math.abs(diff)}`;
  };

  return (
    <div className="space-y-6">
      {savedPlan && (
        <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
          <div className="flex items-center gap-3">
            <Calendar className="w-6 h-6 text-[#D4FF00]" />
            <div>
              <p className="text-sm text-gray-400">Match Day Set</p>
              <p className="text-white font-medium">
                {new Date(savedPlan.matchDay).toLocaleDateString('en-US', { 
                  weekday: 'long', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </p>
            </div>
          </div>
        </div>
      )}

      <div className="bg-[#111111] rounded-xl p-4">
        <label className="block text-sm text-gray-400 mb-3">Select Match Day</label>
        <select
          value={matchDay}
          onChange={(e) => setMatchDay(e.target.value)}
          className="w-full bg-[#0A0A0A] border border-[#222222] rounded-lg px-4 py-3 text-white focus:border-[#D4FF00] focus:outline-none"
        >
          <option value="">Select a date</option>
          {getNextDays().map((date) => (
            <option key={date} value={date}>
              {new Date(date).toLocaleDateString('en-US', { 
                weekday: 'short', 
                month: 'short', 
                day: 'numeric' 
              })}
            </option>
          ))}
        </select>
      </div>

      {/* MD-X Preview */}
      {matchDay && (
        <div className="bg-[#111111] rounded-xl p-4">
          <h3 className="font-medium text-white mb-3">MD-X Microcycle Preview</h3>
          <div className="space-y-2">
            {getNextDays().slice(0, 7).map((date) => {
              const mdx = getMDXForDate(date);
              return (
                <div key={date} className="flex items-center justify-between py-2 border-b border-[#222222] last:border-0">
                  <span className="text-sm text-gray-400">
                    {new Date(date).toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  </span>
                  <span className={cn(
                    'text-sm font-medium',
                    mdx === 'MD' ? 'text-[#D4FF00]' : 'text-gray-300'
                  )}>
                    {mdx || '-'}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <button
        onClick={savePlan}
        disabled={!matchDay}
        className={cn(
          'w-full min-h-[56px] py-4 rounded-2xl font-bold text-lg transition-all',
          matchDay
            ? 'bg-[#D4FF00] text-black'
            : 'bg-[#222222] text-gray-600'
        )}
      >
        Save Weekly Plan
      </button>

      <div className="bg-[#111111] rounded-xl p-4">
        <h4 className="font-medium text-white mb-2">Pintus MD-X System</h4>
        <p className="text-sm text-gray-400">
          The MD-X system periodizes your training around match day. Set your match day 
          and the app will automatically show your training focus for each day.
        </p>
      </div>
    </div>
  );
}

// Existing list components (unchanged)
function ExerciseList({
  exercises,
  onSelect,
}: {
  exercises: typeof exercises;
  onSelect: (item: any) => void;
}) {
  const categories = ['bilateral', 'unilateral', 'posterior', 'plyometric', 'upper', 'core'];

  return (
    <div className="space-y-6">
      {categories.map((cat) => {
        const catExercises = exercises.filter((e) => e.category === cat);
        if (catExercises.length === 0) return null;

        return (
          <div key={cat}>
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
              {cat}
            </h3>
            <div className="space-y-2">
              {catExercises.map((exercise) => (
                <button
                  key={exercise.id}
                  onClick={() => onSelect(exercise)}
                  className="w-full bg-[#111111] rounded-xl p-4 text-left border border-[#222222] hover:border-[#D4FF00] transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-white">{exercise.name}</p>
                      <p className="text-sm text-gray-500">{exercise.primaryMuscle}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#D4FF00]">{exercise.sets} × {exercise.reps}</p>
                      <p className="text-xs text-gray-500">{exercise.rest}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function RecipeList({
  recipes,
  onSelect,
}: {
  recipes: typeof recipes;
  onSelect: (item: any) => void;
}) {
  const categories = ['fuelling', 'recovery', 'maintenance', 'pre_training', 'snack'];

  return (
    <div className="space-y-6">
      {categories.map((cat) => {
        const catRecipes = recipes.filter((r) => r.category === cat);
        if (catRecipes.length === 0) return null;

        return (
          <div key={cat}>
            <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
              {cat.replace('_', ' ')}
            </h3>
            <div className="space-y-2">
              {catRecipes.map((recipe) => (
                <button
                  key={recipe.id}
                  onClick={() => onSelect(recipe)}
                  className="w-full bg-[#111111] rounded-xl p-4 text-left border border-[#222222] hover:border-[#D4FF00] transition-all"
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="font-medium text-white">{recipe.name}</p>
                      <p className="text-sm text-gray-500">{recipe.timing?.join(', ')}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-[#D4FF00]">{recipe.protein}g protein</p>
                      <p className="text-xs text-gray-500">{recipe.calories} kcal</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}

function MentalList({
  tools,
  cues,
  onSelect,
}: {
  tools: typeof mentalTools;
  cues: typeof mentalCues;
  onSelect: (item: any) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
          Mental Tools
        </h3>
        <div className="space-y-2">
          {tools.map((tool) => (
            <button
              key={tool.id}
              onClick={() => onSelect(tool)}
              className="w-full bg-[#111111] rounded-xl p-4 text-left border border-[#222222] hover:border-[#D4FF00] transition-all"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-white">{tool.name}</p>
                  <p className="text-sm text-gray-500">{tool.category}</p>
                </div>
                <p className="text-sm text-[#D4FF00]">{tool.duration}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div>
        <h3 className="text-sm font-medium text-gray-400 uppercase tracking-wider mb-3">
          Quick Cues
        </h3>
        <div className="grid grid-cols-2 gap-2">
          {cues.map((cue, i) => (
            <div
              key={i}
              className="bg-[#111111] rounded-xl p-3 border border-[#222222]"
            >
              <p className="font-medium text-white text-sm">{cue.cue}</p>
              <p className="text-xs text-gray-500 mt-1">{cue.context.replace('_', ' ')}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function ExerciseDetail({ exercise }: { exercise: typeof exercises[0] }) {
  return (
    <div className="space-y-6">
      <div className="bg-[#111111] rounded-xl p-4">
        <p className="text-sm text-gray-400 mb-2">{exercise.category.toUpperCase()}</p>
        <p className="text-white">{exercise.primaryMuscle}</p>
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="bg-[#111111] rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-[#D4FF00]">{exercise.sets}</p>
          <p className="text-xs text-gray-500">Sets</p>
        </div>
        <div className="bg-[#111111] rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-[#D4FF00]">{exercise.reps}</p>
          <p className="text-xs text-gray-500">Reps</p>
        </div>
        <div className="bg-[#111111] rounded-xl p-4 text-center">
          <p className="text-2xl font-bold text-[#D4FF00]">{exercise.rest}</p>
          <p className="text-xs text-gray-500">Rest</p>
        </div>
      </div>

      <div className="bg-[#111111] rounded-xl p-4">
        <h4 className="font-medium text-white mb-3">CDM Relevance</h4>
        <p className="text-sm text-gray-400">
          As a defensive midfielder, this exercise develops the strength and power needed for
          explosive movements, change of direction, and physical duels.
        </p>
      </div>
    </div>
  );
}

function RecipeDetail({ recipe }: { recipe: typeof recipes[0] }) {
  return (
    <div className="space-y-6">
      <div className="bg-[#111111] rounded-xl p-4">
        <p className="text-sm text-gray-400 mb-2">{recipe.category?.toUpperCase()}</p>
        <p className="text-white">{recipe.timing?.join(', ')}</p>
      </div>

      <div className="grid grid-cols-4 gap-2">
        <div className="bg-[#111111] rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-[#D4FF00]">{recipe.protein}g</p>
          <p className="text-xs text-gray-500">Protein</p>
        </div>
        <div className="bg-[#111111] rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-[#D4FF00]">{recipe.carbs}g</p>
          <p className="text-xs text-gray-500">Carbs</p>
        </div>
        <div className="bg-[#111111] rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-[#D4FF00]">{recipe.fat}g</p>
          <p className="text-xs text-gray-500">Fat</p>
        </div>
        <div className="bg-[#111111] rounded-xl p-3 text-center">
          <p className="text-lg font-bold text-white">{recipe.calories}</p>
          <p className="text-xs text-gray-500">Kcal</p>
        </div>
      </div>

      <div className="bg-[#111111] rounded-xl p-4">
        <h4 className="font-medium text-white mb-2">Collins Method</h4>
        <p className="text-sm text-gray-400">
          This recipe is optimized for {recipe.category} days. The macronutrient profile supports
          your training goals and recovery needs.
        </p>
      </div>
    </div>
  );
}

function MentalDetail({ tool }: { tool: typeof mentalTools[0] }) {
  return (
    <div className="space-y-6">
      <div className="bg-[#111111] rounded-xl p-4">
        <div className="flex items-center gap-2 mb-2">
          <Clock className="w-4 h-4 text-[#D4FF00]" />
          <span className="text-sm text-gray-400">{tool.duration}</span>
        </div>
        <p className="text-sm text-gray-400 uppercase">{tool.category}</p>
      </div>

      <div className="bg-[#111111] rounded-xl p-4">
        <h4 className="font-medium text-white mb-2">Description</h4>
        <p className="text-sm text-gray-400">{tool.description}</p>
      </div>

      <div className="bg-[#111111] rounded-xl p-4">
        <h4 className="font-medium text-white mb-2">Abrahams Method</h4>
        <p className="text-sm text-gray-400">
          This mental tool is part of Dan Abrahams' performance psychology system for elite
          footballers. Regular practice builds mental resilience and competitive edge.
        </p>
      </div>
    </div>
  );
}
