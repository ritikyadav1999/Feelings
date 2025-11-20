export type GuideSection = {
  heading: string;
  body: string;
  tips?: string[];
  highlight?: string;
};

export type GuideRelated = {
  stories?: string[];
  advice?: string[];
  confessions?: string[];
};

export type Guide = {
  slug: string;
  title: string;
  heroEmoji: string;
  excerpt: string;
  readTime: string;
  audience: string[];
  keywords: string[];
  featuredImage?: string;
  sections: GuideSection[];
  metaDescription: string;
  lastUpdated: string;
  related?: GuideRelated;
};

export const GUIDES: Guide[] = [
  {
    slug: "long-distance-love-playbook",
    title: "The Long-Distance Connection Playbook",
    heroEmoji: "🌍",
    excerpt: "Character-strengthening rituals, communication systems, and intimacy builders for people nurturing purpose, careers, and relationships across miles.",
    readTime: "8 min read",
    audience: ["Couples", "Long-distance", "Committed"],
    keywords: ["long distance", "relationship tips", "communication", "character growth"],
    metaDescription: "Keep your long-distance bond thriving with rituals, conversation starters, and grounding tools for trust, ambition, and shared values.",
    lastUpdated: "2025-01-10",
    related: {
      stories: ["Heartbreak", "Romantic"],
      advice: ["Relationships", "Self-Improvement"],
      confessions: ["Bittersweet", "Heartbreak"],
    },
    sections: [
      {
        heading: "Design Your Weekly Cadence",
        body: "Create a predictable rhythm for check-ins that fuels life goals and emotional safety. Consistency lowers anxiety, keeps accountability, and allows each person to keep building their individual character arcs.",
        tips: [
          "Anchor two video calls per week around shared rituals (coffee, workouts, progress reflections).",
          "Use shared calendars so both partners see planned moments and major deadlines.",
          "Add surprise micro-messages—encouragement for interviews, studying, or gym wins.",
        ],
      },
      {
        heading: "Upgrade Conversation Depth",
        body: "Balance logistics with intimacy by rotating through four weekly categories: practical updates, emotional check-ins, creative storytelling, and future-vision planning. This ensures the relationship lifts both your life missions, not just your romance.",
        highlight: "Try Feelings Cards: answer one vulnerable prompt daily to keep emotional attunement high even when life schedules get heavy.",
      },
      {
        heading: "Intimacy Builders Without Screens",
        body: "Shared media, synchronous playlists, and tactile objects recreate closeness beyond the video frame and remind you that the partnership is part of your whole life story.",
        tips: [
          "Mail each other 'scent capsules' with perfume, tea blends, or favorite soaps tied to life moments.",
          "Curate joint inspiration boards for travel, career milestones, or personal growth goals.",
          "Read the same short story chapter or professional article aloud over voice notes.",
        ],
      },
    ],
  },
  {
    slug: "confession-writing-blueprint",
    title: "Confession Writing & Reflection Blueprint",
    heroEmoji: "💌",
    excerpt: "A repeatable framework to release your truth anonymously—balancing respect, vivid storytelling, emotional processing, and future character goals.",
    readTime: "6 min read",
    audience: ["Writers", "Anonymous posters", "First-timers"],
    keywords: ["confession", "writing", "storytelling", "character growth"],
    metaDescription: "Follow this blueprint to craft heartfelt anonymous confessions that resonate, stay safe, and invite compassion for your next chapter.",
    lastUpdated: "2025-01-08",
    related: {
      stories: ["Slice of Life", "Romantic"],
      advice: ["Self-Improvement", "Relationships"],
      confessions: ["Confused", "Regret"],
    },
    sections: [
      {
        heading: "Set the Emotional Frame",
        body: "Open with context on who you were when the moment happened—your season of life, aspirations, pressures—without revealing identities. Readers connect better when they know the character journey.",
        tips: [
          "Replace names with archetypes (“my roommate”, “the guitarist”).",
          "Clarify your emotional or ethical dilemma so readers can track your transformation.",
        ],
      },
      {
        heading: "Describe One Vivid Detail",
        body: "Pick a sensory anchor (a scent, lyric, or lesson) that makes your confession feel cinematic and grounded in real life growth.",
        highlight: "Specificity invites empathy. The more concrete the detail, the easier it is for strangers to understand your heart and decision-making.",
      },
      {
        heading: "Close With The Shift",
        body: "What changed inside you? How will you act differently? Give readers a question they can respond to with advice, so you leave with insight instead of just catharsis.",
      },
    ],
  },
  {
    slug: "daily-soft-life-rituals",
    title: "Daily Soft-Life Rituals for Romantic Minds",
    heroEmoji: "🕯️",
    excerpt: "Micro-habits to keep your nervous system calm, craft your character, and stay open to intimacy, creativity, and purpose every single day.",
    readTime: "5 min read",
    audience: ["Solo hearts", "Creatives", "Healing"],
    keywords: ["self-care", "soft life", "healing", "character building"],
    metaDescription: "Three-step daily rituals blending sensory grounding, expressive writing, and love-centered reflection to upgrade your life story.",
    lastUpdated: "2024-12-28",
    related: {
      stories: ["Slice of Life", "College Romance"],
      advice: ["Self-Improvement"],
      confessions: ["Happy", "Insecure"],
    },
    sections: [
      {
        heading: "Morning Sensory Check-In",
        body: "Before screens, orient your senses. Light a candle, stretch, sip something nourishing, and write one sentence about who you’re choosing to be today.",
      },
      {
        heading: "Midday Micro-Share",
        body: "Send a tiny note to a friend, mentor, or future self. The act of giving tenderness keeps oxytocin cycles flowing and reminds you that your story impacts others.",
        tips: [
          "Use Feelings daily prompt as your writing spark.",
          "Record a 30-second voice memo about gratitude.",
        ],
      },
      {
        heading: "Evening Nervous-System Reset",
        body: "Pair breathwork with a story ritual. Re-read a saved confession, journal your reaction, and log one actionable lesson for tomorrow.",
      },
    ],
  },
  {
    slug: "viral-love-content-guide",
    title: "Guide to Viral Love Content (Without Losing Soul)",
    heroEmoji: "📈",
    excerpt: "How to package heartfelt, purpose-driven experiences so they travel on TikTok, Instagram, and Shorts without losing authenticity or integrity.",
    readTime: "7 min read",
    audience: ["Creators", "Writers", "Social media"],
    keywords: ["viral", "social media", "content", "ethical storytelling"],
    metaDescription: "Story structures, hook formulas, and CTA templates built for compassionate content that spreads fast yet feels genuine.",
    lastUpdated: "2025-01-05",
    related: {
      stories: ["Romantic", "Slice of Life"],
      advice: ["Self-Improvement", "Relationships"],
      confessions: ["Happy", "Confused"],
    },
    sections: [
      {
        heading: "Hook Frameworks",
        body: "Open with tension + specificity: 'I mailed my mentor a playlist and...' or 'The text I never sent myself.' Hooks grounded in growth get higher watch time.",
        tips: [
          "Use a timer overlay (e.g., 'Day 43 of writing affirmations for my younger self').",
          "Overlay handwritten captions or doodles to keep the human feel.",
        ],
      },
      {
        heading: "Narrative Beats",
        body: "Break stories into 3 acts: trigger, spiral, resolution. Tie the resolution to value—what did you learn, how can others apply it?",
      },
      {
        heading: "Soft CTA Ideas",
        body: "Invite community responses without being pushy: 'Would you have opened the letter?' or 'Drop the emoji that matches this season of growth.'",
      },
    ],
  },
  {
    slug: "healing-after-heartbreak",
    title: "Healing & Character Rebuild After Heartbreak",
    heroEmoji: "💔",
    excerpt: "A four-phase roadmap to move from shock to grounded hope, rooted in nervous-system care, story reframing, intimacy habits, and future character design.",
    readTime: "9 min read",
    audience: ["Heartbroken", "Healing", "Therapy-friendly"],
    keywords: ["heartbreak", "healing", "mental health", "character building"],
    metaDescription: "Navigate heartbreak with regulation techniques, community prompts, and milestone checklists you can revisit daily.",
    lastUpdated: "2025-01-12",
    related: {
      stories: ["Heartbreak", "Slice of Life"],
      advice: ["Heartbreak", "Self-Improvement"],
      confessions: ["Sad", "Regret", "Insecure"],
    },
    sections: [
      {
        heading: "Phase 1: Stabilize the Body",
        body: "When grief spikes, physiological safety comes first. Cold compresses, bilateral tapping, somatic shaking, and scent anchors help reset your nervous system.",
      },
      {
        heading: "Phase 2: Narrative Gentle-ing",
        body: "Rewrite the story focusing on lessons learned, support received, and values you protected. Use third-person perspective to lower emotional charge.",
      },
      {
        heading: "Phase 3: Reconnection Plan",
        body: "Design social touchpoints—group walks, mentorship calls, online communities like Feelings—to avoid isolation and rebuild relational muscles.",
      },
      {
        heading: "Phase 4: New Desire Mapping",
        body: "List 5 feelings you want from future connections and micro-actions that bring them into daily life now. Track them like training reps.",
      },
    ],
  },
];

