// ==================== EXPANDED EXERCISE COACHING DATA ====================
// Each exercise includes WHY, HOW, FORM CUES, and CDM relevance

export const exerciseCoaching = {
  // ============ ACCELERATION DRILLS ============
  acceleration: [
    {
      id: 'prone-start',
      name: 'Prone Explosive Start',
      sets: 2,
      reps: 5,
      distance: '10m',
      rest: '90s',
      
      why: [
        'Trains the body to explode from a disadvantaged position',
        'Simulates getting up quickly after a tackle or fall',
        'Develops raw acceleration power from zero velocity',
        'Critical for CDM: you\'re often on the ground after challenges'
      ],
      how: [
        'Lie face down, forehead on ground, arms at sides',
        'On whistle/command, push up explosively with arms',
        'Drive feet into ground immediately',
        'Stay low for first 3-5 steps (acceleration phase)',
        'Gradually rise to upright running posture'
      ],
      formCues: [
        '"Explode off the ground like a sprinter in blocks"',
        '"First 3 steps: head down, drive forward"',
        '"Arms punch forward and back violently"',
        '"Don\'t look up too early"'
      ],
      commonMistakes: [
        'Standing up too quickly → Stay low for 5+ steps',
        'Looking up immediately → Keep head down initially',
        'Arms crossing body → Drive straight forward/back'
      ],
      cdemRelevance: 'HIGH - CDMs frequently need to get up from tackles and immediately sprint'
    },
    {
      id: 'lean-fall-run',
      name: 'Lean-Fall-Run',
      sets: 3,
      reps: 4,
      distance: '15m',
      rest: '60s',
      
      why: [
        'Teaches proper forward lean for acceleration',
        'Develops the "falling into sprint" sensation',
        'Trains the body to use gravity for momentum',
        'Builds confidence in aggressive forward positioning'
      ],
      how: [
        'Stand tall, feet together',
        'Lean forward from ankles (NOT hips)',
        'Continue leaning until you\'re about to fall',
        'At the "tipping point", explode into a sprint',
        'Drive hard for 15 meters'
      ],
      formCues: [
        '"Fall like a tree being cut"',
        '"Lean from ankles, not from waist"',
        '"Let gravity pull you forward"',
        '"When you feel you\'ll fall, SPRINT"'
      ],
      commonMistakes: [
        'Bending at hips → Keep body straight like a plank',
        'Starting too early → Wait for real tipping point',
        'Short stride immediately → Drive hard first 3-5 steps'
      ],
      cdemRelevance: 'HIGH - First step acceleration is crucial for intercepting passes'
    },
    {
      id: 'staggered-stance',
      name: 'Staggered Stance Sprints',
      sets: 3,
      reps: 5,
      distance: '10m',
      rest: '90s',
      
      why: [
        'Most game-realistic start position',
        'Mimics the split stance before receiving a pass',
        'Trains acceleration from football-specific posture',
        'Develops ability to explode in any direction'
      ],
      how: [
        'Start in athletic stance, one foot slightly forward',
        'Weight on balls of feet, knees bent',
        'On command, drive off BOTH feet simultaneously',
        'First step should be explosive and low',
        'Sprint hard for 10 meters'
      ],
      formCues: [
        '"Ready position like you\'re about to receive the ball"',
        '"Explode off both feet at once"',
        '"Drive the back foot forward hard"',
        '"Stay low for first 5 meters"'
      ],
      commonMistakes: [
        'Weight on heels → Stay on balls of feet',
        'First step too high → Drive low and forward',
        'Upper body rising too fast → Maintain forward lean'
      ],
      cdemRelevance: 'MAXIMUM - This IS your starting position in matches'
    },
    {
      id: 'lateral-cross-start',
      name: 'Lateral Cross-Step Start',
      sets: 2,
      reps: 4,
      distance: '10m',
      rest: '60s',
      
      why: [
        'Trains lateral-to-forward transition',
        'Essential for covering ground when shifted sideways',
        'Develops coordination for quick directional changes',
        'CDM specific: reacting to ball movement across pitch'
      ],
      how: [
        'Start in athletic stance facing forward',
        'On command, cross trailing leg over lead leg',
        'Push off explosively into forward sprint',
        'The cross-step creates rotation and momentum',
        'Sprint hard for 10 meters'
      ],
      formCues: [
        '"Cross and GO - one fluid motion"',
        '"Push off the outside foot hard"',
        '"Hips open and drive forward"',
        '"Don\'t stutter - one decisive step"'
      ],
      commonMistakes: [
        'Multiple small steps → One big cross-step',
        'Staying lateral too long → Convert to forward quickly',
        'No arm drive → Arms help momentum'
      ],
      cdemRelevance: 'HIGH - CDMs constantly shift laterally then sprint forward'
    },
    {
      id: 'high-knee-to-sprint',
      name: 'High-Knee to Sprint',
      sets: 3,
      reps: 3,
      distance: '20m',
      rest: '90s',
      
      why: [
        'Transitions from controlled movement to max speed',
        'Develops ability to accelerate from rhythm',
        'Trains neuromuscular coordination',
        'Game situation: jogging then exploding into sprint'
      ],
      how: [
        'Start with 5m of high-knee running in place',
        'Keep knees at hip height, quick feet',
        'On command, explode into max sprint',
        'Transition should be immediate and violent',
        'Sprint hard for remaining 15m'
      ],
      formCues: [
        '"Quick feet, high knees for 5 meters"',
        '"On the whistle: EXPLODE"',
        '"No gradual build-up - instant acceleration"',
        '"Arms drive immediately"'
      ],
      commonMistakes: [
        'Slow transition → Make it instant',
        'High knees too slow → They should be rapid',
        'Looking down during high knees → Eyes forward'
      ],
      cdemRelevance: 'HIGH - CDMs jog then sprint constantly during matches'
    },
    {
      id: 'mountain-climber-start',
      name: 'Mountain Climber Start',
      sets: 3,
      reps: 4,
      distance: '10m',
      rest: '90s',
      
      why: [
        'Combines core activation with explosive sprint',
        'Trains body to transition from ground-level work',
        'Develops hip flexor power for knee drive',
        'Core stability under dynamic movement'
      ],
      how: [
        'Start in push-up position',
        'Perform 4 rapid mountain climbers (2 each leg)',
        'Immediately pop up and sprint 10m',
        'The transition should be explosive',
        'Drive hard with arms and legs'
      ],
      formCues: [
        '"Fast climbers, then GO"',
        '"Don\'t pause between climbers and sprint"',
        '"Pop up like a jack-in-the-box"',
        '"Drive forward immediately"'
      ],
      commonMistakes: [
        'Slow mountain climbers → They should be rapid fire',
        'Pausing before sprint → Make it continuous',
        'Standing up too tall immediately → Drive low first'
      ],
      cdemRelevance: 'MEDIUM - Conditioning and explosive power combination'
    },
    {
      id: 'scallop-start',
      name: 'Scallop Start (Low)',
      sets: 3,
      reps: 4,
      distance: '15m',
      rest: '60s',
      
      why: [
        'Develops initial acceleration from deep position',
        'Trains the "quick feet then drive" pattern',
        'Builds power from crouched starting position',
        'Useful for starting from defensive stance'
      ],
      how: [
        'Start in deep crouch, hands near ground',
        'Take 3 small, rapid steps in place',
        'Then explode into full sprint extension',
        'The small steps prime the nervous system',
        'Sprint hard for 15 meters'
      ],
      formCues: [
        '"Deep crouch - almost touching ground"',
        '"Three quick tiny steps: tick-tick-tick"',
        '"Then EXPLODE into full stride"',
        '"Stay low through acceleration phase"'
      ],
      commonMistakes: [
        'Taking too many small steps → Just 3 quick ones',
        'Standing up during small steps → Stay low',
        'Explosion too slow → Make it violent'
      ],
      cdemRelevance: 'MEDIUM - Useful for starting from defensive positions'
    },
    {
      id: 'falling-start-wall',
      name: 'Falling Start (Wall)',
      sets: 2,
      reps: 6,
      distance: '10m',
      rest: '60s',
      
      why: [
        'Safe way to practice falling starts',
        'Develops trust in forward lean',
        'Wall provides controlled release point',
        'Builds confidence in aggressive positioning'
      ],
      how: [
        'Lean against wall at 60-degree angle',
        'Hands on wall, body straight',
        'On command, release hands and fall forward',
        'Catch yourself with explosive sprint',
        'Drive low for 10 meters'
      ],
      formCues: [
        '"Trust the fall - don\'t cheat it"',
        '"Body stays straight like a board"',
        '"When hands release: GO"',
        '"Catch yourself with sprint, not stumble"'
      ],
      commonMistakes: [
        'Pushing off wall → Just fall naturally',
        'Bending at hips → Stay straight',
        'Starting run before falling → Let gravity work'
      ],
      cdemRelevance: 'MEDIUM - Build acceleration confidence safely'
    },
    {
      id: 'backward-to-forward',
      name: 'Backward-to-Forward Turn',
      sets: 4,
      reps: 3,
      distance: '15m',
      rest: '90s',
      
      why: [
        'Highly game-specific for defenders',
        'Trains transition from retreating to attacking',
        'Develops hip mobility and coordination',
        'CDM specific: tracking runners then closing down'
      ],
      how: [
        'Start backpedaling for 3 meters',
        'On command, pivot 180 degrees',
        'Immediately explode into forward sprint',
        'The turn should be sharp and efficient',
        'Sprint hard for remaining distance'
      ],
      formCues: [
        '"Backpedal with purpose"',
        '"Pivot like a door opening - sharp"',
        '"Plant and DRIVE forward"',
        '"Eyes find target immediately"'
      ],
      commonMistakes: [
        'Wide, slow turn → Keep it tight',
        'Losing balance on turn → Stay centered',
        'Gradual acceleration → Make it instant'
      ],
      cdemRelevance: 'MAXIMUM - CDMs do this constantly: track runner, then close down'
    },
    {
      id: 'seated-explosion',
      name: 'Seated Explosion',
      sets: 2,
      reps: 5,
      distance: '5m',
      rest: '60s',
      
      why: [
        'Eliminates momentum - pure power development',
        'Trains rapid force production from static position',
        'Develops hip flexor and quad power',
        'Shows true acceleration ability'
      ],
      how: [
        'Sit on ground, legs extended forward',
        'On command, explosively stand and sprint',
        'Drive through feet to stand',
        'Transition to sprint should be immediate',
        'Sprint hard for 5 meters'
      ],
      formCues: [
        '"From seated to sprinting in one motion"',
        '"Drive into ground to stand"',
        '"No pause at standing - continuous"',
        '"Arms help drive momentum"'
      ],
      commonMistakes: [
        'Slow stand → Make it explosive',
        'Pausing at standing position → Keep moving',
        'Using hands on ground → Try without'
      ],
      cdemRelevance: 'MEDIUM - Pure power development'
    },
    {
      id: 'rolling-start',
      name: 'Rolling Start (Jog-Sprint)',
      sets: 3,
      reps: 4,
      distance: '15m',
      rest: '90s',
      
      why: [
        'Most common game situation acceleration',
        'Transitions from moving to sprinting',
        'Develops ability to change gears instantly',
        'Matches actual match running patterns'
      ],
      how: [
        'Start with slow jog for 5 meters',
        'At designated cone/mark, explode into sprint',
        'The transition should be dramatic',
        'Full speed for remaining 10 meters'
      ],
      formCues: [
        '"Jog relaxed, then SHIFT GEARS"',
        '"The acceleration should feel violent"',
        '"Head drops, arms drive, feet push"',
        '"Like switching from 2nd to 5th gear"'
      ],
      commonMistakes: [
        'Gradual speed increase → Make it instant',
        'Looking up during transition → Head drops',
        'Short stride immediately → Drive phase first'
      ],
      cdemRelevance: 'MAXIMUM - This is how you\'ll accelerate 40+ times per match'
    },
    {
      id: 'resisted-band',
      name: 'Resisted Band Release',
      sets: 4,
      reps: 3,
      distance: '5m',
      rest: '120s',
      
      why: [
        'Overloads acceleration muscles',
        'Trains explosive power against resistance',
        'Creates "overspeed" feeling on release',
        'Develops horizontal force production'
      ],
      how: [
        'Partner holds resistance band around your waist',
        'Lean forward against resistance',
        'Drive forward for 2 meters against band',
        'Partner releases band suddenly',
        'Sprint through the sudden acceleration'
      ],
      formCues: [
        '"Lean INTO the resistance"',
        '"Drive forward even while resisted"',
        '"When released: FLY forward"',
        '"Maintain forward lean throughout"'
      ],
      commonMistakes: [
        'Standing too tall → Stay low',
        'Giving up when resisted → Keep driving',
        'Not ready for release → Stay alert'
      ],
      cdemRelevance: 'HIGH - Develops raw acceleration power'
    }
  ],

  // ============ DECELERATION DRILLS ============
  deceleration: [
    {
      id: 'wall-sprint-stop',
      name: 'Wall Sprint Stop',
      sets: 3,
      reps: 6,
      distance: '10m',
      rest: '60s',
      
      why: [
        'Develops braking ability in controlled setting',
        'Trains body to stop safely at high speed',
        'Builds eccentric strength in quads and hamstrings',
        'CDM specific: closing down then holding position'
      ],
      how: [
        'Sprint 10 meters toward a wall',
        'Complete a dead stop 1 meter before wall',
        'Absorb force through legs, not arms',
        'Hold stable position for 1 second',
        'Focus on controlled deceleration'
      ],
      formCues: [
        '"Sprint hard, stop HARD"',
        '"Absorb with legs, don\'t use wall"',
        '"Small, quick steps to slow down"',
        '"Body position stays athletic"'
      ],
      commonMistakes: [
        'Using hands on wall → Stop before touching',
        'Single long stop step → Multiple short steps',
        'Losing balance backward → Lean forward slightly'
      ],
      cdemRelevance: 'HIGH - Stopping quickly to track runners or hold position'
    },
    {
      id: 'z-cut-brake',
      name: 'Z-Cut Brake',
      sets: 4,
      reps: 4,
      distance: '20m',
      rest: '90s',
      
      why: [
        'Trains deceleration with direction change',
        'Develops ability to brake and redirect',
        'Combines stopping with cutting ability',
        'Match-specific movement patterns'
      ],
      how: [
        'Set up cones in zigzag pattern (every 5m)',
        'Sprint to first cone, hard brake',
        'Plant and cut 45 degrees to next cone',
        'Repeat brake-cut sequence',
        'Focus on sharp, controlled stops'
      ],
      formCues: [
        '"Sprint-STOP-cut, sprint-STOP-cut"',
        '"Plant foot outside cone, not on it"',
        '"Lower hips on each brake"',
        '"Push off planted foot powerfully"'
      ],
      commonMistakes: [
        'Rolling through stops → Actually stop',
        'Cutting too wide → Keep it tight',
        'Standing tall on brake → Drop hips'
      ],
      cdemRelevance: 'MAXIMUM - CDMs constantly stop and redirect to track runners'
    },
    {
      id: 'backpedal-stop',
      name: 'Backpedal-to-Stop',
      sets: 3,
      reps: 5,
      distance: '5m',
      rest: '45s',
      
      why: [
        'Trains backward deceleration control',
        'Develops stability in retreating movements',
        'Builds eccentric quad strength',
        'CDM specific: tracking runners backward'
      ],
      how: [
        'Rapid backpedal for 5 meters',
        'On command, stop and hold stable position',
        'Weight centered, athletic stance',
        'Hold position for 2 seconds',
        'No stumbling or extra steps'
      ],
      formCues: [
        '"Quick feet backward, then FREEZE"',
        '"Stop like a statue"',
        '"Weight centered, not on heels"',
        '"Ready to move in any direction"'
      ],
      commonMistakes: [
        'Stopping on heels → Stay on balls of feet',
        'Leaning backward → Stay upright',
        'Extra steps after stop → One clean stop'
      ],
      cdemRelevance: 'MAXIMUM - CDMs backpedal constantly when organizing defense'
    },
    {
      id: '180-brake',
      name: '180-Degree Brake',
      sets: 3,
      reps: 4,
      distance: '15m',
      rest: '90s',
      
      why: [
        'Combines acceleration, braking, and turning',
        'Develops ability to stop and spin quickly',
        'Trains vestibular system under load',
        'Game-specific for counter-attack situations'
      ],
      how: [
        'Sprint 15 meters at full speed',
        'Plant foot and perform 180-degree turn',
        'Stop completely within 1 meter',
        'Hold stable athletic position',
        'Repeat facing other direction'
      ],
      formCues: [
        '"Sprint, plant, spin, STOP"',
        '"The turn should be tight"',
        '"Stop within one big step"',
        '"Eyes find new target quickly"'
      ],
      commonMistakes: [
        'Wide turn radius → Keep it tight',
        'Multiple steps to stop → One hard brake',
        'Losing balance on turn → Stay centered'
      ],
      cdemRelevance: 'HIGH - Recovering from forward runs to defensive position'
    },
    {
      id: 'split-squat-freeze',
      name: 'Split-Squat Freeze',
      sets: 3,
      reps: 6,
      distance: '5m',
      rest: '60s',
      
      why: [
        'Trains single-leg deceleration control',
        'Develops stability in lunge position',
        'Builds eccentric strength in split stance',
        'Prepares for match-landing positions'
      ],
      how: [
        'Sprint forward 5 meters',
        'Stop and land in split-squat position',
        'Hold stable for 2 seconds',
        'Front knee over ankle, back knee near ground',
        'Stand and repeat'
      ],
      formCues: [
        '"Sprint and LAND in lunge"',
        '"Hold like a statue for 2 seconds"',
        '"Front knee tracks over toes"',
        '"Back knee points to ground"'
      ],
      commonMistakes: [
        'Front knee caving inward → Push knee out',
        'Leaning forward excessively → Stay upright',
        'Not holding position → Actually freeze'
      ],
      cdemRelevance: 'HIGH - Landing stability after challenges and sprints'
    },
    {
      id: 'box-jump-landing',
      name: 'Box Jump Landing (Split)',
      sets: 2,
      reps: 10,
      distance: 'N/A',
      rest: '45s',
      
      why: [
        'Develops landing mechanics and stability',
        'Trains body to absorb force safely',
        'Builds proprioception in split position',
        'Prepares for aerial duel landings'
      ],
      how: [
        'Stand on 30cm box',
        'Step off and land in split-squat position',
        'Absorb landing softly, hold 2 seconds',
        'Focus on quiet, controlled landing',
        'Alternate lead leg each rep'
      ],
      formCues: [
        '"Step off, land SOFT"',
        '"Like a ninja - quiet landing"',
        '"Absorb through legs, not spine"',
        '"Hold position solidly"'
      ],
      commonMistakes: [
        'Loud landing → Should be quiet',
        'Knees caving inward → Push out',
        'Landing too narrow → Wider base'
      ],
      cdemRelevance: 'HIGH - Landing after aerial duels (5-8 per match)'
    },
    {
      id: 'lateral-bound-stick',
      name: 'Lateral Jump Bound & Stick',
      sets: 3,
      reps: 8,
      distance: 'N/A',
      rest: '60s',
      
      why: [
        'Develops lateral landing control',
        'Trains single-leg stability in frontal plane',
        'Builds hip and ankle stability',
        'CDM specific: lateral movements in defense'
      ],
      how: [
        'Stand on one leg',
        'Jump laterally as far as possible',
        'Land on opposite leg and hold',
        'No wobble, complete stability',
        'Stick the landing for 2 seconds'
      ],
      formCues: [
        '"Jump sideways, STICK the landing"',
        '"Land like you\'re glued to the ground"',
        '"Knee tracks over toes, not inward"',
        '"Arms help balance"'
      ],
      commonMistakes: [
        'Knee caving on landing → Push knee out',
        'Touching ground with other foot → Single leg only',
        'Wobbling → Control the landing'
      ],
      cdemRelevance: 'HIGH - Lateral stability for defensive movements'
    },
    {
      id: 'triple-step-stop',
      name: 'Triple-Step Stop',
      sets: 3,
      reps: 6,
      distance: '10m',
      rest: '60s',
      
      why: [
        'Trains efficient deceleration pattern',
        'Develops the "three-step brake" technique',
        'Most efficient stopping method in matches',
        'Reduces injury risk from poor stopping'
      ],
      how: [
        'Sprint 10 meters at high speed',
        'Use exactly three steps to stop',
        'Step 1: Long braking step',
        'Step 2: Medium stabilization',
        'Step 3: Short final stop'
      ],
      formCues: [
        '"One-two-three STOP"',
        '"First step is longest, third is shortest"',
        '"Each step absorbs more force"',
        '"End in athletic ready position"'
      ],
      commonMistakes: [
        'More than 3 steps → Count them out',
        'All steps same length → Progressively shorter',
        'Standing too tall → Drop hips on stop'
      ],
      cdemRelevance: 'MAXIMUM - This is the proper way to decelerate in matches'
    }
  ],

  // ============ CHANGE OF DIRECTION DRILLS ============
  cod: [
    {
      id: 'balsom-run',
      name: 'Balsom Agility Run',
      sets: 4,
      reps: 'trials',
      distance: '15m',
      rest: '2 min',
      targetTime: '<11.5s for midfielders',
      
      why: [
        'Comprehensive agility assessment',
        'Combines sprinting, turning, and changing direction',
        'Tests reactive agility and body control',
        'Standard benchmark for football fitness'
      ],
      how: [
        'Set up cones in T-pattern (5m arms)',
        'Sprint forward 10m to center cone',
        'Side shuffle 5m right, touch cone',
        'Side shuffle 10m left, touch cone',
        'Side shuffle 5m right, backpedal to start'
      ],
      formCues: [
        '"Stay low through turns"',
        '"Touch cones, don\'t knock them"',
        '"Shuffle sideways, don\'t cross feet"',
        '"Sprint through finish line"'
      ],
      commonMistakes: [
        'Crossing feet on shuffle → Stay lateral',
        'Standing tall on turns → Drop hips',
        'Missing cone touches → Touch every one'
      ],
      cdemRelevance: 'HIGH - Comprehensive agility for all defensive movements'
    },
    {
      id: 'speed-m',
      name: 'The Speed M',
      sets: 5,
      reps: 2,
      distance: '10m sq',
      rest: '90s',
      
      why: [
        'Combines multiple direction changes',
        'Trains acceleration and deceleration together',
        'Develops cutting ability at angles',
        'Match-specific movement patterns'
      ],
      how: [
        'Set up 4 cones in M pattern (10m apart)',
        'Start at bottom left cone',
        'Sprint to top left, cut right',
        'Sprint to middle bottom, cut right-up',
        'Sprint to top right, cut down to bottom right'
      ],
      formCues: [
        '"Trace the letter M with your feet"',
        '"Sharp cuts at each cone"',
        '"Inside foot plants for direction change"',
        '"Accelerate out of each turn"'
      ],
      commonMistakes: [
        'Rounding corners → Make sharp cuts',
        'Slowing before turns → Attack them',
        'Wide turns → Stay tight to cones'
      ],
      cdemRelevance: 'HIGH - Multiple direction changes in small space'
    },
    {
      id: '5-10-5',
      name: '5-10-5 Pro Agility',
      sets: 3,
      reps: 4,
      distance: '20m total',
      rest: '60s',
      
      why: [
        'Standard agility test for field sports',
        'Trains rapid direction changes at speed',
        'Develops lateral acceleration',
        'Tests and improves reaction time'
      ],
      how: [
        'Start straddling center line',
        'Sprint 5 yards right, touch line',
        'Sprint 10 yards left, touch line',
        'Sprint 5 yards back through center',
        'Time each attempt, aim to improve'
      ],
      formCues: [
        '"Explode off the line"',
        '"Touch line with hand, don\'t step on it"',
        '"Plant foot and DRIVE in new direction"',
        '"Low center of gravity through turns"'
      ],
      commonMistakes: [
        'Running over line → Touch it properly',
        'Standing tall on turns → Stay low',
        'Decelerating too much → Maintain speed'
      ],
      cdemRelevance: 'HIGH - Lateral quickness for defensive coverage'
    },
    {
      id: 't-drill',
      name: 'T-Drill',
      sets: 3,
      reps: 4,
      distance: '10m x 10m',
      rest: '60s',
      
      why: [
        'Combines forward, lateral, and backward movement',
        'Trains multi-directional agility',
        'Develops transition between movement types',
        'CDM specific: all movement patterns used'
      ],
      how: [
        'Sprint forward 10m to center cone',
        'Side shuffle 5m right, touch cone',
        'Side shuffle 10m left, touch cone',
        'Side shuffle 5m back to center',
        'Backpedal 10m to start'
      ],
      formCues: [
        '"Forward-shuffle-shuffle-shuffle-back"',
        '"Don\'t cross feet on shuffle"',
        '"Touch each cone"',
        '"Backpedal under control"'
      ],
      commonMistakes: [
        'Crossing feet on shuffle → Stay lateral',
        'Not touching cones → Touch every one',
        'Running on backpedal → Backpedal properly'
      ],
      cdemRelevance: 'MAXIMUM - Uses all movement patterns CDMs need'
    },
    {
      id: 'figure-8',
      name: 'Figure-8 Sprints',
      sets: 5,
      reps: 3,
      distance: '5m apart',
      rest: '60s',
      
      why: [
        'Trains continuous direction changes',
        'Develops fluid hip rotation',
        'Maintains speed through curves',
        'Builds stamina for repeated turns'
      ],
      how: [
        'Set up two cones 5m apart',
        'Sprint in figure-8 pattern around cones',
        'Stay as close to cones as possible',
        'Maintain speed through turns',
        'Complete full figure-8 circuit'
      ],
      formCues: [
        '"Draw the number 8 with your feet"',
        '"Lean INTO the turns"',
        '"Stay tight to the cones"',
        '"Maintain sprint through curves"'
      ],
      commonMistakes: [
        'Wide turns → Cut tighter',
        'Slowing for turns → Maintain speed',
        'Not leaning into turns → Use body tilt'
      ],
      cdemRelevance: 'HIGH - Continuous direction changes around opponents'
    },
    {
      id: 'l-drill',
      name: 'L-Drill (3-Cone)',
      sets: 3,
      reps: 5,
      distance: '5m sides',
      rest: '60s',
      
      why: [
        'NFL combine standard drill',
        'Tests and develops change of direction',
        'Combines sprinting, turning, and weaving',
        'High transfer to match agility'
      ],
      how: [
        'Set up 3 cones in L shape (5m each side)',
        'Sprint 5m to cone 2, touch',
        'Sprint back to cone 1, touch',
        'Sprint to cone 2, turn around it',
        'Sprint to cone 3, around it, back through'
      ],
      formCues: [
        '"Sprint-touch-sprint-touch-sprint around"',
        '"Sharp turns around cones"',
        '"Inside foot plants for direction"',
        '"Accelerate out of each turn"'
      ],
      commonMistakes: [
        'Wide turns around cones → Stay tight',
        'Slowing into turns → Attack them',
        'Forgetting touches → Touch cone 1 twice'
      ],
      cdemRelevance: 'HIGH - Tight turns around opponents'
    },
    {
      id: 'compass',
      name: 'Compass Drill',
      sets: 2,
      reps: 8,
      distance: '5m radius',
      rest: '90s',
      
      why: [
        'Trains 360-degree responsiveness',
        'Develops ability to move in any direction',
        'Builds spatial awareness',
        'CDM specific: covering all angles'
      ],
      how: [
        'Set up 4 cones in cross pattern (5m from center)',
        'Start at center, sprint to north cone',
        'Return to center, sprint to east cone',
        'Continue clockwise (or random callout)',
        'Complete all 4 directions'
      ],
      formCues: [
        '"Sprint out, return, sprint to next"',
        '"Always return to center"',
        '"React quickly to direction cue"',
        '"Stay athletic at center"'
      ],
      commonMistakes: [
        'Slow return to center → Make it quick',
        'Not facing forward → Maintain orientation',
        'Jogging between directions → Sprint each'
      ],
      cdemRelevance: 'MAXIMUM - CDMs must cover all directions rapidly'
    },
    {
      id: 'triangle-cod',
      name: 'Triangle COD',
      sets: 3,
      reps: 6,
      distance: '5m sides',
      rest: '60s',
      
      why: [
        'Trains 60-degree angle cuts',
        'Develops cutting at various angles',
        'Continuous movement with direction changes',
        'Builds cutting stamina'
      ],
      how: [
        'Set up 3 cones in triangle (5m sides)',
        'Sprint around triangle continuously',
        'Focus on sharp cuts at each cone',
        'Stay close to cones on turns',
        'Complete 2 laps per rep'
      ],
      formCues: [
        '"Sprint around the triangle"',
        '"Sharp cuts at each point"',
        '"Plant inside foot, drive outside"',
        '"Maintain speed through turns"'
      ],
      commonMistakes: [
        'Rounding corners → Make them sharp',
        'Slowing too much → Maintain momentum',
        'Wide path around cones → Cut tight'
      ],
      cdemRelevance: 'HIGH - Cutting at angles around opponents'
    }
  ],

  // ============ STRENGTH EXERCISES ============
  strength: {
    bilateral: [
      {
        id: 'back-squat',
        name: 'High Bar Back Squat',
        muscles: ['Quads', 'Glutes', 'Adductors'],
        phases: {
          phase1: '3×12@65%',
          phase2: '4×6@82%',
          phase3: '2×3@90%'
        },
        tempo: '3-1-X-1',
        rest: '180s',
        
        why: [
          'Foundation for all lower body power',
          'Builds the strength base for acceleration',
          'Develops the "engine" for repeated efforts',
          'CDM specific: every sprint and jump starts from squat strength'
        ],
        how: [
          'Bar high on traps, hands narrow for security',
          'Feet shoulder-width, toes slightly out',
          'Brace core, take big breath',
          'Squat down by sitting back AND down',
          'Keep knees tracking over toes',
          'Drive up through midfoot explosively'
        ],
        formCues: [
          '"Chest up like a proud soldier"',
          '"Sit back between your legs"',
          '"Knees OUT over toes"',
          '"Drive the floor away"'
        ],
        commonMistakes: [
          'Knees caving inward → Push knees out',
          'Heels lifting → Weight on midfoot/heel',
          'Rounding lower back → Keep chest up',
          'Going too heavy too soon → Build progressively'
        ],
        cdemRelevance: 'MAXIMUM - Base for all athletic movements'
      },
      {
        id: 'front-squat',
        name: 'Front Squat',
        muscles: ['Quads', 'Core', 'Upper Back'],
        phases: {
          phase1: '3×10@60%',
          phase2: '4×5@75%',
          phase3: '2×4@80%'
        },
        tempo: '3-0-X-1',
        rest: '150s',
        
        why: [
          'More quad-dominant than back squat',
          'Builds upright posture strength',
          'Develops core and upper back stability',
          'Transfer to athletic, upright movements'
        ],
        how: [
          'Bar on front deltoids, fingertips under bar',
          'Elbows HIGH throughout movement',
          'Feet shoulder-width, core braced',
          'Squat down maintaining upright torso',
          'Drive up through quads explosively'
        ],
        formCues: [
          '"Elbows up like a shelf"',
          '"Chest proud, torso vertical"',
          '"Sit DOWN, not back"',
          '"Core tight like you\'re about to be punched"'
        ],
        commonMistakes: [
          'Elbows dropping → Keep them up throughout',
          'Leaning forward → Stay upright',
          'Bar rolling forward → Secure it on shoulders',
          'Weight on toes → Stay midfoot'
        ],
        cdemRelevance: 'HIGH - Quad strength for acceleration and jumping'
      },
      {
        id: 'trap-bar-deadlift',
        name: 'Trap Bar Deadlift',
        muscles: ['Whole Posterior Chain', 'Quads'],
        phases: {
          phase1: '3×10@65%',
          phase2: '5×4@85%',
          phase3: '3×2@92%'
        },
        tempo: '2-1-X-0',
        rest: '210s',
        
        why: [
          'SAFEST heavy pulling movement',
          'Builds total body power',
          'Develops hip extension for sprinting',
          'CDM specific: the basis for explosive first steps'
        ],
        how: [
          'Step INSIDE the hex frame, feet shoulder-width',
          'Grip handles neutral, arms straight',
          'Hinge at hips while bending knees',
          'Keep chest UP throughout',
          'Push floor away through midfoot',
          'Lock out hips at top, squeeze glutes'
        ],
        formCues: [
          '"Step inside, grip and rip"',
          '"Chest up like a proud soldier"',
          '"Push the floor away"',
          '"Arms are ropes, not levers - they stay straight"'
        ],
        commonMistakes: [
          'Rounding lower back → Keep chest up',
          'Pulling with arms → Arms stay straight',
          'Weight on toes → Push through heels/midfoot',
          'Not locking out → Full hip extension at top'
        ],
        cdemRelevance: 'MAXIMUM - Total body power for all explosive movements'
      },
      {
        id: 'romanian-deadlift',
        name: 'Romanian Deadlift',
        muscles: ['Hamstrings', 'Glutes'],
        phases: {
          phase1: '3×12@55%',
          phase2: '4×8@70%',
          phase3: '3×6@75%'
        },
        tempo: '4-1-X-0',
        rest: '120s',
        
        why: [
          'Builds hamstring resilience for deceleration',
          'Develops the "braking system" for stopping',
          'Prevents hamstring strains (common in CDMs)',
          'Eccentric strength for injury prevention'
        ],
        how: [
          'Start with bar at hip height',
          'Unlock knees slightly (NOT a straight-leg deadlift)',
          'Push hips BACK while lowering bar',
          'Bar stays close to legs throughout',
          'Feel stretch in hamstrings at bottom',
          'Drive hips forward to stand'
        ],
        formCues: [
          '"Hips back like you\'re closing a car door behind you"',
          '"Bar kisses the legs on the way down"',
          '"Feel the hamstrings stretch, not the lower back"',
          '"Slight knee bend, but don\'t squat"'
        ],
        commonMistakes: [
          'Bending knees too much → This is not a squat',
          'Bar away from body → Keep it close',
          'Rounding back → Maintain neutral spine',
          'Looking up → Keep neck neutral'
        ],
        cdemRelevance: 'MAXIMUM - Hamstring strength for deceleration (600-800 per match)'
      },
      {
        id: 'hip-thrust',
        name: 'Hip Thrust',
        muscles: ['Glutes'],
        phases: {
          phase1: '3×15@60%',
          phase2: '4×8@80%',
          phase3: '3×5@85%'
        },
        tempo: '2-1-1-1',
        rest: '120s',
        
        why: [
          'Maximum glute activation exercise',
          'Develops hip extension power for sprinting',
          'Builds the "engine" for acceleration',
          'CDM specific: every sprint starts with glute power'
        ],
        how: [
          'Upper back on bench, feet flat on floor',
          'Bar across hips (use pad for comfort)',
          'Drive through heels to extend hips',
          'Squeeze glutes HARD at top',
          'Lower under control'
        ],
        formCues: [
          '"Chin tucked, eyes forward"',
          '"Drive through heels"',
          '"Squeeze glutes like you\'re holding a coin"',
          '"Full hip extension at top"'
        ],
        commonMistakes: [
          'Looking up at top → Keep chin tucked',
          'Not reaching full extension → Lock out hips',
          'Pushing through toes → Drive through heels',
          'Lower back arching → Keep core engaged'
        ],
        cdemRelevance: 'MAXIMUM - Glute power for sprint acceleration'
      }
    ],
    unilateral: [
      {
        id: 'bulgarian-split-squat',
        name: 'Bulgarian Split Squat',
        muscles: ['Quads', 'Glutes'],
        phases: {
          phase1: '3×12 BW',
          phase2: '4×6 Heavy',
          phase3: '2×5 Power'
        },
        tempo: '3-1-X-0',
        rest: '90s',
        
        why: [
          'Single-leg strength for balance and stability',
          'Corrects left/right imbalances',
          'Develops the single-leg power needed for sprinting',
          'CDM specific: you push off one leg constantly'
        ],
        how: [
          'Rear foot elevated on bench behind you',
          'Front foot far enough forward for 90° knee bend',
          'Lower under control until back knee nearly touches ground',
          'Drive through front heel to stand',
          'Keep torso upright throughout'
        ],
        formCues: [
          '"Front foot far enough forward"',
          '"Lower straight down like an elevator"',
          '"Drive through front heel"',
          '"Knee tracks over toes, not inward"'
        ],
        commonMistakes: [
          'Front foot too close → Creates knee stress',
          'Knee caving inward → Push knee out',
          'Leaning forward → Stay upright',
          'Not going deep → Back knee nearly touches ground'
        ],
        cdemRelevance: 'MAXIMUM - Single-leg power for sprinting and cutting'
      },
      {
        id: 'single-leg-rdl',
        name: 'Single-Leg Romanian Deadlift',
        muscles: ['Hamstrings', 'Glutes'],
        phases: {
          phase1: '3×10',
          phase2: '3×8',
          phase3: '2×6'
        },
        tempo: '4-1-1-0',
        rest: '60s',
        
        why: [
          'Single-leg hamstring strength',
          'Develops balance and proprioception',
          'Builds resilience against hamstring strains',
          'CDM specific: single-leg control during deceleration'
        ],
        how: [
          'Stand on one leg, slight knee bend',
          'Hinge at hip, lowering torso forward',
          'Non-standing leg extends behind you',
          'Keep hips level throughout',
          'Feel hamstring stretch, then return'
        ],
        formCues: [
          '"Hinge at the hip, not the waist"',
          '"Back leg and torso move together"',
          '"Hips stay level like headlights"',
          '"Soft knee, but don\'t bend it much"'
        ],
        commonMistakes: [
          'Hips rotating open → Keep them square',
          'Bending knee too much → Stay soft, not bent',
          'Going too fast → Control the movement',
          'Touching ground with other foot → Stay on one leg'
        ],
        cdemRelevance: 'HIGH - Single-leg hamstring strength for stability'
      },
      {
        id: 'reverse-lunge',
        name: 'Reverse Lunges',
        muscles: ['Glutes', 'Hamstrings'],
        phases: {
          phase1: '3×12',
          phase2: '4×8 Heavy',
          phase3: '3×5 Power'
        },
        tempo: '3-1-1-0',
        rest: '90s',
        
        why: [
          'Develops single-leg pushing power',
          'Easier on knees than forward lunges',
          'Builds hip extension strength',
          'CDM specific: backward and lateral movements'
        ],
        how: [
          'Stand tall, feet together',
          'Step one foot back into lunge',
          'Lower until back knee nearly touches ground',
          'Drive through front heel to return',
          'Alternate legs each rep'
        ],
        formCues: [
          '"Step back, not forward"',
          '"Front shin stays vertical"',
          '"Drive through front heel to stand"',
          '"Torso stays upright"'
        ],
        commonMistakes: [
          'Front knee passing toes → Step back further',
          'Leaning forward → Stay tall',
          'Knee caving inward → Push knee out',
          'Not going deep → Back knee near ground'
        ],
        cdemRelevance: 'HIGH - Single-leg strength for all movements'
      }
    ],
    posteriorChain: [
      {
        id: 'nordic-hamstring',
        name: 'Nordic Hamstring Curl',
        muscles: ['Hamstrings'],
        phases: {
          phase1: '2×5 Assist',
          phase2: '3×8 Main',
          phase3: '2×4'
        },
        tempo: '5-0-X-0',
        rest: '120s',
        
        why: [
          'BEST exercise for hamstring injury prevention',
          'Eccentric hamstring strength',
          'Develops the "braking system" for deceleration',
          'CDM specific: prevent the most common strain'
        ],
        how: [
          'Kneel on pad, partner holds ankles',
          'Or use Nordic curl machine/weighted feet',
          'Lower body forward SLOWLY',
          'Control the descent as long as possible',
          'Catch yourself with hands at bottom',
          'Push back up or use hands to return'
        ],
        formCues: [
          '"Lower like a slow-motion fall"',
          '"Fight gravity the whole way down"',
          '"Hips stay extended, don\'t sit back"',
          '"Control is more important than depth"'
        ],
        commonMistakes: [
          'Falling too fast → Control the descent',
          'Bending at hips → Keep body straight',
          'Not using full range → Go as far as you can control',
          'Hands too early → Resist as long as possible'
        ],
        cdemRelevance: 'MAXIMUM - Hamstring injury prevention is critical'
      }
    ],
    core: [
      {
        id: 'pallof-press',
        name: 'Pallof Press',
        function: 'Anti-Rotation',
        sets: '3×10/side',
        rest: '60s',
        
        why: [
          'Develops core stability against rotation',
          'Trains anti-rotation strength',
          'Critical for maintaining position against opponents',
          'CDM specific: holding position under contact'
        ],
        how: [
          'Stand perpendicular to cable machine',
          'Hold handle at chest, step away for tension',
          'Press arms straight out from chest',
          'Resist rotation - core fights to stay square',
          'Return to chest under control'
        ],
        formCues: [
          '"Fight the rotation - stay square"',
          '"Arms move, core resists"',
          '"Like you\'re being pulled, but won\'t turn"',
          '"Breathe normally, don\'t hold breath"'
        ],
        commonMistakes: [
          'Rotating with the press → Resist and stay square',
          'Leaning toward machine → Stay upright',
          'Bending arms → Keep them straight',
          'Holding breath → Breathe throughout'
        ],
        cdemRelevance: 'HIGH - Core stability for shielding and positioning'
      },
      {
        id: 'copenhagen-plank',
        name: 'Copenhagen Plank',
        function: 'Anti-Lateral Flexion',
        sets: '3×30s/side',
        rest: '60s',
        
        why: [
          'Strengthens adductors and obliques',
          'Groin injury prevention',
          'Lateral core stability',
          'CDM specific: rapid lateral movements'
        ],
        how: [
          'Side plank position, top leg on bench',
          'Bottom leg elevated or on bench',
          'Lift hips to create straight line',
          'Hold position, don\'t let hips drop',
          'Feel inner thigh working'
        ],
        formCues: [
          '"Top leg does the work"',
          '"Body stays straight like a plank"',
          '"Don\'t let hips sag"',
          '"Feel the inner thigh engage"'
        ],
        commonMistakes: [
          'Hips dropping → Stay elevated',
          'Bottom foot on ground → Lift it',
          'Rotating forward → Stay side-facing',
          'Holding breath → Breathe throughout'
        ],
        cdemRelevance: 'HIGH - Groin strength for lateral movements'
      },
      {
        id: 'weighted-plank',
        name: 'Weighted Plank',
        function: 'Anti-Extension',
        sets: '3×60s',
        rest: '60s',
        
        why: [
          'Builds foundational core endurance',
          'Anti-extension strength',
          'Maintains posture under fatigue',
          'CDM specific: posture in final minutes'
        ],
        how: [
          'Forearm plank position',
          'Have partner place weight plate on back',
          'Maintain flat back, no sagging',
          'Core braced throughout',
          'Breathe normally while holding'
        ],
        formCues: [
          '"Body like a rigid plank"',
          '"Core braced like you\'re about to be punched"',
          '"Don\'t let hips sag or pike up"',
          '"Breathe into the brace"'
        ],
        commonMistakes: [
          'Hips sagging → Tighten core more',
          'Hips piking up → Lower them',
          'Holding breath → Breathe normally',
          'Looking up → Keep neck neutral'
        ],
        cdemRelevance: 'HIGH - Core endurance for 90 minutes'
      }
    ],
    plyometrics: [
      {
        id: 'bilateral-box-jump',
        name: 'Bilateral Box Jumps',
        purpose: 'Vertical power for aerial duels',
        sets: 3,
        reps: 5,
        rest: '90s',
        
        why: [
          'Develops explosive vertical power',
          'Trains landing mechanics',
          'Builds confidence in jumping ability',
          'CDM specific: winning aerial duels (5-8 per match)'
        ],
        how: [
          'Stand facing box (30-50cm height)',
          'Quick dip of hips and knees',
          'Explode upward, swing arms for momentum',
          'Land softly on box in athletic position',
          'Step down (don\'t jump down)'
        ],
        formCues: [
          '"Quick dip, explosive jump"',
          '"Arms swing UP to help"',
          '"Land soft like a ninja"',
          '"Land in athletic position, not deep squat"'
        ],
        commonMistakes: [
          'Jumping from too close → Step back slightly',
          'Deep squat on landing → Land in athletic position',
          'Jumping down → Step down for safety',
          'No arm swing → Use arms for momentum'
        ],
        cdemRelevance: 'MAXIMUM - Aerial duels are a key CDM responsibility'
      },
      {
        id: 'drop-jump',
        name: 'Drop Jumps (30cm)',
        purpose: 'Reactive agility and strength',
        sets: 4,
        reps: 5,
        gct: '<200ms',
        rest: '120s',
        
        why: [
          'Develops reactive strength',
          'Trains the stretch-shortening cycle',
          'Builds "stiffness" for quick ground contacts',
          'CDM specific: rapid direction changes'
        ],
        how: [
          'Stand on 30cm box',
          'Step off (don\'t jump off)',
          'Land and IMMEDIATELY jump upward',
          'Minimize ground contact time',
          'Think: land and rebound instantly'
        ],
        formCues: [
          '"Step off, land, REBOUND instantly"',
          '"Like the ground is hot - don\'t stay down"',
          '"Quick, explosive rebound"',
          '"Ground contact time under 0.2 seconds"'
        ],
        commonMistakes: [
          'Landing too softly → Need stiffness',
          'Long ground contact → React faster',
          'Jumping off box → Step off only',
          'Deep landing → Stay shallow and reactive'
        ],
        cdemRelevance: 'HIGH - Reactive power for quick movements'
      },
      {
        id: 'standing-broad-jump',
        name: 'Standing Broad Jump',
        purpose: 'Horizontal power for sprint acceleration',
        sets: 3,
        reps: 5,
        rest: '90s',
        
        why: [
          'Develops horizontal power',
          'Direct transfer to sprint acceleration',
          'Builds hip extension power',
          'CDM specific: first step acceleration'
        ],
        how: [
          'Stand with feet shoulder-width',
          'Arm swing back as you hinge hips',
          'Explode forward, arms drive forward',
          'Land softly in athletic position',
          'Stick the landing for 2 seconds'
        ],
        formCues: [
          '"Swing arms back, then EXPLODE forward"',
          '"Drive hips forward violently"',
          '"Land soft and stick the position"',
          '"Jump for distance, not height"'
        ],
        commonMistakes: [
          'No arm swing → Arms are crucial for power',
          'Landing hard → Absorb and stick',
          'Jumping too vertical → Drive forward',
          'Not using full hip hinge → Get low first'
        ],
        cdemRelevance: 'HIGH - Horizontal power for acceleration'
      },
      {
        id: 'alternate-leg-bound',
        name: 'Alternate Leg Bounding',
        purpose: 'Sprint specific carryover',
        sets: 4,
        reps: '20m',
        rest: '120s',
        
        why: [
          'Trains sprint-specific power',
          'Develops single-leg elasticity',
          'Builds coordination and rhythm',
          'CDM specific: sprint mechanics'
        ],
        how: [
          'Start with a few running steps',
          'Explode into exaggerated running bounds',
          'Each step should be long and powerful',
          'Drive arms in opposition to legs',
          'Minimize ground contact time'
        ],
        formCues: [
          '"Like running with huge, powerful strides"',
          '"Drive off each leg explosively"',
          '"Arms drive hard in opposition"',
          '"Stay tall, don\'t collapse on landing"'
        ],
        commonMistakes: [
          'Short, choppy strides → Make them long',
          'Ground contact too long → Be reactive',
          'No arm drive → Arms help power',
          'Collapsing on landing → Stay tall'
        ],
        cdemRelevance: 'HIGH - Sprint-specific power development'
      }
    ]
  }
};

