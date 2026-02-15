'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  X,
  Droplets,
  Apple,
  Coffee,
  Utensils,
  Plus,
  Minus,
  Check,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Sun,
  Moon,
  Timer,
  Flame,
  Scale,
  Target,
  Info,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { 
  carbohydratePeriodization, 
  proteinRequirements, 
  performancePlates, 
  handPortioning,
  matchDayNutrition,
  supplements,
  recipes
} from '@/lib/performance-data';

interface DailyNutritionProps {
  onComplete: () => void;
  onClose: () => void;
}

type DayType = 'rest' | 'moderate' | 'high' | 'match';
type MealType = 'breakfast' | 'lunch' | 'dinner' | 'snack' | 'pre_training' | 'post_training' | 'pre_sleep';

export default function DailyNutrition({ onComplete, onClose }: DailyNutritionProps) {
  const [dayType, setDayType] = useState<DayType>('moderate');
  const [hydration, setHydration] = useState(0);
  const [meals, setMeals] = useState<Record<MealType, typeof recipes.fuelling[0] | null>>({
    breakfast: null,
    lunch: null,
    dinner: null,
    snack: null,
    pre_training: null,
    post_training: null,
    pre_sleep: null,
  });
  const [supplementsTaken, setSupplementsTaken] = useState<Record<string, boolean>>({});
  const [showInfo, setShowInfo] = useState<string | null>(null);
  const [expandedSection, setExpandedSection] = useState<string | null>('targets');

  // Get training type from localStorage
  const [bodyweight, setBodyweight] = useState(72.5);

  useEffect(() => {
    const today = new Date().toDateString();
    const checkIn = localStorage.getItem(`laucha_checkin_${today}`);
    if (checkIn) {
      const data = JSON.parse(checkIn);
      setBodyweight(data.bodyweight || 72.5);
    }
  }, []);

  // Calculate targets based on day type
  const getCarbTarget = () => {
    const target = carbohydratePeriodization.find(c => 
      c.load.toLowerCase().includes(dayType === 'rest' ? 'low' : 
                                    dayType === 'match' ? 'competition' : 
                                    dayType === 'high' ? 'high intensity' : 'moderate')
    );
    if (!target) return { min: 5, max: 7, label: 'Maintenance' };
    const match = target.intake.match(/(\d+)-(\d+)/);
    return match ? { 
      min: parseInt(match[1]), 
      max: parseInt(match[2]), 
      label: target.strategy 
    } : { min: 5, max: 7, label: 'Maintenance' };
  };

  const carbTarget = getCarbTarget();
  const targetCarbsG = Math.round(((carbTarget.min + carbTarget.max) / 2) * bodyweight);
  const targetProteinG = Math.round(2.0 * bodyweight); // 2.0 g/kg for strength athletes
  const targetFatG = Math.round(0.8 * bodyweight); // ~0.8 g/kg
  const targetCalories = Math.round((targetCarbsG * 4) + (targetProteinG * 4) + (targetFatG * 9));

  // Calculate totals from meals
  const totalProtein = Object.values(meals)
    .filter(Boolean)
    .reduce((sum, meal) => sum + (meal?.protein || 0), 0);
  const totalCarbs = Object.values(meals)
    .filter(Boolean)
    .reduce((sum, meal) => sum + (meal?.carbs || 0), 0);
  const totalFat = Object.values(meals)
    .filter(Boolean)
    .reduce((sum, meal) => sum + (meal?.fat || 0), 0);
  const totalCalories = Object.values(meals)
    .filter(Boolean)
    .reduce((sum, meal) => sum + (meal?.kcal || 0), 0);

  const addHydration = (ml: number) => {
    setHydration((prev) => Math.max(0, prev + ml));
  };

  const handleMealSelect = (mealType: MealType, recipe: typeof recipes.fuelling[0]) => {
    setMeals((prev) => ({
      ...prev,
      [mealType]: prev[mealType]?.name === recipe.name ? null : recipe,
    }));
  };

  const getAllRecipes = () => {
    return [...recipes.fuelling, ...recipes.maintenance, ...recipes.breakfast, ...recipes.snack];
  };

  return (
    <div className="fixed inset-0 bg-black z-[100] overflow-y-auto">
      {/* Header */}
      <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-10">
        <div className="flex items-center justify-between px-4 py-4">
          <button onClick={onClose} className="p-2 -ml-2 text-gray-400">
            <X className="w-6 h-6" />
          </button>
          <h2 className="text-lg font-bold text-white">Nutrition Today</h2>
          <button onClick={onComplete} className="text-[#D4FF00] font-medium">
            Done
          </button>
        </div>
      </header>

      <div className="px-4 py-6 space-y-6">
        {/* Training Day Type */}
        <div className="bg-[#111111] rounded-2xl p-5">
          <label className="block text-sm text-gray-400 mb-3">Training Day Type</label>
          <div className="grid grid-cols-4 gap-2">
            {[
              { type: 'rest', label: 'Rest' },
              { type: 'moderate', label: 'Moderate' },
              { type: 'high', label: 'High' },
              { type: 'match', label: 'Match' },
            ].map(({ type, label }) => (
              <button
                key={type}
                onClick={() => setDayType(type as DayType)}
                className={cn(
                  'py-3 rounded-xl text-sm font-medium transition-all touch-manipulation',
                  dayType === type
                    ? 'bg-[#D4FF00] text-black'
                    : 'bg-[#1A1A1A] text-gray-400 active:bg-[#222222]'
                )}
              >
                {label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#D4FF00] mt-2">{carbTarget.label}</p>
        </div>

        {/* Targets Overview */}
        <div className="bg-[#111111] rounded-2xl p-5">
          <button
            onClick={() => setExpandedSection(expandedSection === 'targets' ? null : 'targets')}
            className="flex items-center justify-between w-full"
          >
            <div className="flex items-center gap-2">
              <Target className="w-5 h-5 text-[#D4FF00]" />
              <span className="font-medium text-white">Daily Targets</span>
            </div>
            {expandedSection === 'targets' ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {expandedSection === 'targets' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-4 space-y-4"
            >
              <div className="grid grid-cols-4 gap-3 text-center">
                <div className="bg-[#0A0A0A] rounded-xl p-3">
                  <p className={cn(
                    "text-xl font-bold",
                    totalCarbs >= targetCarbsG * 0.9 ? "text-[#D4FF00]" : "text-white"
                  )}>
                    {totalCarbs}
                  </p>
                  <p className="text-xs text-gray-500">/{targetCarbsG}g</p>
                  <p className="text-[10px] text-gray-600 mt-1">Carbs</p>
                </div>
                <div className="bg-[#0A0A0A] rounded-xl p-3">
                  <p className={cn(
                    "text-xl font-bold",
                    totalProtein >= targetProteinG * 0.9 ? "text-[#D4FF00]" : "text-white"
                  )}>
                    {totalProtein}
                  </p>
                  <p className="text-xs text-gray-500">/{targetProteinG}g</p>
                  <p className="text-[10px] text-gray-600 mt-1">Protein</p>
                </div>
                <div className="bg-[#0A0A0A] rounded-xl p-3">
                  <p className="text-xl font-bold text-white">{totalFat}</p>
                  <p className="text-xs text-gray-500">/{targetFatG}g</p>
                  <p className="text-[10px] text-gray-600 mt-1">Fat</p>
                </div>
                <div className="bg-[#0A0A0A] rounded-xl p-3">
                  <p className="text-xl font-bold text-white">{totalCalories}</p>
                  <p className="text-xs text-gray-500">/{targetCalories}</p>
                  <p className="text-[10px] text-gray-600 mt-1">kcal</p>
                </div>
              </div>

              {/* Carb Periodization Info */}
              <div className="bg-[#0A0A0A] rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-2">Carb Targets by Load:</p>
                <div className="space-y-1 text-xs">
                  {carbohydratePeriodization.map((c, i) => (
                    <div key={i} className="flex justify-between text-gray-500">
                      <span>{c.load.split('(')[0].trim()}</span>
                      <span>{c.intake}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Hydration Tracker */}
        <div className="bg-[#111111] rounded-2xl p-5">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Droplets className="w-5 h-5 text-blue-400" />
              <span className="font-medium text-white">Hydration</span>
            </div>
            <span className="text-[#D4FF00] font-bold">{hydration} ml</span>
          </div>

          <div className="flex gap-2 mb-3">
            <button
              onClick={() => addHydration(-250)}
              className="w-12 h-12 rounded-xl bg-[#1A1A1A] text-gray-400 flex items-center justify-center touch-manipulation"
            >
              <Minus className="w-5 h-5" />
            </button>
            <div className="flex-1 h-12 bg-[#1A1A1A] rounded-xl flex items-center justify-center gap-2">
              {[250, 500, 750].map((ml) => (
                <button
                  key={ml}
                  onClick={() => addHydration(ml)}
                  className="px-3 py-2 bg-[#222222] rounded-lg text-sm text-gray-300 hover:bg-[#D4FF00] hover:text-black transition-all touch-manipulation"
                >
                  +{ml}
                </button>
              ))}
            </div>
            <button
              onClick={() => addHydration(250)}
              className="w-12 h-12 rounded-xl bg-[#D4FF00] text-black flex items-center justify-center touch-manipulation"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          <div className="h-2 bg-[#1A1A1A] rounded-full overflow-hidden">
            <div
              className="h-full bg-blue-400 transition-all"
              style={{ width: `${Math.min((hydration / 3500) * 100, 100)}%` }}
            />
          </div>
          <p className="text-xs text-gray-500 mt-2">Target: 3500ml (based on activity)</p>
        </div>

        {/* Performance Plate Visual */}
        <div className="bg-[#111111] rounded-2xl p-5">
          <button
            onClick={() => setExpandedSection(expandedSection === 'plate' ? null : 'plate')}
            className="flex items-center justify-between w-full"
          >
            <div className="flex items-center gap-2">
              <Utensils className="w-5 h-5 text-[#D4FF00]" />
              <span className="font-medium text-white">Performance Plate</span>
            </div>
            {expandedSection === 'plate' ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {expandedSection === 'plate' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-4"
            >
              <div className="grid grid-cols-2 gap-3">
                {/* Fuelling Plate */}
                <div className="bg-[#0A0A0A] rounded-xl p-4">
                  <p className="text-sm font-medium text-white mb-2">Fuelling</p>
                  <p className="text-xs text-gray-500 mb-3">{performancePlates.fuelling.purpose}</p>
                  <div className="aspect-square rounded-full border-4 border-[#D4FF00]/30 relative">
                    <div className="absolute top-1/4 left-1/4 w-1/2 h-1/2 rounded-full bg-[#D4FF00]/20 flex items-center justify-center">
                      <span className="text-xs text-[#D4FF00]">1/3</span>
                    </div>
                    <div className="absolute top-0 left-0 w-full h-1/2 border-b border-[#D4FF00]/30" />
                    <div className="absolute top-1/2 left-0 w-full h-1/2" />
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    ⅓ Protein • ⅓ Carbs • ⅓ Veg
                  </p>
                </div>

                {/* Maintenance Plate */}
                <div className="bg-[#0A0A0A] rounded-xl p-4">
                  <p className="text-sm font-medium text-white mb-2">Maintenance</p>
                  <p className="text-xs text-gray-500 mb-3">{performancePlates.maintenance.purpose}</p>
                  <div className="aspect-square rounded-full border-4 border-blue-400/30 relative flex items-center justify-center">
                    <div className="text-center">
                      <p className="text-xs text-blue-400">1.5 Protein</p>
                      <p className="text-xs text-blue-400">1.5 Veg</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-400 mt-2 text-center">
                    High Protein • Low Carb
                  </p>
                </div>
              </div>

              {/* Hand Portioning Guide */}
              <div className="mt-4 bg-[#0A0A0A] rounded-xl p-3">
                <p className="text-xs text-gray-400 mb-2">Hand Portioning Guide:</p>
                <div className="space-y-2">
                  {handPortioning.map((item, i) => (
                    <div key={i} className="flex justify-between text-xs">
                      <span className="text-gray-400">{item.component}</span>
                      <span className="text-white">{item.visual} = {item.metric}</span>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </div>

        {/* Meal Planning */}
        <div className="space-y-4">
          <h3 className="font-medium text-white">Today's Meals</h3>

          {Object.entries(meals).map(([mealType, selectedRecipe]) => (
            <div key={mealType} className="bg-[#111111] rounded-xl p-4">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2">
                  {mealType === 'breakfast' && <Sun className="w-4 h-4 text-gray-400" />}
                  {mealType === 'lunch' && <Apple className="w-4 h-4 text-gray-400" />}
                  {mealType === 'dinner' && <Moon className="w-4 h-4 text-gray-400" />}
                  {mealType === 'snack' && <Coffee className="w-4 h-4 text-gray-400" />}
                  {mealType === 'pre_training' && <Flame className="w-4 h-4 text-orange-400" />}
                  {mealType === 'post_training' && <Timer className="w-4 h-4 text-blue-400" />}
                  {mealType === 'pre_sleep' && <Moon className="w-4 h-4 text-purple-400" />}
                  <span className="font-medium text-white capitalize">
                    {mealType.replace('_', ' ')}
                  </span>
                </div>
                {selectedRecipe && (
                  <span className="text-xs text-[#D4FF00]">{selectedRecipe.protein}g protein</span>
                )}
              </div>

              {selectedRecipe ? (
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white">{selectedRecipe.name}</p>
                    <p className="text-xs text-gray-500">
                      {selectedRecipe.kcal} kcal | {selectedRecipe.carbs}g carbs | {selectedRecipe.fat}g fat
                    </p>
                  </div>
                  <button
                    onClick={() => handleMealSelect(mealType as MealType, selectedRecipe)}
                    className="text-red-400 text-sm touch-manipulation"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {getAllRecipes()
                    .filter((r) => {
                      if (mealType === 'breakfast') return r.name.toLowerCase().includes('porridge') || r.name.toLowerCase().includes('omelette');
                      if (mealType === 'pre_sleep') return r.name.toLowerCase().includes('yogurt');
                      if (mealType === 'snack') return r.kcal < 200 || r.name.toLowerCase().includes('yogurt');
                      return r.kcal >= 300;
                    })
                    .slice(0, 3)
                    .map((recipe) => (
                      <button
                        key={recipe.name}
                        onClick={() => handleMealSelect(mealType as MealType, recipe)}
                        className="flex-shrink-0 px-3 py-2 bg-[#1A1A1A] rounded-lg text-sm text-gray-300 hover:bg-[#D4FF00] hover:text-black transition-all touch-manipulation"
                      >
                        {recipe.name}
                      </button>
                    ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Match Day Protocols */}
        {dayType === 'match' && (
          <div className="bg-[#D4FF00]/10 rounded-2xl p-5 border border-[#D4FF00]/30">
            <h3 className="font-medium text-[#D4FF00] mb-4">Match Day Protocol</h3>
            
            <div className="space-y-3">
              <div className="bg-[#0A0A0A] rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Pre-Match Meal (3-4h before)</p>
                <p className="text-white text-sm">1-3 g/kg easy-to-digest carbs</p>
              </div>

              <div className="bg-[#0A0A0A] rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">In-Game Fueling</p>
                <p className="text-white text-sm">30-60g carbs/hour (warmup + halftime)</p>
              </div>

              <div className="bg-[#0A0A0A] rounded-xl p-3">
                <p className="text-xs text-gray-500 mb-1">Post-Match Recovery</p>
                <p className="text-white text-sm">
                  Replenish: 1.2g/kg/h carbs<br/>
                  Repair: 0.3-0.4g/kg protein<br/>
                  Rehydrate: 150% of weight lost
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Supplements */}
        <div className="bg-[#111111] rounded-2xl p-5">
          <button
            onClick={() => setExpandedSection(expandedSection === 'supplements' ? null : 'supplements')}
            className="flex items-center justify-between w-full"
          >
            <div className="flex items-center gap-2">
              <Apple className="w-5 h-5 text-[#D4FF00]" />
              <span className="font-medium text-white">Supplements</span>
            </div>
            {expandedSection === 'supplements' ? (
              <ChevronUp className="w-5 h-5 text-gray-400" />
            ) : (
              <ChevronDown className="w-5 h-5 text-gray-400" />
            )}
          </button>

          {expandedSection === 'supplements' && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="mt-4 space-y-2"
            >
              {Object.entries(supplements).map(([name, data]) => (
                <div key={name} className="bg-[#0A0A0A] rounded-xl p-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={supplementsTaken[name] || false}
                        onChange={() => setSupplementsTaken(prev => ({ ...prev, [name]: !prev[name] }))}
                        className="w-4 h-4 rounded accent-[#D4FF00]"
                      />
                      <span className="font-medium text-white capitalize">{name}</span>
                    </div>
                    <span className="text-xs text-gray-500">{data.dose}</span>
                  </div>
                  {'timing' in data && (
                    <p className="text-xs text-gray-500 mt-1 ml-6">
                      Timing: {data.timing}
                    </p>
                  )}
                </div>
              ))}
            </motion.div>
          )}
        </div>

        {/* Meal Timing Reminders - Collins Method */}
        <div className="bg-[#D4FF00]/10 rounded-2xl p-5 border border-[#D4FF00]/30">
          <h3 className="font-medium text-[#D4FF00] mb-4 flex items-center gap-2">
            <Timer className="w-5 h-5" />
            Critical Timing Windows (Collins Method)
          </h3>
          
          <div className="space-y-3">
            {/* Pre-Training */}
            <div className="bg-[#0A0A0A] rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Pre-Training Fuel</span>
                <span className="text-xs text-[#D4FF00]">3-4h before</span>
              </div>
              <p className="text-xs text-gray-400">1-3 g/kg easy-to-digest carbs. Add 30-60g in the hour before.</p>
            </div>

            {/* In-Game/Training Fueling */}
            <div className="bg-[#0A0A0A] rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">During Training</span>
                <span className="text-xs text-[#D4FF00]">Every hour</span>
              </div>
              <p className="text-xs text-gray-400">30-60g carbs/hour for sessions over 60 min. Split: warmup + halftime.</p>
            </div>

            {/* Post-Training Recovery */}
            <div className="bg-[#0A0A0A] rounded-xl p-3">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Post-Training Window</span>
                <span className="text-xs text-red-400">Within 4 hours</span>
              </div>
              <p className="text-xs text-gray-400">Replenish: 1.2g/kg/h carbs. Repair: 0.3-0.4g/kg protein.</p>
            </div>

            {/* Pre-Sleep Casein */}
            <div className="bg-[#0A0A0A] rounded-xl p-3 border-l-4 border-purple-500">
              <div className="flex items-center justify-between mb-2">
                <span className="text-white font-medium">Pre-Sleep Casein</span>
                <span className="text-xs text-purple-400">30 min before bed</span>
              </div>
              <p className="text-xs text-gray-400">
                <span className="text-purple-400 font-medium">CRITICAL:</span> 40g casein protein increases overnight muscle synthesis and next-morning metabolic rate.
              </p>
              <div className="mt-2 flex items-center gap-2">
                <input
                  type="checkbox"
                  id="casein-reminder"
                  className="w-4 h-4 rounded accent-purple-500"
                />
                <label htmlFor="casein-reminder" className="text-xs text-gray-500">
                  Remind me tonight
                </label>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
