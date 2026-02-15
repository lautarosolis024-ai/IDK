'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Brain,
  ChevronRight,
  Clock,
  Volume2,
  VolumeX,
  Check,
  AlertTriangle,
  Target,
  Zap,
  Moon,
  Sun,
  Heart,
  RotateCcw,
  Play,
  Pause,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// All 10 Abrahams Mental Tools
const MENTAL_TOOLS = [
  {
    id: 'mindset',
    name: 'Mindset Statement',
    duration: '2 min',
    when: 'Upon waking',
    purpose: 'Establish professional identity',
    icon: Sun,
    color: '#f59e0b',
    steps: [
      'Find a quiet moment after waking',
      'Stand tall with shoulders back',
      'Recite your personal statement aloud',
      '"I am [your identity] - vocal, alert, tactically dominant"',
      'Feel the words embody your Game Face',
    ],
    customization: true,
    defaultStatement: 'I am vocal, alert, and tactically dominant. Every session is an opportunity to prove my worth. I control what I can control.',
  },
  {
    id: 'bam',
    name: 'BAM Trigger',
    duration: '1 min',
    when: 'Start of training',
    purpose: 'Rapidly enter performance state',
    icon: Zap,
    color: '#ef4444',
    steps: [
      'BODY: Correct your posture immediately',
      'Stand tall, chest up, shoulders back',
      'ACTION: Choose your first task',
      'MOVE: Initiate physical work with intensity',
      'No hesitation - commit 100%',
    ],
    customization: false,
  },
  {
    id: 'match-script',
    name: 'Match Script Viz',
    duration: '5 min',
    when: 'Pre-trial/match',
    purpose: 'Reduce anxiety, focus on execution',
    icon: Target,
    color: '#3b82f6',
    steps: [
      'Sit quietly, close your eyes',
      'Visualize 3 controllable tasks:',
      '1. Scanning frequency (every 3-5 sec)',
      '2. First touch forward',
      '3. Defensive positioning',
      'See yourself executing perfectly',
    ],
    customization: true,
    visualizationScript: true,
  },
  {
    id: 'post-session',
    name: 'Post-Session Scaling',
    duration: '3 min',
    when: 'End of training',
    purpose: 'Reframe failure, maintain belief',
    icon: RotateCcw,
    color: '#22c55e',
    steps: [
      'Rate your performance 1-10',
      'If score is low (e.g., 4):',
      'Ask: "Why as high as a 4?"',
      'Find the positives that saved it',
      'Identify 1-2 things to improve',
    ],
    customization: false,
    scaleInput: true,
  },
  {
    id: 'confidence-reel',
    name: 'Confidence Reel',
    duration: '3 min',
    when: 'Mid-day / Pre-session',
    purpose: 'Reinforce neural pathways',
    icon: Heart,
    color: '#ec4899',
    steps: [
      'Close your eyes',
      'Replay 3 "best bits" from your career',
      'Make images BIG, BOLD, BRIGHT',
      'Feel the emotion of those moments',
      'Anchor the feeling of dominance',
    ],
    customization: true,
    visualizationScript: true,
  },
  {
    id: 'ant-squash',
    name: 'ANT Squash',
    duration: '30 sec',
    when: 'When frustrated',
    purpose: 'Halt emotional hijack',
    icon: AlertTriangle,
    color: '#f97316',
    steps: [
      'SPOT: Identify the negative thought',
      '"I won\'t find a club" / "I\'m not good enough"',
      'STOP: Mental or physical trigger',
      'Imagine a giant red STOP sign',
      'SHIFT: Move to "Next Instruction"',
    ],
    customization: false,
    emergencyTool: true,
  },
  {
    id: 'solo-mastery',
    name: 'Solo-Mastery Protocol',
    duration: '2 min',
    when: 'Training alone',
    purpose: 'Maintain intensity without teammates',
    icon: Brain,
    color: '#8b5cf6',
    steps: [
      'Set ONE stretch goal for the session',
      'Example: "Every pass with non-dominant foot"',
      'Treat it like a professional engagement',
      'Wear full kit, use timer',
      'Self-talk: "This is how pros train alone"',
    ],
    customization: true,
    goalInput: true,
  },
  {
    id: 'cdm-clock',
    name: 'CDM Clock Scan',
    duration: 'Ongoing',
    when: 'During drills',
    purpose: 'Build positional awareness',
    icon: Clock,
    color: '#06b6d4',
    steps: [
      'Every 5 seconds: turn head 90°',
      'Simulate scanning the "hidden pitch"',
      'Check shoulders, spot runners',
      'Anticipate where ball will arrive',
      'Build the habit into muscle memory',
    ],
    customization: false,
    drillIntegration: true,
  },
  {
    id: 'breathing',
    name: 'Regulated Breathing',
    duration: '2 min',
    when: 'Pre-trial / High stress',
    purpose: 'Control physiological stress',
    icon: Moon,
    color: '#6366f1',
    steps: [
      'INHALE for 4 seconds',
      'HOLD for 4 seconds',
      'EXHALE for 4 seconds',
      'HOLD for 4 seconds',
      'Repeat until heart rate stabilizes',
    ],
    customization: false,
    breathingAnimation: true,
  },
  {
    id: 'win-log',
    name: 'Evening Win Log',
    duration: '3 min',
    when: 'Before sleep',
    purpose: 'Prime brain for positive recovery',
    icon: Moon,
    color: '#a855f7',
    steps: [
      'Write 3 wins from today',
      'Focus on EFFORT and ATTITUDE',
      'Not outcomes, but controllables',
      'End the day on a positive note',
      'Sleep with confidence',
    ],
    customization: false,
    journalInput: true,
  },
];

