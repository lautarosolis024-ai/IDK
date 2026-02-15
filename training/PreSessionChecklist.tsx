'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  X,
  Droplets,
  Shirt,
  Brain,
  Timer,
  AlertCircle,
  Zap,
  Target,
  ChevronRight,
  Play,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface PreSessionChecklistProps {
  onStartSession: () => void;
  onClose: () => void;
}

// Pre-session checklist from Pintus/Abrahams methodology
const CHECKLIST_ITEMS = [
  {
    id: 'hydration',
    category: 'Physical Prep',
    question: 'Have you hydrated in the last 2 hours?',
    description: '500ml water 2h before training',
    icon: Droplets,
    required: true,
  },
  {
    id: 'equipment',
    category: 'Physical Prep',
    question: 'Is your training kit ready?',
    description: 'Boots, kit, towel, water bottle',
    icon: Shirt,
    required: true,
  },
  {
    id: 'nutrition',
    category: 'Physical Prep',
    question: 'Have you eaten 1-2h before?',
    description: 'Pre-session meal with carbs + protein',
    icon: Target,
    required: false,
  },
  {
    id: 'mental-state',
    category: 'Mental Prep',
    question: 'Rate your mental readiness (1-5)',
    description: 'Focus, motivation, energy level',
    icon: Brain,
    required: true,
    isScale: true,
  },
  {
    id: 'fatigue-check',
    category: 'Readiness',
    question: 'Any pain or excessive soreness?',
    description: 'Check body for warning signs',
    icon: AlertCircle,
    required: true,
    isWarning: true,
  },
  {
    id: 'goal-set',
    category: 'Mental Prep',
    question: 'What is your ONE focus for today?',
    description: 'Set your mastery goal before starting',
    icon: Zap,
    required: true,
    isInput: true,
  },
];