// ==================== CDM MATCH DEMANDS ====================

export const cdmMatchDemands = {
  position: 'Central Defensive Midfielder',
  description: 'The CDM role is arguably the most physically taxing on the football pitch, requiring massive aerobic capacity AND anaerobic power.',
  
  physicalDemands: [
    { metric: 'Total Distance', value: '11-13 km', context: 'Highest positional average due to constant shuttling', weeklyTarget: '30-40km in training' },
    { metric: 'High-Speed Running (>25 km/h)', value: '600-900m', context: 'Explosive sprints throughout match', weeklyTarget: '1.5-2km in training' },
    { metric: 'Sprints', value: '40-60 efforts', context: 'Closing down opponents, recovery runs', weeklyTarget: '100+ sprint efforts' },
    { metric: 'Accelerations', value: '300-500', context: 'Starting movements from static positions', weeklyTarget: 'Focus in drills' },
    { metric: 'Decelerations', value: '300-500', context: 'MOST of any position - braking after sprints', weeklyTarget: 'Critical training focus' },
    { metric: 'Change of Direction', value: '150-200', context: 'Tracking runners, shifting across pitch', weeklyTarget: 'Include in every session' },
    { metric: 'Aerial Duels', value: '5-8', context: 'Defending set pieces, long balls', weeklyTarget: 'Jump training weekly' },
    { metric: 'Pass Completion Target', value: '85%+', context: 'Reliability in build-up phase', weeklyTarget: 'Technical work daily' }
  ],
  
  physiologicalProfile: {
    masTarget: '17.1-20 km/h', // From Pintus research
    cmjTarget: '45cm+',
    sprintTarget: {
      '10m': '<1.7s',
      '20m': '<3.0s',
      '30m': '<4.2s'
    },
    strengthRatios: {
      backSquat: '1.8-2.0x bodyweight',
      trapBarDeadlift: '2.0-2.2x bodyweight',
      hipThrust: '2.5x bodyweight'
    }
  },
  
  keyMessage: 'CDMs cover the most distance AND perform the most decelerations. Your training must prepare you for BOTH the volume AND the intensity of braking.'
};

