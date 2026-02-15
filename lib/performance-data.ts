// Comprehensive Performance Data extracted from Pintus, Collins, and Abrahams PDFs

// ==================== PINTUS FITNESS DATA ====================

export const mdxMicrocycle = {
  description: "Match Day minus X structure for weekly periodization",
  defaultMatchDay: "Sunday",
  days: [
    {
      day: "MD+1",
      name: "Recovery",
      focus: "Metabolic Clearing",
      intensity: 2,
      volume: 3,
      cnsLoad: 1,
      duration: "45-60 min",
      primaryProtocol: "Active Recovery",
      activities: [
        "20 min jog at 12 km/h",
        "Sauna",
        "Hydrotherapy",
        "Manual massage",
        "Lactate clearing"
      ],
      perceivedExertion: 2,
      playerDescriptor: "Flushing the legs",
    },
    {
      day: "MD+2",
      name: "Rest/Structural Maintenance",
      focus: "Total Recovery",
      intensity: 1,
      volume: 1,
      cnsLoad: 1,
      duration: "0-60 min",
      primaryProtocol: "Total Rest or Light Technical",
      activities: [
        "Glycogen replenishment",
        "CNS recovery",
        "Data analysis for load adjustment"
      ],
      perceivedExertion: 1,
      playerDescriptor: "Rest day",
    },
    {
      day: "MD-4",
      name: "Peak Load",
      focus: "Physiological Shock",
      intensity: 9,
      volume: 10,
      cnsLoad: 8,
      duration: "180 min",
      primaryProtocol: "Maximum Metabolic Conditioning",
      activities: [
        "Strength and stability work",
        "Hypoxia mask training",
        "Intermittent running protocols",
        "Small-sided games (4v4, 5v5)"
      ],
      perceivedExertion: 10,
      playerDescriptor: "The Marathon",
      minuteByMinute: [
        { time: "00:00-00:20", segment: "Dynamic Warm-up", details: "Joint mobility, myofascial activation, dynamic stretching" },
        { time: "00:20-00:40", segment: "Mask-Assisted Testing", details: "High-intensity running with hypoxia mask, metabolic threshold assessment" },
        { time: "00:40-00:50", segment: "Rehydration & Transition", details: "Fluid intake calibrated to sweat rate" },
        { time: "00:50-01:30", segment: "Structural Strength", details: "Weights, dumbbells, bars - posterior chain and core" },
        { time: "01:30-02:00", segment: "Technical Pressing Circuits", details: "4v4 or 5v5 SSG with 1-touch restrictions" },
        { time: "02:00-02:30", segment: "Intermittent Circuits", details: "30-30 runs at 100% MAS with active recovery at 50%" },
        { time: "02:30-02:50", segment: "Explosive Finishers", details: "Short-burst sprints (5-10m) and plyometric jumps under fatigue" },
        { time: "02:50-03:00", segment: "Metabolic Cool-down", details: "Slow jogging and static stretching" }
      ]
    },
    {
      day: "MD-3",
      name: "Tactical",
      focus: "Strategic Consolidation",
      intensity: 6,
      volume: 7,
      cnsLoad: 5,
      duration: "90-120 min",
      primaryProtocol: "Position-Specific Drills",
      activities: [
        "Tactical integration",
        "Technical drills at high HR",
        "Deceleration work",
        "SSG 4v4, 8v8"
      ],
      perceivedExertion: 7,
      playerDescriptor: "Tactical focus",
    },
    {
      day: "MD-2",
      name: "Speed",
      focus: "Neuromuscular Reactivity",
      intensity: 8,
      volume: 4,
      cnsLoad: 9,
      duration: "60-75 min",
      primaryProtocol: "Speed/Activation",
      activities: [
        "Reactive agility drills",
        "5-20m sprints",
        "Explosive movements",
        "Fast-twitch stimulation"
      ],
      perceivedExertion: 7,
      playerDescriptor: "Snap and Pop",
    },
    {
      day: "MD-1",
      name: "Prep",
      focus: "Nervous System Priming",
      intensity: 5,
      volume: 2,
      cnsLoad: 7,
      duration: "45-60 min",
      primaryProtocol: "Activation Session",
      activities: [
        "Set pieces",
        "Light ball work",
        "Brief high-intensity drills at 100%",
        "CNS priming"
      ],
      perceivedExertion: 4,
      playerDescriptor: "Sharp and Ready",
    },
    {
      day: "MD",
      name: "Match Day",
      focus: "Competition",
      intensity: 10,
      volume: 10,
      cnsLoad: 10,
      duration: "90+ min",
      primaryProtocol: "Full Competitive Effort",
      activities: [
        "Match performance",
        "Full intensity execution"
      ],
      perceivedExertion: 10,
      playerDescriptor: "Maximum effort",
    }
  ]
};

export const preSeasonProgram = {
  totalWeeks: 6,
  phases: [
    {
      phase: 1,
      name: "Foundation",
      weeks: "1-2",
      focus: "Aerobic Base & Tissue Tolerance",
      intensityModality: 4,
      volumeModality: 9,
      trainingModality: "Continuous Runs (12-15 km/h)",
      objectives: [
        "Establish massive aerobic base",
        "Quantify metabolic profile",
        "Build tolerance to strain",
        "Ball is rarely the protagonist",
        "Condition ligaments and tendons"
      ],
      keyDrills: [
        {
          name: "1000m Intervals",
          protocol: "1000m in under 4 minutes",
          rest: "3 minutes",
          repetitions: 7,
          purpose: "Build mitochondrial density"
        }
      ]
    },
    {
      phase: 2,
      name: "Loading",
      weeks: "3-4",
      focus: "Metabolic Power & Myofibrillar Hypertrophy",
      intensityModality: 7,
      volumeModality: 10,
      trainingModality: "30-30 Intervals, Hypertrophy Weights",
      objectives: [
        "Double sessions as standard",
        "Morning: Muscle work (10:00 AM)",
        "Afternoon: Ball work and circuits (5:30 PM)",
        "Lower-limb strength development",
        "Eccentric loading tolerance"
      ],
      keyDrills: [
        {
          name: "30-30 Protocol",
          workPhase: "30s at 100% MAS",
          recoveryPhase: "30s at 50% MAS (9 km/h jog)",
          heartRateReserve: "85.7%",
          purpose: "Clear metabolic byproducts while in motion"
        }
      ]
    },
    {
      phase: 3,
      name: "Latigo (Whip)",
      weeks: "5-6",
      focus: "Explosiveness & CNS Sharpening",
      intensityModality: 9,
      volumeModality: 5,
      trainingModality: "10s Sprints, COD, Small-Sided Circuits",
      objectives: [
        "Match-level intensity or higher",
        "Intermittent protocols",
        "Fast-strength and explosive areas",
        "CNS priming for rapid decision-making"
      ],
      keyDrills: [
        {
          name: "Short-Burst Sprints",
          duration: "10 seconds",
          type: "Change of Direction (COD) drills"
        }
      ]
    }
  ]
};

