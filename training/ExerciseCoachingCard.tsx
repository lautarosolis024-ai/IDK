'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronDown,
  ChevronUp,
  Target,
  AlertCircle,
  CheckCircle,
  Zap,
  BookOpen,
  Dumbbell
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { exerciseCoaching } from '@/lib/exercise-coaching';

interface ExerciseCoachingCardProps {
  exerciseId: string;
  category: 'acceleration' | 'deceleration' | 'cod' | 'strength-bilateral' | 'strength-unilateral' | 'strength-posterior' | 'strength-core' | 'plyometrics';
  compact?: boolean;
}

export default function ExerciseCoachingCard({ exerciseId, category, compact = false }: ExerciseCoachingCardProps) {
  const [expanded, setExpanded] = useState(!compact);
  
  // Find the exercise in the correct category
  const getExercise = () => {
    if (category === 'acceleration') {
      return exerciseCoaching.acceleration.find(e => e.id === exerciseId);
    }
    if (category === 'deceleration') {
      return exerciseCoaching.deceleration.find(e => e.id === exerciseId);
    }
    if (category === 'cod') {
      return exerciseCoaching.cod.find(e => e.id === exerciseId);
    }
    if (category === 'strength-bilateral') {
      return exerciseCoaching.strength.bilateral.find(e => e.id === exerciseId);
    }
    if (category === 'strength-unilateral') {
      return exerciseCoaching.strength.unilateral.find(e => e.id === exerciseId);
    }
    if (category === 'strength-posterior') {
      return exerciseCoaching.strength.posteriorChain.find(e => e.id === exerciseId);
    }
    if (category === 'strength-core') {
      return exerciseCoaching.strength.core.find(e => e.id === exerciseId);
    }
    if (category === 'plyometrics') {
      return exerciseCoaching.strength.plyometrics.find(e => e.id === exerciseId);
    }
    return null;
  };
  
  const exercise = getExercise();
  
  if (!exercise) return null;
  
  return (
    <div className="bg-[#111111] rounded-xl overflow-hidden">
      {/* Header - Always visible */}
      <div 
        className="p-4 cursor-pointer"
        onClick={() => compact && setExpanded(!expanded)}
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-[#D4FF00]/10 flex items-center justify-center">
              <Dumbbell className="w-5 h-5 text-[#D4FF00]" />
            </div>
            <div>
              <h3 className="font-bold text-white">{exercise.name}</h3>
              <p className="text-xs text-gray-500">
                {'sets' in exercise && `${exercise.sets} × ${exercise.reps}`}
                {'distance' in exercise && exercise.distance}
              </p>
            </div>
          </div>
          {compact && (
            <div className="flex items-center gap-2">
              <span className={cn(
                "text-xs px-2 py-1 rounded-full",
                exercise.cdemRelevance === 'MAXIMUM' 
                  ? "bg-green-500/20 text-green-400"
                  : exercise.cdemRelevance === 'HIGH'
                  ? "bg-[#D4FF00]/20 text-[#D4FF00]"
                  : "bg-gray-500/20 text-gray-400"
              )}>
                {exercise.cdemRelevance}
              </span>
              {expanded ? (
                <ChevronUp className="w-5 h-5 text-gray-400" />
              ) : (
                <ChevronDown className="w-5 h-5 text-gray-400" />
              )}
            </div>
          )}
        </div>
      </div>
      
      {/* Expandable Content */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="overflow-hidden"
          >
            <div className="px-4 pb-4 space-y-4">
              {/* WHY Section */}
              <div className="bg-[#0A0A0A] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Target className="w-4 h-4 text-[#D4FF00]" />
                  <h4 className="font-semibold text-[#D4FF00]">WHY</h4>
                </div>
                <ul className="space-y-1">
                  {exercise.why.map((reason, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-[#D4FF00] mt-1">•</span>
                      {reason}
                    </li>
                  ))}
                </ul>
              </div>
              
              {/* HOW Section */}
              <div className="bg-[#0A0A0A] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  <h4 className="font-semibold text-blue-400">HOW</h4>
                </div>
                <ol className="space-y-2">
                  {exercise.how.map((step, i) => (
                    <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                      <span className="text-blue-400 font-medium">{i + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ol>
              </div>
              
              {/* FORM CUES Section */}
              <div className="bg-[#0A0A0A] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <Zap className="w-4 h-4 text-yellow-400" />
                  <h4 className="font-semibold text-yellow-400">FORM CUES</h4>
                </div>
                <div className="space-y-2">
                  {exercise.formCues.map((cue, i) => (
                    <p key={i} className="text-sm text-gray-300 italic">
                      "{cue}"
                    </p>
                  ))}
                </div>
              </div>
              
              {/* COMMON MISTAKES Section */}
              <div className="bg-[#0A0A0A] rounded-lg p-4">
                <div className="flex items-center gap-2 mb-3">
                  <AlertCircle className="w-4 h-4 text-red-400" />
                  <h4 className="font-semibold text-red-400">COMMON MISTAKES</h4>
                </div>
                <div className="space-y-2">
                  {exercise.commonMistakes.map((mistake, i) => (
                    <p key={i} className="text-sm text-gray-300">
                      <span className="text-red-400">✗</span> {mistake}
                    </p>
                  ))}
                </div>
              </div>
              
              {/* CDM Relevance Badge */}
              <div className="flex items-center justify-between bg-[#D4FF00]/10 rounded-lg p-3 border border-[#D4FF00]/30">
                <div className="flex items-center gap-2">
                  <CheckCircle className="w-4 h-4 text-[#D4FF00]" />
                  <span className="text-sm text-gray-300">CDM Relevance</span>
                </div>
                <span className={cn(
                  "text-sm font-bold",
                  exercise.cdemRelevance === 'MAXIMUM' 
                    ? "text-green-400"
                    : exercise.cdemRelevance === 'HIGH'
                    ? "text-[#D4FF00]"
                    : "text-gray-400"
                )}>
                  {exercise.cdemRelevance}
                </span>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