// ==================== GPBT SOLO CIRCUITS ====================

export const gpbtCircuits = {
  description: 'Game Profile Based Training - Solo circuits that replicate match demands without a team',
  
  circuits: [
    {
      id: 'defensive-transition',
      name: 'Defensive Transition Circuit',
      purpose: 'Simulate recovering from tackles and counter-attacking',
      rounds: 6,
      restBetweenRounds: '30s active recovery jog',
      exercises: [
        {
          name: 'Sprint-Turn-Sprint',
          duration: '~10s',
          details: '10m sprint forward → 180° turn → 20m sprint back'
        },
        {
          name: 'Rapid Wall Passes',
          duration: '~15s',
          details: '10 wall passes with 1-touch maximum intensity'
        },
        {
          name: 'Aerial Load',
          duration: '~5s',
          details: '3 vertical jumps at maximal height (simulate aerial duels)'
        },
        {
          name: 'Recovery Jog',
          duration: '30s',
          details: 'Light jogging to recover before next round'
        }
      ],
      whyEffective: [
        'Combines sprinting with technical work under fatigue',
        'Aerial jumps replicate CDM responsibilities',
        'Turn mimics recovery runs after tackles',
        'Continuous work builds match fitness'
      ]
    },
    {
      id: 'intercept-counter',
      name: 'Intercept & Counter Circuit',
      purpose: 'Train the interception-to-attack transition',
      rounds: 5,
      restBetweenRounds: '45s',
      exercises: [
        {
          name: 'Lateral Shuffle & Sprint',
          duration: '~8s',
          details: 'Lateral shuffle 5m right → plant → sprint 15m diagonally forward'
        },
        {
          name: 'Visualize Intercept',
          duration: '1s',
          details: 'Mental cue: "Ball is mine" - imagine intercepting a pass'
        },
        {
          name: 'Explosive Passes',
          duration: '~10s',
          details: '5 strong passes against wall (simulate counter-attack pass)'
        },
        {
          name: 'Recovery Backpedal',
          duration: '~10s',
          details: 'Backpedal to start position (simulate recovery run)'
        }
      ],
      whyEffective: [
        'Lateral-to-forward transition is key CDM movement',
        'Combines physical and mental rehearsal',
        'Passing under fatigue builds technical resilience',
        'Backpedal trains recovery movements'
      ]
    },
    {
      id: 'pressure-resistance',
      name: 'Pressure Resistance Circuit',
      purpose: 'Build ability to perform under extreme fatigue',
      rounds: 6,
      restBetweenRounds: '60s',
      exercises: [
        {
          name: 'Ground Work',
          duration: '~10s',
          details: '5 burpees (simulate getting up after tackles)'
        },
        {
          name: 'Dribble Sprint',
          duration: '~8s',
          details: 'Sprint 20m with ball at feet under control'
        },
        {
          name: 'Direction Changes',
          duration: '~8s',
          details: '5 rapid changes of direction around cones'
        },
        {
          name: 'Strong Pass',
          duration: '3s',
          details: 'One strong pass to target/wall'
        },
        {
          name: 'Recovery Jog',
          duration: '~10s',
          details: 'Jog back to start'
        }
      ],
      whyEffective: [
        'Burpees simulate getting up from ground repeatedly',
        'Dribbling under fatigue builds technical composure',
        'Rapid CODs replicate match chaos',
        'High intensity builds mental toughness'
      ]
    }
  ],
  
  implementation: {
    frequency: '2-3x per week',
    placement: 'End of training session OR separate conditioning day',
    progression: [
      'Week 1-2: Complete all rounds at moderate intensity',
      'Week 3-4: Increase intensity, maintain form',
      'Week 5-6: Maximal effort with quality maintained'
    ]
  }
};