export const conditioningMethods = [
  {
    id: 1,
    name: "Course-Navette (Beep Test)",
    description: "20m shuttles, starting at 8 km/h, increasing by 0.5 km/h every minute",
    purpose: "Identify threshold levels"
  },
  {
    id: 2,
    name: "John Terry Protocol",
    description: "Treadmill: 12% incline, 18 km/h, 20s on / 40s off",
    repetitions: 15,
    location: "Gym indoor"
  },
  {
    id: 3,
    name: "75-Yard Shuttles",
    description: "Full pitch length (75m) in 20s, rest 20s",
    duration: "10 minutes"
  },
  {
    id: 4,
    name: "15:15 Intervals",
    description: "15s high-intensity (90% max speed), 15s jog",
    sets: "2 sets of 8 minutes"
  },
  {
    id: 5,
    name: "Lactic Power Sprints",
    description: "6 x 30m sprints with only 20s rest",
    purpose: "Clear lactate under pressure"
  },
  {
    id: 6,
    name: "Box-to-Box Shuttles",
    description: "Between penalty boxes (80m) in 15s, jog back in 30s",
    repetitions: 10
  },
  {
    id: 7,
    name: "Tabata Field Sprints",
    description: "20s max effort, 10s rest",
    totalDuration: "4 minutes (8 rounds)"
  },
  {
    id: 8,
    name: "Pyramid Runs",
    description: "100m, 200m, 300m, 400m, 300m, 200m, 100m",
    restRatio: "1:1"
  },
  {
    id: 9,
    name: "Hill Repeats",
    description: "30m steep incline sprints",
    focus: "Glute and hamstring drive"
  },
  {
    id: 10,
    name: "Metabolic Dribbling",
    description: "4 minutes high-intensity freestyle dribbling with cuts and turns",
    heartRateTarget: "85% Max"
  },
  {
    id: 11,
    name: "Michigan Variation",
    description: "400m run at 70% pace, followed by 4 x 40m sprints",
    rounds: 4
  }
];

export const accelerationDrills = [
  { name: "Prone Explosive Start", sets: 2, reps: 5, distance: "10m", rest: "90s", description: "Lie face down, on whistle push up and sprint immediately" },
  { name: "Lean-Fall-Run", sets: 3, reps: 4, distance: "15m", rest: "60s", description: "Lean forward until balance lost, sprint to catch the fall" },
  { name: "Staggered Stance Sprints", sets: 3, reps: 5, distance: "10m", rest: "90s", description: "Football-specific split stance start" },
  { name: "Lateral Cross-Step Start", sets: 2, reps: 4, distance: "10m", rest: "60s", description: "Cross trailing leg over lead leg to initiate sprint" },
  { name: "High-Knee to Sprint", sets: 3, reps: 3, distance: "20m", rest: "90s", description: "5m high knees, 15m explosive sprint" },
  { name: "Mountain Climber Start", sets: 3, reps: 4, distance: "10m", rest: "90s", description: "4 mountain climbers followed by explosive sprint" },
  { name: "Scallop Start (Low)", sets: 3, reps: 4, distance: "15m", rest: "60s", description: "Deep crouch, three small rapid steps before full extension" },
  { name: "Falling Start (60 Deg)", sets: 2, reps: 6, distance: "10m", rest: "60s", description: "Lean against wall at 60 degrees, release and sprint" },
  { name: "Backward-to-Forward Turn", sets: 4, reps: 3, distance: "120m", rest: "90s", description: "Backpedal 3m, pivot 180 degrees and sprint forward" },
  { name: "Seated Explosion", sets: 2, reps: 5, distance: "5m", rest: "60s", description: "Sit on ground, stand and sprint as fast as possible" },
  { name: "Rolling Start (Jog-Sprint)", sets: 3, reps: 4, distance: "15m", rest: "90s", description: "Slow jog 5m, explode into 100% intensity at marker" },
  { name: "Resisted Band Release", sets: 4, reps: 3, distance: "5m", rest: "120s", description: "Resistance band, release after 2m of resisted drive" }
];

export const decelerationDrills = [
  { name: "Wall Sprint Stop", sets: 3, reps: 6, distance: "10m", rest: "60s", description: "Sprint 10m towards wall, complete dead stop 1m before wall" },
  { name: "Z-Cut Brake", sets: 4, reps: 4, distance: "20m", rest: "90s", description: "Zig-zag sprint with hard brake at every cone" },
  { name: "Backpedal-to-Stop", sets: 3, reps: 5, distance: "5m", rest: "45s", description: "Rapid backpedal 5m, stop and hold stable position" },
  { name: "180-Degree Brake", sets: 3, reps: 4, distance: "15m", rest: "90s", description: "Sprint 15m, 180 turn, stop instantly within 1m" },
  { name: "Split-Squat Freeze", sets: 3, reps: 6, distance: "5m", rest: "60s", description: "Sprint forward, land in split-squat, freeze 2s" },
  { name: "Box Jump Landing (Split)", sets: 2, reps: 10, distance: "N/A", rest: "45s", description: "Jump off 30cm box, land in stable split-squat ready position" },
  { name: "Lateral Jump Bound & Stick", sets: 3, reps: 8, distance: "N/A", rest: "60s", description: "Jump laterally as far as possible, stick landing on one leg" },
  { name: "Triple-Step Stop", sets: 3, reps: 6, distance: "10m", rest: "60s", description: "Sprint 10m, stop within exactly three steps" }
];

export const codDrills = [
  { name: "Balsom Agility Run", sets: 4, reps: "trials", distance: "15m", rest: "2 min", targetTime: "<11.5s for midfielders" },
  { name: "The Speed M", sets: 5, reps: 2, distance: "10m sq", rest: "90s", description: "Trace letter M using 4 cones 10m apart with center feint" },
  { name: "5-10-5 Pro Agility", sets: 3, reps: 4, distance: "20m tot", rest: "60s", description: "Sprint 5m right, 10m left, 5m back to center" },
  { name: "Illinois Agility (Mod)", sets: 3, reps: 3, distance: "10m x 5m", rest: "90s" },
  { name: "T-Drill", sets: 3, reps: 4, distance: "10m x 10m", rest: "60s" },
  { name: "Figure-8 Sprints", sets: 5, reps: 3, distance: "5m apart", rest: "60s" },
  { name: "L-Drill (3-Cone)", sets: 3, reps: 5, distance: "5m sides", rest: "60s" },
  { name: "Compass Drill", sets: 2, reps: 8, distance: "5m radius", rest: "90s", description: "360-degree responsiveness" },
  { name: "Box Drill (Shuffle)", sets: 4, reps: 4, distance: "5m sq", rest: "60s" },
  { name: "Triangle COD", sets: 3, reps: 6, distance: "5m sides", rest: "60s" }
];

