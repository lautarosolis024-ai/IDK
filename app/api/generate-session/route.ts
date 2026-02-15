import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// ==================== EMBEDDED METHODOLOGY DATA ====================
// This data is embedded directly so the LLM has full context

const METHODOLOGY_CONTEXT = `
# PINTUS FITNESS METHODOLOGY

## MD-X MICROCYCLE STRUCTURE
- MD+1 (Recovery): 45-60 min, intensity 2/10, metabolic clearing, 20 min jog at 12 km/h, sauna, hydrotherapy
- MD+2 (Rest): 0-60 min, intensity 1/10, total rest or light technical, glycogen replenishment
- MD-4 (Peak Load): 180 min, intensity 9/10, "The Marathon" - maximum metabolic conditioning
  - 00:00-00:20: Dynamic Warm-up (joint mobility, myofascial activation)
  - 00:20-00:50: High-intensity running protocols (NO MASKS - use intensity instead)
  - 00:50-01:30: Structural Strength (compound lifts - posterior chain focus)
  - 01:30-02:00: Technical drills or conditioning circuits
  - 02:00-02:30: Intermittent circuits (30-30 at 100%/50% MAS)
  - 02:30-02:50: Explosive finishers (sprints and plyometrics)
  - 02:50-03:00: Cool-down
- MD-3 (Tactical): 90-120 min, intensity 6/10, position-specific drills, SSG 4v4/8v8
- MD-2 (Speed): 60-75 min, intensity 8/10, neuromuscular reactivity, 5-20m sprints
- MD-1 (Prep): 45-60 min, intensity 5/10, CNS priming, light ball work, brief high-intensity bursts
- MD (Match): Full competitive effort

## ACCELERATION DRILLS (Pick 3-4 per speed session)
1. Prone Explosive Start - Lie face down, explode up and sprint 10m. WHY: Trains getting up after tackles. CDM RELEVANCE: HIGH
2. Lean-Fall-Run - Lean forward from ankles until falling, sprint to catch. WHY: Teaches proper acceleration lean. CDM RELEVANCE: HIGH
3. Staggered Stance Sprints - Start in athletic split stance, explode forward. WHY: Most game-realistic start. CDM RELEVANCE: MAXIMUM
4. Lateral Cross-Step Start - Cross trailing leg over lead, explode forward. WHY: Lateral-to-forward transition. CDM RELEVANCE: HIGH
5. High-Knee to Sprint - 5m high knees then explode into sprint. WHY: Moving to sprinting transition. CDM RELEVANCE: HIGH
6. Backward-to-Forward Turn - Backpedal 3m, pivot 180, sprint. WHY: Defender transition. CDM RELEVANCE: MAXIMUM
7. Rolling Start (Jog-Sprint) - Slow jog then violent acceleration. WHY: Most common match situation. CDM RELEVANCE: MAXIMUM

## DECELERATION DRILLS (Critical for CDM - Pick 2-3 per session)
1. Wall Sprint Stop - Sprint 10m, dead stop 1m before wall. WHY: Braking ability. CDM RELEVANCE: HIGH
2. Z-Cut Brake - Zigzag sprints with hard brake at each cone. WHY: Brake and redirect. CDM RELEVANCE: MAXIMUM
3. Backpedal-to-Stop - Rapid backpedal then freeze. WHY: Backward deceleration control. CDM RELEVANCE: MAXIMUM
4. 180-Degree Brake - Sprint, 180 turn, stop within 1m. WHY: Counter-attack recovery. CDM RELEVANCE: HIGH
5. Triple-Step Stop - Sprint, use exactly 3 steps to stop. WHY: Efficient deceleration pattern. CDM RELEVANCE: MAXIMUM

## CHANGE OF DIRECTION DRILLS
1. T-Drill - Sprint 10m, shuffle 5m each way, backpedal. WHY: Multi-directional agility. CDM RELEVANCE: MAXIMUM
2. 5-10-5 Pro Agility - Sprint 5-10-5 yards. WHY: Rapid direction changes. CDM RELEVANCE: HIGH
3. Compass Drill - Sprint to 4 directions from center. WHY: 360-degree responsiveness. CDM RELEVANCE: MAXIMUM

## STRENGTH EXERCISES (CDM FOCUS - Posterior chain, single-leg stability)

### BILATERAL COMPOUNDS
1. Trap Bar Deadlift - 4x6-8, WHY: Safest heavy pulling, hip extension for sprinting. CDM: MAXIMUM. FORM: "Chest up, push floor away, arms stay straight"
2. Back Squat - 3-4x6-12, WHY: Foundation for lower body power. CDM: MAXIMUM. FORM: "Knees out over toes, sit back and down"
3. Romanian Deadlift - 3-4x8-12, WHY: Hamstring resilience for deceleration, prevents strains. CDM: MAXIMUM. FORM: "Hips back, bar kisses legs, slight knee bend"
4. Hip Thrust - 4x8-12, WHY: Maximum glute activation for acceleration. CDM: MAXIMUM. FORM: "Drive through heels, squeeze glutes at top"

### UNILATERAL (Critical for CDM)
1. Bulgarian Split Squat - 3x8 each, WHY: Single-leg power for sprinting, corrects imbalances. CDM: MAXIMUM. FORM: "Front foot forward, knee tracks over toes, drive through heel"
2. Single-Leg RDL - 3x8 each, WHY: Single-leg hamstring strength. CDM: HIGH. FORM: "Hips back, feel hamstring stretch"
3. Reverse Lunges - 3x10 each, WHY: Glute and hamstring focus. CDM: HIGH. FORM: "Control the descent, drive through front heel"

### POSTERIOR CHAIN
1. Nordic Hamstring Curl - 2-3x5-8, WHY: Eccentric hamstring strength for deceleration. CDM: MAXIMUM. FORM: "Control the descent, fight the fall"
2. Swiss Ball Leg Curl - 3x10-12, WHY: Hamstring and core integration. CDM: HIGH. FORM: "Squeeze glutes, curl with control"

### CORE (Anti-rotation focus for CDM)
1. Pallof Press - 3x10 each side, WHY: Anti-rotation for shielding ball. CDM: HIGH. FORM: "Resist rotation, press straight out"
2. Copenhagen Plank - 3x30s each side, WHY: Adductor strength for lateral movements. CDM: HIGH. FORM: "Top leg does the work, hips high"
3. Dead Bug - 3x12, WHY: Core stability with limb movement. CDM: MEDIUM. FORM: "Lower back pressed into floor"

### PLYOMETRICS
1. Box Jumps - 3x5, WHY: Vertical power for aerial duels. CDM: HIGH. FORM: "Soft landing, explosive takeoff"
2. Drop Jumps (30cm) - 4x5, WHY: Reactive agility, ground contact <200ms. CDM: HIGH. FORM: "Jump off, land and immediately jump again"
3. Lateral Bounds - 3x8 each, WHY: Lateral power for defensive movements. CDM: MAXIMUM. FORM: "Jump sideways, stick the landing"

## CONDITIONING PROTOCOLS
1. 30-30 Intervals - 30s at 100% MAS, 30s at 50% MAS. Use HR reserve 85.7%. Duration: 10-20 min
2. 1000m Intervals - Under 4 minutes, 3 min rest. 5-7 reps. Purpose: Mitochondrial density
3. Box-to-Box Shuttles - 80m in 15s, jog back in 30s. 10 reps
4. 15:15 Intervals - 15s high-intensity, 15s jog. 2 sets of 8 min

## CDM MATCH DEMANDS (Weekly targets to accumulate)
- Total distance: 11-13 km
- High-intensity sprints: 40-60
- Accelerations/decelerations: 600-800
- Aerial duels: 5-8
- Defensive actions: 15-25

## ACWR (Acute:Chronic Workload Ratio)
- Safe zone: 0.8-1.3
- Danger zone: >1.5 (high injury risk)
- Undertrained: <0.8 (need more load)

## sRPE SCALE (Session Rate of Perceived Exertion)
1 = Very, very easy (rest)
2 = Easy
3 = Moderate
4 = Somewhat hard
5 = Hard
6 = Hard+
7 = Very hard
8 = Very, very hard
9 = Near maximal
10 = Maximal effort

# COLLINS NUTRITION METHODOLOGY

## CARBOHYDRATE PERIODIZATION
- Low/Rest days: 3-5 g/kg/day
- Moderate intensity (~60 min): 5-7 g/kg/day
- High intensity (60-180 min): 6-10 g/kg/day
- Match/Competition: 7-12 g/kg/day (MD-1 loading)

## PROTEIN REQUIREMENTS
- General: 1.6-2.2 g/kg/day
- Spread across 6 meals every 3-4 hours, 20-30g per meal
- Pre-sleep: 40g casein for overnight muscle protein synthesis

## MATCH DAY NUTRITION
- MD-1: 6-8 g/kg carbs (glycogen loading)
- MD Pre-match: 3-4 hours before, 1-3 g/kg easy-to-digest carbs
- MD In-game: 30-60g carbs per hour
- MD+1: 1.2 g/kg/h carbs first 4 hours, 0.3-0.4 g/kg protein

## HYDRATION
- Pre-training: 500ml 2 hours before
- Urine color target: clear to pale yellow
- Post-training: 125-150% of weight lost

# ABRAHAMS PSYCHOLOGY METHODOLOGY

## MENTAL TOOLS (Use before/during training)
1. Mindset Statement - Recite upon waking. "I am vocal, alert, and tactically dominant"
2. BAM Trigger - Body posture, Action choice, Move with intensity
3. Game Face - Switch identity to competitor when entering training
4. SPOT-STOP-SHIFT - Spot negative thought, mental STOP sign, shift to next instruction
5. Post-Session Scaling - Rate 1-10, ask "Why as high as X?" to find positives
6. Confidence Reel - Replay 3 best career moments, make them big and bright

## JOURNAL PROMPTS (Rotate through)
1. What am I building toward in my game?
2. What does my best CDM performance look like?
3. What would my idol CDM do in my situation?
4. What is one thing I can control today?
5. What strengths do I bring as a CDM?
6. What would I tell a teammate in my position?
7. What does professional look like to me?
8. What am I grateful for in this journey?
9. What can I learn from yesterday?
10. What would success look like today?

## 15-MINUTE FRUSTRATION RULE
After rejection/bad news: Allow exactly 15 minutes to feel frustrated, then RESET and return to process focus.

## ANIMAL PERSONA
Visualize yourself as a dominant animal (e.g., wolf, lion). Use this as an identity anchor during matches.

## CDM MATCH SCRIPT (Visualize before matches)
1. Intercept and Transition: Read the pass, step in front, play forward immediately
2. Second Ball: Position for loose balls, react faster than opponents
3. Defensive Screening: Stay between ball and goal, force opponents wide
`;