// ==================== ACWR TRACKING ====================

export const acwrSystem = {
  description: 'Acute:Chronic Workload Ratio - Your injury prevention system',
  
  zones: {
    safe: { range: '0.8 - 1.3', status: 'OPTIMAL', color: 'green', advice: 'Maintain current load - low injury risk' },
    caution: { range: '1.3 - 1.5', status: 'CAUTION', color: 'yellow', advice: 'Monitor closely - elevated injury risk' },
    danger: { range: '> 1.5', status: 'DANGER', color: 'red', advice: 'Reduce load immediately - high injury risk' },
    undertrained: { range: '< 0.8', status: 'UNDERTRAINED', color: 'blue', advice: 'Increase load gradually - risk of deconditioning' }
  },
  
  calculation: {
    step1: 'Acute Load = Sum of last 7 days sRPE load (in Arbitrary Units)',
    step2: 'Chronic Load = Average of last 28 days weekly load',
    step3: 'ACWR = Acute Load ÷ Chronic Load',
    example: {
      weekLoad: [280, 320, 0, 400, 250, 0, 300], // Daily loads
      acuteLoad: 1550, // Sum of 7 days
      chronicLoad: 1400, // 4-week average
      acwr: 1.11, // 1550 ÷ 1400
      status: 'SAFE ZONE'
    }
  },
  
  weeklyTargets: {
    base: '1200-1500 AU',
    build: '1500-1800 AU',
    peak: '1800-2200 AU',
    recovery: '800-1000 AU'
  }
};

