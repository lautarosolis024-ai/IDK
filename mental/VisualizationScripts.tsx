'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Moon,
  Sun,
  Target,
  Heart,
  Clock,
  ChevronRight,
  Check,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Abrahams Visualization Scripts
const VISUALIZATION_SCRIPTS = {
  preMatch: {
    id: 'pre-match',
    name: 'Pre-Match/Trial Visualization',
    duration: '5 min',
    when: 'Before competition or trial',
    purpose: 'Reduce anxiety, focus on controllables',
    icon: Target,
    color: '#3b82f6',
    sections: [
      {
        name: 'Preparation',
        duration: 30,
        script: 'Sit or lie down comfortably. Close your eyes. Take a deep breath in... and out. Let your body relax into the surface beneath you. Use Box Breathing: Inhale for 4... Hold for 4... Exhale for 4... Hold for 4. Repeat this cycle to settle your nervous system.',
      },
      {
        name: 'Sensory Immersion',
        duration: 60,
        script: 'Now begin to visualize the pitch. See it in high definition. Notice the vibrant green of the grass... the white lines marking the boundaries... the goals at each end. Hear the sounds around you - the distant chatter of players, the thud of boots on turf. Feel the atmosphere - the anticipation in the air. You are there. This is your stage.',
      },
      {
        name: 'CDM Match Script',
        duration: 150,
        script: 'Now visualize three high-stakes scenarios:\n\nINTERCEPT AND TRANSITION: See an opposition pass coming into Zone 14. You read it early. You step out aggressively, intercept cleanly. Without hesitation, you play a crisp, line-breaking pass forward to your attacking midfielder. Feel the satisfaction of that perfect execution.\n\nTHE SECOND BALL: Visualize a long ball being contested in the air. You position yourself perfectly for the second ball. Using your low center of gravity, you hold off an opponent and retain possession. You\'ve won the battle.\n\nDEFENSIVE SCREENING: The opposition is on a fast break. See yourself constantly scanning - head on a swivel. You point to organize your backline. You read the passing lane to the striker and cut it off. Your defensive positioning is impeccable.',
      },
      {
        name: 'Failure Recovery',
        duration: 30,
        script: 'Now visualize a mistake. You misplace a pass. But instead of dwelling on it, you immediately use the Squash technique. You see a mental STOP sign. Your head comes up. Within 5 seconds, you\'ve won the ball back. You\'ve turned a negative into a positive. This is how elite players respond.',
      },
      {
        name: 'Activation',
        duration: 15,
        script: 'Now repeat your Mindset Statement silently or aloud. Feel your Game Face activate. Stand up with alert body language - shoulders back, on your toes. You are ready. You are prepared. Open your eyes and step onto the pitch with confidence.',
      },
    ],
  },
  preTraining: {
    id: 'pre-training',
    name: 'Pre-Training Visualization',
    duration: '2 min',
    when: 'Before any training session',
    purpose: 'Set intention, prime motor pathways',
    icon: Sun,
    color: '#f59e0b',
    sections: [
      {
        name: 'Intent Setting',
        duration: 30,
        script: 'Close your eyes. What is your ONE Mastery Goal for today\'s session? See it clearly. Is it perfect first touch? Non-dominant foot passing? Defensive positioning? Choose ONE thing to master today.',
      },
      {
        name: 'Repetition Mastery',
        duration: 60,
        script: 'Now see yourself performing today\'s drills with Intentional Intensity. Watch every movement - the foot placement, the follow-through, the recovery - being executed with professional precision. You are not just going through the motions. You are practicing on purpose.',
      },
      {
        name: 'Internalization',
        duration: 30,
        script: 'Feel the neurological click of getting it right. See the ball hitting the target every single time. Your body knows what to do. Trust your training. Open your eyes and start the first drill immediately.',
      },
    ],
  },
  confidence: {
    id: 'confidence',
    name: 'Confidence Boost',
    duration: '3 min',
    when: 'When self-belief is low',
    purpose: 'Reinforce neural pathways, build identity',
    icon: Heart,
    color: '#ec4899',
    sections: [
      {
        name: 'Highlight Reel',
        duration: 90,
        script: 'Close your eyes. Now replay three of your BEST moments from your football career. These are your highlights. Make the images BIG, BOLD, and BRIGHT. See yourself at your best. Feel the power in your tackle. Feel the certainty in your pass. Feel the dominance in your positioning. Let these memories flood your body with confidence.',
      },
      {
        name: 'Identity Anchor',
        duration: 60,
        script: 'Now visualize your Animal Persona. Are you a dominant wolf? A prowling lion? A sleek cheetah? See that animal energy infusing your current physical body. Feel that power in your muscles. This is who you are. A predator on the pitch. Patient. Alert. Deadly.',
      },
      {
        name: 'Future Projection',
        duration: 30,
        script: 'Briefly see yourself performing at the highest level - playing in a packed stadium, commanding the midfield. Anchor this feeling of certainty into the present moment. You ARE that player. Open your eyes.',
      },
    ],
  },
};