export default function PreSessionChecklist({ onStartSession, onClose }: PreSessionChecklistProps) {
  const [checkedItems, setCheckedItems] = useState<Record<string, boolean>>({});
  const [scaleValues, setScaleValues] = useState<Record<string, number>>({});
  const [inputValues, setInputValues] = useState<Record<string, string>>({});
  const [showBAM, setShowBAM] = useState(false);
  const [bamStep, setBamStep] = useState(0);

  // Load saved goal
  useEffect(() => {
    const savedGoal = localStorage.getItem('laucha_session_goal');
    if (savedGoal) {
      setInputValues({ 'goal-set': savedGoal });
    }
  }, []);

  const handleCheck = (id: string) => {
    setCheckedItems((prev) => ({ ...prev, [id]: true }));
  };

  const handleScaleChange = (id: string, value: number) => {
    setScaleValues((prev) => ({ ...prev, [id]: value }));
    setCheckedItems((prev) => ({ ...prev, [id]: true }));
  };

  const handleInputChange = (id: string, value: string) => {
    setInputValues((prev) => ({ ...prev, [id]: value }));
    if (value.length > 0) {
      setCheckedItems((prev) => ({ ...prev, [id]: true }));
    }
  };

  const allRequiredChecked = CHECKLIST_ITEMS.filter((item) => item.required).every(
    (item) => checkedItems[item.id]
  );

  const handleStart = () => {
    // Save goal
    if (inputValues['goal-set']) {
      localStorage.setItem('laucha_session_goal', inputValues['goal-set']);
    }
    setShowBAM(true);
  };

  const handleBAMComplete = () => {
    onStartSession();
  };

  // BAM Trigger steps
  const BAM_STEPS = [
    { name: 'BODY', instruction: 'Stand tall. Shoulders back. Chest up. On your toes.', duration: 5 },
    { name: 'ACTION', instruction: 'Choose your first task. What will you execute first?', duration: 3 },
    { name: 'MOVE', instruction: 'Take one explosive step forward. COMMIT.', duration: 2 },
  ];

  if (showBAM) {
    return (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="fixed inset-0 bg-black z-50 flex flex-col items-center justify-center p-6"
      >
        <div className="text-center max-w-md">
          <div className="text-sm text-gray-400 mb-2">BAM TRIGGER</div>
          <motion.h2
            key={bamStep}
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="text-4xl font-black text-[#D4FF00] mb-6"
          >
            {BAM_STEPS[bamStep].name}
          </motion.h2>
          <motion.p
            key={`instruction-${bamStep}`}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-xl text-white mb-8"
          >
            {BAM_STEPS[bamStep].instruction}
          </motion.p>

          <div className="flex gap-2 justify-center mb-8">
            {BAM_STEPS.map((_, i) => (
              <div
                key={i}
                className={cn(
                  'w-3 h-3 rounded-full',
                  i <= bamStep ? 'bg-[#D4FF00]' : 'bg-[#222222]'
                )}
              />
            ))}
          </div>

          {bamStep < BAM_STEPS.length - 1 ? (
            <button
              onClick={() => setBamStep(bamStep + 1)}
              className="px-8 py-4 rounded-xl bg-[#D4FF00] text-black font-bold text-lg"
            >
              Next
            </button>
          ) : (
            <button
              onClick={handleBAMComplete}
              className="px-8 py-4 rounded-xl bg-[#D4FF00] text-black font-bold text-lg flex items-center gap-2 mx-auto"
            >
              <Play className="w-5 h-5" />
              START SESSION
            </button>
          )}
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black z-50 overflow-y-auto"
    >
      <div className="min-h-screen flex flex-col">
        {/* Header */}
        <header className="sticky top-0 bg-black/90 backdrop-blur-lg border-b border-[#222222] z-40">
          <div className="flex items-center justify-between px-4 py-4">
            <h1 className="text-lg font-bold text-white">Pre-Session Checklist</h1>
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-[#111111] border border-[#222222]"
            >
              <X className="w-5 h-5 text-gray-400" />
            </button>
          </div>
        </header>

        <div className="flex-1 px-4 py-6 pb-32">
          <div className="text-center mb-6">
            <div className="text-sm text-gray-400">Complete before training</div>
            <div className="text-xs text-gray-500 mt-1">
              From Pintus & Abrahams methodology
            </div>
          </div>

          {/* Checklist items */}
          <div className="space-y-3">
            {CHECKLIST_ITEMS.map((item) => {
              const Icon = item.icon;
              const isChecked = checkedItems[item.id];

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={cn(
                    'bg-[#111111] rounded-2xl border p-4 transition-all',
                    isChecked ? 'border-[#D4FF00]/30' : 'border-[#222222]'
                  )}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        'w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0',
                        isChecked
                          ? 'bg-[#D4FF00]/20 text-[#D4FF00]'
                          : 'bg-[#222222] text-gray-400'
                      )}
                    >
                      {isChecked ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                    </div>
                    <div className="flex-1">
                      <div className="text-xs text-gray-500">{item.category}</div>
                      <div className="font-medium text-white">{item.question}</div>
                      <div className="text-xs text-gray-400 mt-1">{item.description}</div>

                      {/* Scale input */}
                      {item.isScale && !isChecked && (
                        <div className="mt-3 flex gap-2">
                          {[1, 2, 3, 4, 5].map((v) => (
                            <button
                              key={v}
                              onClick={() => handleScaleChange(item.id, v)}
                              className={cn(
                                'flex-1 py-2 rounded-lg text-sm font-semibold',
                                scaleValues[item.id] === v
                                  ? 'bg-[#D4FF00] text-black'
                                  : 'bg-[#222222] text-gray-400'
                              )}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Text input */}
                      {item.isInput && (
                        <input
                          type="text"
                          value={inputValues[item.id] || ''}
                          onChange={(e) => handleInputChange(item.id, e.target.value)}
                          placeholder="e.g., Perfect first touch..."
                          className="mt-3 w-full bg-[#222222] rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                        />
                      )}

                      {/* Warning checkbox */}
                      {item.isWarning && !isChecked && (
                        <div className="mt-3 flex gap-2">
                          <button
                            onClick={() => handleCheck(item.id)}
                            className="flex-1 py-2 rounded-lg bg-green-500/20 text-green-400 text-sm font-semibold"
                          >
                            No issues ✓
                          </button>
                          <button
                            onClick={() => handleCheck(item.id)}
                            className="flex-1 py-2 rounded-lg bg-red-500/20 text-red-400 text-sm font-semibold"
                          >
                            Need modification
                          </button>
                        </div>
                      )}

                      {/* Simple check button */}
                      {!item.isScale && !item.isInput && !item.isWarning && !isChecked && (
                        <button
                          onClick={() => handleCheck(item.id)}
                          className="mt-3 px-4 py-2 rounded-lg bg-[#222222] text-gray-300 text-sm font-semibold hover:bg-[#D4FF00]/20 hover:text-[#D4FF00] transition-colors"
                        >
                          Confirm
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Bottom Action */}
        <div className="fixed bottom-0 left-0 right-0 bg-black/90 backdrop-blur-lg border-t border-[#222222] p-4">
          <button
            onClick={handleStart}
            disabled={!allRequiredChecked}
            className={cn(
              'w-full py-4 rounded-xl font-bold text-lg flex items-center justify-center gap-2',
              allRequiredChecked
                ? 'bg-[#D4FF00] text-black'
                : 'bg-[#222222] text-gray-500'
            )}
          >
            <Play className="w-5 h-5" />
            {allRequiredChecked ? 'Start Session' : 'Complete all required items'}
          </button>
        </div>
      </div>
    </motion.div>
  );
}
