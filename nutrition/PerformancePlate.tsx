'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Utensils,
  Wheat,
  Beef,
  Apple,
  Droplets,
  ChevronDown,
  ChevronUp,
  Info,
  Check,
  Camera,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Collins Performance Plate methodology
const PLATE_TYPES = {
  fueling: {
    name: 'Fueling Plate',
    description: 'High intensity training days & pre-match',
    color: '#ef4444',
    sections: [
      { name: 'Protein', portion: '1/3', visual: '33%', color: '#ef4444', grams: '25-35g' },
      { name: 'Carbs', portion: '1/3', visual: '33%', color: '#f59e0b', grams: '40-60g' },
      { name: 'Veg/Fruit', portion: '1/3', visual: '33%', color: '#22c55e', grams: '150-200g' },
    ],
    when: 'MD-4, MD-3, MD-2 training days',
  },
  maintenance: {
    name: 'Maintenance Plate',
    description: 'Rest days & recovery sessions',
    color: '#22c55e',
    sections: [
      { name: 'Protein', portion: '1.5', visual: '37.5%', color: '#ef4444', grams: '35-45g' },
      { name: 'Vegetables', portion: '1.5', visual: '37.5%', color: '#22c55e', grams: '200-250g' },
      { name: 'Healthy Fats', portion: '1', visual: '25%', color: '#84cc16', grams: '15-20g' },
    ],
    when: 'MD+1, MD+2, rest days',
  },
};

// Hand portion guide from Collins
const HAND_PORTIONS = {
  protein: {
    name: 'Protein',
    hand: 'Palm',
    description: 'Size of your palm (without fingers)',
    grams: '25-35g',
    examples: ['Chicken breast', 'Fish fillet', 'Lean beef', 'Tofu slab'],
    icon: Beef,
  },
  carbs: {
    name: 'Carbohydrates',
    hand: 'Cupped Hand',
    description: 'What you can hold in a cupped hand',
    grams: '40-60g',
    examples: ['Rice', 'Pasta', 'Oats', 'Potato'],
    icon: Wheat,
  },
  vegetables: {
    name: 'Vegetables',
    hand: 'Two Hands',
    description: 'Two cupped handfuls',
    grams: '150-200g',
    examples: ['Broccoli', 'Spinach', 'Peppers', 'Mixed salad'],
    icon: Apple,
  },
  fats: {
    name: 'Healthy Fats',
    hand: 'Thumb',
    description: 'Size of your thumb',
    grams: '10-15g',
    examples: ['Olive oil', 'Nuts', 'Avocado', 'Nut butter'],
    icon: Droplets,
  },
};

// Sample food suggestions
const FOOD_SUGGESTIONS = {
  protein: [
    { name: 'Chicken Breast', amount: '100g', protein: '31g', carbs: '0g', fat: '3.6g' },
    { name: 'Salmon Fillet', amount: '100g', protein: '20g', carbs: '0g', fat: '13g' },
    { name: 'Greek Yogurt', amount: '150g', protein: '15g', carbs: '6g', fat: '0g' },
    { name: 'Eggs', amount: '2 large', protein: '12g', carbs: '1g', fat: '10g' },
    { name: 'Lean Beef', amount: '100g', protein: '26g', carbs: '0g', fat: '10g' },
  ],
  carbs: [
    { name: 'Brown Rice', amount: '150g cooked', protein: '4g', carbs: '45g', fat: '2g' },
    { name: 'Sweet Potato', amount: '150g', protein: '2g', carbs: '34g', fat: '0g' },
    { name: 'Pasta', amount: '150g cooked', protein: '6g', carbs: '48g', fat: '1g' },
    { name: 'Oats', amount: '50g dry', protein: '7g', carbs: '30g', fat: '3g' },
    { name: 'Quinoa', amount: '150g cooked', protein: '6g', carbs: '30g', fat: '3g' },
  ],
  vegetables: [
    { name: 'Broccoli', amount: '150g', protein: '5g', carbs: '10g', fat: '0g' },
    { name: 'Spinach', amount: '100g', protein: '3g', carbs: '4g', fat: '0g' },
    { name: 'Mixed Salad', amount: '150g', protein: '2g', carbs: '6g', fat: '0g' },
    { name: 'Peppers', amount: '100g', protein: '1g', carbs: '6g', fat: '0g' },
    { name: 'Asparagus', amount: '100g', protein: '2g', carbs: '4g', fat: '0g' },
  ],
  fats: [
    { name: 'Olive Oil', amount: '1 tbsp', protein: '0g', carbs: '0g', fat: '14g' },
    { name: 'Avocado', amount: '1/2 medium', protein: '2g', carbs: '9g', fat: '15g' },
    { name: 'Almonds', amount: '20 nuts', protein: '4g', carbs: '6g', fat: '14g' },
    { name: 'Peanut Butter', amount: '1 tbsp', protein: '4g', carbs: '4g', fat: '8g' },
  ],
};