export const exerciseLibrary = {
  bilateralCompound: [
    { name: "High Bar Back Squat", muscles: ["Quads", "Glutes", "Adductors"], phase1: "3×12@65%", phase2: "4×6@82%", phase3: "2×3@90%", tempo: "3-1-X-1", rest: "180s" },
    { name: "Front Squat", muscles: ["Quads", "Core", "Upper Back"], phase1: "3×10@60%", phase2: "4×5@75%", phase3: "2×4@80%", tempo: "3-0-X-1", rest: "150s" },
    { name: "Trap Bar Deadlift", muscles: ["Whole Posterior Chain", "Quads"], phase1: "3×10@65%", phase2: "5×4@85%", phase3: "3×2@92%", tempo: "2-1-X-0", rest: "210s" },
    { name: "Romanian Deadlift", muscles: ["Hamstrings", "Glutes"], phase1: "3×12@55%", phase2: "4×8@70%", phase3: "3×6@75%", tempo: "4-1-X-0", rest: "120s" },
    { name: "Hip Thrust", muscles: ["Glutes"], phase1: "3×15@60%", phase2: "4×8@80%", phase3: "3×5@85%", tempo: "2-1-1-1", rest: "120s" },
    { name: "Leg Press (Machine)", muscles: ["Quads", "Adductors"], phase1: "4×15@70%", phase2: "3×10@80%", phase3: "2×8@85%", tempo: "3-1-1-0", rest: "90s" }
  ],
  unilateralLower: [
    { name: "Bulgarian Split Squat", muscles: ["Quads", "Glutes"], phase1: "3×12 BW", phase2: "4×6 Heavy", phase3: "2×5 Power", tempo: "3-1-X-0", rest: "90s" },
    { name: "S.L. Romanian Deadlift", muscles: ["Hamstrings", "Glutes"], phase1: "3×10", phase2: "3×8", phase3: "2×6", tempo: "4-1-1-0", rest: "60s" },
    { name: "Step-Ups (30-40cm)", muscles: ["Quads", "Glutes"], phase1: "3×15", phase2: "3×10 DB", phase3: "2×6 Explosive", tempo: "2-0-X-1", rest: "60s" },
    { name: "Reverse Lunges", muscles: ["Glutes", "Hamstrings"], phase1: "3×12", phase2: "4×8 Heavy", phase3: "3×5 Power", tempo: "3-1-1-0", rest: "90s" },
    { name: "Lateral Lunges", muscles: ["Adductors", "Glutes"], phase1: "3×12", phase2: "3×10", phase3: "2×8", tempo: "2-1-1-0", rest: "60s" }
  ],
  posteriorChain: [
    { name: "Nordic Hamstring Curl", muscles: ["Hamstrings"], phase1: "2×5 Assist", phase2: "3×8 Main", phase3: "2×4", tempo: "5-0-X-0", rest: "120s" },
    { name: "Sliding Leg Curl", muscles: ["Hamstrings"], phase1: "3×15", phase2: "3×12", phase3: "2×10", tempo: "4-0-1-0", rest: "60s" },
    { name: "Swiss Ball Leg Curl", muscles: ["Hamstrings", "Core"], phase1: "3×12", phase2: "3×10", phase3: "2×8", tempo: "2-0-1-2", rest: "60s" },
    { name: "Prone Leg Curl", muscles: ["Hamstrings"], phase1: "3×15", phase2: "4×8", phase3: "2×8", tempo: "3-0-1-1", rest: "90s" }
  ],
  upperBody: [
    { name: "Barbell Bench Press", muscles: ["Pectoralis Major", "Triceps", "Ant. Deltoid"], phase1: "3×12@65%", phase2: "4×6@85%", phase3: "2×5@75%", tempo: "3-1-1-0", rest: "120s" },
    { name: "Pull-Ups (Wide)", muscles: ["Latissimus Dorsi", "Brachialis"], phase1: "3×Max", phase2: "4×6 Weighted", phase3: "2×Max", tempo: "2-1-1-0", rest: "120s" },
    { name: "Barbell Bent Row", muscles: ["Lats", "Rhomboids", "Erector Spinae"], phase1: "3×10@65%", phase2: "4×6@80%", phase3: "2×8@75%", tempo: "2-1-1-0", rest: "120s" },
    { name: "Standing DB Press", muscles: ["Deltoids", "Core Bracing"], phase1: "3×12@60%", phase2: "3×8@75%", phase3: "2×8@70%", tempo: "2-1-1-0", rest: "90s" },
    { name: "Face Pulls", muscles: ["Rear Delts", "Rotator Cuff"], phase1: "3×15", phase2: "3×20", phase3: "2×15", tempo: "2-1-2-2", rest: "60s" }
  ],
  core: [
    { name: "Pallof Press", function: "Anti-Rotation", sets: "3×10/side", rest: "60s" },
    { name: "Copenhagen Plank", function: "Anti-Lateral Flexion", sets: "3×30s/side", rest: "60s" },
    { name: "Weighted Plank", function: "Anti-Extension", sets: "3×60s", rest: "60s" },
    { name: "Dead Bug (Banded)", function: "Anti-Extension", sets: "3×12 reps", rest: "45s" },
    { name: "Ab Wheel Rollout", function: "Anti-Extension Peak Bracing", sets: "3×10 reps", rest: "90s" },
    { name: "Hanging Leg Raises", function: "Flexion/Bracing", sets: "3×12 reps", rest: "60s" },
    { name: "Med Ball Rotational Throws", function: "Rotational Power", sets: "4×6/side", rest: "90s" }
  ],
  plyometrics: {
    exercises: [
      { name: "Bilateral Box Jumps", purpose: "Vertical power for aerial duels", sets: 3, reps: 5, rest: "90s" },
      { name: "Drop Jumps (30cm)", purpose: "Reactive agility and strength", sets: 4, reps: 5, gct: "<200ms", rest: "120s" },
      { name: "Standing Broad Jump", purpose: "Horizontal power for sprint acceleration", sets: 3, reps: 5, rest: "90s" },
      { name: "Alternate Leg Bounding", purpose: "Sprint specific carryover", sets: 4, reps: "20m", rest: "120s" },
      { name: "Depth Jumps (40cm)", purpose: "Extreme power stiffness training", sets: 4, reps: 4, gct: "<180ms", rest: "180s" }
    ],
    footContactsPerSession: {
      phase1: { low: 60, moderate: 20, high: 0, total: 80 },
      phase2: { low: 40, moderate: 40, high: 20, total: 100 },
      phase3: { low: 20, moderate: 20, high: 20, total: 60 }
    }
  }
};