// Gym capabilities
const GYM_CAPABILITIES = {
  palermo: {
    name: 'Palermo',
    type: 'indoor',
    hasFullEquipment: true,
    hasOutdoorSpace: true,
    hasFootballPitch: false,
    capabilities: ['Strength training', 'Plyometrics', 'Indoor conditioning', 'Mobility'],
    limitations: 'No football pitch - no SSGs or match simulation'
  },
  nunez: {
    name: 'Nunez',
    type: 'full_facility',
    hasFullEquipment: true,
    hasOutdoorSpace: true,
    hasFootballPitch: true,
    capabilities: ['Full Pintus protocols', 'Technical drills', 'SSGs', 'Match simulation', 'All conditioning'],
    limitations: 'None - this is the BEST facility'
  },
  viamonte: {
    name: 'Viamonte',
    type: 'indoor',
    hasFullEquipment: true,
    hasOutdoorSpace: false,
    hasFootballPitch: false,
    capabilities: ['Strength training', 'Plyometrics', 'Indoor conditioning', 'Mobility'],
    limitations: 'Indoor only - no football pitch, no outdoor conditioning'
  },
  nogym: {
    name: 'No Gym',
    type: 'outdoor_only',
    hasFullEquipment: false,
    hasOutdoorSpace: true,
    hasFootballPitch: false,
    capabilities: ['Running', 'Bodyweight exercises', 'Sprints', 'Mobility', 'Parks'],
    limitations: 'Bodyweight only - no equipment access'
  }
};

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    
    const {
      morningData,
      mdxDay,
      location,
      mas,
      pastSessions = [],
      matchDay,
      journals = [],
      gymLocation
    } = body;

    // Get gym capabilities
    const gym = GYM_CAPABILITIES[gymLocation as keyof typeof GYM_CAPABILITIES] || GYM_CAPABILITIES.nogym;
    
    // Calculate readiness score for fallback
    const readinessScore = calculateReadinessScore(morningData);

    // Try LLM generation with timeout
    let sessionData;
    let usedLLM = false;

    try {
      // Initialize ZAI with timeout
      const zai = await ZAI.create();

      // Build user context
      const userContext = buildUserContext({
        morningData,
        mdxDay,
        location,
        mas,
        pastSessions,
        matchDay,
        journals,
        gymLocation
      });

      // Create the prompt for session generation
      const systemPrompt = `You are an elite football performance coach specializing in CDM (Central Defensive Midfielder) development. You have deep expertise in:

1. PINTUS FITNESS METHODOLOGY - High-performance conditioning for elite footballers
2. COLLINS NUTRITION METHODOLOGY - Performance nutrition for football
3. ABRAHAMS PSYCHOLOGY METHODOLOGY - Mental performance for footballers

You are coaching Laucha, an 18-year-old CDM free agent who is training independently to get signed by a professional club.

${METHODOLOGY_CONTEXT}

IMPORTANT RULES:
1. NEVER include expensive technology (hypoxia masks, altitude simulation, $35k equipment)
2. ALWAYS adapt exercises to the available gym equipment
3. Include WHY, HOW, and FORM CUES for each exercise
4. Focus on CDM-specific demands: acceleration, deceleration, change of direction, defensive positioning
5. Consider the player's current readiness, fatigue, and mental state
6. Use progressive overload principles based on past sessions
7. Include mental cues from Abrahams methodology`;

    const userPrompt = `Generate a personalized training session for today.

## USER CONTEXT
${userContext}

## GYM CAPABILITIES
Location: ${gym.name}
Type: ${gym.type}
Full Equipment: ${gym.hasFullEquipment}
Football Pitch: ${gym.hasFootballPitch}
Capabilities: ${gym.capabilities.join(', ')}
Limitations: ${gym.limitations}

## REQUIREMENTS
Generate a session with:
1. Session name and type
2. Duration (in minutes)
3. Intensity level (1-10)
4. List of exercises with:
   - Name
   - WHY this exercise matters for CDM
   - HOW to do it (brief form cues)
   - Sets, reps, or duration
   - Rest periods
   - CDM Relevance (MAXIMUM/HIGH/MEDIUM)
5. Mental cues to use during the session (from Abrahams)
6. Nutrition notes for before/after (from Collins)
7. Any modifications based on fatigue/readiness

Respond in JSON format:
{
  "sessionName": "string",
  "sessionType": "string",
  "duration": number,
  "intensity": number,
  "mdxDay": "string",
  "exercises": [
    {
      "id": "string",
      "name": "string",
      "category": "warmup|main|cooldown",
      "why": "string - why this matters for CDM",
      "how": "string - brief form cues",
      "sets": number,
      "reps": "string",
      "restSec": number,
      "duration": number (optional, for timed segments),
      "cdmRelevance": "MAXIMUM|HIGH|MEDIUM",
      "formCues": ["string", "string"],
      "commonMistakes": ["string", "string"]
    }
  ],
  "mentalCues": ["string", "string", "string"],
  "nutritionNotes": {
    "preSession": "string",
    "postSession": "string"
  },
  "adaptations": ["string - modifications based on readiness"],
  "motivationalNote": "string - personal motivation based on their situation"
}`;

      const completion = await Promise.race([
        zai.chat.completions.create({
          messages: [
            { role: 'assistant', content: systemPrompt },
            { role: 'user', content: userPrompt }
          ],
          thinking: { type: 'disabled' }
        }),
        new Promise<null>((_, reject) => 
          setTimeout(() => reject(new Error('LLM timeout')), 15000)
        )
      ]);

      if (completion && 'choices' in completion) {
        const responseText = completion.choices[0]?.message?.content;

        if (responseText) {
          // Extract JSON from response
          const jsonMatch = responseText.match(/\{[\s\S]*\}/);
          if (jsonMatch) {
            sessionData = JSON.parse(jsonMatch[0]);
            usedLLM = true;
          }
        }
      }
    } catch (llmError) {
      console.log('LLM generation failed, using fallback:', llmError instanceof Error ? llmError.message : 'Unknown error');
    }

    // If LLM didn't work, use fallback
    if (!sessionData) {
      sessionData = generateFallbackSession(mdxDay, gym, morningData);
    }

    // Add metadata
    sessionData.generatedAt = new Date().toISOString();
    sessionData.location = gym.name;
    sessionData.readinessScore = readinessScore;
    sessionData.generatedBy = usedLLM ? 'llm' : 'fallback';

    return NextResponse.json({
      success: true,
      session: sessionData,
      usedLLM
    });

  } catch (error) {
    console.error('Session generation error:', error);
    
    // Always return a valid session, never error
    return NextResponse.json({
      success: false,
      error: error instanceof Error ? error.message : 'Unknown error',
      session: generateFallbackSession(null, GYM_CAPABILITIES.nogym, null),
      usedLLM: false
    });
  }
}

