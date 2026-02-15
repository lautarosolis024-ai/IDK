'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import {
  Search,
  Wheat,
  TrendingDown,
  TrendingUp,
  Minus,
  Info,
  Star,
  ChevronDown,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// GI Food Database from Collins methodology
const GI_FOODS = [
  // LOW GI (0-55) - Best for sustained energy
  { name: 'Porridge Oats', gi: 42, category: 'grains', recommended: true, note: 'Collins breakfast staple' },
  { name: 'Whole Grain Rice', gi: 45, category: 'grains', recommended: true, note: 'Better than white rice' },
  { name: 'Buckwheat', gi: 49, category: 'grains', recommended: true, note: 'Complete protein source' },
  { name: 'Quinoa', gi: 53, category: 'grains', recommended: true, note: 'High protein grain' },
  { name: 'Lentils', gi: 32, category: 'legumes', recommended: true, note: 'Great for recovery days' },
  { name: 'Chickpeas', gi: 36, category: 'legumes', recommended: true, note: 'Humus, curries, salads' },
  { name: 'Kidney Beans', gi: 34, category: 'legumes', recommended: true, note: 'Mexican dishes' },
  { name: 'Apple', gi: 38, category: 'fruits', recommended: true, note: 'Pre-training snack' },
  { name: 'Orange', gi: 43, category: 'fruits', recommended: true, note: 'Vitamin C + carbs' },
  { name: 'Pear', gi: 38, category: 'fruits', recommended: false, note: 'Slow digesting' },
  { name: 'Greek Yogurt', gi: 36, category: 'dairy', recommended: true, note: 'Protein + low GI carbs' },
  { name: 'Milk (Skim)', gi: 32, category: 'dairy', recommended: false, note: 'Good recovery drink base' },
  { name: 'Sweet Potato', gi: 54, category: 'vegetables', recommended: true, note: 'Collins favorite' },
  { name: 'Carrots', gi: 41, category: 'vegetables', recommended: false, note: 'Great roasted' },
  { name: 'Cooled Pasta (Resistant Starch)', gi: 38, category: 'special', recommended: true, note: 'Cook, cool, reheat!' },
  { name: 'Cooled Rice (Resistant Starch)', gi: 37, category: 'special', recommended: true, note: 'Lower GI when cooled' },
  
  // MEDIUM GI (56-69) - Moderate use
  { name: 'Brown Rice', gi: 68, category: 'grains', recommended: false, note: 'Better than white' },
  { name: 'Couscous', gi: 65, category: 'grains', recommended: false, note: 'Quick prep' },
  { name: 'Banana (ripe)', gi: 62, category: 'fruits', recommended: true, note: 'Good pre-training' },
  { name: 'Banana (slightly green)', gi: 42, category: 'fruits', recommended: true, note: 'Lower GI option' },
  { name: 'Grapes', gi: 59, category: 'fruits', recommended: false, note: 'Easy to overeat' },
  { name: 'Basmati Rice', gi: 57, category: 'grains', recommended: true, note: 'Best white rice option' },
  { name: 'Potato (boiled)', gi: 59, category: 'vegetables', recommended: false, note: 'Higher when mashed' },
  
  // HIGH GI (70+) - Use strategically
  { name: 'White Rice', gi: 72, category: 'grains', recommended: false, note: 'Post-match only' },
  { name: 'White Bread', gi: 75, category: 'grains', recommended: false, note: 'Avoid if possible' },
  { name: 'Pasta (fresh)', gi: 62, category: 'grains', recommended: false, note: 'Al dente is lower GI' },
  { name: 'Pasta (overcooked)', gi: 78, category: 'grains', recommended: false, note: 'Higher GI when soft' },
  { name: 'Potato (baked)', gi: 85, category: 'vegetables', recommended: false, note: 'Very high GI' },
  { name: 'Potato (mashed)', gi: 87, category: 'vegetables', recommended: false, note: 'Fast digesting' },
  { name: 'Sports Drink', gi: 95, category: 'special', recommended: true, note: 'In-game fuel only' },
  { name: 'Dates', gi: 103, category: 'fruits', recommended: true, note: 'Excellent pre-match' },
  { name: 'Watermelon', gi: 76, category: 'fruits', recommended: false, note: 'Fast digesting' },
  { name: 'Rice Cakes', gi: 82, category: 'grains', recommended: false, note: 'Light snack option' },
  { name: 'Honey', gi: 61, category: 'special', recommended: true, note: 'Pre/during exercise' },
  { name: 'Glucose/Gels', gi: 100, category: 'special', recommended: true, note: 'Match day only' },
];