export const strengthBenchmarks = [
  { lift: "Back Squat", ratio: "1.8x-2.0x bodyweight", eliteTarget: "130-145kg" },
  { lift: "Trap Bar Deadlift", ratio: "2.0x-2.2x bodyweight", eliteTarget: "145-160kg" },
  { lift: "Bench Press", ratio: "1.2x-1.5x bodyweight", eliteTarget: "85-110kg" },
  { lift: "Hip Thrust", ratio: "2.5x bodyweight", eliteTarget: "180kg" },
  { lift: "CMJ Height", ratio: "N/A", eliteTarget: "45cm+" }
];

export const warmUpProtocol = {
  duration: "12-15 minutes",
  phases: [
    { order: 1, name: "Tissue Quality", duration: "2 min", activities: ["Foam roll lats", "Foam roll quads", "Foam roll adductors"] },
    { order: 2, name: "Neural Fire", duration: "3 min", activities: ["Banded monster walks", "Glute bridges"] },
    { order: 3, name: "Joint Mobilization", duration: "3 min", activities: ["Wall ankle mobility", "T-spine rotations", "Spiderman stretches"] },
    { order: 4, name: "Core Bracing", duration: "2 min", activities: ["Plank to shoulder tap", "Hollow body hold"] },
    { order: 5, name: "Reactive Primer", duration: "2 min", activities: ["Pogo hops", "Light skipping"] }
  ]
};

export const recoveryProtocols = {
  glycogenResynthesis: {
    window: "4 hours post-session",
    carbIntake: "1.2g/kg body mass per hour",
    proteinIntake: "20-25g every 3-4 hours"
  },
  sleepRequirements: {
    duration: "8-10 hours",
    environment: {
      temperature: "18-20°C",
      light: "Total darkness"
    },
    blueLightCutoff: "60 minutes before bed"
  },
  hydrotherapy: {
    coldWaterImmersion: { temp: "10-15°C", duration: "12 minutes", use: "Post-match or high-intensity" },
    contrastBaths: { protocol: "1m cold / 2m hot x5", use: "General recovery" },
    epsomSaltBath: { duration: "20 minutes", use: "Evening prior to sleep" }
  },
  compression: {
    boots: "30 minutes at moderate pressure",
    garments: "Grade 2 (20-30 mmHg) for 4-6 hours post-training"
  }
};

export const hydrationTimeline = [
  { timing: "Matchday -1", volume: "3-4 Liters", content: "Water + Electrolytes" },
  { timing: "4 Hours Before", volume: "5-7 ml/kg", content: "Water, assess urine color (clear)" },
  { timing: "2 Hours Before", volume: "3-5 ml/kg", content: "Sipping slowly" },
  { timing: "15 Min Before", volume: "200-300ml", content: "Sports drink (Carbs + Sodium)" }
];

// ==================== COLLINS NUTRITION DATA ====================

export const carbohydratePeriodization = [
  { load: "Low (Rest/Recovery)", intake: "3-5 g/kg/day", strategy: "Train-Low Adaptation" },
  { load: "Moderate Intensity (~60 min)", intake: "5-7 g/kg/day", strategy: "Maintenance/Fueling" },
  { load: "High Intensity (60-180 min)", intake: "6-10 g/kg/day", strategy: "Aggressive Fueling" },
  { load: "Competition/Match", intake: "7-12 g/kg/day", strategy: "Maximal Loading (MD-1)" }
];

export const proteinRequirements = [
  { context: "General Endurance", intake: "1.2-2.0 g/kg", rationale: "Support lean mass and enzyme repair" },
  { context: "Strength/Hypertrophy", intake: "1.6-2.8 g/kg", rationale: "Maximize muscle tissue synthesis" },
  { context: "Injury Rehabilitation", intake: "2.0+ g/kg", rationale: "Mitigate atrophy and support repair" },
  { context: "Weight Management (Caloric Deficit)", intake: "2.3-3.1 g/kg FFM", rationale: "Protect fat-free mass" }
];

export const performancePlates = {
  fuelling: {
    purpose: "High-intensity training days or pre-match",
    protein: "1/3 plate",
    carbohydrate: "1/3 plate",
    vegetables: "1/3 plate"
  },
  maintenance: {
    purpose: "Rest days or low-intensity recovery",
    protein: "1.5 portions",
    vegetables: "1.5 portions",
    carbohydrate: "Minimal",
    focus: "Healthy fats"
  }
};

export const handPortioning = [
  { component: "Protein", visual: "Palm of hand", metric: "25-35g", goal: "Muscle repair and regeneration" },
  { component: "Carbohydrate", visual: "Cupped handful", metric: "40-60g", goal: "Rapid energy and glycogen storage" },
  { component: "Vegetables", visual: "Two handfuls", metric: "150-200g", goal: "Micronutrients and antioxidant protection" },
  { component: "Healthy Fat", visual: "Size of thumb", metric: "10-15g", goal: "Hormonal health and vitamin absorption" }
];

export const matchDayNutrition = {
  md1: {
    name: "Match Day Minus One",
    focus: "Glycogen Loading",
    carbTarget: "6-8 g/kg body mass",
    example: "70kg player = 420-560g carbs"
  },
  md: {
    name: "Match Day",
    preMatchMeal: {
      timing: "3-4 hours before kick-off",
      content: "1-3 g/kg easy-to-digest carbohydrates"
    },
    inGameFueling: {
      target: "30-60g carbs per hour",
      breakdown: { warmup: "20-30g", halftime: "20-40g" }
    }
  },
  mdPlus1: {
    name: "Match Day Plus One",
    focus: "The 3 Rs of Recovery",
    replenish: { timing: "First 4 hours post-match", target: "1.2 g/kg/h high-GI carbohydrates" },
    repair: { target: "0.3-0.4 g/kg high-quality protein" },
    rehydrate: { target: "125-150% of volume lost" }
  }
};

export const supplements = {
  caffeine: { dose: "3-6 mg/kg body mass", timing: "45-60 minutes before exercise" },
  beetrootJuice: { activeCompound: "Nitrates", dose: "400-600 mg nitrate", timing: "2-3 hours before exercise" },
  tartCherryJuice: { activeCompounds: ["Anthocyanins", "Melatonin"], dose: "30ml concentrate x2" },
  creatine: { dose: "3-5g daily", mechanism: "Phosphocreatine for ATP resynthesis" },
  betaAlanine: { dose: "3.2-6.4g daily", mechanism: "Carnosine precursor" }
};

