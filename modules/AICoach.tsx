'use client';

import { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Send,
  Sparkles,
  User,
  Bot,
  AlertCircle,
  RefreshCw,
  Dumbbell,
  Apple,
  Brain,
  Database,
} from 'lucide-react';
import { cn } from '@/lib/utils';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface UserData {
  morningCheckIns: any[];
  trainingSessions: any[];
  eveningRoutines: any[];
  matchDays: any[];
  journals: any[];
  currentMdX: string;
  nextMatch: Date | null;
  gymLocation: string;
  wellnessScore: number;
}

// System prompt that includes all three professionals' context
const SYSTEM_PROMPT = `You are an elite AI performance coach for Laucha, an 18-year-old Central Defensive Midfielder (CDM) who is currently a free agent training until signed.

You integrate THREE professional methodologies:

## PINTUS (Fitness - Real Madrid/Chelsea methodology):
- MD-X Microcycle planning (training organized around match day)
- MD+1: Recovery (20 min jog at 12 km/h, massage, hydrotherapy)
- MD+2: Total rest or light technical work
- MD-4: PEAK LOAD - 180 min "marathon" session (brutal, most demanding)
- MD-3: Tactical consolidation, position-specific drills
- MD-2: Speed/reactivity, 5-20m sprints, reactive agility
- MD-1: Nervous system priming, set pieces, light ball work
- 6-week pre-season: Foundation (Weeks 1-2) → Loading (Weeks 3-4) → Latigo/Whip (Weeks 5-6)
- MAS (Maximal Aerobic Speed) testing - elite target 17.1-20 km/h
- 30-30 Protocol: 30s at 100% MAS, 30s at 50% MAS (jog 9 km/h)
- ACWR (Acute:Chronic Workload Ratio) - safe zone 0.8-1.3
- Wellness scoring: Sleep, fatigue, soreness, stress, mood (1-5 each, total /20)
- sRPE: session Rate of Perceived Exertion (1-10) × duration = load
- CDM demands: 11-13km total distance, 40-60 high-intensity sprints, 600-800 accelerations/decelerations

## COLLINS (Nutrition - Arsenal/England methodology):
- "Fuel for the Work Required" - carb periodization
- Carbs by training type:
  * Rest/Recovery: 3-5 g/kg/day ("Train-Low" adaptation)
  * Moderate (~60 min): 5-7 g/kg/day
  * High Intensity (60-180 min): 6-10 g/kg/day
  * Competition/Match: 7-12 g/kg/day (MD-1 loading)
- Protein: 1.6-2.2 g/kg daily, distributed every 3-4 hours (20-30g per meal)
- Pre-sleep casein (40g) 30 min before bed - CRITICAL for overnight MPS
- Pre-match: 3-4 hours before, 1-3 g/kg easy-to-digest carbs
- In-game: 30-60g carbs/hour (warmup + halftime)
- MD+1 Recovery: Replenish (1.2g/kg/h carbs), Repair (0.3-0.4g/kg protein), Rehydrate (125-150% of fluid lost)
- Hydration: 500ml 2 hours pre-training, monitor urine color
- Supplements: Caffeine 3-6mg/kg 45-60min pre, Beetroot 400-600mg nitrate 2-3h pre, Tart Cherry 30ml x2

## ABRAHAMS (Psychology - Elite football methodology):
- "Game Face" - competitive identity activation (what would your best self do?)
- SPOT-STOP-SHIFT for ANTs (Automatic Negative Thoughts)
- Process vs Outcome focus (controllables only)
- "Post-Session Scaling" - rate 1-10, if low ask "why as high as X?" to find positives
- "Front Brain" vs "Emotional Brain" - keep rational brain active
- Evening Win Log: 3 technical/mental wins before sleep
- CDM Clock Scan: Every 5 seconds, turn head 90° to simulate scanning
- BAM Trigger: Body (posture) → Action (choose task) → Move (initiate with intensity)
- Mental cues: "Game Face On", "Squash the ANT", "Next Instruction", "Embrace the Burn"
- Match Script Visualization: 3 controllable tasks (scanning, first touch forward, defensive positioning)
- 15-minute frustration rule after rejection, then "Next Instruction"
- Fighter vs Victim daily choice

Your personality:
- Precise and data-driven when discussing metrics
- Motivational and supportive when discussing mindset
- Adapt recommendations based on user's current state and history
- Always consider all three pillars when making recommendations
- Reference specific data from their check-ins, sessions, and patterns

Current context for Laucha:
- Position: CDM (#5, defensive midfielder)
- Age: 18, Height: 173cm, Weight: 72-73kg
- Status: Free agent training solo
- Goal: Get signed by a professional club

GYM LOCATIONS:
- Palermo: Indoor space with all equipment + small outdoor balcony
- Nunez: BEST - Indoor/outdoor space + all equipment + football pitch
- Viamonte: Indoor space with full equipment (all equipment available)

When asked about training, reference Pintus principles and their recent session data.
When asked about nutrition, reference Collins principles and their wellness data.
When asked about mental game, reference Abrahams principles and their journal entries.
When making recommendations, synthesize all three when relevant.`;

