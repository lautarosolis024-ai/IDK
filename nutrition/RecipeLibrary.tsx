'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChefHat,
  Clock,
  Flame,
  Wheat,
  Beef,
  Apple,
  ChevronRight,
  Heart,
  Search,
  Filter,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Collins Recipe Library
const RECIPES = {
  fueling: [
    {
      id: 'mexican-chicken',
      name: 'Mexican Chicken Stew with Quinoa',
      category: 'Fueling',
      goal: 'High Intensity Prep',
      time: '35 min',
      calories: 336,
      protein: 33.4,
      carbs: 34.7,
      fat: 6.0,
      ingredients: [
        '300g chicken breast, diced',
        '100g quinoa, uncooked',
        '1 can pinto beans, drained',
        '1 onion, diced',
        '1 red pepper, sliced',
        '2 tbsp chipotle paste',
        '400g chopped tomatoes',
        '1 tbsp olive oil',
        'Salt, pepper, cumin',
      ],
      instructions: [
        'Heat oil in large pan. Fry onion and pepper for 5 min.',
        'Add chipotle paste, cook 1 min.',
        'Add chicken, brown on all sides.',
        'Add tomatoes, beans, spices. Simmer 20 min.',
        'Serve over cooked quinoa.',
      ],
      timing: 'Post-training or dinner before match',
    },
    {
      id: 'moroccan-chicken',
      name: 'Moroccan Chicken with Sweet Potato Mash',
      category: 'Fueling',
      goal: 'High Intensity Prep',
      time: '40 min',
      calories: 460,
      protein: 39.0,
      carbs: 59.0,
      fat: 9.0,
      ingredients: [
        '300g chicken breast',
        '400g sweet potatoes',
        '2 tbsp ras-el-hanout',
        '200ml chicken stock',
        '1 tbsp honey',
        '1 lemon, juiced',
        '1 can chickpeas',
        'Fresh coriander',
      ],
      instructions: [
        'Rub chicken with spices. Brown in pan.',
        'Add stock, honey, lemon. Simmer 25 min.',
        'Add chickpeas for last 10 min.',
        'Boil sweet potatoes 15 min, mash.',
        'Serve chicken over mash, top with coriander.',
      ],
      timing: 'Pre-match day dinner',
    },
    {
      id: 'thai-prawn',
      name: 'Thai Prawn & Ginger Noodles',
      category: 'Fueling',
      goal: 'Low-calorie Fueling',
      time: '20 min',
      calories: 426,
      protein: 24.0,
      carbs: 59.0,
      fat: 9.0,
      ingredients: [
        '175g raw king prawns',
        '100g rice noodles',
        '2 tbsp red curry paste',
        '150ml orange juice',
        '1 tbsp fish sauce',
        '2cm ginger, grated',
        '2 cloves garlic',
        '100g mange tout',
      ],
      instructions: [
        'Cook noodles according to package.',
        'Stir-fry garlic and ginger 1 min.',
        'Add curry paste, orange juice, fish sauce.',
        'Add prawns, cook 3 min until pink.',
        'Toss in noodles and mange tout.',
      ],
      timing: 'Quick post-training meal',
    },
  ],
  maintenance: [
    {
      id: 'salmon-pasta',
      name: 'Salmon Pasta with Peas',
      category: 'Maintenance',
      goal: 'Recovery',
      time: '25 min',
      calories: 463,
      protein: 25.0,
      carbs: 44.0,
      fat: 19.0,
      ingredients: [
        '150g wholewheat fusilli',
        '150g salmon fillet',
        '100g frozen peas',
        '2 tbsp low-fat crème fraîche',
        '1 lemon, zest and juice',
        'Fresh chives',
        'Salt, pepper',
      ],
      instructions: [
        'Cook pasta. Add peas for last 2 min.',
        'Pan-fry or bake salmon 12-15 min.',
        'Flake salmon into pasta.',
        'Stir in crème fraîche, lemon, chives.',
        'Season and serve.',
      ],
      timing: 'Rest day dinner',
    },
    {
      id: 'chicken-wrap',
      name: 'Spicy Chicken & Avocado Wraps',
      category: 'Maintenance',
      goal: 'Recovery',
      time: '15 min',
      calories: 403,
      protein: 29.0,
      carbs: 32.0,
      fat: 16.0,
      ingredients: [
        '200g chicken breast',
        '2 seeded wraps',
        '1 avocado',
        '100g roasted red peppers',
        '1 lime, juiced',
        '1 tsp chili flakes',
        'Handful spinach',
      ],
      instructions: [
        'Season chicken with lime, chili. Pan-fry 6 min each side.',
        'Slice chicken thinly.',
        'Mash avocado, spread on wraps.',
        'Layer chicken, peppers, spinach.',
        'Roll and slice in half.',
      ],
      timing: 'Rest day lunch',
    },
    {
      id: 'crab-omelette',
      name: 'Crab & Asparagus Omelette',
      category: 'Maintenance',
      goal: 'Body Composition',
      time: '15 min',
      calories: 285,
      protein: 28.0,
      carbs: 8.0,
      fat: 15.0,
      ingredients: [
        '3 eggs',
        '100g white crab meat',
        '80g asparagus, trimmed',
        '1 tbsp chives',
        '1 tbsp olive oil',
        'Salt, pepper',
      ],
      instructions: [
        'Blanch asparagus 2 min.',
        'Whisk eggs, season.',
        'Heat oil, pour eggs. Cook 2 min.',
        'Add crab, asparagus to one half.',
        'Fold omelette, serve.',
      ],
      timing: 'Rest day breakfast',
    },
  ],
  breakfast: [
    {
      id: 'mexican-beans',
      name: 'Mexican Beans & Avocado on Toast',
      category: 'Breakfast',
      goal: 'Vegan Fueling',
      time: '15 min',
      calories: 368,
      protein: 12.0,
      carbs: 30.0,
      fat: 19.0,
      ingredients: [
        '2 slices seeded bread',
        '1 can black beans',
        '1 avocado',
        '2 tomatoes, diced',
        '1 tsp cumin',
        '1 tsp chipotle paste',
        'Fresh coriander',
      ],
      instructions: [
        'Heat beans with cumin, chipotle.',
        'Toast bread.',
        'Mash half avocado, spread on toast.',
        'Top with beans, fresh tomato salsa.',
        'Garnish with coriander.',
      ],
      timing: 'Pre-training breakfast',
    },
    {
      id: 'apple-porridge',
      name: 'Apple & Linseed Porridge',
      category: 'Breakfast',
      goal: 'Digestion-friendly',
      time: '10 min',
      calories: 236,
      protein: 8.0,
      carbs: 38.0,
      fat: 5.0,
      ingredients: [
        '50g oats',
        '200ml skimmed milk',
        '1 apple, grated',
        '1 tbsp ground linseed',
        '100g probiotic yogurt',
        'Cinnamon',
      ],
      instructions: [
        'Cook oats with milk, apple, cinnamon.',
        'Stir in linseed.',
        'Top with yogurt.',
      ],
      timing: 'Gentle start to the day',
    },
  ],
};