export const recipes = {
  fuelling: [
    {
      name: "Mexican Chicken Stew with Quinoa & Beans",
      goal: "Fuelling",
      protein: 33.4,
      carbs: 34.7,
      fat: 6.0,
      kcal: 336,
      prepTime: "35 min",
      servings: 2,
      ingredients: [
        "200g chicken breast, cubed",
        "100g quinoa, uncooked",
        "1 can pinto beans, drained",
        "1 onion, diced",
        "2 peppers, sliced",
        "2 tbsp olive oil",
        "2 tbsp chipotle paste",
        "1 can chopped tomatoes",
        "Salt and pepper to taste"
      ],
      instructions: [
        "Cook quinoa according to package instructions",
        "Heat olive oil in a large pan, fry onions and peppers until soft",
        "Add chicken pieces, cook until browned",
        "Stir in chipotle paste and chopped tomatoes",
        "Simmer for 20 minutes until chicken is cooked through",
        "Add drained beans, heat through",
        "Season and serve over quinoa"
      ],
      collinsTip: "This freezable dish provides complex carbs for sustained energy. Refrigerate leftovers for resistant starch benefits."
    },
    {
      name: "Moroccan Chicken with Sweet Potato Mash",
      goal: "Fuelling",
      protein: 39.0,
      carbs: 59.0,
      fat: 9.0,
      kcal: 460,
      prepTime: "40 min",
      servings: 2,
      ingredients: [
        "250g chicken breast",
        "300g sweet potatoes, peeled",
        "2 tbsp ras-el-hanout spice",
        "200ml chicken stock",
        "1 tbsp honey",
        "Juice of 1 lemon",
        "1 onion, sliced",
        "1 tbsp olive oil"
      ],
      instructions: [
        "Boil sweet potatoes until soft (15-20 min)",
        "Rub chicken with ras-el-hanout spice",
        "Heat oil in pan, brown chicken both sides",
        "Add onion, cook until soft",
        "Pour in stock, honey, and lemon juice",
        "Simmer for 15-20 minutes until sauce thickens",
        "Mash sweet potatoes with minimal butter",
        "Serve chicken over mash with sauce"
      ],
      collinsTip: "High-carb meal perfect for pre-match day loading. Sweet potatoes provide low-GI carbs for steady energy release."
    },
    {
      name: "Thai Prawn & Ginger Noodles",
      goal: "Fuelling",
      protein: 24.0,
      carbs: 59.0,
      fat: 9.0,
      kcal: 426,
      prepTime: "25 min",
      servings: 1,
      ingredients: [
        "100g rice noodles",
        "175g raw king prawns",
        "2 tbsp ginger, grated",
        "2 garlic cloves, minced",
        "100ml orange juice",
        "1 tbsp red curry paste",
        "1 tbsp fish sauce",
        "Handful of coriander",
        "1 tbsp vegetable oil"
      ],
      instructions: [
        "Soak rice noodles in hot water for 10 minutes",
        "Heat oil in wok, stir-fry ginger and garlic",
        "Add prawns, cook until pink (2-3 min)",
        "Mix orange juice, curry paste, and fish sauce",
        "Pour sauce into wok, bring to simmer",
        "Add drained noodles, toss to coat",
        "Garnish with fresh coriander"
      ],
      collinsTip: "Low-fat, high-carb dinner ideal for recovery. Rice noodles are easily digestible post-training."
    },
    {
      name: "Mexican Beans & Avocado on Toast",
      goal: "Fuelling",
      protein: 12.0,
      carbs: 30.0,
      fat: 19.0,
      kcal: 368,
      prepTime: "15 min",
      servings: 1,
      ingredients: [
        "2 slices seeded bread",
        "1 can black beans, drained",
        "1 ripe avocado",
        "1 tsp cumin",
        "1 tsp chipotle flakes",
        "1 tomato, diced",
        "Juice of 1 lime",
        "Fresh coriander"
      ],
      instructions: [
        "Toast the seeded bread",
        "Heat black beans with cumin and chipotle",
        "Mash avocado with lime juice",
        "Spread avocado on toast",
        "Top with warm spiced beans",
        "Add fresh tomato salsa",
        "Garnish with coriander"
      ],
      collinsTip: "Vegan option with complete protein profile. Great pre-training breakfast with healthy fats for satiety."
    }
  ],
  maintenance: [
    {
      name: "Crab & Asparagus Omelette",
      goal: "Recovery",
      protein: 28.0,
      carbs: 5.0,
      fat: 18.0,
      kcal: 320,
      prepTime: "15 min",
      servings: 1,
      ingredients: [
        "3 eggs",
        "100g white crab meat",
        "6 asparagus spears",
        "1 tbsp butter",
        "Salt and white pepper",
        "Fresh chives"
      ],
      instructions: [
        "Blanch asparagus for 2 minutes, drain",
        "Whisk eggs with salt and pepper",
        "Melt butter in non-stick pan",
        "Pour in eggs, cook until edges set",
        "Add crab meat and asparagus to one half",
        "Fold omelette, cook 1 more minute",
        "Garnish with chives"
      ],
      collinsTip: "High-protein, low-carb perfect for rest days. Crab provides lean protein with minimal fat."
    },
    {
      name: "Salmon Pasta with Peas",
      goal: "Recovery",
      protein: 25.0,
      carbs: 44.0,
      fat: 19.0,
      kcal: 463,
      prepTime: "25 min",
      servings: 2,
      ingredients: [
        "150g whole-wheat fusilli",
        "2 salmon fillets, skinless",
        "150g frozen peas",
        "100g low-fat crème fraîche",
        "1 lemon, zested",
        "Fresh chives, chopped",
        "Black pepper"
      ],
      instructions: [
        "Cook pasta according to package",
        "Add peas to pasta water for last 3 minutes",
        "Pan-fry or bake salmon until cooked",
        "Drain pasta, return to pan",
        "Stir in crème fraîche and lemon zest",
        "Flake salmon into pasta",
        "Add chives and pepper to taste"
      ],
      collinsTip: "High-fiber, high-protein recovery meal. Omega-3s from salmon support anti-inflammatory recovery."
    },
    {
      name: "Spicy Chicken & Avocado Wraps",
      goal: "Recovery",
      protein: 29.0,
      carbs: 32.0,
      fat: 16.0,
      kcal: 403,
      prepTime: "20 min",
      servings: 2,
      ingredients: [
        "200g chicken breast, thinly sliced",
        "2 seeded wraps",
        "1 ripe avocado",
        "100g roasted red peppers",
        "1 lime, juiced",
        "1 tsp chili flakes",
        "Handful of spinach",
        "1 tbsp olive oil"
      ],
      instructions: [
        "Marinate chicken in lime juice and chili for 10 min",
        "Heat oil, fry chicken until cooked through",
        "Warm wraps in dry pan",
        "Mash half avocado, spread on wraps",
        "Layer spinach, peppers, and chicken",
        "Top with sliced remaining avocado",
        "Roll tightly and serve"
      ],
      collinsTip: "Balanced recovery lunch. Healthy fats from avocado support hormone production and vitamin absorption."
    },
    {
      name: "Cajun Blackened Chicken with Supergreen Quinoa",
      goal: "Recovery",
      protein: 33.0,
      carbs: 35.0,
      fat: 8.0,
      kcal: 340,
      prepTime: "30 min",
      servings: 2,
      ingredients: [
        "2 chicken breasts",
        "2 tbsp Cajun seasoning",
        "150g quinoa",
        "Large handful spinach",
        "Fresh mint and coriander",
        "50g edamame beans",
        "2 tbsp pomegranate seeds",
        "1 lemon, juiced"
      ],
      instructions: [
        "Cook quinoa in salted water (15 min)",
        "Rub chicken breasts with Cajun seasoning",
        "Sear chicken in hot pan, 6-7 min each side",
        "Blend spinach, mint, coriander with lemon juice",
        "Mix herb paste through warm quinoa",
        "Add edamame and pomegranate seeds",
        "Slice chicken, serve over quinoa"
      ],
      collinsTip: "The 'supergreen' purée increases micronutrient density. Quinoa provides complete plant protein."
    }
  ],
  breakfast: [
    {
      name: "Apple & Linseed Porridge",
      goal: "Fuelling",
      protein: 12.0,
      carbs: 45.0,
      fat: 8.0,
      kcal: 236,
      prepTime: "10 min",
      servings: 1,
      ingredients: [
        "100g rolled oats",
        "200ml skimmed milk",
        "1 apple, grated",
        "1 tbsp ground linseed (flaxseed)",
        "100g probiotic yogurt",
        "Pinch of cinnamon"
      ],
      instructions: [
        "Cook oats with milk in saucepan",
        "Stir in grated apple halfway through cooking",
        "Simmer until desired consistency",
        "Remove from heat, stir in linseed",
        "Top with probiotic yogurt",
        "Sprinkle with cinnamon"
      ],
      collinsTip: "Digestion-friendly breakfast. Linseed provides omega-3s and fiber. Probiotic yogurt supports gut health."
    },
    {
      name: "Pre-Training Banana Oat Smoothie",
      goal: "Fuelling",
      protein: 15.0,
      carbs: 65.0,
      fat: 3.0,
      kcal: 340,
      prepTime: "5 min",
      servings: 1,
      ingredients: [
        "2 ripe bananas",
        "50g rolled oats",
        "300ml almond milk",
        "1 tbsp honey",
        "1 scoop vanilla protein powder",
        "Handful of ice"
      ],
      instructions: [
        "Add all ingredients to blender",
        "Blend until smooth",
        "Add more milk if too thick",
        "Consume 60-90 min before training"
      ],
      collinsTip: "Quick-digesting carbs for pre-training fuel. Easy on the stomach before intense sessions."
    }
  ],
  snack: [
    {
      name: "Greek Yogurt with Berries",
      goal: "Snack",
      protein: 20.0,
      carbs: 15.0,
      fat: 2.0,
      kcal: 160,
      prepTime: "2 min",
      servings: 1,
      ingredients: [
        "200g low-fat Greek yogurt",
        "Handful mixed berries",
        "1 tsp honey (optional)"
      ],
      instructions: [
        "Spoon yogurt into bowl",
        "Top with fresh berries",
        "Drizzle with honey if desired"
      ],
      collinsTip: "High-protein snack ideal for 3-4 hour protein distribution. Casein-rich for sustained amino acid release."
    },
    {
      name: "Pre-Sleep Casein Shake",
      goal: "Recovery",
      protein: 40.0,
      carbs: 5.0,
      fat: 1.0,
      kcal: 190,
      prepTime: "2 min",
      servings: 1,
      timing: "30 minutes before sleep",
      ingredients: [
        "40g casein protein powder",
        "250ml water or almond milk",
        "Optional: dash of cinnamon"
      ],
      instructions: [
        "Mix casein powder with liquid",
        "Shake or blend until smooth",
        "Consume 30 min before bed"
      ],
      collinsTip: "CRITICAL: Research shows pre-sleep casein increases overnight muscle protein synthesis and next-morning metabolic rate. Essential for recovery."
    }
  ]
};