// ==================== sRPE SYSTEM ====================

export const srpeScale = [
  { value: 0, descriptor: 'Rest', description: 'No effort at all' },
  { value: 1, descriptor: 'Very, Very Easy', description: 'Barely any effort' },
  { value: 2, descriptor: 'Easy', description: 'Comfortable, could do much more' },
  { value: 3, descriptor: 'Moderate', description: 'Comfortable but breathing harder' },
  { value: 4, descriptor: 'Somewhat Hard', description: 'Sweating, but can still talk' },
  { value: 5, descriptor: 'Hard', description: 'Challenging, difficulty talking' },
  { value: 6, descriptor: 'Hard+', description: 'Getting breathless' },
  { value: 7, descriptor: 'Very Hard', description: 'Difficult to maintain, can\'t talk' },
  { value: 8, descriptor: 'Very Hard+', description: 'Near maximum effort' },
  { value: 9, descriptor: 'Very, Very Hard', description: 'Almost impossible to continue' },
  { value: 10, descriptor: 'Maximum', description: 'Absolute maximum - cannot continue' }
];

export const srpeCalculation = {
  formula: 'Load (AU) = Duration (minutes) × sRPE (1-10)',
  examples: [
    { duration: 60, srpe: 7, load: 420, context: 'Standard training session' },
    { duration: 90, srpe: 8, load: 720, context: 'High-intensity session' },
    { duration: 45, srpe: 5, load: 225, context: 'Moderate technical session' },
    { duration: 30, srpe: 3, load: 90, context: 'Recovery/light session' },
    { duration: 180, srpe: 9, load: 1620, context: 'MD-4 Peak Load session' }
  ]
};

