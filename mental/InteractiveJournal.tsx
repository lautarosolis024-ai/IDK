'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  BookOpen,
  ChevronRight,
  ChevronLeft,
  Save,
  Calendar,
  Sparkles,
  Clock,
} from 'lucide-react';
import { cn } from '@/lib/utils';

// 10 Abrahams rotating journal prompts
const JOURNAL_PROMPTS = [
  {
    id: 1,
    prompt: "What would my 'Game Face' do in today's specific challenge?",
    purpose: 'Persona alignment and identity reinforcement',
    whenBest: 'Pre-Training',
    followUp: 'How does this identity make you feel physically?',
  },
  {
    id: 2,
    prompt: "List 3 things you controlled today that were independent of club news.",
    purpose: 'Agency reinforcement and outcome detachment',
    whenBest: 'Post-Training',
    followUp: 'How does focusing on these make you feel about your progress?',
  },
  {
    id: 3,
    prompt: "Describe today's best pass in vivid detail (See it, feel it, hear it).",
    purpose: 'Neural coding of elite technical execution',
    whenBest: 'Evening',
    followUp: 'What made this moment special?',
  },
  {
    id: 4,
    prompt: "What is one 'ANT' (Automatic Negative Thought) you squashed today? How did you shift your focus?",
    purpose: 'Resilience tracking and tactical recovery',
    whenBest: 'Post-Training',
    followUp: 'What trigger helped you stop the negative thought?',
  },
  {
    id: 5,
    prompt: "If a scout watched your attitude today, what would they report?",
    purpose: 'External perspective and identity check',
    whenBest: 'Post-Training',
    followUp: 'Would they sign you based on attitude alone?',
  },
  {
    id: 6,
    prompt: "What are 3 'Mastery Goals' for tomorrow's solo session?",
    purpose: 'Planning intent and focus narrowing',
    whenBest: 'Evening',
    followUp: 'How will you measure success for each?',
  },
  {
    id: 7,
    prompt: "Which world-class CDM did you emulate today? What was the result?",
    purpose: 'Tactical modeling and positional study',
    whenBest: 'Post-Training',
    followUp: 'What specific quality did you borrow from them?',
  },
  {
    id: 8,
    prompt: "What are you going to do tomorrow if your training goes wrong?",
    purpose: 'Proactive coping and failure preparation',
    whenBest: 'Evening',
    followUp: 'What\'s your bounce-back plan?',
  },
  {
    id: 9,
    prompt: "How did your 'Front Brain' help you solve a problem today?",
    purpose: 'Cognitive awareness and decision-making study',
    whenBest: 'Post-Training',
    followUp: 'When did you feel most mentally sharp?',
  },
  {
    id: 10,
    prompt: "Write a message to your future self about the resilience you're building.",
    purpose: 'Long-term vision and purpose anchoring',
    whenBest: 'Weekly Reflection',
    followUp: 'What will this period mean to you in 5 years?',
  },
];

interface JournalEntry {
  date: string;
  promptId: number;
  response: string;
  followUpResponse?: string;
}

interface InteractiveJournalProps {
  onClose?: () => void;
}