// ==================== ABRAHAMS PSYCHOLOGY DATA ====================

export const mentalTools = [
  {
    name: "Mindset Statement",
    whenToUse: "Immediately upon waking",
    duration: "2 minutes",
    protocol: "Recite pre-written statement of professional intent. Focus on 'Look' and 'Feel'",
    example: "I am vocal, alert, and tactically dominant",
    purpose: "Establish a blueprint for professional identity"
  },
  {
    name: "BAM Trigger (Body-Action-Move)",
    whenToUse: "Start of training session",
    duration: "1 minute",
    protocol: "Body: Correct posture. Action: Choose first task. Move: Initiate physical work with intensity",
    purpose: "Rapidly enter present performance state"
  },
  {
    name: "Match Script Visualization",
    whenToUse: "Pre-trial/trial match",
    duration: "5 minutes",
    protocol: "Visualize 3 controllable tasks: 1. Scanning, 2. First touch forward, 3. Defensive positioning",
    purpose: "Reduce anxiety by focusing on execution, not outcomes"
  },
  {
    name: "Post-Session Scaling",
    whenToUse: "End of daily training",
    duration: "3 minutes",
    protocol: "Rate performance 1-10. If score is low (e.g., 4), ask: 'Why as high as a 4?' Focus on positives",
    purpose: "Reframe failure and maintain self-belief"
  },
  {
    name: "Confidence Reel",
    whenToUse: "Mid-day quiet time",
    duration: "3 minutes",
    protocol: "Close eyes and replay 3 'best bits' from career. Make images big, bold, and bright",
    purpose: "Reinforce neural pathways associated with success"
  },
  {
    name: "ANT Squash (SPOT-STOP-SHIFT)",
    whenToUse: "When frustration hits",
    duration: "30 seconds",
    protocol: "Spot the negative thought. Use mental STOP sign. Shift focus to 'Next Instruction'",
    purpose: "Halt negative emotional hijack and return to front brain"
  },
  {
    name: "Solo-Mastery Protocol",
    whenToUse: "Training alone",
    duration: "2 minutes",
    protocol: "Set one 'Stretch Goal' for session (e.g., 'Every pass must be with non-dominant foot')",
    purpose: "Maintain mental intensity without teammates"
  },
  {
    name: "CDM Clock Scan",
    whenToUse: "During technical drills",
    duration: "Ongoing",
    protocol: "Every 5 seconds, turn head 90 degrees to simulate scanning the 'hidden pitch'",
    purpose: "Develop positional awareness and perceptual habits"
  },
  {
    name: "Regulated Breathing (Box Breathing)",
    whenToUse: "Pre-trial/Pressure situations",
    duration: "2 minutes",
    protocol: "Inhale 4s, hold 4s, exhale 4s, hold 4s. Repeat until heart rate stabilizes",
    purpose: "Control physiological stress and maintain composure"
  },
  {
    name: "Evening Win Log",
    whenToUse: "Before sleep",
    duration: "3 minutes",
    protocol: "Write down 3 technical or mental 'wins' from the day. Focus on effort and attitude",
    purpose: "Prime brain for positive recovery and sleep"
  }
];