// ==================== PITCH INTERVALS ====================

export const pitchIntervals = {
  description: 'Exact pitch-length running protocols from Pintus methodology',
  
  protocols: [
    {
      id: 'pitch-length-standard',
      name: 'Pitch-Length Intervals',
      distance: '100-105m (full pitch length)',
      targetTime: '15-20 seconds',
      recovery: 'Walk back (40-45 seconds)',
      sets: [
        { level: 'Beginner', reps: 6 },
        { level: 'Intermediate', reps: 10 },
        { level: 'Elite', reps: 15 }
      ],
      formCues: [
        'Drive arms powerfully',
        'Lean forward slightly',
        'Land on midfoot, not heel',
        'Relax shoulders and face'
      ],
      cdemRelevance: 'MAXIMUM - These ARE the distances you sprint in matches'
    },
    {
      id: '1000m-intervals',
      name: '1000m Intervals',
      distance: '1000m',
      targetTime: '<4 minutes',
      rest: '3 minutes standing/walking',
      reps: 7,
      progression: [
        { week: '1-2', target: '5 reps @ 4:15' },
        { week: '3-4', target: '6 reps @ 4:00' },
        { week: '5-6', target: '7 reps @ 3:45 (elite target)' }
      ],
      pacingGuide: {
        target: '4:00 per 1000m',
        lapPace: '96 seconds per 400m',
        rule: 'If you can\'t hold 4:00 by rep 5, STOP'
      },
      why: 'Builds mitochondrial density for sustained 90-minute performance',
      cdemRelevance: 'HIGH - Directly builds aerobic base for 11-13km match distance'
    },
    {
      id: '30-30-protocol',
      name: '30-30 Intermittent Protocol',
      description: 'The signature Pintus conditioning protocol',
      workPhase: {
        duration: '30 seconds',
        intensity: '100% MAS',
        details: 'Run at your maximal aerobic speed'
      },
      recoveryPhase: {
        duration: '30 seconds',
        intensity: '50% MAS (~9 km/h jog)',
        details: 'Active recovery, not standing still'
      },
      sets: '2-4 sets of 8-10 minutes',
      restBetweenSets: '3 minutes',
      heartRateReserve: {
        active: '85.7%',
        passive: '77.2%',
        note: 'Active recovery produces higher training effect'
      },
      why: 'Trains body to clear metabolic byproducts while in motion - essential for CDM transitions',
      cdemRelevance: 'MAXIMUM - Match-specific conditioning'
    },
    {
      id: 'box-to-box',
      name: 'Box-to-Box Shuttles',
      distance: '80m (between penalty boxes)',
      targetTime: '15 seconds',
      recovery: 'Jog back in 30 seconds',
      reps: 10,
      why: 'Exact distance of penalty area to penalty area - common CDM coverage',
      cdemRelevance: 'HIGH - Specific to CDM positional coverage'
    }
  ]
};