const CATEGORIES = [
  { id: 'all', name: 'All Foods' },
  { id: 'grains', name: 'Grains' },
  { id: 'fruits', name: 'Fruits' },
  { id: 'vegetables', name: 'Vegetables' },
  { id: 'legumes', name: 'Legumes' },
  { id: 'dairy', name: 'Dairy' },
  { id: 'special', name: 'Special/Match Day' },
];

const GI_RANGES = [
  { range: 'low', label: 'Low GI', min: 0, max: 55, color: '#22c55e', icon: TrendingDown, desc: 'Sustained energy' },
  { range: 'medium', label: 'Medium GI', min: 56, max: 69, color: '#f59e0b', icon: Minus, desc: 'Moderate release' },
  { range: 'high', label: 'High GI', min: 70, max: 100, color: '#ef4444', icon: TrendingUp, desc: 'Fast energy' },
];

interface GIFoodDatabaseProps {
  onSelect?: (food: typeof GI_FOODS[0]) => void;
}

export default function GIFoodDatabase({ onSelect }: GIFoodDatabaseProps) {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedFood, setSelectedFood] = useState<typeof GI_FOODS[0] | null>(null);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load favorites
  useState(() => {
    const saved = localStorage.getItem('laucha_gi_favorites');
    if (saved) setFavorites(JSON.parse(saved));
  });

  const toggleFavorite = (foodName: string) => {
    const updated = favorites.includes(foodName)
      ? favorites.filter(f => f !== foodName)
      : [...favorites, foodName];
    setFavorites(updated);
    localStorage.setItem('laucha_gi_favorites', JSON.stringify(updated));
  };

  const filteredFoods = useMemo(() => {
    return GI_FOODS.filter(food => {
      const matchesSearch = food.name.toLowerCase().includes(search.toLowerCase());
      const matchesCategory = selectedCategory === 'all' || food.category === selectedCategory;
      return matchesSearch && matchesCategory;
    }).sort((a, b) => a.gi - b.gi);
  }, [search, selectedCategory]);

  const getGIRange = (gi: number) => {
    return GI_RANGES.find(r => gi >= r.min && gi <= r.max) || GI_RANGES[2];
  };

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Wheat className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">GI Food Database</div>
            <div className="text-xs text-gray-400">Collins low-GI preference</div>
          </div>
        </div>

        {/* Search */}
        <div className="relative mb-3">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search foods..."
            className="w-full pl-10 pr-4 py-3 bg-[#1A1A1A] rounded-xl text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4FF00] placeholder-gray-500"
          />
        </div>

        {/* Category Pills */}
        <div className="flex gap-2 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={cn(
                'px-3 py-1.5 rounded-full text-xs font-medium whitespace-nowrap transition-all',
                selectedCategory === cat.id
                  ? 'bg-[#D4FF00] text-black'
                  : 'bg-[#1A1A1A] text-gray-400'
              )}
            >
              {cat.name}
            </button>
          ))}
        </div>
      </div>

      {/* GI Legend */}
      <div className="p-4 bg-[#0A0A0A] border-b border-[#222222]">
        <div className="grid grid-cols-3 gap-2">
          {GI_RANGES.map((range) => {
            const Icon = range.icon;
            return (
              <div key={range.range} className="text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <Icon className="w-3 h-3" style={{ color: range.color }} />
                  <span className="text-xs font-semibold" style={{ color: range.color }}>
                    {range.label}
                  </span>
                </div>
                <div className="text-[10px] text-gray-500">{range.desc}</div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Food List */}
      <div className="max-h-[400px] overflow-y-auto">
        {filteredFoods.map((food) => {
          const range = getGIRange(food.gi);
          const Icon = range.icon;
          const isFav = favorites.includes(food.name);

          return (
            <motion.button
              key={food.name}
              onClick={() => setSelectedFood(food)}
              whileHover={{ backgroundColor: 'rgba(255,255,255,0.02)' }}
              className="w-full p-4 flex items-center justify-between border-b border-[#1A1A1A]"
            >
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${range.color}20` }}
                >
                  <span className="text-sm font-bold" style={{ color: range.color }}>
                    {food.gi}
                  </span>
                </div>
                <div className="text-left">
                  <div className="flex items-center gap-2">
                    <span className="font-medium text-white">{food.name}</span>
                    {food.recommended && (
                      <span className="text-[10px] bg-[#D4FF00]/20 text-[#D4FF00] px-1.5 py-0.5 rounded-full">
                        Collins Pick
                      </span>
                    )}
                    {isFav && (
                      <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />
                    )}
                  </div>
                  <span className="text-xs text-gray-400 capitalize">{food.category}</span>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Icon className="w-4 h-4" style={{ color: range.color }} />
                <ChevronDown className="w-4 h-4 text-gray-400 rotate-[-90deg]" />
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Food Detail Modal */}
      {selectedFood && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black z-50 flex items-end"
          onClick={() => setSelectedFood(null)}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full bg-[#111111] rounded-t-3xl p-6"
          >
            <div className="w-12 h-1 bg-[#333] rounded-full mx-auto mb-6" />
            
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-xl font-bold text-white">{selectedFood.name}</h2>
                <span className="text-sm text-gray-400 capitalize">{selectedFood.category}</span>
              </div>
              <button
                onClick={() => toggleFavorite(selectedFood.name)}
                className="p-2 rounded-lg bg-[#1A1A1A]"
              >
                <Star
                  className={cn(
                    'w-6 h-6',
                    favorites.includes(selectedFood.name)
                      ? 'text-yellow-400 fill-yellow-400'
                      : 'text-gray-400'
                  )}
                />
              </button>
            </div>

            {/* GI Score */}
            {(() => {
              const range = getGIRange(selectedFood.gi);
              return (
                <div
                  className="rounded-xl p-4 mb-4"
                  style={{ backgroundColor: `${range.color}20` }}
                >
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-semibold" style={{ color: range.color }}>
                      {range.label}
                    </span>
                    <span className="text-2xl font-bold text-white">{selectedFood.gi}</span>
                  </div>
                  <div className="h-2 bg-black/30 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full"
                      style={{
                        width: `${Math.min(100, selectedFood.gi)}%`,
                        backgroundColor: range.color,
                      }}
                    />
                  </div>
                </div>
              );
            })()}

            {/* Note */}
            <div className="bg-[#1A1A1A] rounded-xl p-4 mb-4">
              <div className="text-xs text-gray-400 mb-1">Collins Note</div>
              <p className="text-white">{selectedFood.note}</p>
            </div>

            {/* When to Use */}
            <div className="bg-[#0A0A0A] rounded-xl p-4 mb-6">
              <div className="text-xs text-gray-400 mb-2">Best Used</div>
              <p className="text-sm text-gray-300">
                {selectedFood.gi < 55
                  ? 'Any time of day. Great for recovery days and sustained energy. Pre-workout 2-3 hours before.'
                  : selectedFood.gi < 70
                  ? 'Moderate use. Good for general training days. Best 1-2 hours before exercise.'
                  : 'Strategic use only. Best for post-match recovery or during competition for quick energy.'}
              </p>
            </div>

            <button
              onClick={() => {
                onSelect?.(selectedFood);
                setSelectedFood(null);
              }}
              className="w-full py-4 rounded-xl bg-[#D4FF00] text-black font-bold"
            >
              Add to Today's Log
            </button>
          </motion.div>
        </motion.div>
      )}

      {/* Collins Tip */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Info className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Collins Tip:</span>{' '}
            Prioritize low-GI carbs for stable energy. High-GI foods are saved for match day and immediate post-exercise recovery.
          </div>
        </div>
      </div>
    </div>
  );
}