export const mentalCheckInQuestions = [
  { question: "Mental Intent", scale: "1-5", low: "Distracted", high: "Pinpoint Focus", measures: "Readiness for 'Intentional Training'" },
  { question: "Self-Belief", scale: "1-5", low: "Significant Doubt", high: "Total Certainty", measures: "Current level of 'Soccer Image' strength" },
  { question: "Resilience/Stress", scale: "1-5", low: "Overwhelmed", high: "Completely Calm", measures: "Control over ANTs and external uncertainty" },
  { question: "Body Controller", scale: "1-5", low: "Lethargic/Heavy", high: "Alert/Explosive", measures: "Physiological-psychological alignment" }
];

export const adaptiveTrainingRecommendations = [
  { condition: "Low Motivation (1-2/5)", action: "Shift to 'Flow and Success' - high-reward, high-success drills for dopamine response" },
  { condition: "Low Confidence (1-2/5)", action: "5-minute Confidence Visualization before session, focus on 'Controllable' tasks" },
  { condition: "High Stress (1-2/5)", action: "Shorten session, emphasize Regulated Breathing and Front Brain activation" }
];

export const mentalCues = {
  beforeTraining: [
    { cue: "Game Face On", when: "Walking onto pitch", purpose: "Immediate identity shift to competitor" },
    { cue: "Practice on Purpose", when: "First drill", purpose: "Commitment to 'Intentional Intensity'" },
    { cue: "Own the Pitch", when: "During warm-up", purpose: "Asserting dominance and responsibility" },
    { cue: "Scan and Plan", when: "First technical touch", purpose: "Priming visual engine for CDM duties" },
    { cue: "Front Brain Active", when: "Mental prep", purpose: "Choosing rational execution over emotion" }
  ],
  duringHardSessions: [
    { cue: "Squash the ANT", when: "After a mistake", purpose: "Immediate neutralization of negative thoughts" },
    { cue: "Next Instruction", when: "After a failure", purpose: "Rapidly refocusing on immediate future" },
    { cue: "Embrace the Burn", when: "Physical fatigue", purpose: "Reframing discomfort as sign of progress" },
    { cue: "Head on a Swivel", when: "Between reps", purpose: "Habitual scanning for perceptual awareness" },
    { cue: "Alert and Vocal", when: "Training alone", purpose: "Using voice to maintain presence and intensity" }
  ],
  beforeMatchTrial: [
    { cue: "Controllables Only", when: "Tunnel entry", purpose: "Detaching from external scouts/result" },
    { cue: "Shoulders Back, Toes On", when: "Pre-whistle", purpose: "Physiological trigger for confidence" },
    { cue: "Follow the Script", when: "Pre-whistle", purpose: "Commitment to pre-planned tactical roles" },
    { cue: "Challenge, Not Threat", when: "Pre-game", purpose: "Reframing pressure as opportunity" },
    { cue: "Quiet Mind, Fast Feet", when: "Final prep", purpose: "Balancing composure with explosiveness" }
  ],
  afterBadDay: [
    { cue: "Clear the Reel", when: "Post-session", purpose: "Mentally erasing the day's errors" },
    { cue: "Find the 4", when: "During reflection", purpose: "Identifying positives to build upon" },
    { cue: "Patience is Professional", when: "Post-reflection", purpose: "Reaffirming belief in long-term process" },
    { cue: "Process > Outcome", when: "Evening", purpose: "Detaching worth from day's club news" },
    { cue: "Tomorrow is Day One", when: "Before sleep", purpose: "Complete mental reset for next cycle" }
  ]
};

