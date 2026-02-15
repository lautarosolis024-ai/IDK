'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Quote,
  ChevronLeft,
  ChevronRight,
  User,
  Trophy,
  Flame,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// Pintus testimonials from players and coaches
const TESTIMONIALS = [
  {
    id: 1,
    quote: "The sessions are exceptionally demanding and require full attention and commitment.",
    author: "Luka Modric",
    role: "Real Madrid Midfielder",
    context: "On Pintus training sessions",
    icon: Trophy,
    color: '#D4FF00',
  },
  {
    id: 2,
    quote: "It was a firestorm. Brutal. But that's what makes us champions in the 90th minute.",
    author: "Former Real Madrid Player",
    role: "On 180-minute sessions",
    context: "Pre-season under Pintus",
    icon: Flame,
    color: '#ef4444',
  },
  {
    id: 3,
    quote: "Pintus makes us run twice as much as other teams. That's why we score so many late goals.",
    author: "Real Madrid Squad",
    role: "Collective feedback",
    context: "Champions League runs",
    icon: Trophy,
    color: '#f59e0b',
  },
  {
    id: 4,
    quote: "He is the Devil. But I thank him every time I'm still running strong in extra time.",
    author: "Inter Milan Player",
    role: "On 'The Devil' nickname",
    context: "Pintus earned this nickname",
    icon: Flame,
    color: '#ec4899',
  },
  {
    id: 5,
    quote: "I lost 4 kilograms in three weeks. I felt lighter, faster, more powerful. It transformed my game.",
    author: "Fernando Morientes",
    role: "Former Real Madrid Striker",
    context: "The 'Morientes Rule' - rapid body composition",
    icon: User,
    color: '#22c55e',
  },
  {
    id: 6,
    quote: "When others are dying in the 75th minute, we are just getting started. That's the Pintus difference.",
    author: "Champions League Winner",
    role: "Anonymous",
    context: "Late-game performance",
    icon: Trophy,
    color: '#8b5cf6',
  },
  {
    id: 7,
    quote: "The Iron Sergeant. He pushes you to your absolute limit, but never beyond. He knows exactly where that line is.",
    author: "Juventus Player",
    role: "On Pintus methodology",
    context: "Injury prevention through calculated load",
    icon: User,
    color: '#06b6d4',
  },
];

export default function PlayerTestimonials() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);

  // Auto-rotate
  useEffect(() => {
    if (!isAutoPlaying) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  const current = TESTIMONIALS[currentIndex];
  const Icon = current.icon;

  const goNext = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const goPrev = () => {
    setIsAutoPlaying(false);
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
            <Quote className="w-5 h-5 text-[#D4FF00]" />
          </div>
          <div>
            <div className="font-semibold text-white">The Iron Sergeant</div>
            <div className="text-xs text-gray-400">Player testimonials on Pintus</div>
          </div>
        </div>
      </div>

      {/* Quote Display */}
      <div className="relative min-h-[200px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={current.id}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3 }}
            className="p-6"
          >
            {/* Quote Icon */}
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4"
              style={{ backgroundColor: `${current.color}20` }}
            >
              <Icon className="w-8 h-8" style={{ color: current.color }} />
            </div>

            {/* Quote Text */}
            <blockquote className="text-xl font-medium text-white leading-relaxed mb-4">
              "{current.quote}"
            </blockquote>

            {/* Author */}
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${current.color}20` }}
              >
                <span className="text-sm font-bold" style={{ color: current.color }}>
                  {current.author.charAt(0)}
                </span>
              </div>
              <div>
                <div className="font-semibold text-white">{current.author}</div>
                <div className="text-xs text-gray-400">{current.role}</div>
              </div>
            </div>

            {/* Context Badge */}
            <div className="mt-4">
              <span
                className="text-xs px-3 py-1 rounded-full"
                style={{
                  backgroundColor: `${current.color}10`,
                  color: current.color,
                }}
              >
                {current.context}
              </span>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Navigation */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <div className="flex items-center justify-between">
          <button
            onClick={goPrev}
            className="p-2 rounded-lg bg-[#222222] text-gray-400 hover:text-white"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          {/* Dots */}
          <div className="flex gap-1.5">
            {TESTIMONIALS.map((_, i) => (
              <button
                key={i}
                onClick={() => {
                  setIsAutoPlaying(false);
                  setCurrentIndex(i);
                }}
                className={cn(
                  'w-2 h-2 rounded-full transition-all',
                  i === currentIndex ? 'bg-[#D4FF00] w-4' : 'bg-[#222222]'
                )}
              />
            ))}
          </div>

          <button
            onClick={goNext}
            className="p-2 rounded-lg bg-[#222222] text-gray-400 hover:text-white"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        {/* Auto-play indicator */}
        <div className="text-center mt-2">
          <button
            onClick={() => setIsAutoPlaying(!isAutoPlaying)}
            className="text-xs text-gray-500"
          >
            {isAutoPlaying ? 'Auto-playing' : 'Paused'} • {currentIndex + 1}/{TESTIMONIALS.length}
          </button>
        </div>
      </div>

      {/* Motivational Footer */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <p className="text-xs text-gray-400 text-center">
          These players trained under Pintus and won multiple Champions League titles. 
          <span className="text-[#D4FF00]"> The suffering has a purpose.</span>
        </p>
      </div>
    </div>
  );
}
