'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User,
  Sparkles,
  Edit3,
  Check,
  X,
  ChevronRight,
  Brain,
  Heart,
  Target,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// CDM idols for modeling
const CDM_IDOLS = [
  { name: 'Rodri', team: 'Manchester City', traits: ['Composure', 'Positioning', 'Pass range'] },
  { name: 'Sergio Busquets', team: 'Inter Miami', traits: ['Game intelligence', 'Body orientation', 'Spatial awareness'] },
  { name: 'Casemiro', team: 'Manchester United', traits: ['Defensive aggression', 'Aerial ability', 'Transition speed'] },
  { name: 'Fabinho', team: 'Al-Ittihad', traits: ['Press resistance', 'Interceptions', 'Tackling'] },
  { name: 'Joshua Kimmich', team: 'Bayern Munich', traits: ['Leadership', 'Versatility', 'Work rate'] },
];

// Animal persona options
const ANIMAL_PERSONAS = [
  { id: 'wolf', name: 'Wolf', emoji: '🐺', traits: ['Pack mentality', 'Intelligence', 'Endurance'], description: 'Loyal, strategic, always hunting as one' },
  { id: 'lion', name: 'Lion', emoji: '🦁', traits: ['Dominance', 'Strength', 'Territory control'], description: 'King of your territory, commanding presence' },
  { id: 'cheetah', name: 'Cheetah', emoji: '🐆', traits: ['Speed', 'Focus', 'Explosive power'], description: 'Lightning fast, patient hunter' },
  { id: 'eagle', name: 'Eagle', emoji: '🦅', traits: ['Vision', 'Precision', 'Dominance from above'], description: 'Seeing everything, striking with precision' },
  { id: 'bull', name: 'Bull', emoji: '🐂', traits: ['Power', 'Aggression', 'Unstoppable'], description: 'Relentless force, charging through obstacles' },
  { id: 'panther', name: 'Panther', emoji: '🐆', traits: ['Stealth', 'Agility', 'Mystery'], description: 'Silent, deadly, always in control' },
];

interface GameFaceConfigProps {
  onSave?: (config: GameFaceConfig) => void;
}

interface GameFaceConfig {
  mindsetStatement: string;
  idol: typeof CDM_IDOLS[0] | null;
  animalPersona: typeof ANIMAL_PERSONAS[0] | null;
  bestAttributes: string[];
  competitorTraits: string[];
}