type Recipe = typeof RECIPES.fueling[0];

interface RecipeLibraryProps {
  onRecipeSelect?: (recipe: Recipe) => void;
}

export default function RecipeLibrary({ onRecipeSelect }: RecipeLibraryProps) {
  const [selectedCategory, setSelectedCategory] = useState<'fueling' | 'maintenance' | 'breakfast'>('fueling');
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { key: 'fueling', name: 'Fueling', icon: Flame, color: '#ef4444' },
    { key: 'maintenance', name: 'Recovery', icon: Heart, color: '#22c55e' },
    { key: 'breakfast', name: 'Breakfast', icon: Apple, color: '#f59e0b' },
  ] as const;

  const currentRecipes = RECIPES[selectedCategory].filter(r =>
    r.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <ChefHat className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">Recipe Library</div>
            <div className="text-xs text-gray-400">Collins performance recipes</div>
          </div>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="Search recipes..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-[#1A1A1A] rounded-xl pl-10 pr-4 py-2 text-sm text-white focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
          />
        </div>
      </div>

      {/* Category Tabs */}
      <div className="flex border-b border-[#222222]">
        {categories.map((cat) => {
          const Icon = cat.icon;
          return (
            <button
              key={cat.key}
              onClick={() => setSelectedCategory(cat.key)}
              className={cn(
                'flex-1 py-3 text-center flex items-center justify-center gap-2 transition-all',
                selectedCategory === cat.key
                  ? 'border-b-2 text-white'
                  : 'text-gray-400'
              )}
              style={{
                borderColor: selectedCategory === cat.key ? cat.color : 'transparent',
                color: selectedCategory === cat.key ? cat.color : undefined,
              }}
            >
              <Icon className="w-4 h-4" />
              <span className="text-sm font-medium">{cat.name}</span>
            </button>
          );
        })}
      </div>

      {/* Recipe List */}
      <div className="divide-y divide-[#222222] max-h-80 overflow-y-auto">
        {currentRecipes.map((recipe) => (
          <button
            key={recipe.id}
            onClick={() => setSelectedRecipe(recipe)}
            className="w-full p-4 flex items-center justify-between hover:bg-[#1A1A1A] transition-colors"
          >
            <div className="text-left">
              <div className="font-medium text-white">{recipe.name}</div>
              <div className="flex items-center gap-3 mt-1">
                <span className="text-xs text-gray-400 flex items-center gap-1">
                  <Clock className="w-3 h-3" />
                  {recipe.time}
                </span>
                <span className="text-xs text-gray-400">{recipe.calories} kcal</span>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right text-xs">
                <div className="text-red-400">P: {recipe.protein}g</div>
                <div className="text-yellow-400">C: {recipe.carbs}g</div>
              </div>
              <ChevronRight className="w-4 h-4 text-gray-400" />
            </div>
          </button>
        ))}
      </div>

      {/* Recipe Detail Modal */}
      <AnimatePresence>
        {selectedRecipe && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 overflow-y-auto"
          >
            <div className="min-h-screen flex flex-col">
              {/* Header */}
              <div className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-[#222222] p-4">
                <button
                  onClick={() => setSelectedRecipe(null)}
                  className="text-gray-400 hover:text-white"
                >
                  ← Back to recipes
                </button>
              </div>

              {/* Content */}
              <div className="flex-1 p-4 space-y-6">
                <div>
                  <h1 className="text-2xl font-bold text-white">{selectedRecipe.name}</h1>
                  <div className="flex items-center gap-3 mt-2 text-sm text-gray-400">
                    <span>{selectedRecipe.category}</span>
                    <span>•</span>
                    <span>{selectedRecipe.goal}</span>
                    <span>•</span>
                    <span>{selectedRecipe.time}</span>
                  </div>
                </div>

                {/* Macros */}
                <div className="grid grid-cols-4 gap-2">
                  <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
                    <div className="text-xs text-gray-400">Calories</div>
                    <div className="text-lg font-bold text-white">{selectedRecipe.calories}</div>
                  </div>
                  <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
                    <div className="text-xs text-gray-400">Protein</div>
                    <div className="text-lg font-bold text-red-400">{selectedRecipe.protein}g</div>
                  </div>
                  <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
                    <div className="text-xs text-gray-400">Carbs</div>
                    <div className="text-lg font-bold text-yellow-400">{selectedRecipe.carbs}g</div>
                  </div>
                  <div className="bg-[#1A1A1A] rounded-xl p-3 text-center">
                    <div className="text-xs text-gray-400">Fat</div>
                    <div className="text-lg font-bold text-green-400">{selectedRecipe.fat}g</div>
                  </div>
                </div>

                {/* Timing */}
                <div className="bg-[#D4FF00]/10 rounded-xl p-4 border border-[#D4FF00]/30">
                  <div className="text-sm text-[#D4FF00] font-medium">Best Timing</div>
                  <div className="text-white">{selectedRecipe.timing}</div>
                </div>

                {/* Ingredients */}
                <div>
                  <h3 className="font-semibold text-white mb-3">Ingredients</h3>
                  <div className="space-y-2">
                    {selectedRecipe.ingredients.map((ing, i) => (
                      <div key={i} className="flex items-center gap-2 text-sm">
                        <div className="w-2 h-2 rounded-full bg-[#D4FF00]" />
                        <span className="text-gray-300">{ing}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Instructions */}
                <div>
                  <h3 className="font-semibold text-white mb-3">Instructions</h3>
                  <div className="space-y-3">
                    {selectedRecipe.instructions.map((step, i) => (
                      <div key={i} className="flex items-start gap-3">
                        <div
                          className="w-6 h-6 rounded-full bg-[#D4FF00] text-black text-sm font-bold flex items-center justify-center flex-shrink-0"
                        >
                          {i + 1}
                        </div>
                        <span className="text-gray-300">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Footer */}
              <div className="p-4 border-t border-[#222222]">
                <button
                  onClick={() => {
                    onRecipeSelect?.(selectedRecipe);
                    setSelectedRecipe(null);
                  }}
                  className="w-full py-4 rounded-xl bg-[#D4FF00] text-black font-bold"
                >
                  Log This Meal
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Quick Stats */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex justify-between text-xs text-gray-400">
          <span>{RECIPES.fueling.length + RECIPES.maintenance.length + RECIPES.breakfast.length} recipes</span>
          <span>From Collins methodology</span>
        </div>
      </div>
    </div>
  );
}
