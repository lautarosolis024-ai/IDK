'use client';

import { motion } from 'framer-motion';
import { X, Plus, Clock, Flame, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button';

interface RecipeCardProps {
  recipe: {
    id: string;
    name: string;
    category: string;
    calories: number;
    proteinG: number;
    carbsG: number;
    fatG: number;
    timing: string;
    ingredients: string[];
    instructions?: string[];
  };
  onClose: () => void;
  onAdd: () => void;
}

const categoryColors: Record<string, string> = {
  pre_training: '#D4FF00',
  post_training: '#22C55E',
  fuelling: '#3B82F6',
  recovery: '#8B5CF6',
  maintenance: '#F97316',
  snack: '#EC4899',
  breakfast: '#FBBF24',
};

const categoryLabels: Record<string, string> = {
  pre_training: 'Pre-Training',
  post_training: 'Post-Training',
  fuelling: 'Fuelling',
  recovery: 'Recovery',
  maintenance: 'Maintenance',
  snack: 'Snack',
  breakfast: 'Breakfast',
};

export default function RecipeCard({ recipe, onClose, onAdd }: RecipeCardProps) {
  const categoryColor = categoryColors[recipe.category] || '#D4FF00';
  const categoryLabel = categoryLabels[recipe.category] || recipe.category;

  const defaultInstructions = [
    'Prepare all ingredients as listed above.',
    'Follow cooking method appropriate for this recipe.',
    'Portion to your needs and enjoy.',
    'Store any leftovers in the refrigerator for up to 2 days.',
  ];

  const instructions = recipe.instructions || defaultInstructions;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 flex items-end"
    >
      <div className="absolute inset-0" onClick={onClose} />

      <motion.div
        initial={{ y: '100%' }}
        animate={{ y: 0 }}
        exit={{ y: '100%' }}
        transition={{ type: 'spring', damping: 25 }}
        className="relative w-full bg-[#111111] rounded-t-3xl max-h-[90vh] overflow-hidden"
      >
        {/* Handle */}
        <div className="flex justify-center py-3">
          <div className="w-10 h-1 bg-gray-600 rounded-full" />
        </div>

        {/* Header */}
        <div className="px-4 pb-4 border-b border-[#222222]">
          <div className="flex items-start justify-between">
            <div className="flex-1">
              <div
                className="text-xs font-medium mb-1 uppercase tracking-wider"
                style={{ color: categoryColor }}
              >
                {categoryLabel}
              </div>
              <h2 className="text-xl font-bold">{recipe.name}</h2>
              <div className="flex items-center gap-2 mt-2 text-sm text-gray-400">
                <Clock className="w-4 h-4" />
                <span>{recipe.timing}</span>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg bg-[#1A1A1A] hover:bg-[#222222] transition-colors"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </div>

        {/* Nutritional Info */}
        <div className="px-4 py-4 border-b border-[#222222]">
          <div className="grid grid-cols-4 gap-3">
            <div className="text-center">
              <div className="text-2xl font-bold">{recipe.calories}</div>
              <div className="text-xs text-gray-500">kcal</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold" style={{ color: '#D4FF00' }}>
                {recipe.carbsG}
              </div>
              <div className="text-xs text-gray-500">carbs</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-red-400">{recipe.proteinG}</div>
              <div className="text-xs text-gray-500">protein</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-orange-400">{recipe.fatG}</div>
              <div className="text-xs text-gray-500">fat</div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="px-4 py-4 overflow-y-auto" style={{ maxHeight: 'calc(90vh - 300px)' }}>
          {/* Ingredients */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-gray-400 mb-3">Ingredients</h3>
            <div className="space-y-2">
              {recipe.ingredients.map((ingredient, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-3 bg-[#1A1A1A] rounded-xl"
                >
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold"
                    style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}
                  >
                    {index + 1}
                  </div>
                  <span className="text-sm">{ingredient}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Instructions */}
          <div>
            <h3 className="text-sm font-medium text-gray-400 mb-3">Instructions</h3>
            <div className="space-y-3">
              {instructions.map((step, index) => (
                <div key={index} className="flex gap-3">
                  <div
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0"
                    style={{ backgroundColor: `${categoryColor}20`, color: categoryColor }}
                  >
                    {index + 1}
                  </div>
                  <p className="text-sm text-gray-300">{step}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-[#222222] bg-[#111111]">
          <Button
            onClick={onAdd}
            className="w-full py-6 bg-[#D4FF00] text-black hover:bg-[#BFE000] font-bold text-lg rounded-xl"
          >
            <Plus className="w-5 h-5 mr-2" />
            Add to Today's Log
          </Button>
        </div>
      </motion.div>
    </motion.div>
  );
}