export default function GameFaceConfig({ onSave }: GameFaceConfigProps) {
  const [config, setConfig] = useState<GameFaceConfig>({
    mindsetStatement: '',
    idol: null,
    animalPersona: null,
    bestAttributes: [],
    competitorTraits: [],
  });
  const [editing, setEditing] = useState<'statement' | 'idol' | 'animal' | null>(null);
  const [tempStatement, setTempStatement] = useState('');

  // Load saved config
  useEffect(() => {
    const saved = localStorage.getItem('laucha_game_face');
    if (saved) {
      const parsed = JSON.parse(saved);
      setConfig(parsed);
    } else {
      // Set defaults
      setConfig({
        mindsetStatement: 'I am vocal, alert, and tactically dominant. Every session is an opportunity to prove my worth. I control what I can control.',
        idol: CDM_IDOLS[0],
        animalPersona: ANIMAL_PERSONAS[0],
        bestAttributes: ['Work rate', 'Passing range', 'Tactical awareness'],
        competitorTraits: ['Relentless', 'Composed under pressure', 'Team-first mentality'],
      });
    }
  }, []);

  // Save config
  useEffect(() => {
    localStorage.setItem('laucha_game_face', JSON.stringify(config));
    onSave?.(config);
  }, [config, onSave]);

  const handleSaveStatement = () => {
    if (tempStatement.trim()) {
      setConfig({ ...config, mindsetStatement: tempStatement.trim() });
    }
    setEditing(null);
  };

  const handleSelectIdol = (idol: typeof CDM_IDOLS[0]) => {
    setConfig({ ...config, idol });
    setEditing(null);
  };

  const handleSelectAnimal = (animal: typeof ANIMAL_PERSONAS[0]) => {
    setConfig({ ...config, animalPersona: animal });
    setEditing(null);
  };

  const isComplete = config.mindsetStatement && config.idol && config.animalPersona;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <User className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">Game Face Configuration</div>
            <div className="text-xs text-gray-400">Your professional identity</div>
          </div>
        </div>

        {/* Completion status */}
        <div className={cn(
          'rounded-lg p-2 text-center text-sm',
          isComplete ? 'bg-green-500/20 text-green-400' : 'bg-yellow-500/20 text-yellow-400'
        )}>
          {isComplete ? '✓ Game Face configured' : 'Complete all sections'}
        </div>
      </div>

      {/* Mindset Statement */}
      <div className="border-b border-[#222222]">
        {editing === 'statement' ? (
          <div className="p-4 space-y-3">
            <div className="text-sm font-medium text-white">Your Mindset Statement</div>
            <textarea
              value={tempStatement}
              onChange={(e) => setTempStatement(e.target.value)}
              placeholder="I am [your identity]..."
              className="w-full h-32 bg-[#1A1A1A] rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
            />
            <div className="flex gap-2">
              <button
                onClick={() => setEditing(null)}
                className="flex-1 py-2 rounded-lg bg-[#222222] text-gray-400"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveStatement}
                className="flex-1 py-2 rounded-lg bg-[#D4FF00] text-black font-semibold"
              >
                Save
              </button>
            </div>
          </div>
        ) : (
          <button
            onClick={() => {
              setTempStatement(config.mindsetStatement);
              setEditing('statement');
            }}
            className="w-full p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
                <Brain className="w-5 h-5 text-[#D4FF00]" />
              </div>
              <div className="text-left">
                <div className="font-medium text-white">Mindset Statement</div>
                <div className="text-xs text-gray-400 line-clamp-1 max-w-48">
                  {config.mindsetStatement || 'Not set'}
                </div>
              </div>
            </div>
            <Edit3 className="w-4 h-4 text-gray-400" />
          </button>
        )}
      </div>

      {/* CDM Idol */}
      <div className="border-b border-[#222222]">
        {editing === 'idol' ? (
          <div className="p-4 space-y-3">
            <div className="text-sm font-medium text-white mb-3">Choose Your CDM Idol</div>
            <div className="space-y-2">
              {CDM_IDOLS.map((idol) => (
                <button
                  key={idol.name}
                  onClick={() => handleSelectIdol(idol)}
                  className={cn(
                    'w-full p-3 rounded-xl flex items-center justify-between',
                    config.idol?.name === idol.name
                      ? 'bg-[#D4FF00]/20 border border-[#D4FF00]/50'
                      : 'bg-[#1A1A1A]'
                  )}
                >
                  <div className="text-left">
                    <div className="font-medium text-white">{idol.name}</div>
                    <div className="text-xs text-gray-400">{idol.team}</div>
                    <div className="flex gap-1 mt-1">
                      {idol.traits.map((trait, i) => (
                        <span key={i} className="text-[10px] bg-[#222222] px-2 py-0.5 rounded text-gray-400">
                          {trait}
                        </span>
                      ))}
                    </div>
                  </div>
                  {config.idol?.name === idol.name && (
                    <Check className="w-5 h-5 text-[#D4FF00]" />
                  )}
                </button>
              ))}
            </div>
            <button
              onClick={() => setEditing(null)}
              className="w-full py-2 rounded-lg bg-[#222222] text-gray-400"
            >
              Done
            </button>
          </div>
        ) : (
          <button
            onClick={() => setEditing('idol')}
            className="w-full p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-purple-500/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-purple-400" />
              </div>
              <div className="text-left">
                <div className="font-medium text-white">CDM Idol</div>
                <div className="text-xs text-gray-400">
                  {config.idol?.name || 'Not selected'}
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        )}
      </div>

      {/* Animal Persona */}
      <div className="border-b border-[#222222]">
        {editing === 'animal' ? (
          <div className="p-4 space-y-3">
            <div className="text-sm font-medium text-white mb-3">Choose Your Animal Persona</div>
            <div className="grid grid-cols-2 gap-2">
              {ANIMAL_PERSONAS.map((animal) => (
                <button
                  key={animal.id}
                  onClick={() => handleSelectAnimal(animal)}
                  className={cn(
                    'p-3 rounded-xl text-center',
                    config.animalPersona?.id === animal.id
                      ? 'bg-[#D4FF00]/20 border border-[#D4FF00]/50'
                      : 'bg-[#1A1A1A]'
                  )}
                >
                  <div className="text-3xl mb-1">{animal.emoji}</div>
                  <div className="font-medium text-white text-sm">{animal.name}</div>
                  <div className="text-[10px] text-gray-400 mt-1">{animal.description}</div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setEditing(null)}
              className="w-full py-2 rounded-lg bg-[#222222] text-gray-400"
            >
              Done
            </button>
          </div>
        ) : (
          <button
            onClick={() => setEditing('animal')}
            className="w-full p-4 flex items-center justify-between"
          >
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center text-xl">
                {config.animalPersona?.emoji || '❓'}
              </div>
              <div className="text-left">
                <div className="font-medium text-white">Animal Persona</div>
                <div className="text-xs text-gray-400">
                  {config.animalPersona?.name || 'Not selected'}
                </div>
              </div>
            </div>
            <ChevronRight className="w-5 h-5 text-gray-400" />
          </button>
        )}
      </div>

      {/* Your Game Face Summary */}
      {isComplete && (
        <div className="p-4 bg-[#D4FF00]/5 border-t border-[#D4FF00]/20">
          <div className="text-sm font-medium text-[#D4FF00] mb-3">Your Game Face</div>
          <div className="bg-[#1A1A1A] rounded-xl p-4 space-y-3">
            <div className="text-center">
              <div className="text-4xl mb-2">{config.animalPersona?.emoji}</div>
              <div className="text-lg font-bold text-white">
                The {config.animalPersona?.name} CDM
              </div>
              <div className="text-xs text-gray-400">Modeled after {config.idol?.name}</div>
            </div>
            <div className="border-t border-[#222222] pt-3">
              <p className="text-sm text-gray-300 italic text-center">
                "{config.mindsetStatement}"
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Abrahams Note */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-start gap-2">
          <Sparkles className="w-4 h-4 text-[#D4FF00] mt-0.5" />
          <div className="text-xs text-gray-400">
            <span className="text-[#D4FF00] font-semibold">Abrahams on Game Face:</span>{' '}
            Your Game Face is a mental persona that encapsulates your best competitive state.
            Switch to this identity when you enter the pitch.
          </div>
        </div>
      </div>
    </div>
  );
}
