export type Prompt = {
  id: string;
  title: string;
  description: string;
  vibe: "soft" | "spicy" | "healing" | "nostalgic";
  gradient: string;
  tags: string[];
};

export const PROMPTS: Prompt[] = [
  {
    id: "stargazer-letter",
    title: "The Stargazer Letter",
    description: "Write a note to someone you'd watch the stars with. Describe the sky, the soundtrack, and the question you'd finally ask.",
    vibe: "nostalgic",
    gradient: "from-indigo-500/20 via-purple-500/10 to-pink-500/10",
    tags: ["letters", "romance", "night"],
  },
  {
    id: "almost-confession",
    title: "Almost Told You",
    description: "Share the moment you almost confessed your feelings but pulled back. What stopped you? What would you change?",
    vibe: "soft",
    gradient: "from-rose-500/20 via-pink-500/10 to-orange-500/10",
    tags: ["confession", "courage"],
  },
  {
    id: "healing-ritual",
    title: "Healing ritual",
    description: "List three micro-rituals that helped you get through heartbreak. Who taught you each one?",
    vibe: "healing",
    gradient: "from-emerald-500/20 via-teal-500/10 to-blue-500/10",
    tags: ["healing", "self-care"],
  },
  {
    id: "text-youll-send",
    title: "Text you'll finally send",
    description: "Draft the message you wish you could send right now—raw, gentle, or chaotic. No filters.",
    vibe: "spicy",
    gradient: "from-amber-500/20 via-orange-500/10 to-red-500/10",
    tags: ["texting", "closure"],
  },
  {
    id: "quiet-support",
    title: "Quiet support system",
    description: "Who checked on you without asking for the full story? Write them a thank-you they may never see.",
    vibe: "healing",
    gradient: "from-blue-500/20 via-cyan-500/10 to-slate-500/10",
    tags: ["gratitude", "friendship"],
  },
  {
    id: "future-memory",
    title: "Future memory",
    description: "Imagine it's a year from now and you're telling your favorite person about today. What detail do you keep?",
    vibe: "soft",
    gradient: "from-fuchsia-500/20 via-purple-500/10 to-blue-500/10",
    tags: ["manifesting", "future"],
  },
  {
    id: "soundtrack-moment",
    title: "Soundtrack moment",
    description: "Describe a memory that still feels like a song. What lyric matches the scene?",
    vibe: "nostalgic",
    gradient: "from-sky-500/20 via-indigo-500/10 to-slate-500/10",
    tags: ["music", "memory"],
  },
  {
    id: "sunrise-promise",
    title: "Sunrise promise",
    description: "Write about a promise you made to yourself during a sunrise (real or imagined).",
    vibe: "soft",
    gradient: "from-yellow-500/20 via-orange-400/10 to-pink-500/10",
    tags: ["self-love", "ritual"],
  },
];