function buildUserContext(data: {
  morningData: any;
  mdxDay: string | null;
  location: string | null;
  mas: number | null;
  pastSessions: any[];
  matchDay: string | null;
  journals: any[];
  gymLocation: string | null;
}): string {
  const parts: string[] = [];

  // Morning readiness data
  if (data.morningData) {
    parts.push(`## MORNING READINESS:
- Sleep: ${data.morningData.sleepHours}h (quality: ${data.morningData.sleepQuality}/5)
- Bodyweight: ${data.morningData.bodyweight}kg
- Hydration (urine color): ${data.morningData.urineColor}/8 (1=well hydrated, 8=dehydrated)
- Fatigue: ${data.morningData.fatigueLevel}/5 (1=exhausted, 5=fresh)
- Muscle Soreness: ${data.morningData.sorenessLevel}/5 (1=very sore, 5=no soreness)
- Stress: ${data.morningData.stressLevel}/5 (1=high stress, 5=calm)
- Mood: ${data.morningData.moodLevel}/5 (1=low, 5=great)

MENTAL STATE:
- Mental Intent: ${data.morningData.mentalIntent}/5 (1=distracted, 5=pinpoint focus)
- Self-Belief: ${data.morningData.selfBelief}/5 (1=doubt, 5=total certainty)
- Resilience: ${data.morningData.resilience}/5 (1=overwhelmed, 5=completely calm)
- Body Controller: ${data.morningData.bodyController}/5 (1=lethargic, 5=explosive)`);
  }

  // MD-X day
  if (data.mdxDay) {
    parts.push(`## MATCH DAY POSITION: ${data.mdxDay}
${data.matchDay ? `Next match: ${new Date(data.matchDay).toLocaleDateString()}` : ''}`);
  }

  // MAS
  if (data.mas) {
    parts.push(`## MAXIMAL AEROBIC SPEED (MAS): ${data.mas} m/s
- 100% MAS: ${data.mas} m/s
- 50% MAS: ${(data.mas * 0.5).toFixed(1)} m/s
- For 30-30 intervals: 30s at ${(data.mas * 1.0).toFixed(1)} m/s, 30s at ${(data.mas * 0.5).toFixed(1)} m/s`);
  }

  // Past sessions (last 7)
  if (data.pastSessions && data.pastSessions.length > 0) {
    const recentSessions = data.pastSessions.slice(-7);
    const totalLoad = recentSessions.reduce((sum, s) => sum + (s.loadAU || 0), 0);
    const avgSRPE = recentSessions.reduce((sum, s) => sum + (s.sRPE || 5), 0) / recentSessions.length;
    
    parts.push(`## TRAINING HISTORY (Last ${recentSessions.length} sessions):
- Total Load: ${totalLoad} AU
- Average sRPE: ${avgSRPE.toFixed(1)}/10
- Recent sessions: ${recentSessions.map(s => `${s.sessionType || 'training'} (${s.sRPE}/10)`).join(', ')}`);

    // Calculate ACWR
    if (recentSessions.length >= 4) {
      const acuteLoad = recentSessions.slice(-7).reduce((sum, s) => sum + (s.loadAU || 0), 0);
      const chronicLoad = acuteLoad / 4; // Simplified
      const acwr = chronicLoad > 0 ? (acuteLoad / 4) / chronicLoad : 1;
      parts.push(`- ACWR Estimate: ${acwr.toFixed(2)} (safe zone: 0.8-1.3)`);
    }
  }

  // Recent journals
  if (data.journals && data.journals.length > 0) {
    const recentJournals = data.journals.slice(-3);
    parts.push(`## RECENT JOURNAL ENTRIES:
${recentJournals.map(j => `- ${j.prompt || 'Reflection'}: "${j.response?.substring(0, 100) || 'No response'}..."`).join('\n')}`);
  }

  return parts.join('\n\n');
}

