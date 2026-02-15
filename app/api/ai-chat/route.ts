import { NextRequest, NextResponse } from 'next/server';
import ZAI from 'z-ai-web-dev-sdk';

// Create a single ZAI instance that can be reused
let zaiInstance: Awaited<ReturnType<typeof ZAI.create>> | null = null;

async function getZAI() {
  if (!zaiInstance) {
    zaiInstance = await ZAI.create();
  }
  return zaiInstance;
}

// Build comprehensive context from user data
function buildUserContext(userData: {
  morningCheckIns?: any[];
  trainingSessions?: any[];
  eveningRoutines?: any[];
  matchDays?: any[];
  journals?: any[];
  currentMdX?: string;
  nextMatch?: Date | null;
  gymLocation?: string;
  wellnessScore?: number;
}) {
  const context: string[] = [];

  // Morning Check-in History
  if (userData.morningCheckIns && userData.morningCheckIns.length > 0) {
    const recent = userData.morningCheckIns.slice(-7);
    context.push(`\n## RECENT MORNING CHECK-INS (Last 7 days):`);
    recent.forEach((checkIn: any) => {
      const date = new Date(checkIn.date).toLocaleDateString();
      context.push(`- ${date}: Sleep ${checkIn.sleep}/5, Fatigue ${checkIn.fatigue}/5, Soreness ${checkIn.soreness}/5, Stress ${checkIn.stress}/5, Mood ${checkIn.mood}/5 (Total: ${checkIn.total}/20)`);
    });
    
    // Calculate averages
    const avgTotal = recent.reduce((sum: number, c: any) => sum + c.total, 0) / recent.length;
    context.push(`- 7-day Average Wellness: ${avgTotal.toFixed(1)}/20`);
  }

  // Training Session History
  if (userData.trainingSessions && userData.trainingSessions.length > 0) {
    const recentSessions = userData.trainingSessions.slice(-10);
    context.push(`\n## RECENT TRAINING SESSIONS:`);
    recentSessions.forEach((session: any) => {
      const date = new Date(session.date).toLocaleDateString();
      context.push(`- ${date}: ${session.type || 'Training'} - ${session.duration || '?'}min, sRPE: ${session.srpe || '?'}/10, Load: ${session.load || '?'} AU`);
    });
  }

  // Evening Routine Compliance
  if (userData.eveningRoutines && userData.eveningRoutines.length > 0) {
    const recentEvening = userData.eveningRoutines.slice(-7);
    const caseinCompliance = recentEvening.filter((e: any) => e.caseinTaken).length / recentEvening.length * 100;
    context.push(`\n## EVENING ROUTINE COMPLIANCE:`);
    context.push(`- Casein intake: ${caseinCompliance.toFixed(0)}% (last 7 days)`);
    context.push(`- Journal entries: ${recentEvening.filter((e: any) => e.journalEntry).length}/7`);
  }

  // Match Days
  if (userData.matchDays && userData.matchDays.length > 0) {
    context.push(`\n## MATCH DAY HISTORY:`);
    userData.matchDays.forEach((match: any) => {
      context.push(`- ${new Date(match.date).toLocaleDateString()}: ${match.opponent || 'Unknown'}, Minutes: ${match.minutes || '?'}, RPE: ${match.rpe || '?'}/10`);
    });
  }

  // Current MD-X Day
  if (userData.currentMdX) {
    context.push(`\n## CURRENT TRAINING DAY: ${userData.currentMdX}`);
  }

  // Next Match
  if (userData.nextMatch) {
    const daysUntil = Math.ceil((new Date(userData.nextMatch).getTime() - Date.now()) / (1000 * 60 * 60 * 24));
    context.push(`\n## NEXT MATCH: ${new Date(userData.nextMatch).toLocaleDateString()} (${daysUntil} days)`);
  }

  // Gym Location
  if (userData.gymLocation) {
    context.push(`\n## TODAY'S GYM: ${userData.gymLocation}`);
  }

  // Current Wellness
  if (userData.wellnessScore) {
    context.push(`\n## TODAY'S WELLNESS: ${userData.wellnessScore}/20`);
    if (userData.wellnessScore < 14) {
      context.push(`- WARNING: Wellness below 14 - consider reduced intensity`);
    }
  }

  return context.join('\n');
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { messages, systemPrompt, userData } = body;

    const zai = await getZAI();

    // Build context from user data
    const userContext = buildUserContext(userData || {});

    // Enhanced system prompt with user context
    const enhancedSystemPrompt = `${systemPrompt}

## CURRENT USER DATA:
${userContext}

## IMPORTANT INSTRUCTIONS:
- Always reference the user's actual data when making recommendations
- If wellness score is below 14/20, suggest recovery or reduced intensity
- Consider the MD-X day when recommending training
- Reference past sessions, sleep patterns, and trends
- Use specific numbers from their history
- Adapt recommendations based on gym location and equipment available
- Track patterns over time and mention them`;

    // Format messages for the SDK
    const formattedMessages = [
      { role: 'assistant' as const, content: enhancedSystemPrompt },
      ...messages.map((m: { role: string; content: string }) => ({
        role: m.role as 'user' | 'assistant',
        content: m.content,
      })),
    ];

    const completion = await zai.chat.completions.create({
      messages: formattedMessages,
      thinking: { type: 'disabled' },
    });

    const response = completion.choices[0]?.message?.content;

    return NextResponse.json({
      message: response || "I'm here to help. What would you like to know?",
      contextUsed: userContext.length > 0,
    });
  } catch (error: any) {
    console.error('AI Chat Error:', error);
    
    // Return a fallback response with helpful content
    return NextResponse.json({
      message: `I'm your AI performance coach integrating Pintus (fitness), Collins (nutrition), and Abrahams (psychology) methodologies.

I can help you with:
• Training planning and load management (Pintus MD-X microcycle)
• Nutrition timing and carb periodization (Collins FFTWR)
• Mental tools and confidence building (Abrahams techniques)
• Interpreting your wellness data and training history

What would you like to work on, Laucha?`,
      error: error.message,
    });
  }
}