interface PerformancePlateProps {
  isTrainingDay?: boolean;
  mdxDay?: string | null;
}

export default function PerformancePlate({ isTrainingDay = true, mdxDay }: PerformancePlateProps) {
  const [selectedPlate, setSelectedPlate] = useState<'fueling' | 'maintenance'>('fueling');
  const [showHandGuide, setShowHandGuide] = useState(false);
  const [showFoodSuggestions, setShowFoodSuggestions] = useState<string | null>(null);
  const [platePhoto, setPlatePhoto] = useState<string | null>(null);

  // Auto-select plate based on MD-X day
  useEffect(() => {
    if (mdxDay) {
      const fuelingDays = ['MD-4', 'MD-3', 'MD-2', 'MD-1', 'MD'];
      const maintenanceDays = ['MD+1', 'MD+2'];
      
      if (fuelingDays.includes(mdxDay)) {
        setSelectedPlate('fueling');
      } else if (maintenanceDays.includes(mdxDay)) {
        setSelectedPlate('maintenance');
      }
    }
  }, [mdxDay]);

  const currentPlate = PLATE_TYPES[selectedPlate];

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Utensils className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">Performance Plate</div>
            <div className="text-xs text-gray-400">Collins visual nutrition</div>
          </div>
        </div>

        {/* Plate Type Toggle */}
        <div className="grid grid-cols-2 gap-2">
          {Object.entries(PLATE_TYPES).map(([key, plate]) => (
            <button
              key={key}
              onClick={() => setSelectedPlate(key as 'fueling' | 'maintenance')}
              className={cn(
                'p-3 rounded-xl border text-center transition-all',
                selectedPlate === key
                  ? 'border-[#D4FF00] bg-[#D4FF00]/10'
                  : 'border-[#222222] bg-[#1A1A1A]'
              )}
            >
              <div className="font-medium text-white text-sm">{plate.name}</div>
              <div className="text-[10px] text-gray-400">{plate.when}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Visual Plate */}
      <div className="p-6 flex justify-center">
        <div className="relative w-48 h-48">
          {/* Plate background */}
          <div className="absolute inset-0 rounded-full bg-[#222222] border-4 border-[#333333]" />
          
          {/* Plate sections */}
          {currentPlate.sections.map((section, i) => {
            const rotation = i * 120 - 90;
            return (
              <motion.div
                key={section.name}
                className="absolute inset-4 rounded-full"
                style={{
                  background: `conic-gradient(from ${rotation}deg, ${section.color} ${section.visual}, transparent ${section.visual})`,
                }}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: i * 0.1 }}
              />
            );
          })}
          
          {/* Center labels */}
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-20 h-20 rounded-full bg-[#111111] border-2 border-[#333333] flex flex-col items-center justify-center">
              <div className="text-[10px] text-gray-400">Plate</div>
              <div className="text-xs font-bold text-white">{currentPlate.name.split(' ')[0]}</div>
            </div>
          </div>
        </div>
      </div>

      {/* Plate Legend */}
      <div className="px-4 pb-4">
        <div className="grid grid-cols-3 gap-2">
          {currentPlate.sections.map((section) => (
            <div
              key={section.name}
              className="bg-[#1A1A1A] rounded-xl p-2 text-center"
            >
              <div
                className="w-4 h-4 rounded-full mx-auto mb-1"
                style={{ backgroundColor: section.color }}
              />
              <div className="text-xs font-medium text-white">{section.name}</div>
              <div className="text-[10px] text-gray-400">{section.portion}</div>
              <div className="text-[10px] text-[#D4FF00]">{section.grams}</div>
            </div>
          ))}
        </div>
      </div>

      {/* When to use */}
      <div className="px-4 pb-4">
        <div className="bg-[#0A0A0A] rounded-xl p-3 border border-[#222222]">
          <div className="text-xs text-gray-400 mb-1">When to use</div>
          <div className="text-sm text-white">{currentPlate.when}</div>
          <div className="text-xs text-gray-500 mt-1">{currentPlate.description}</div>
        </div>
      </div>

      {/* Hand Portion Guide Toggle */}
      <button
        onClick={() => setShowHandGuide(!showHandGuide)}
        className="w-full p-4 border-t border-[#222222] flex items-center justify-between"
      >
        <span className="text-sm text-gray-400">Hand Portion Guide</span>
        {showHandGuide ? (
          <ChevronUp className="w-4 h-4 text-gray-400" />
        ) : (
          <ChevronDown className="w-4 h-4 text-gray-400" />
        )}
      </button>

      {showHandGuide && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          className="border-t border-[#222222] overflow-hidden"
        >
          <div className="p-4 grid grid-cols-2 gap-3">
            {Object.entries(HAND_PORTIONS).map(([key, portion]) => {
              const Icon = portion.icon;
              return (
                <div key={key} className="bg-[#1A1A1A] rounded-xl p-3">
                  <div className="flex items-center gap-2 mb-2">
                    <Icon className="w-4 h-4 text-[#D4FF00]" />
                    <span className="text-sm font-medium text-white">{portion.name}</span>
                  </div>
                  <div className="text-xs text-gray-400">{portion.hand}</div>
                  <div className="text-xs text-gray-500">{portion.description}</div>
                  <div className="text-xs text-[#D4FF00] mt-1">≈ {portion.grams}</div>
                </div>
              );
            })}
          </div>
        </motion.div>
      )}

      {/* Food Suggestions Toggle */}
      <button
        onClick={() => setShowFoodSuggestions(showFoodSuggestions ? null : 'protein')}
        className="w-full p-4 border-t border-[#222222] flex items-center justify-between"
      >
        <span className="text-sm text-gray-400">Food Suggestions</span>
        <ChevronDown
          className={cn(
            'w-4 h-4 text-gray-400 transition-transform',
            showFoodSuggestions && 'rotate-180'
          )}
        />
      </button>

      {showFoodSuggestions && (
        <motion.div
          initial={{ height: 0 }}
          animate={{ height: 'auto' }}
          className="border-t border-[#222222] overflow-hidden"
        >
          {/* Category tabs */}
          <div className="flex border-b border-[#222222]">
            {Object.keys(FOOD_SUGGESTIONS).map((cat) => (
              <button
                key={cat}
                onClick={() => setShowFoodSuggestions(cat)}
                className={cn(
                  'flex-1 py-2 text-xs font-medium capitalize',
                  showFoodSuggestions === cat
                    ? 'text-[#D4FF00] border-b-2 border-[#D4FF00]'
                    : 'text-gray-400'
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Food list */}
          <div className="p-4 space-y-2 max-h-48 overflow-y-auto">
            {FOOD_SUGGESTIONS[showFoodSuggestions as keyof typeof FOOD_SUGGESTIONS]?.map((food) => (
              <div
                key={food.name}
                className="bg-[#1A1A1A] rounded-lg p-3 flex items-center justify-between"
              >
                <div>
                  <div className="text-sm text-white">{food.name}</div>
                  <div className="text-xs text-gray-400">{food.amount}</div>
                </div>
                <div className="text-right text-xs">
                  <div className="text-gray-400">
                    P: <span className="text-red-400">{food.protein}</span>
                  </div>
                  <div className="text-gray-400">
                    C: <span className="text-yellow-400">{food.carbs}</span>
                  </div>
                  <div className="text-gray-400">
                    F: <span className="text-green-400">{food.fat}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      )}

      {/* Collins Tip */}
      <div className="p-4 bg-[#D4FF00]/5 border-t border-[#D4FF00]/20">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Collins Tip:</span>{' '}
            No need to weigh everything. Your hand travels with you! 
            One palm of protein, one cupped hand of carbs, two hands of veg.
          </div>
        </div>
      </div>
    </div>
  );
}