export default function InteractiveJournal({ onClose }: InteractiveJournalProps) {
  const [currentPromptIndex, setCurrentPromptIndex] = useState(0);
  const [response, setResponse] = useState('');
  const [followUpResponse, setFollowUpResponse] = useState('');
  const [showFollowUp, setShowFollowUp] = useState(false);
  const [entries, setEntries] = useState<JournalEntry[]>([]);
  const [viewMode, setViewMode] = useState<'write' | 'history'>('write');

  const today = new Date().toDateString();
  const currentPrompt = JOURNAL_PROMPTS[currentPromptIndex];

  // Load entries from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('laucha_journal_entries');
    if (saved) {
      setEntries(JSON.parse(saved));
    }

    // Check if there's a saved draft for today's prompt
    const todayDraft = localStorage.getItem(`laucha_journal_draft_${today}_${currentPromptIndex}`);
    if (todayDraft) {
      const draft = JSON.parse(todayDraft);
      setResponse(draft.response || '');
      setFollowUpResponse(draft.followUpResponse || '');
      setShowFollowUp(draft.showFollowUp || false);
    }
  }, [currentPromptIndex]);

  // Save draft
  useEffect(() => {
    localStorage.setItem(
      `laucha_journal_draft_${today}_${currentPromptIndex}`,
      JSON.stringify({ response, followUpResponse, showFollowUp })
    );
  }, [response, followUpResponse, showFollowUp, currentPromptIndex]);

  const handleSave = () => {
    const newEntry: JournalEntry = {
      date: today,
      promptId: currentPrompt.id,
      response,
      followUpResponse,
    };

    const updatedEntries = [...entries.filter(e => !(e.date === today && e.promptId === currentPrompt.id)), newEntry];
    setEntries(updatedEntries);
    localStorage.setItem('laucha_journal_entries', JSON.stringify(updatedEntries));
    
    // Clear draft
    localStorage.removeItem(`laucha_journal_draft_${today}_${currentPromptIndex}`);
    
    // Reset and move to next
    setResponse('');
    setFollowUpResponse('');
    setShowFollowUp(false);
    
    // Show next prompt
    setCurrentPromptIndex((prev) => (prev + 1) % JOURNAL_PROMPTS.length);
  };

  const todayEntries = entries.filter(e => e.date === today);
  const allPromptsCompletedToday = todayEntries.length >= 1;

  return (
    <div className="bg-[#111111] rounded-2xl border border-[#222222] overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-[#222222]">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/20 flex items-center justify-center">
              <BookOpen className="w-5 h-5 text-[#D4FF00]" />
            </div>
            <div>
              <div className="font-semibold text-white">Talk to Abrahams</div>
              <div className="text-xs text-gray-400">Daily journaling practice</div>
            </div>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => setViewMode('write')}
              className={cn(
                'px-3 py-1 rounded-lg text-sm font-medium',
                viewMode === 'write' ? 'bg-[#D4FF00] text-black' : 'bg-[#222222] text-gray-400'
              )}
            >
              Write
            </button>
            <button
              onClick={() => setViewMode('history')}
              className={cn(
                'px-3 py-1 rounded-lg text-sm font-medium',
                viewMode === 'history' ? 'bg-[#D4FF00] text-black' : 'bg-[#222222] text-gray-400'
              )}
            >
              History
            </button>
          </div>
        </div>

        {/* Today's progress */}
        <div className="flex items-center gap-2 text-xs text-gray-400">
          <Calendar className="w-4 h-4" />
          <span>{todayEntries.length} entries today</span>
          {allPromptsCompletedToday && (
            <span className="text-green-400 ml-2">✓ Daily journal complete</span>
          )}
        </div>
      </div>

      {viewMode === 'write' ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPromptIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="p-4 space-y-4"
          >
            {/* Prompt Navigation */}
            <div className="flex items-center justify-between">
              <button
                onClick={() => setCurrentPromptIndex((prev) => (prev - 1 + JOURNAL_PROMPTS.length) % JOURNAL_PROMPTS.length)}
                className="p-2 rounded-lg bg-[#222222] text-gray-400 hover:text-white"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <div className="text-center">
                <div className="text-sm text-[#D4FF00] font-semibold">Prompt {currentPrompt.id}/10</div>
                <div className="text-xs text-gray-500 flex items-center justify-center gap-1">
                  <Clock className="w-3 h-3" />
                  {currentPrompt.whenBest}
                </div>
              </div>
              <button
                onClick={() => setCurrentPromptIndex((prev) => (prev + 1) % JOURNAL_PROMPTS.length)}
                className="p-2 rounded-lg bg-[#222222] text-gray-400 hover:text-white"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Prompt Card */}
            <div className="bg-[#1A1A1A] rounded-xl p-4 border-l-4 border-[#D4FF00]">
              <div className="text-xs text-gray-400 mb-2">{currentPrompt.purpose}</div>
              <p className="text-white text-lg font-medium leading-relaxed">
                "{currentPrompt.prompt}"
              </p>
            </div>

            {/* Response Area */}
            {!showFollowUp ? (
              <div className="space-y-3">
                <textarea
                  value={response}
                  onChange={(e) => setResponse(e.target.value)}
                  placeholder="Write your response here..."
                  className="w-full h-40 bg-[#0A0A0A] rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-1 focus:ring-[#D4FF00] placeholder-gray-600"
                />
                {response.length > 20 && (
                  <button
                    onClick={() => setShowFollowUp(true)}
                    className="w-full py-3 rounded-xl bg-[#222222] text-white font-medium flex items-center justify-center gap-2"
                  >
                    <Sparkles className="w-4 h-4 text-[#D4FF00]" />
                    Continue to follow-up
                  </button>
                )}
              </div>
            ) : (
              <div className="space-y-3">
                {/* Follow-up */}
                <div className="bg-[#0A0A0A] rounded-xl p-4 border border-[#222222]">
                  <div className="text-xs text-[#D4FF00] mb-2">FOLLOW-UP</div>
                  <p className="text-gray-300">{currentPrompt.followUp}</p>
                </div>
                <textarea
                  value={followUpResponse}
                  onChange={(e) => setFollowUpResponse(e.target.value)}
                  placeholder="Deepen your reflection..."
                  className="w-full h-24 bg-[#0A0A0A] rounded-xl p-4 text-white resize-none focus:outline-none focus:ring-1 focus:ring-[#D4FF00] placeholder-gray-600"
                />
                <button
                  onClick={() => setShowFollowUp(false)}
                  className="text-sm text-gray-400 hover:text-white"
                >
                  ← Back to main response
                </button>
              </div>
            )}

            {/* Save Button */}
            <button
              onClick={handleSave}
              disabled={response.length < 10}
              className={cn(
                'w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 transition-all',
                response.length >= 10
                  ? 'bg-[#D4FF00] text-black'
                  : 'bg-[#222222] text-gray-500 cursor-not-allowed'
              )}
            >
              <Save className="w-5 h-5" />
              Save Entry
            </button>

            {/* Quick Prompts */}
            <div className="pt-4 border-t border-[#222222]">
              <div className="text-xs text-gray-400 mb-3">Quick Jump</div>
              <div className="grid grid-cols-5 gap-2">
                {JOURNAL_PROMPTS.map((prompt, i) => (
                  <button
                    key={prompt.id}
                    onClick={() => setCurrentPromptIndex(i)}
                    className={cn(
                      'p-2 rounded-lg text-xs font-medium transition-all',
                      currentPromptIndex === i
                        ? 'bg-[#D4FF00] text-black'
                        : 'bg-[#1A1A1A] text-gray-400 hover:bg-[#222222]'
                    )}
                  >
                    {prompt.id}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      ) : (
        /* History View */
        <div className="p-4 space-y-4 max-h-[500px] overflow-y-auto">
          {entries.length === 0 ? (
            <div className="text-center py-8 text-gray-400">
              <BookOpen className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>No entries yet. Start journaling!</p>
            </div>
          ) : (
            entries
              .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
              .slice(0, 20)
              .map((entry, i) => {
                const prompt = JOURNAL_PROMPTS.find(p => p.id === entry.promptId);
                return (
                  <div key={i} className="bg-[#1A1A1A] rounded-xl p-4">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-gray-400">{entry.date}</span>
                      <span className="text-xs text-[#D4FF00]">Prompt #{entry.promptId}</span>
                    </div>
                    <p className="text-sm text-gray-300 mb-2">"{prompt?.prompt}"</p>
                    <p className="text-white">{entry.response}</p>
                    {entry.followUpResponse && (
                      <p className="text-sm text-gray-400 mt-2 border-t border-[#222222] pt-2">
                        → {entry.followUpResponse}
                      </p>
                    )}
                  </div>
                );
              })
          )}
        </div>
      )}

      {/* Abrahams Quote */}
      <div className="p-4 bg-[#0A0A0A] border-t border-[#222222]">
        <p className="text-xs text-gray-400 italic text-center">
          "The journal serves as a proxy for the coach-player dialogue, providing the necessary 'Relatedness' to the sport."
          <span className="text-[#D4FF00] not-italic"> — Dan Abrahams</span>
        </p>
      </div>
    </div>
  );
}