interface MentalToolsHubProps {
  completedTools?: string[];
  onToolComplete?: (toolId: string) => void;
}

export default function MentalToolsHub({
  completedTools = [],
  onToolComplete,
}: MentalToolsHubProps) {
  const [selectedTool, setSelectedTool] = useState<typeof MENTAL_TOOLS[0] | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentStep, setCurrentStep] = useState(0);
  const [userStatement, setUserStatement] = useState('');
  const [sessionGoal, setSessionGoal] = useState('');
  const [breathingPhase, setBreathingPhase] = useState(0);
  const [completed, setCompleted] = useState<string[]>(completedTools);

  // Load saved statement
  useEffect(() => {
    const saved = localStorage.getItem('laucha_mindset_statement');
    if (saved) {
      setUserStatement(saved);
    } else {
      setUserStatement(MENTAL_TOOLS[0].defaultStatement || '');
    }

    const savedGoal = localStorage.getItem('laucha_session_goal');
    if (savedGoal) {
      setSessionGoal(savedGoal);
    }

    // Load today's completed tools
    const today = new Date().toDateString();
    const savedCompleted = localStorage.getItem(`laucha_mental_tools_${today}`);
    if (savedCompleted) {
      setCompleted(JSON.parse(savedCompleted));
    }
  }, []);

  // Save completed tools
  useEffect(() => {
    const today = new Date().toDateString();
    localStorage.setItem(`laucha_mental_tools_${today}`, JSON.stringify(completed));
  }, [completed]);

  // Breathing animation
  useEffect(() => {
    if (selectedTool?.id === 'breathing' && isPlaying) {
      const phases = ['inhale', 'hold1', 'exhale', 'hold2'];
      const interval = setInterval(() => {
        setBreathingPhase((p) => (p + 1) % 4);
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [selectedTool, isPlaying]);

  const handleStartTool = (tool: typeof MENTAL_TOOLS[0]) => {
    setSelectedTool(tool);
    setCurrentStep(0);
    setIsPlaying(true);
  };

  const handleCompleteTool = () => {
    if (selectedTool) {
      if (!completed.includes(selectedTool.id)) {
        setCompleted([...completed, selectedTool.id]);
        onToolComplete?.(selectedTool.id);
      }

      // Save mindset statement if changed
      if (selectedTool.id === 'mindset') {
        localStorage.setItem('laucha_mindset_statement', userStatement);
      }

      // Save session goal
      if (selectedTool.id === 'solo-mastery') {
        localStorage.setItem('laucha_session_goal', sessionGoal);
      }
    }
    setSelectedTool(null);
    setIsPlaying(false);
    setCurrentStep(0);
  };

  const completedCount = completed.length;
  const progress = completedCount / MENTAL_TOOLS.length;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
              <Brain className="w-5 h-5 text-[#D4FF00]" />
            </div>
            <div>
              <div className="font-semibold text-white">Mental Tools</div>
              <div className="text-xs text-gray-400">Abrahams 10-Tool System</div>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold text-[#D4FF00]">{completedCount}/10</div>
            <div className="text-xs text-gray-400">completed today</div>
          </div>
        </div>

        {/* Progress bar */}
        <div className="h-2 bg-[#222222] rounded-full overflow-hidden">
          <motion.div
            className="h-full bg-[#D4FF00] rounded-full"
            style={{ width: `${progress * 100}%` }}
          />
        </div>
      </div>

      {/* Tools grid */}
      <div className="grid grid-cols-2 gap-2 p-4">
        {MENTAL_TOOLS.map((tool) => {
          const Icon = tool.icon;
          const isCompleted = completed.includes(tool.id);
          const isEmergency = tool.emergencyTool;

          return (
            <motion.button
              key={tool.id}
              onClick={() => handleStartTool(tool)}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className={cn(
                'p-3 rounded-xl border text-left transition-all',
                isCompleted
                  ? 'bg-[#D4FF00]/10 border-[#D4FF00]/30'
                  : 'bg-[#1A1A1A] border-[#222222] hover:border-[#D4FF00]/30',
                isEmergency && !isCompleted && 'border-orange-500/50'
              )}
            >
              <div className="flex items-center gap-2 mb-2">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{ backgroundColor: `${tool.color}20` }}
                >
                  {isCompleted ? (
                    <Check className="w-4 h-4" style={{ color: tool.color }} />
                  ) : (
                    <Icon className="w-4 h-4" style={{ color: tool.color }} />
                  )}
                </div>
                {isEmergency && !isCompleted && (
                  <span className="text-[10px] bg-orange-500/20 text-orange-400 px-1.5 py-0.5 rounded-full">
                    SOS
                  </span>
                )}
              </div>
              <div className="text-sm font-medium text-white truncate">{tool.name}</div>
              <div className="flex items-center justify-between mt-1">
                <span className="text-xs text-gray-500">{tool.duration}</span>
                <span className="text-xs text-gray-500">{tool.when}</span>
              </div>
            </motion.button>
          );
        })}
      </div>

      {/* Tool Modal */}
      <AnimatePresence>
        {selectedTool && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black z-50 flex flex-col"
          >
            {/* Modal Header */}
            <div className="p-4 border-b border-[#222222] flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ backgroundColor: `${selectedTool.color}20` }}
                >
                  <selectedTool.icon className="w-5 h-5" style={{ color: selectedTool.color }} />
                </div>
                <div>
                  <div className="font-semibold text-white">{selectedTool.name}</div>
                  <div className="text-xs text-gray-400">{selectedTool.purpose}</div>
                </div>
              </div>
              <button
                onClick={() => {
                  setSelectedTool(null);
                  setIsPlaying(false);
                }}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* Tool Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {/* Breathing Animation */}
              {selectedTool.id === 'breathing' && isPlaying && (
                <div className="flex flex-col items-center justify-center h-full">
                  <motion.div
                    className="w-48 h-48 rounded-full border-4 flex items-center justify-center"
                    style={{ borderColor: selectedTool.color }}
                    animate={{
                      scale: breathingPhase === 0 ? 1.3 : breathingPhase === 2 ? 0.7 : 1,
                    }}
                    transition={{ duration: 4, ease: 'easeInOut' }}
                  >
                    <span className="text-2xl font-bold text-white capitalize">
                      {['Inhale', 'Hold', 'Exhale', 'Hold'][breathingPhase]}
                    </span>
                  </motion.div>
                  <div className="mt-8 text-gray-400">
                    {4 - breathingPhase} seconds...
                  </div>
                </div>
              )}

              {/* Mindset Statement Editor */}
              {selectedTool.id === 'mindset' && (
                <div className="space-y-4">
                  <div className="text-sm text-gray-400 mb-2">
                    Your personal mindset statement:
                  </div>
                  <textarea
                    value={userStatement}
                    onChange={(e) => setUserStatement(e.target.value)}
                    className="w-full h-32 bg-[#1A1A1A] rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                    placeholder="I am vocal, alert, and tactically dominant..."
                  />
                  <div className="text-xs text-gray-500">
                    This statement will be shown to you every morning. Make it personal and powerful.
                  </div>
                </div>
              )}

              {/* Solo Mastery Goal */}
              {selectedTool.id === 'solo-mastery' && (
                <div className="space-y-4">
                  <div className="text-sm text-gray-400 mb-2">
                    Today's stretch goal:
                  </div>
                  <textarea
                    value={sessionGoal}
                    onChange={(e) => setSessionGoal(e.target.value)}
                    className="w-full h-24 bg-[#1A1A1A] rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-1 focus:ring-[#D4FF00]"
                    placeholder="Every pass with my non-dominant foot..."
                  />
                  <div className="text-xs text-gray-500">
                    Set ONE challenging goal that pushes you beyond your comfort zone.
                  </div>
                </div>
              )}

              {/* Steps for other tools */}
              {!['breathing', 'mindset', 'solo-mastery'].includes(selectedTool.id) && (
                <div className="space-y-4">
                  {selectedTool.steps.map((step, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: isPlaying ? 1 : 0.5, x: 0 }}
                      transition={{ delay: i * 0.3 }}
                      className={cn(
                        'flex items-start gap-3 p-3 rounded-xl',
                        currentStep === i ? 'bg-[#D4FF00]/10' : 'bg-[#1A1A1A]'
                      )}
                    >
                      <div
                        className={cn(
                          'w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold',
                          currentStep === i ? 'bg-[#D4FF00] text-black' : 'bg-[#222222] text-gray-400'
                        )}
                      >
                        {i + 1}
                      </div>
                      <span className="text-white">{step}</span>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Modal Footer */}
            <div className="p-4 border-t border-[#222222]">
              <div className="flex gap-4">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="flex-1 py-4 rounded-xl bg-[#1A1A1A] border border-[#222222] text-white font-semibold flex items-center justify-center gap-2"
                >
                  {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                  {isPlaying ? 'Pause' : 'Start'}
                </button>
                <button
                  onClick={handleCompleteTool}
                  className="flex-1 py-4 rounded-xl bg-[#D4FF00] text-black font-bold flex items-center justify-center gap-2"
                >
                  <Check className="w-5 h-5" />
                  Complete
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Emergency Quick Access */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <button
          onClick={() => handleStartTool(MENTAL_TOOLS.find(t => t.id === 'ant-squash')!)}
          className="w-full py-3 rounded-xl bg-orange-500/20 border border-orange-500/50 text-orange-400 font-semibold flex items-center justify-center gap-2"
        >
          <AlertTriangle className="w-4 h-4" />
          Emergency ANT Squash (SOS)
        </button>
      </div>
    </div>
  );
}