function calculateReadinessScore(morningData: any): number {
  if (!morningData) return 20;
  
  const wellness = (morningData.fatigueLevel || 3) + 
                   (morningData.sorenessLevel || 3) + 
                   (morningData.stressLevel || 3) + 
                   (morningData.moodLevel || 3);
                   
  const mental = (morningData.mentalIntent || 3) + 
                 (morningData.selfBelief || 3) + 
                 (morningData.resilience || 3) + 
                 (morningData.bodyController || 3);
                 
  return wellness + mental; // Max 40
}

function generateFallbackSession(mdxDay: string | null, gym: any, morningData: any): any {
  const readinessScore = calculateReadinessScore(morningData);
  const intensity = readinessScore >= 32 ? 'full' : readinessScore >= 24 ? 'moderate' : 'recovery';
  
  // Basic fallback session
  return {
    sessionName: `${mdxDay || 'Standard'} Training Session`,
    sessionType: mdxDay || 'standard',
    duration: mdxDay === 'MD-4' ? 120 : 60,
    intensity: mdxDay === 'MD-4' ? 8 : 6,
    mdxDay: mdxDay,
    exercises: [
      {
        id: 'w1',
        name: 'Dynamic Warm-up',
        category: 'warmup',
        why: 'Prepares body for training, activates nervous system',
        how: 'Leg swings, hip circles, lunges, glute bridges',
        sets: 1,
        reps: '10 min',
        restSec: 0,
        cdmRelevance: 'HIGH',
        formCues: ['Progressive intensity', 'Focus on hip mobility'],
        commonMistakes: ['Rushing through', 'Skipping hip activation']
      },
      {
        id: 'm1',
        name: 'Trap Bar Deadlift',
        category: 'main',
        why: 'Builds total body power for explosive first steps',
        how: 'Step inside hex frame, grip handles, push floor away',
        sets: 4,
        reps: '6-8',
        restSec: 120,
        cdmRelevance: 'MAXIMUM',
        formCues: ['Chest up', 'Push floor away', 'Arms stay straight'],
        commonMistakes: ['Rounding back', 'Pulling with arms']
      },
      {
        id: 'm2',
        name: 'Bulgarian Split Squat',
        category: 'main',
        why: 'Single-leg power for sprinting, corrects imbalances',
        how: 'Rear foot elevated, front foot forward, drop straight down',
        sets: 3,
        reps: '8 each leg',
        restSec: 90,
        cdmRelevance: 'MAXIMUM',
        formCues: ['Knee tracks over toes', 'Drive through front heel'],
        commonMistakes: ['Knee caving inward', 'Leaning forward']
      },
      {
        id: 'c1',
        name: 'Cool-down & Stretch',
        category: 'cooldown',
        why: 'Begin recovery process, reduce muscle tension',
        how: 'Light jog, static stretching for major muscle groups',
        sets: 1,
        reps: '10 min',
        restSec: 0,
        cdmRelevance: 'MEDIUM',
        formCues: ['Hold stretches 30s', 'Breathe deeply'],
        commonMistakes: ['Skipping', 'Rushing']
      }
    ],
    mentalCues: ['Game Face On', 'Practice on Purpose', 'Embrace the Burn'],
    nutritionNotes: {
      preSession: 'Eat 1-2 hours before, include carbs and protein',
      postSession: 'Protein shake within 30 min, meal within 2 hours'
    },
    adaptations: intensity === 'recovery' ? ['Reduced intensity due to low readiness'] : [],
    motivationalNote: 'Every session counts. You\'re building toward something great.'
  };
}