export const visualizationScripts = {
  preMatch: {
    name: "Pre-Match/Trial Visualization",
    duration: "5 minutes",
    steps: [
      { 
        step: 1, 
        name: "Preparation", 
        duration: "30s", 
        details: "Sit or lie down comfortably. Use Box Breathing: Inhale 4s, Hold 4s, Exhale 4s, Hold 4s. Repeat 3-4 cycles to settle your nervous system." 
      },
      { 
        step: 2, 
        name: "Sensory Immersion", 
        duration: "1m", 
        details: "Visualize the trial pitch in high definition. See the colors of the grass, the movement of opposition players. Hear the thud of the ball and the calls of defenders. Feel your Game Face—composed but aggressive." 
      },
      { 
        step: 3, 
        name: "CDM Match Script", 
        duration: "2.5m", 
        details: "Visualize three high-stakes CDM scenarios:",
        scenarios: [
          {
            name: "Intercept and Transition",
            details: "See an opposition pass coming into 'Zone 14' (the space between defense and midfield). You step out decisively, intercept cleanly with your dominant foot, immediately play a crisp line-breaking pass forward. Feel the confidence surge as your team transitions to attack."
          },
          {
            name: "The Second Ball",
            details: "Visualize a long ball being contested by strikers. You position yourself perfectly to win the 'second ball', using your low center of gravity to hold off an opponent and retain possession. Feel your body strength and balance."
          },
          {
            name: "Defensive Screening",
            details: "Visualize the opposition on a fast break counter-attack. See yourself constantly scanning (head on a swivel), pointing to organize your backline, cutting the passing lane to the striker. Make the crucial interception."
          }
        ]
      },
      { 
        step: 4, 
        name: "Failure Recovery", 
        duration: "30s", 
        details: "Visualize a misplaced pass or mistake. See yourself immediately use the 'Squash' technique—spot the negative thought, mentally stamp on it. Keep your head up, chest out. Win the ball back within 5 seconds. Feel your resilience." 
      },
      { 
        step: 5, 
        name: "Activation", 
        duration: "15s", 
        details: "Repeat your Mindset Statement internally. Stand up with alert body language—shoulders back, on your toes. You are ready to dominate." 
      }
    ]
  },
  preTraining: {
    name: "Pre-Training Visualization",
    duration: "2 minutes",
    steps: [
      { 
        step: 1, 
        name: "The Intent", 
        duration: "30s", 
        details: "Visualize your specific Mastery Goal for today's solo session. What one skill will you commit to mastering? See the target clearly—e.g., 'Every pass must be with non-dominant foot' or 'Complete 100% of first touches into space.'" 
      },
      { 
        step: 2, 
        name: "Repetition Mastery", 
        duration: "1m", 
        details: "See yourself performing each drill with 'Intentional Intensity'. Watch every movement—the foot placement, the follow-through, the recovery—being executed with professional precision. Feel the rhythm of perfect technique." 
      },
      { 
        step: 3, 
        name: "Internalization", 
        duration: "30s", 
        details: "Feel the neurological 'click' of getting the drill right. See the ball hitting the target every single time. Connect this feeling to your Game Face identity. You are a professional, even when training alone." 
      }
    ]
  },
  confidence: {
    name: "Confidence Visualization",
    duration: "3 minutes",
    steps: [
      { 
        step: 1, 
        name: "Highlight Reel", 
        duration: "1.5m", 
        details: "Replay three of your 'best bits' from your career in vivid detail. Make the images bright, bold, and exciting.",
        examples: [
          "Your best tackle—feel the contact, see the opponent lose the ball",
          "Your best pass—watch it travel perfectly to your teammate",
          "Your best match—feel the dominance, the control, the confidence"
        ]
      },
      { 
        step: 2, 
        name: "Identity Anchor", 
        duration: "1m", 
        details: "Visualize your 'Animal Persona'—the dominant predator that represents your competitive spirit. See that energy infusing your current physical body. Feel the power, the alertness, the hunting instinct." 
      },
      { 
        step: 3, 
        name: "Future Projection", 
        duration: "30s", 
        details: "Briefly see yourself performing at the highest level—playing in a Premier League stadium, commanding the midfield, wearing the captain's armband. Anchor this feeling of certainty into the present moment. This is your future self." 
      }
    ]
  },
  recovery: {
    name: "Recovery Visualization",
    duration: "5 minutes",
    steps: [
      { 
        step: 1, 
        name: "Body Scan Relaxation", 
        duration: "1m", 
        details: "Lie down comfortably. Starting from your head, scan down through your body. Release tension in your jaw, shoulders, lower back, legs. Feel your body becoming heavy and relaxed." 
      },
      { 
        step: 2, 
        name: "Muscle Repair Visualization", 
        duration: "1.5m", 
        details: "Visualize microscopic repair happening in your muscles. See the proteins rebuilding, the fibers becoming stronger. Imagine nutrients flowing to the worked areas. Feel warmth spreading through your body." 
      },
      { 
        step: 3, 
        name: "Energy Return", 
        duration: "1.5m", 
        details: "Visualize glycogen stores refilling in your muscles and liver. See ATP energy being restored. Feel vitality returning to every cell. Your body is recovering faster than ever before." 
      },
      { 
        step: 4, 
        name: "Gratitude and Trust", 
        duration: "1m", 
        details: "Thank your body for the work it did today. Trust the recovery process. Know that sleep will complete the restoration. You are building a champion's body." 
      }
    ]
  }
};

export const journalPrompts = [
  { prompt: "What would my 'Game Face' do in today's specific challenge?", purpose: "Persona alignment", timing: "Pre-Training" },
  { prompt: "List 3 things you controlled today independent of club news.", purpose: "Agency reinforcement", timing: "Post-Training" },
  { prompt: "Describe today's best pass in vivid detail.", purpose: "Neural coding of success", timing: "Evening" },
  { prompt: "What is one 'ANT' you squashed today? How did you shift your focus?", purpose: "Resilience tracking", timing: "Post-Training" },
  { prompt: "If a scout watched your attitude today, what would they report?", purpose: "External perspective", timing: "Post-Training" },
  { prompt: "What are 3 'Mastery Goals' for tomorrow's solo session?", purpose: "Planning intent", timing: "Evening" },
  { prompt: "Which world-class CDM did you emulate today?", purpose: "Tactical modeling", timing: "Post-Training" },
  { prompt: "What are you going to do tomorrow if your training goes wrong?", purpose: "Proactive coping", timing: "Evening" },
  { prompt: "How did your 'Front Brain' help you solve a problem today?", purpose: "Cognitive awareness", timing: "Post-Training" },
  { prompt: "Write a message to your future self about the resilience you're building.", purpose: "Long-term vision", timing: "Weekly Reflection" }
];

export const freeAgentStrategies = [
  {
    challenge: "Motivation Without Team Structure",
    strategy: "Intentional Training Model",
    actions: ["Treat every solo session as Scheduled Professional Engagement", "Wear full kit", "Use whistle or timer", "Set specific Mastery Goals"]
  },
  {
    challenge: "Dealing with Trial Rejection",
    strategy: "Process Recovery",
    actions: ["Allow exactly 15 minutes of frustration", "Open journal and ask: 'What 2 adjustments can I make?'", "Shift focus to Next Instruction immediately"]
  },
  {
    challenge: "Maintaining Confidence When 'Unwanted'",
    strategy: "Build Inner Confidence through Highlight Reel",
    actions: ["Spend 3 minutes every morning watching own video highlights", "Remind brain: 'The talent exists; opportunity is a matter of timing'"]
  },
  {
    challenge: "Disciplined Solo Training",
    strategy: "Fighter vs. Victim choice",
    actions: ["Ask: 'What do I want? How badly? How much am I willing to suffer?'", "Use Body Controller (chest up, on toes) even when alone"]
  },
  {
    challenge: "Handling Uncertainty",
    strategy: "Controllables Shield",
    actions: ["When 'Where will I be?' thoughts arise, use STOP-SHIFT", "Control next 60 seconds, not next 60 days"]
  },
  {
    challenge: "Framing Period as Growth",
    strategy: "Reframe 'The Waiting Room' as 'The Crucible'",
    actions: ["Identify weakness club environment usually masks", "Commit to dominating that specific area"]
  },
  {
    challenge: "Daily Habits for Resilience",
    strategy: "The Professional Routine",
    actions: ["Sleep, nutrition, mental training non-negotiable", "Use Evening Win Log to end day on high note"]
  }
];

export const processControllables = [
  "Consistent scanning frequency (every 3-5 seconds)",
  "Maintaining alert body shape (shoulders back, on toes)",
  "Vocal intensity and communication",
  "Execution of Match Script regardless of scoreline"
];