// ==================== PROTEIN TIMING ====================

export const proteinTiming = {
  target: '1.6-2.2 g/kg bodyweight = 115-160g for 72kg athlete',
  distribution: 'Every 3-4 hours, 20-35g per meal',
  
  schedule: [
    { time: '07:00', meal: 'Breakfast', protein: '30g', example: 'Greek yogurt + eggs', total: 30 },
    { time: '10:00', meal: 'Morning Snack', protein: '20g', example: 'Protein shake', total: 50 },
    { time: '13:00', meal: 'Lunch', protein: '35g', example: 'Chicken breast + rice', total: 85 },
    { time: '16:00', meal: 'Pre-Training', protein: '25g', example: 'Shake or light snack', total: 110 },
    { time: '19:00', meal: 'Dinner', protein: '35g', example: 'Salmon/fish + vegetables', total: 145 },
    { time: '22:00', meal: 'Pre-Sleep', protein: '40g', example: 'CASEIN (slow release)', total: 185 }
  ],
  
  whyFrequent: [
    'Muscle Protein Synthesis (MPS) spikes last ~3 hours',
    'Spacing ensures constant amino acid availability',
    'Prevents muscle breakdown between meals',
    'Optimal recovery requires consistent protein supply'
  ],
  
  preSleepImportance: {
    protein: '40g Casein',
    timing: '30 minutes before bed',
    why: [
      'Casein digests slowly over 7+ hours',
      'Provides overnight amino acid supply',
      'Research shows increased next-morning MPS',
      'Supports recovery during sleep (when adaptation occurs)'
    ]
  }
};

// ==================== HYDRATION PROTOCOL ====================

export const hydrationProtocol = {
  dailyBaseline: {
    volume: '3-4 liters',
    method: 'Throughout the day',
    check: 'Urine color: clear/pale = good, dark = drink more'
  },
  
  timeline: [
    { timing: 'Daily baseline', volume: '3-4 L', content: 'Water throughout day' },
    { timing: '2 hours pre-training', volume: '500ml (5-7ml/kg)', content: 'Water - allows time to excrete excess' },
    { timing: '15 min pre-training', volume: '200-300ml', content: 'Sports drink or water' },
    { timing: 'During training', volume: '150-200ml every 15-20 min', content: 'Water, add electrolytes if sweating heavily' },
    { timing: 'Post-training', volume: '125-150% of weight lost', content: 'Water + electrolytes' }
  ],
  
  sweatySweater: {
    signs: [
      'White marks on dark clothing',
      'Stinging eyes when sweating',
      'Cramping during exercise',
      'Salty taste on skin after exercise'
    ],
    solution: [
      'Add 500-1000mg sodium per liter of water',
      'Use electrolyte tablets/powder',
      'Don\'t just drink plain water',
      'Consider pre-loading sodium before intense sessions'
    ]
  },
  
  weightBasedRehydration: {
    method: 'Weigh yourself before and after training',
    calculation: 'Drink 1.25-1.5 liters per kg lost',
    example: 'Lost 1kg → Drink 1.25-1.5 liters over 2-4 hours'
  }
};

// ==================== RESISTANT STARCH ====================

export const resistantStarch = {
  what: 'Cooking + cooling pasta/rice/potatoes changes their structure',
  effect: 'Cooled carbs have LOWER glycemic index - more stable energy',
  reduction: '30-40% GI reduction after cooling',
  
  method: [
    'Cook pasta/rice/potatoes normally',
    'LET COOL completely (fridge for 2+ hours)',
    'Reheat if desired OR eat cold',
    'GI is reduced by 30-40%'
  ],
  
  bestFoods: [
    { food: 'Pasta', suggestion: 'Cooled pasta salad' },
    { food: 'Rice', suggestion: 'Meal prep bowls (cook Sunday, eat all week)' },
    { food: 'Potatoes', suggestion: 'Cooled potato salad' }
  ],
  
  whenToUse: [
    'Pre-match day carb loading',
    'High-volume training days',
    'Evening meals before rest day'
  ],
  
  collinsTip: 'Meal prep on Sunday = resistant starch for the whole week'
};

// ==================== COMPLETE JOURNAL PROMPTS ====================