type Script = typeof VISUALIZATION_SCRIPTS.preMatch;

interface VisualizationScriptsProps {
  onComplete?: (scriptId: string) => void;
}

export default function VisualizationScripts({ onComplete }: VisualizationScriptsProps) {
  const [selectedScript, setSelectedScript] = useState<Script | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentSection, setCurrentSection] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(0);
  const [completedScripts, setCompletedScripts] = useState<string[]>([]);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // Load completed scripts
  useEffect(() => {
    const today = new Date().toDateString();
    const saved = localStorage.getItem(`laucha_viz_${today}`);
    if (saved) {
      setCompletedScripts(JSON.parse(saved));
    }
  }, []);

  // Save completed scripts
  useEffect(() => {
    const today = new Date().toDateString();
    localStorage.setItem(`laucha_viz_${today}`, JSON.stringify(completedScripts));
  }, [completedScripts]);

  // Timer logic
  useEffect(() => {
    if (isPlaying && selectedScript && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining((t) => {
          if (t <= 1) {
            // Move to next section
            if (currentSection < selectedScript.sections.length - 1) {
              setCurrentSection((s) => s + 1);
              return selectedScript.sections[currentSection + 1].duration;
            } else {
              // Script complete
              setIsPlaying(false);
              if (!completedScripts.includes(selectedScript.id)) {
                setCompletedScripts([...completedScripts, selectedScript.id]);
              }
              onComplete?.(selectedScript.id);
              return 0;
            }
          }
          return t - 1;
        });
      }, 1000);
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isPlaying, timeRemaining, currentSection, selectedScript, completedScripts, onComplete]);

  const handleStartScript = (script: Script) => {
    setSelectedScript(script);
    setCurrentSection(0);
    setTimeRemaining(script.sections[0].duration);
    setIsPlaying(true);
  };

  const handlePauseResume = () => {
    setIsPlaying(!isPlaying);
  };

  const handleReset = () => {
    if (selectedScript) {
      setCurrentSection(0);
      setTimeRemaining(selectedScript.sections[0].duration);
      setIsPlaying(false);
    }
  };

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const totalTime = selectedScript
    ? selectedScript.sections.reduce((sum, s) => sum + s.duration, 0)
    : 0;
  const elapsedTime = selectedScript
    ? selectedScript.sections.slice(0, currentSection).reduce((sum, s) => sum + s.duration, 0) +
      (selectedScript.sections[currentSection]?.duration || 0) -
      timeRemaining
    : 0;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Eye className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">Visualization Scripts</div>
            <div className="text-xs text-gray-400">Abrahams guided imagery</div>
          </div>
        </div>
      </div>

      {/* Script List or Player */}
      <AnimatePresence mode="wait">
        {!selectedScript ? (
          <motion.div
            key="list"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="divide-y divide-[#222222]"
          >
            {Object.values(VISUALIZATION_SCRIPTS).map((script) => {
              const Icon = script.icon;
              const isCompleted = completedScripts.includes(script.id);

              return (
                <button
                  key={script.id}
                  onClick={() => handleStartScript(script)}
                  className="w-full p-4 flex items-center justify-between hover:bg-[#1A1A1A] transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ backgroundColor: `${script.color}20` }}
                    >
                      {isCompleted ? (
                        <Check className="w-5 h-5" style={{ color: script.color }} />
                      ) : (
                        <Icon className="w-5 h-5" style={{ color: script.color }} />
                      )}
                    </div>
                    <div className="text-left">
                      <div className="font-medium text-white">{script.name}</div>
                      <div className="text-xs text-gray-400">{script.duration} • {script.when}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">{script.purpose}</span>
                    <Play className="w-4 h-4 text-[#D4FF00]" />
                  </div>
                </button>
              );
            })}
          </motion.div>
        ) : (
          <motion.div
            key="player"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            {/* Player Header */}
            <div className="p-4 bg-[#0A0A0A] border-b border-[#222222]">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => {
                    setIsPlaying(false);
                    setSelectedScript(null);
                  }}
                  className="text-gray-400 hover:text-white"
                >
                  ← Back
                </button>
                <div
                  className="px-3 py-1 rounded-full text-xs font-bold"
                  style={{
                    backgroundColor: `${selectedScript.color}20`,
                    color: selectedScript.color,
                  }}
                >
                  {selectedScript.duration}
                </div>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="px-4 pt-4">
              <div className="h-1 bg-[#222222] rounded-full overflow-hidden">
                <motion.div
                  className="h-full rounded-full"
                  style={{ backgroundColor: selectedScript.color }}
                  initial={{ width: 0 }}
                  animate={{ width: `${(elapsedTime / totalTime) * 100}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-500 mt-1">
                <span>{formatTime(elapsedTime)}</span>
                <span>{formatTime(totalTime)}</span>
              </div>
            </div>

            {/* Section Indicator */}
            <div className="px-4 py-2">
              <div className="flex gap-1">
                {selectedScript.sections.map((_, i) => (
                  <div
                    key={i}
                    className={cn(
                      'flex-1 h-1 rounded-full',
                      i < currentSection
                        ? 'bg-[#D4FF00]'
                        : i === currentSection
                        ? 'bg-[#D4FF00]/50 animate-pulse'
                        : 'bg-[#222222]'
                    )}
                  />
                ))}
              </div>
            </div>

            {/* Current Section */}
            <div className="p-4">
              <div className="text-center mb-4">
                <h3 className="text-lg font-bold text-white">
                  {selectedScript.sections[currentSection].name}
                </h3>
                <div className="text-sm text-gray-400">
                  {formatTime(timeRemaining)} remaining
                </div>
              </div>

              {/* Timer Circle */}
              <div className="relative w-32 h-32 mx-auto mb-6">
                <svg className="w-full h-full transform -rotate-90">
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke="#222222"
                    strokeWidth="8"
                    fill="none"
                  />
                  <circle
                    cx="64"
                    cy="64"
                    r="56"
                    stroke={selectedScript.color}
                    strokeWidth="8"
                    fill="none"
                    strokeLinecap="round"
                    strokeDasharray={352}
                    strokeDashoffset={
                      352 - (timeRemaining / selectedScript.sections[currentSection].duration) * 352
                    }
                    className="transition-all duration-1000"
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="text-2xl font-bold text-white">
                    {formatTime(timeRemaining)}
                  </span>
                </div>
              </div>

              {/* Script Text */}
              <div className="bg-[#1A1A1A] rounded-xl p-4 max-h-48 overflow-y-auto">
                <p className="text-gray-300 text-sm leading-relaxed whitespace-pre-line">
                  {selectedScript.sections[currentSection].script}
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="p-4 border-t border-[#222222]">
              <div className="flex gap-4">
                <button
                  onClick={handleReset}
                  className="flex-1 py-3 rounded-xl bg-[#1A1A1A] border border-[#222222] text-white font-semibold flex items-center justify-center gap-2"
                >
                  <RotateCcw className="w-4 h-4" />
                  Reset
                </button>
                <button
                  onClick={handlePauseResume}
                  className="flex-1 py-3 rounded-xl font-bold flex items-center justify-center gap-2"
                  style={{
                    backgroundColor: selectedScript.color,
                    color: 'black',
                  }}
                >
                  {isPlaying ? (
                    <>
                      <Pause className="w-4 h-4" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4" />
                      Resume
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Section Navigation */}
            <div className="px-4 pb-4">
              <div className="text-xs text-gray-400 mb-2">Jump to section</div>
              <div className="flex flex-wrap gap-2">
                {selectedScript.sections.map((section, i) => (
                  <button
                    key={i}
                    onClick={() => {
                      setCurrentSection(i);
                      setTimeRemaining(section.duration);
                    }}
                    className={cn(
                      'px-3 py-1 rounded-full text-xs',
                      i === currentSection
                        ? 'bg-[#D4FF00] text-black'
                        : 'bg-[#222222] text-gray-400'
                    )}
                  >
                    {section.name}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Completed Today */}
      {completedScripts.length > 0 && !selectedScript && (
        <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
          <div className="text-xs text-gray-400">
            ✓ {completedScripts.length} visualization{completedScripts.length > 1 ? 's' : ''} completed today
          </div>
        </div>
      )}
    </div>
  );
}