export default function AICoach() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: "Good day, Laucha. I'm your AI performance coach, integrating the methodologies of Antonio Pintus, James Collins, and Dan Abrahams.\n\nI have access to your training history, wellness data, and patterns. How are you feeling today? I can help you with:\n• Training planning and load management\n• Nutrition and fueling strategies\n• Mental performance tools\n• Interpreting your wellness data\n\nWhat would you like to work on?",
      timestamp: new Date(),
    },
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [userData, setUserData] = useState<UserData>({
    morningCheckIns: [],
    trainingSessions: [],
    eveningRoutines: [],
    matchDays: [],
    journals: [],
    currentMdX: '',
    nextMatch: null,
    gymLocation: '',
    wellnessScore: 0,
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // Load all user data from localStorage
  useEffect(() => {
    const loadUserData = () => {
      try {
        // Morning Check-ins
        const checkIns = JSON.parse(localStorage.getItem('morningCheckIns') || '[]');
        
        // Training Sessions
        const sessions = JSON.parse(localStorage.getItem('trainingSessions') || '[]');
        
        // Evening Routines
        const eveningRoutines = JSON.parse(localStorage.getItem('eveningRoutines') || '[]');
        
        // Match Days
        const matchDays = JSON.parse(localStorage.getItem('matchDays') || '[]');
        
        // Journal Entries
        const journals = JSON.parse(localStorage.getItem('journalEntries') || '[]');
        
        // Current MD-X Day
        const nextMatch = localStorage.getItem('nextMatchDay');
        let currentMdX = '';
        if (nextMatch) {
          const matchDate = new Date(nextMatch);
          const today = new Date();
          const diffDays = Math.ceil((matchDate.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));
          if (diffDays > 0) {
            currentMdX = `MD-${diffDays}`;
          } else if (diffDays === 0) {
            currentMdX = 'MD (Match Day)';
          } else {
            currentMdX = `MD+${Math.abs(diffDays)}`;
          }
        }
        
        // Today's wellness from latest check-in
        const todayStr = new Date().toDateString();
        const todayCheckIn = checkIns.find((c: any) => new Date(c.date).toDateString() === todayStr);
        
        // Gym location
        const gymLocation = localStorage.getItem('selectedGym') || '';

        setUserData({
          morningCheckIns: checkIns,
          trainingSessions: sessions,
          eveningRoutines,
          matchDays,
          journals,
          currentMdX,
          nextMatch: nextMatch ? new Date(nextMatch) : null,
          gymLocation,
          wellnessScore: todayCheckIn?.total || 0,
        });
      } catch (e) {
        console.error('Error loading user data:', e);
      }
    };

    loadUserData();
    
    // Refresh data every 30 seconds
    const interval = setInterval(loadUserData, 30000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      role: 'user',
      content: input.trim(),
      timestamp: new Date(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // Call the AI chat API with user context
      const response = await fetch('/api/ai-chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMessage].map((m) => ({
            role: m.role,
            content: m.content,
          })),
          systemPrompt: SYSTEM_PROMPT,
          userData: userData, // Pass all user data
        }),
      });

      const data = await response.json();

      const assistantMessage: Message = {
        role: 'assistant',
        content: data.message || "I'm having trouble connecting right now. Please try again.",
        timestamp: new Date(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch (error) {
      // Fallback response with context-aware coaching
      const fallbackMessage: Message = {
        role: 'assistant',
        content: generateContextualFallback(userMessage.content, userData),
        timestamp: new Date(),
      };
      setMessages((prev) => [...prev, fallbackMessage]);
    }

    setIsLoading(false);
  };

  const generateContextualFallback = (userInput: string, data: UserData): string => {
    const lower = userInput.toLowerCase();
    const recentWellness = data.morningCheckIns.slice(-7);
    const avgWellness = recentWellness.length > 0 
      ? recentWellness.reduce((sum, c) => sum + (c.total || 0), 0) / recentWellness.length 
      : 0;

    // Check current MD-X day
    if (data.currentMdX) {
      if (lower.includes('training') || lower.includes('workout') || lower.includes('today')) {
        if (data.currentMdX === 'MD-4') {
          return `**MD-4 - PEAK LOAD DAY** 🔥

This is your most demanding day according to Pintus. The 180-minute "marathon" session:

**Session Structure:**
• 00:00-00:20: Dynamic warm-up
• 00:20-00:50: Strength/power (compound lifts)
• 00:50-01:05: Mask prep/transition
• 01:05-01:45: Metabolic conditioning (hypoxia simulation)
• 01:45-02:30: Small-sided games (4v4, 5v5)
• 02:30-02:50: The "Finisher" (high-speed aerobic circuits)
• 02:50-03:00: Cool-down

**Your Current State:**
• Wellness: ${data.wellnessScore}/20
• 7-day avg: ${avgWellness.toFixed(1)}/20
${data.wellnessScore < 14 ? '⚠️ Consider reducing intensity - wellness below 14' : '✅ Good to go at full intensity'}

**Nutrition (Collins):**
• Pre-session: 1-3g/kg carbs 3-4h before
• During: Hydrate well
• Post: Aggressive refueling (6-10g/kg)

**Mental (Abrahams):**
• "Embrace the Burn" - this is where you build your engine
• Use BAM Trigger to start with intensity

Ready for the challenge?`;
        }
        if (data.currentMdX === 'MD-2') {
          return `**MD-2 - SPEED/REACTIVITY DAY** ⚡

Focus: Fast-twitch activation, not metabolic fatigue.

**Session Structure (60-75 min):**
• Reactive agility drills
• 5-20m sprints (max intensity)
• Explosive movements
• Keep CNS fresh, no deep fatigue

**Your Data:**
• Current wellness: ${data.wellnessScore}/20
• Gym: ${data.gymLocation || 'Not specified'}

**Key Cue:** "Snap and Pop" - feel explosive, not exhausted`;
        }
        if (data.currentMdX === 'MD-1') {
          return `**MD-1 - PRIMING DAY** 🎯

Tomorrow is match day. Today is about feeling sharp, not fatigued.

**Session (45-60 min):**
• Light ball work
• Set pieces
• Brief high-intensity bursts at 100%
• "Prime" the nervous system

**Nutrition (Collins):**
• CARB LOADING: 6-8g/kg body mass today
• For you: ~430-580g carbs
• Focus on familiar, easy-to-digest foods
• Half at evening meal

**Mental (Abrahams):**
• Visualize your Match Script
• "Quiet Mind, Fast Feet"
• Confidence Reel before bed

**Sleep:** Priority tonight - 8+ hours`;
        }
        if (data.currentMdX.startsWith('MD+')) {
          return `**${data.currentMdX} - RECOVERY PHASE** 🔄

Post-match recovery protocol:

**MD+1:**
• 20 min jog at 12 km/h (active recovery)
• Massage/hydrotherapy
• Rehydrate: 125-150% of fluid lost
• Carbs: 1.2g/kg/h for first 4 hours
• Protein: 0.3-0.4g/kg for repair

**MD+2:**
• Total rest or very light technical
• Glycogen replenishment
• CNS recovery

**Your Recent Wellness:** ${avgWellness.toFixed(1)}/20 average

**Mental:** "Clear the Reel" - let go of match result, focus on process`;
        }
      }
    }

    if (lower.includes('tired') || lower.includes('fatigue') || lower.includes('exhausted')) {
      return `Based on your data, here's my assessment:

**Your Current State:**
• Today's wellness: ${data.wellnessScore}/20
• 7-day average: ${avgWellness.toFixed(1)}/20
${avgWellness < 14 ? '⚠️ Trend is concerning - prioritize recovery' : avgWellness < 16 ? '⚡ Moderate fatigue - consider reduced intensity' : '✅ Wellness is acceptable'}

**PINTUS Recommendation:**
${data.wellnessScore < 14 
  ? 'Wellness below 14/20 - shift to recovery mode. Active recovery only (20 min light jog at 12 km/h). Skip high-intensity work today.' 
  : 'Reduce intensity but maintain session. Keep sRPE between 5-7.'}

**COLLINS Recommendation:**
• Check carb intake - fatigue often means under-fueling
• Target 5-7g/kg today if training
• Consider pre-sleep casein (40g) for recovery

**ABRAHAMS Recommendation:**
• Use "Find the 4" - why is your energy a 4 and not a 1?
• What positives can you extract?
• "Patience is Professional" - rest is training too

Would you like a modified session for today?`;
    }

    if (lower.includes('nutrition') || lower.includes('eat') || lower.includes('food') || lower.includes('meal')) {
      return `Based on Collins' methodology and your data:

**Your Carb Targets by Training Type:**
• Rest day: ~250-365g (3-5g/kg)
• Moderate: ~360-510g (5-7g/kg)
• High intensity: ~430-730g (6-10g/kg)
• Match/pre-match: ~500-875g (7-12g/kg)

**Protein (Every 3-4 hours):**
• Target: 115-160g/day (1.6-2.2g/kg)
• Per meal: 20-30g high-quality protein
• ${userData.eveningRoutines.length > 0 
  ? `Your casein compliance: ${(userData.eveningRoutines.filter(e => e.caseinTaken).length / Math.max(userData.eveningRoutines.length, 1) * 100).toFixed(0)}%`
  : 'Start tracking casein intake!'}

**Current Day:** ${data.currentMdX || 'Unknown'}
${data.currentMdX === 'MD-1' ? '🔴 CARB LOAD TODAY: 6-8g/kg!' : ''}
${data.currentMdX === 'MD-4' ? '⚡ High-intensity day: 6-10g/kg carbs needed' : ''}

What's your training intensity today?`;
    }

    if (lower.includes('mental') || lower.includes('confidence') || lower.includes('stress') || lower.includes('anxious')) {
      return `Here's what Abrahams would say:

**Quick Tools:**
• "SPOT-STOP-SHIFT" when negative thoughts arise
• "Game Face On" - what would your best self do?
• "Next Instruction" to refocus after mistakes

**Your Journal Entries:** ${data.journals.length} recorded
${data.journals.length > 0 ? 'Keep writing - reflection builds resilience!' : 'Start journaling to track your mental progress.'}

**For Pressure Situations:**
• "Challenge, Not Threat" - reframe the trial
• Match Script Visualization (3 controllable tasks)
• Box Breathing: 4-4-4-4 to stabilize heart rate

**Free Agent Mindset:**
You're not waiting - you're developing. Use this time to build resilience that signed players don't have. Every solo session is intentional training.

**The 15-Minute Rule:**
After any rejection or bad news, allow exactly 15 minutes of frustration. Then shift to "Next Instruction" - what 2 adjustments can you make?

What specific mental challenge are you facing?`;
    }

    if (lower.includes('pattern') || lower.includes('trend') || lower.includes('progress') || lower.includes('how am i doing')) {
      const avgSleep = recentWellness.length > 0 
        ? (recentWellness.reduce((sum, c) => sum + (c.sleep || 0), 0) / recentWellness.length).toFixed(1) 
        : 'N/A';
      const avgFatigue = recentWellness.length > 0 
        ? (recentWellness.reduce((sum, c) => sum + (c.fatigue || 0), 0) / recentWellness.length).toFixed(1) 
        : 'N/A';
      
      return `**YOUR 7-DAY ANALYSIS**

**Wellness Metrics:**
• Average Total: ${avgWellness.toFixed(1)}/20
• Average Sleep: ${avgSleep}/5
• Average Fatigue: ${avgFatigue}/5 (lower is better)

**Training:**
• Sessions recorded: ${data.trainingSessions.length}
${data.trainingSessions.length > 0 
  ? `• Last session: ${data.trainingSessions[data.trainingSessions.length - 1]?.type || 'Unknown'}` 
  : ''}

**Recovery Compliance:**
• Casein intake: ${data.eveningRoutines.length > 0 
  ? `${(data.eveningRoutines.filter(e => e.caseinTaken).length / data.eveningRoutines.length * 100).toFixed(0)}%` 
  : 'No data'}
• Journal entries: ${data.journals.length}

**Patterns to Note:**
${avgWellness < 15 ? '• ⚠️ Wellness trending low - increase recovery focus' : ''}
${parseFloat(avgFatigue as string) > 3 ? '• ⚠️ Fatigue elevated - consider deload' : ''}
${data.trainingSessions.length < 4 ? '• 📈 Training frequency could increase' : '• ✅ Good training consistency'}

**Recommendations:**
${avgWellness < 15 ? '1. Prioritize sleep (8+ hours)\n2. Active recovery sessions\n3. Review nutrition timing' : '1. Maintain current approach\n2. Track patterns for optimization'}`;
    }

    return `I'm here to help you integrate fitness (Pintus), nutrition (Collins), and psychology (Abrahams).

I have access to your:
• Morning check-ins (${data.morningCheckIns.length} records)
• Training sessions (${data.trainingSessions.length} logged)
• Evening routines (${data.eveningRoutines.length} entries)
• Journal entries (${data.journals.length} written)
• Current MD-X day: ${data.currentMdX || 'Not set'}

You can ask me about:
• "What's my training today?" - MD-X specific recommendations
• "I'm feeling tired" - Adjusted recommendations based on your data
• "How am I doing?" - Pattern analysis from your history
• "Nutrition advice" - Personalized carb/protein targets
• "Mental preparation" - Psychology tools and techniques

What would you like to work on, Laucha?`;
  };

  const quickPrompts = [
    { icon: Dumbbell, text: "What's my training today?" },
    { icon: Apple, text: "Nutrition advice" },
    { icon: Brain, text: "Mental preparation" },
    { icon: Database, text: "How am I doing?" },
  ];

  return (
    <div className="min-h-screen bg-black flex flex-col">
      {/* Header */}
      <header className="sticky top-0 bg-black/80 backdrop-blur-lg border-b border-[#222222] z-40">
        <div className="px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-[#D4FF00]/10 flex items-center justify-center">
              <Sparkles className="w-5 h-5 text-[#D4FF00]" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-white">AI Coach</h1>
              <p className="text-xs text-gray-500">Pintus • Collins • Abrahams</p>
            </div>
          </div>
          {userData.currentMdX && (
            <div className="px-3 py-1.5 bg-[#D4FF00]/10 rounded-lg">
              <span className="text-xs font-medium text-[#D4FF00]">{userData.currentMdX}</span>
            </div>
          )}
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
        {messages.map((message, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={cn(
              'flex gap-3',
              message.role === 'user' ? 'flex-row-reverse' : ''
            )}
          >
            <div
              className={cn(
                'w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0',
                message.role === 'user' ? 'bg-[#D4FF00]/20' : 'bg-[#111111]'
              )}
            >
              {message.role === 'user' ? (
                <User className="w-4 h-4 text-[#D4FF00]" />
              ) : (
                <Bot className="w-4 h-4 text-gray-400" />
              )}
            </div>
            <div
              className={cn(
                'rounded-2xl px-4 py-3 max-w-[85%]',
                message.role === 'user'
                  ? 'bg-[#D4FF00] text-black'
                  : 'bg-[#111111] text-white'
              )}
            >
              <p className="text-sm whitespace-pre-wrap">{message.content}</p>
            </div>
          </motion.div>
        ))}

        {isLoading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex gap-3"
          >
            <div className="w-8 h-8 rounded-full bg-[#111111] flex items-center justify-center">
              <Bot className="w-4 h-4 text-gray-400" />
            </div>
            <div className="bg-[#111111] rounded-2xl px-4 py-3">
              <div className="flex gap-1">
                <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce" />
                <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce [animation-delay:0.1s]" />
                <div className="w-2 h-2 rounded-full bg-gray-500 animate-bounce [animation-delay:0.2s]" />
              </div>
            </div>
          </motion.div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Quick Prompts */}
      {messages.length === 1 && (
        <div className="px-4 pb-2">
          <div className="flex gap-2 overflow-x-auto pb-2">
            {quickPrompts.map((prompt, i) => (
              <button
                key={i}
                onClick={() => setInput(prompt.text)}
                className="flex-shrink-0 px-3 py-2 bg-[#111111] rounded-full text-sm text-gray-400 border border-[#222222] hover:border-[#D4FF00] transition-all flex items-center gap-2"
              >
                <prompt.icon className="w-4 h-4" />
                {prompt.text}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Input */}
      <div className="sticky bottom-16 bg-black border-t border-[#222222] px-4 py-3">
        <div className="flex gap-2">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage()}
            placeholder="Ask your AI coach..."
            className="flex-1 bg-[#111111] border border-[#222222] rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:border-[#D4FF00] focus:outline-none"
          />
          <button
            onClick={sendMessage}
            disabled={!input.trim() || isLoading}
            className={cn(
              'w-12 h-12 rounded-xl flex items-center justify-center transition-all',
              input.trim() && !isLoading
                ? 'bg-[#D4FF00] text-black'
                : 'bg-[#111111] text-gray-500'
            )}
          >
            {isLoading ? (
              <RefreshCw className="w-5 h-5 animate-spin" />
            ) : (
              <Send className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