export const journalPrompts = [
  {
    id: 1,
    prompt: "What would my 'Game Face' persona do in today's specific challenge?",
    purpose: 'Identity alignment and reinforcement',
    bestTime: 'Pre-training morning',
    category: 'identity'
  },
  {
    id: 2,
    prompt: "List 3 things I controlled today that were independent of club news.",
    purpose: 'Agency reinforcement and outcome detachment',
    bestTime: 'Post-training evening',
    category: 'control'
  },
  {
    id: 3,
    prompt: "Describe my best pass/play today in vivid detail (See it, feel it, hear it).",
    purpose: 'Neural coding of elite technical execution',
    bestTime: 'Evening reflection',
    category: 'technical'
  },
  {
    id: 4,
    prompt: "What is one ANT (Automatic Negative Thought) I squashed today? How did I shift focus?",
    purpose: 'Resilience tracking and mental recovery',
    bestTime: 'Post-training',
    category: 'mental'
  },
  {
    id: 5,
    prompt: "If a scout watched my attitude today, what would they report?",
    purpose: 'External perspective and identity check',
    bestTime: 'Evening',
    category: 'identity'
  },
  {
    id: 6,
    prompt: "What are 3 'Mastery Goals' for tomorrow's solo session?",
    purpose: 'Planning intent and focus narrowing',
    bestTime: 'Evening before bed',
    category: 'planning'
  },
  {
    id: 7,
    prompt: "Which world-class CDM did I emulate today? What was the result?",
    purpose: 'Tactical modeling and positional study',
    bestTime: 'Post-training',
    category: 'technical'
  },
  {
    id: 8,
    prompt: "What am I going to do tomorrow if my training goes wrong?",
    purpose: 'Proactive coping and failure preparation',
    bestTime: 'Evening planning',
    category: 'mental'
  },
  {
    id: 9,
    prompt: "How did my 'Front Brain' help me solve a problem today?",
    purpose: 'Cognitive awareness and decision-making study',
    bestTime: 'Post-training reflection',
    category: 'mental'
  },
  {
    id: 10,
    prompt: "Write a message to my future self about the resilience I'm building.",
    purpose: 'Long-term vision and purpose anchoring',
    bestTime: 'Weekly reflection (Sunday)',
    category: 'vision'
  }
];

// ==================== CDM MATCH SCRIPT ====================

export const cdmMatchScript = {
  description: 'Position-specific visualization scenarios for CDM',
  
  scenarios: [
    {
      id: 'intercept-transition',
      name: 'Intercept & Transition',
      visualization: [
        "See an opposition pass coming into 'Zone 14' (the area just outside your penalty box)",
        "I step out aggressively, intercept the ball cleanly with my dominant foot",
        "First touch goes FORWARD, not backward",
        "Immediately I scan - head up, options visible",
        "I play a crisp, line-breaking pass to start the counter-attack",
        "My body language is dominant - chest up, scanning, commanding"
      ],
      keyActions: ['Step out decisively', 'Clean first touch forward', 'Head up immediately', 'Positive pass'],
      mentalCue: '"Ball is MINE, then WE attack"'
    },
    {
      id: 'second-ball',
      name: 'The Second Ball',
      visualization: [
        "A long ball is being contested in the air by strikers and defenders",
        "I position myself perfectly to win the 'second ball' - the ball that drops after the aerial challenge",
        "I use my low center of gravity to hold off an opponent",
        "I shield the ball with my body",
        "I turn and retain possession with a simple pass",
        "I communicate - 'MAN ON' or 'TURN' to teammates"
      ],
      keyActions: ['Position for second ball', 'Hold off opponent', 'Shield and turn', 'Communicate'],
      mentalCue: '"Position, protect, possess"'
    },
    {
      id: 'defensive-screening',
      name: 'Defensive Screening',
      visualization: [
        "The opposition is on a fast break counter-attack",
        "I see my head on a swivel - constantly scanning (every 3-5 seconds)",
        "I'm pointing to organize my backline",
        "I see the passing lane to their striker",
        "I step across to cut the angle",
        "Ball played backwards - I've won the psychological battle"
      ],
      keyActions: ['Constant scanning', 'Organize with voice and hands', 'Read passing lanes', 'Cut the danger'],
      mentalCue: '"See everything, stop the threat"'
    }
  ],
  
  failureRecovery: {
    scenario: "A misplaced pass or mistake occurs",
    response: [
      "Immediately use the 'Squash' technique",
      "Spot the negative thought ('I messed up')",
      "Mentally stamp on it - STOP",
      "Keep head up, chest out",
      "Win the ball back within 5 seconds",
      "Feel your resilience - this is what professionals do"
    ],
    cue: '"Mistake happened. Next instruction. GO."'
  }
};

// ==================== 15-MINUTE FRUSTRATION RULE ====================

export const frustrationRule = {
  name: 'The 15-Minute Rule',
  purpose: 'Container for negative emotions after setbacks',
  
  whenToUse: [
    'After receiving a rejection from a club',
    'After a bad trial performance',
    'After an agent gives bad news',
    'After any setback in your journey'
  ],
  
  protocol: [
    { step: 1, action: 'Set a timer for EXACTLY 15 minutes' },
    { step: 2, action: 'During this time: vent, be angry, be frustrated' },
    { step: 3, action: 'You can swear, complain, write angry notes' },
    { step: 4, action: 'When the timer goes off: STOP immediately' },
    { step: 5, action: 'Take 3 deep breaths' },
    { step: 6, action: 'Open your journal' },
    { step: 7, action: 'Write: "What 2 adjustments can I make to be undeniable at my next opportunity?"' },
    { step: 8, action: 'Move to "Next Instruction" immediately' }
  ],
  
  whyItWorks: [
    'Acknowledges the emotion (not suppressing it)',
    'Gives it a container (15 minutes, not 15 days)',
    'Forces action and forward momentum',
    'Prevents spiral of negativity'
  ],
  
  abrahamsQuote: '"Frustration without a time limit becomes despair. Frustration WITH a time limit becomes fuel."'
};

// ==================== ANIMAL PERSONA ====================

export const animalPersona = {
  description: 'Create a powerful identity anchor for competition',
  
  animals: [
    {
      name: 'Lion',
      qualities: 'Dominant, powerful, leads the pride',
      playingStyle: 'Commands the midfield, imposes physical presence',
      triggerPhrase: '"Lion mode activated"'
    },
    {
      name: 'Wolf',
      qualities: 'Relentless, pack leader, always hunting',
      playingStyle: 'Constantly pressing, tracking, never stops',
      triggerPhrase: '"Wolf on the hunt"'
    },
    {
      name: 'Cheetah',
      qualities: 'Explosive speed, focused intensity',
      playingStyle: 'Lightning transitions, rapid close-downs',
      triggerPhrase: '"Cheetah speed, cheetah focus"'
    },
    {
      name: 'Eagle',
      qualities: 'Vision, swoops down on prey',
      playingStyle: 'Sees everything, intercepts passes with precision',
      triggerPhrase: '"Eagle eyes, sharp talons"'
    },
    {
      name: 'Bear',
      qualities: 'Powerful, immoveable, protective',
      playingStyle: 'Shields the defense, wins every duel',
      triggerPhrase: '"Bear mode - immoveable object"'
    }
  ],
  
  howToUse: [
    'Close your eyes, breathe deeply',
    'Think: What animal represents my playing style?',
    'See yourself BECOMING this animal on the pitch',
    'Feel the power in your muscles',
    'See with laser focus',
    'Move with predatory intent',
    'Create your trigger phrase',
    'Use this before training and matches'
  ],
  
  cdmExamples: [
    '"I am the wolf - I protect my territory and hunt the ball"',
    '"I am the eagle - I see everything, I intercept"',
    '"I am the bear - nothing gets past me"'
  ]
};

// ==================== CARB PERIODIZATION EXAMPLES ====================

export const carbPeriodizationExamples = {
  restDay: {
    target: '3-5 g/kg = 215-360g',
    meals: [
      { meal: 'Breakfast', food: 'Eggs + avocado', carbs: '0g (no toast)' },
      { meal: 'Lunch', food: 'Chicken salad', carbs: '0g (no rice)' },
      { meal: 'Snack', food: 'Greek yogurt + nuts', carbs: '10g' },
      { meal: 'Dinner', food: 'Salmon + vegetables', carbs: '20g (small potato)' }
    ]
  },
  
  moderateTraining: {
    target: '5-7 g/kg = 360-500g',
    meals: [
      { meal: 'Breakfast', food: 'Oatmeal + banana', carbs: '60g' },
      { meal: 'Lunch', food: 'Chicken + rice bowl', carbs: '70g' },
      { meal: 'Snack', food: 'Fruit + yogurt', carbs: '30g' },
      { meal: 'Dinner', food: 'Pasta + meat sauce', carbs: '60g' }
    ]
  },
  
  highIntensity: {
    target: '7-12 g/kg = 500-865g',
    meals: [
      { meal: 'Breakfast', food: 'Big oatmeal + toast + juice', carbs: '100g' },
      { meal: 'Lunch', food: 'Large pasta portion', carbs: '100g' },
      { meal: 'Snack', food: 'Rice cakes + banana + honey', carbs: '60g' },
      { meal: 'Dinner', food: 'Large rice + chicken + bread', carbs: '120g' },
      { meal: 'Before bed', food: 'Cereal + milk', carbs: '40g' }
    ]
  },
  
  carbReference: [
    { food: '1 cup cooked rice', carbs: '45g' },
    { food: '1 large banana', carbs: '30g' },
    { food: '2 slices bread', carbs: '30g' },
    { food: '1 cup pasta', carbs: '40g' },
    { food: '500ml sports drink', carbs: '30g' },
    { food: '1 large potato', carbs: '35g' },
    { food: '1 cup oatmeal', carbs: '30g' }
  ]
};
