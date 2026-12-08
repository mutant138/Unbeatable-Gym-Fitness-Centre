const U = (id, w = 1400) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

export const site = {
  name: "Unbeatable Gym & Fitness Centre",
  short: "Unbeatable",
  tagline: "Fitness Centre",
  rating: "4.9",
  reviewCount: 56,
  landmark: "Near City Maxon, 50 Feet Road",
  locality: "Ahimsapuram, Sellur, Madurai",
  address:
    "No 1/5, Near City Maxon, Sellur, 50 Feet Road, Ahimsapuram 8th Street, Madurai-625014",
  shortAddress: "No 1/5, 50 Feet Road, Ahimsapuram 8th St, Sellur, Madurai",
  logo: "/unbeatable-gym-and-fitness-centre-madurai-gyms-x4bzw4psjq.webp",
  logoPng: "/logo.png",
  mapQuery:
    "Unbeatable Gym & Fitness Centre, No 1/5, Near City Maxon, Sellur, 50 Feet Road, Ahimsapuram 8th Street, Madurai 625014",
};

export const images = {
  hero: "/hero.jpg",
  about: U("photo-1571019614242-c5c5dee9f50b", 1100),
  strength: U("photo-1581009146145-b5ef050c2e1e", 1200),
  cardio: U("photo-1576678927484-cc907957088c", 1200),
  functional: U("photo-1534258936925-c58bed479fcb", 1200),
  gallery: [
    {
      src: U("photo-1517836357463-d25dfeac3438", 1100),
      caption: "Heavy free weights & plate-loaded strength bay",
    },
    {
      src: U("photo-1571902943202-507ec2618e8f", 1100),
      caption: "Clean, well-lit training floor built for daily progression",
    },
    {
      src: U("photo-1540497077202-7c8a3999166f", 1100),
      caption: "Dedicated dumbbell racks and compound lifting stations",
    },
    {
      src: U("photo-1593079831268-3381b0db4a77", 1100),
      caption: "Structured coaching & goal-oriented conditioning space",
    },
  ],
};

export const nav = [
  ["Philosophy", "#about"],
  ["Zones", "#zones"],
  ["Reviews", "#reviews"],
  ["Memberships", "#plans"],
  ["Visit", "#visit"],
];

export const stats = [
  { value: "4.9 / 5", label: "Customer rating" },
  { value: "56+", label: "Verified reviews" },
  { value: "3 Zones", label: "Strength, cardio & turf" },
  { value: "Sellur", label: "Ahimsapuram 8th St, Madurai" },
];

export const pillars = [
  [
    "Goal-first assessment",
    "Start with a baseline movement and fitness check so your workouts fit your experience level and schedule.",
  ],
  [
    "Form & progressive overload",
    "Train safely with proper technique cues across barbells, dumbbells, machines, and functional equipment.",
  ],
  [
    "Consistent accountability",
    "Structured splits and regular check-ins keep your strength, stamina, and body composition moving forward.",
  ],
];

export const goalTracks = [
  {
    id: "strength",
    label: "Strength & Muscle",
    headline: "Build lean mass and raw pressing & pulling power.",
    split: "4–5 days / week · Compound lifts + hypertrophy",
    focus: [
      "Progressive barbell and dumbbell programming",
      "Isolated machine work for balanced symmetry",
      "Technique coaching on squats, deadlifts & presses",
    ],
  },
  {
    id: "fatloss",
    label: "Fat Loss & Tone",
    headline: "Burn stubborn calories while protecting hard-earned muscle.",
    split: "4–6 days / week · Resistance circuits + cardio",
    focus: [
      "High-output full-body strength circuits",
      "Targeted steady-state and interval cardio blocks",
      "Practical daily habit and consistency guidance",
    ],
  },
  {
    id: "conditioning",
    label: "Stamina & Athletic",
    headline: "Move better, recover faster, and boost everyday energy.",
    split: "3–5 days / week · Functional kettlebells + endurance",
    focus: [
      "Kettlebell complexes, core stability & mobility drills",
      "Zone-2 endurance paired with sprint intervals",
      "Beginner-friendly pacing with scalable intensity",
    ],
  },
];

export const zones = [
  {
    tag: "Zone 01",
    title: "Strength & Free Weights",
    text: "Heavy-duty racks, Olympic barbells, full dumbbell progression, and biomechanical machines for serious lifting.",
    img: "strength",
  },
  {
    tag: "Zone 02",
    title: "Cardio & Stamina Deck",
    text: "Dedicated treadmills, cycles, and conditioning rigs designed for heart-health endurance and fat-loss intervals.",
    img: "cardio",
  },
  {
    tag: "Zone 03",
    title: "Functional & Kettlebell Turf",
    text: "Open floor for kettlebell flows, core conditioning, battle ropes, mobility warm-ups, and athletic drills.",
    img: "functional",
  },
];

export const amenities = [
  "Heavy dumbbell & barbell bay",
  "Plate-loaded & cable machines",
  "Cardio & endurance line",
  "Kettlebells & functional turf",
  "Personal training guidance",
  "Clean changing & locker area",
];

export const reviewHighlights = [
  {
    quote:
      "Well-maintained equipment, motivating atmosphere, and trainers who actually pay attention to your posture and form every day.",
    author: "Verified Member",
    area: "Ahimsapuram, Madurai",
    tag: "Strength & Coaching",
  },
  {
    quote:
      "Easily one of the cleanest and friendliest gyms near 50 Feet Road. Great energy in both morning and evening batches.",
    author: "Verified Member",
    area: "Sellur, Madurai",
    tag: "Atmosphere & Hygiene",
  },
  {
    quote:
      "Joined as a complete beginner and felt comfortable from day one. Solid value for money and supportive crowd.",
    author: "Verified Member",
    area: "Madurai 625014",
    tag: "Beginner Friendly",
  },
];

export const plans = [
  {
    name: "Monthly",
    badge: "Flexible Start",
    note: "Ideal to experience the floor, equipment, and coaching atmosphere with zero long-term lock-in.",
    perks: [
      "Full access to strength & cardio zones",
      "Basic onboarding orientation",
      "Flexible monthly renewal",
    ],
  },
  {
    name: "Quarterly",
    badge: "90-Day Kickstart",
    note: "Three focused months to build a sustainable routine and see measurable strength and stamina gains.",
    perks: [
      "Full access to all training zones",
      "Goal-aligned workout split",
      "Progress check-in at week 6 & 12",
    ],
  },
  {
    name: "Half-Yearly",
    badge: "Momentum",
    note: "Six months of steady progression for transforming physique, posture, and overall conditioning.",
    perks: [
      "Priority onboarding & form review",
      "Custom strength or fat-loss split",
      "Lower monthly effective rate",
    ],
  },
  {
    name: "Annual",
    badge: "Best Value · 4.9★ Choice",
    note: "Our most popular commitment for members ready to make fitness a year-round lifestyle in Madurai.",
    perks: [
      "Best annual rate & maximum savings",
      "Quarterly workout split updates",
      "Full access across all gym zones",
    ],
    featured: true,
  },
];
