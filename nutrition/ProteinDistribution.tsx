'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Beef,
  Clock,
  Check,
  AlertCircle,
  Moon,
  Sun,
  Coffee,
  Utensils,
  ChevronRight,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface ProteinDistributionProps {
  bodyweight: number;
  currentProtein?: number;
  onLogProtein?: (meal: string, grams: number) => void;
}

// Collins methodology: 1.6-2.2 g/kg, distributed every 3-4 hours
// Pre-sleep: 40g casein

interface MealSlot {
  id: string;
  name: string;
  time: string;
  target: number;
  icon: React.ReactNode;
  logged: number;
  foods: string[];
}

export default function ProteinDistribution({
  bodyweight,
  currentProtein = 0,
  onLogProtein,
}: ProteinDistributionProps) {
  const [meals, setMeals] = useState<MealSlot[]>([]);
  const [expandedMeal, setExpandedMeal] = useState<string | null>(null);

  // Calculate daily protein target (Collins: 1.6-2.2 g/kg, we'll use 1.8 for free agent)
  const dailyTarget = Math.round(bodyweight * 1.8);
  const totalLogged = meals.reduce((sum, m) => sum + m.logged, 0);
  const progress = totalLogged / dailyTarget;

  // Initialize meal slots based on Collins methodology
  useEffect(() => {
    const now = new Date();
    const hour = now.getHours();

    // Determine which meals should be shown based on time
    const defaultMeals: MealSlot[] = [
      {
        id: 'breakfast',
        name: 'Breakfast',
        time: '7:00 AM',
        target: 30,
        icon: <Sun className="w-4 h-4" />,
        logged: 0,
        foods: [],
      },
      {
        id: 'midam',
        name: 'Mid-AM Snack',
        time: '10:00 AM',
        target: 25,
        icon: <Coffee className="w-4 h-4" />,
        logged: 0,
        foods: [],
      },
      {
        id: 'lunch',
        name: 'Lunch',
        time: '1:00 PM',
        target: 35,
        icon: <Utensils className="w-4 h-4" />,
        logged: 0,
        foods: [],
      },
      {
        id: 'midpm',
        name: 'Mid-PM Snack',
        time: '4:00 PM',
        target: 25,
        icon: <Coffee className="w-4 h-4" />,
        logged: 0,
        foods: [],
      },
      {
        id: 'dinner',
        name: 'Dinner',
        time: '7:00 PM',
        target: 35,
        icon: <Utensils className="w-4 h-4" />,
        logged: 0,
        foods: [],
      },
      {
        id: 'presleep',
        name: 'Pre-Sleep',
        time: '9:30 PM',
        target: 40, // Collins: 40g casein pre-sleep
        icon: <Moon className="w-4 h-4" />,
        logged: 0,
        foods: [],
      },
    ];

    // Load saved data from localStorage
    const today = new Date().toDateString();
    const saved = localStorage.getItem(`laucha_protein_${today}`);
    if (saved) {
      const savedMeals = JSON.parse(saved);
      defaultMeals.forEach((meal) => {
        if (savedMeals[meal.id]) {
          meal.logged = savedMeals[meal.id].logged;
          meal.foods = savedMeals[meal.id].foods || [];
        }
      });
    }

    setMeals(defaultMeals);
  }, [bodyweight]);

  // Save to localStorage when meals change
  useEffect(() => {
    const today = new Date().toDateString();
    const data: Record<string, { logged: number; foods: string[] }> = {};
    meals.forEach((m) => {
      data[m.id] = { logged: m.logged, foods: m.foods };
    });
    localStorage.setItem(`laucha_protein_${today}`, JSON.stringify(data));
  }, [meals]);

  const handleAddProtein = (mealId: string, grams: number, food: string) => {
    setMeals(
      meals.map((m) => {
        if (m.id === mealId) {
          return {
            ...m,
            logged: m.logged + grams,
            foods: [...m.foods, food],
          };
        }
        return m;
      })
    );
    onLogProtein?.(mealId, grams);
  };

  // Quick protein sources
  const PROTEIN_SOURCES = [
    { food: 'Chicken Breast (100g)', grams: 31 },
    { food: 'Greek Yogurt (150g)', grams: 15 },
    { food: 'Eggs (2 large)', grams: 12 },
    { food: 'Whey Protein', grams: 25 },
    { food: 'Tuna (100g)', grams: 25 },
    { food: 'Salmon (100g)', grams: 20 },
    { food: 'Cottage Cheese (150g)', grams: 18 },
    { food: 'Casein Shake', grams: 25 },
    { food: 'Turkey (100g)', grams: 29 },
    { food: 'Beef (100g)', grams: 26 },
    { food: 'Protein Bar', grams: 20 },
    { food: 'Milk (250ml)', grams: 8 },
  ];

  // Protein clock visualization
  const getMealStatus = (meal: MealSlot) => {
    if (meal.logged >= meal.target) return 'complete';
    if (meal.logged > 0) return 'partial';
    return 'pending';
  };

  // Current time indicator
  const getCurrentMealIndex = () => {
    const hour = new Date().getHours();
    if (hour < 9) return 0;
    if (hour < 11) return 1;
    if (hour < 14) return 2;
    if (hour < 17) return 3;
    if (hour < 20) return 4;
    return 5;
  };

  const currentMealIndex = getCurrentMealIndex();

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header with circular progress */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
              <Beef className="w-5 h-5 text-[#D4FF00]" />
            </div>
            <div>
              <div className="font-semibold text-white">Protein Clock</div>
              <div className="text-xs text-gray-400">Distributed every 3-4 hours</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-white">{totalLogged}g</div>
            <div className="text-xs text-gray-400">of {dailyTarget}g daily</div>
          </div>
        </div>

        {/* Circular progress */}
        <div className="relative w-32 h-32 mx-auto">
          <svg className="w-full h-full transform -rotate-90">
            <circle
              cx="64"
              cy="64"
              r="56"
              stroke="#222222"
              strokeWidth="12"
              fill="none"
            />
            <motion.circle
              cx="64"
              cy="64"
              r="56"
              stroke="#D4FF00"
              strokeWidth="12"
              fill="none"
              strokeLinecap="round"
              strokeDasharray={352}
              strokeDashoffset={352 - 352 * Math.min(1, progress)}
              initial={{ strokeDashoffset: 352 }}
              animate={{ strokeDashoffset: 352 - 352 * Math.min(1, progress) }}
              transition={{ duration: 0.5 }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <div className="text-3xl font-black text-white">{Math.round(progress * 100)}%</div>
            <div className="text-xs text-gray-400">complete</div>
          </div>
        </div>

        {/* Meal slots as clock segments */}
        <div className="grid grid-cols-6 gap-1 mt-4">
          {meals.map((meal, i) => {
            const status = getMealStatus(meal);
            return (
              <div
                key={meal.id}
                className={cn(
                  'h-2 rounded-full transition-all',
                  status === 'complete'
                    ? 'bg-[#D4FF00]'
                    : status === 'partial'
                    ? 'bg-[#D4FF00]/50'
                    : i === currentMealIndex
                    ? 'bg-[#222222] animate-pulse'
                    : 'bg-[#222222]'
                )}
              />
            );
          })}
        </div>
      </div>

      {/* Meal list */}
      <div className="divide-y divide-[#222222]">
        {meals.map((meal, i) => {
          const status = getMealStatus(meal);
          const isExpanded = expandedMeal === meal.id;
          const isCurrent = i === currentMealIndex;
          const percentage = (meal.logged / meal.target) * 100;

          return (
            <div key={meal.id}>
              <button
                onClick={() => setExpandedMeal(isExpanded ? null : meal.id)}
                className={cn(
                  'w-full p-4 flex items-center justify-between',
                  isCurrent && 'bg-[#D4FF00]/5'
                )}
              >
                <div className="flex items-center gap-3">
                  <div
                    className={cn(
                      'w-8 h-8 rounded-lg flex items-center justify-center',
                      status === 'complete'
                        ? 'bg-[#D4FF00]/20 text-[#D4FF00]'
                        : 'bg-[#222222] text-gray-400'
                    )}
                  >
                    {status === 'complete' ? <Check className="w-4 h-4" /> : meal.icon}
                  </div>
                  <div className="text-left">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-white">{meal.name}</span>
                      {isCurrent && (
                        <span className="text-[10px] bg-[#D4FF00] text-black px-1.5 py-0.5 rounded-full font-semibold">
                          NOW
                        </span>
                      )}
                    </div>
                    <span className="text-xs text-gray-400">{meal.time}</span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <div className="text-right">
                    <div className="text-lg font-semibold text-white">
                      {meal.logged}<span className="text-sm text-gray-400">/{meal.target}g</span>
                    </div>
                    {percentage > 100 && (
                      <div className="text-[10px] text-green-500">+{meal.logged - meal.target}g bonus</div>
                    )}
                  </div>
                  <ChevronRight
                    className={cn(
                      'w-4 h-4 text-gray-400 transition-transform',
                      isExpanded && 'rotate-90'
                    )}
                  />
                </div>
              </button>

              {/* Expanded meal content */}
              {isExpanded && (
                <motion.div
                  initial={{ height: 0 }}
                  animate={{ height: 'auto' }}
                  className="bg-[#0A0A0A] overflow-hidden"
                >
                  {/* Progress bar for this meal */}
                  <div className="px-4 pt-2">
                    <div className="h-2 bg-[#222222] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-[#D4FF00] rounded-full transition-all"
                        style={{ width: `${Math.min(100, percentage)}%` }}
                      />
                    </div>
                  </div>

                  {/* Quick add buttons */}
                  <div className="p-4">
                    <div className="text-xs text-gray-400 mb-3">Quick Add Protein</div>
                    <div className="grid grid-cols-3 gap-2">
                      {PROTEIN_SOURCES.slice(0, 9).map((source) => (
                        <button
                          key={source.food}
                          onClick={() => handleAddProtein(meal.id, source.grams, source.food)}
                          className="bg-[#1A1A1A] rounded-lg p-2 text-center hover:bg-[#222222] transition-colors"
                        >
                          <div className="text-[11px] text-white truncate">{source.food.split('(')[0]}</div>
                          <div className="text-xs text-[#D4FF00]">+{source.grams}g</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Logged foods for this meal */}
                  {meal.foods.length > 0 && (
                    <div className="px-4 pb-4">
                      <div className="text-xs text-gray-400 mb-2">Logged</div>
                      <div className="flex flex-wrap gap-2">
                        {meal.foods.map((food, i) => (
                          <span key={i} className="text-xs bg-[#222222] px-2 py-1 rounded-full text-gray-300">
                            {food}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Pre-sleep specific info */}
                  {meal.id === 'presleep' && (
                    <div className="p-4 bg-[#D4FF00]/5 border-t border-[#222222]">
                      <div className="flex items-start gap-2">
                        <Moon className="w-4 h-4 text-[#D4FF00] mt-0.5" />
                        <div>
                          <div className="text-sm font-medium text-white">Collins Pre-Sleep Protocol</div>
                          <div className="text-xs text-gray-400 mt-1">
                            40g casein before bed increases overnight muscle protein synthesis.
                            Casein digests slowly, feeding muscles for 7+ hours.
                          </div>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </div>
          );
        })}
      </div>

      {/* Collins tip */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <AlertCircle className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-white font-medium">Collins Method:</span> Distribute protein evenly across 6 meals. 
            Your body can only use ~30g per meal for muscle building efficiently.
          </div>
        </div>
      </div>
    </div>
  );
}
