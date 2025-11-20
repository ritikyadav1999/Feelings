"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useState, useMemo } from "react";
import HeartParticles from "@/components/HeartParticles";
import Footer from "@/components/Footer";

// ===========================
// THEME META WITH PREVIEW COLORS
// ===========================
type ThemeMeta = {
  id: string;
  label: string;
  icon: string;
  description: string;
  category: string;
  tags: string[];
  preview: {
    bg: string;
    bg2: string;
    card: string;
    accent: string;
  };
};

const THEMES: ThemeMeta[] = [
  // ROMANTIC
  {
    id: "romantic",
    label: "Romantic",
    icon: "💖",
    description: "Soft pinks, gentle glow, perfect for love stories.",
    category: "Romantic",
    tags: ["soft", "pink", "love", "gentle"],
    preview: {
      bg: "#fff1f4",
      bg2: "#ffe4eb",
      card: "#ffe6ea",
      accent: "#e11d48",
    },
  },
  {
    id: "blush",
    label: "Blush",
    icon: "🌸",
    description: "Pastel blush tones with a dreamy feel.",
    category: "Romantic",
    tags: ["pastel", "blush", "dreamy", "soft"],
    preview: {
      bg: "#fff5f8",
      bg2: "#ffe8ef",
      card: "#ffdce8",
      accent: "#ff4f79",
    },
  },
  {
    id: "sakura",
    label: "Sakura",
    icon: "🌺",
    description: "Cherry blossom vibes, soft and airy.",
    category: "Romantic",
    tags: ["cherry", "blossom", "airy", "spring"],
    preview: {
      bg: "#fff7fb",
      bg2: "#ffeaf5",
      card: "#ffd8ea",
      accent: "#ff3f7d",
    },
  },
  {
    id: "candy",
    label: "Candy",
    icon: "🍬",
    description: "Playful, sweet gradients with bright accents.",
    category: "Romantic",
    tags: ["playful", "sweet", "bright", "fun"],
    preview: {
      bg: "#fff6fd",
      bg2: "#ffe6fa",
      card: "#ffd4f7",
      accent: "#ff2aae",
    },
  },
  {
    id: "rosegold",
    label: "Rose Gold",
    icon: "🌹",
    description: "Metallic pink mixed with soft warm gold.",
    category: "Romantic",
    tags: ["metallic", "gold", "luxury", "warm"],
    preview: {
      bg: "#fff8f6",
      bg2: "#ffeae5",
      card: "#ffd7ce",
      accent: "#e55c72",
    },
  },
  {
    id: "lavender",
    label: "Lavender",
    icon: "💐",
    description: "Soft purple romance with elegant charm.",
    category: "Romantic",
    tags: ["purple", "elegant", "soft", "charm"],
    preview: {
      bg: "#faf5ff",
      bg2: "#f3e8ff",
      card: "#f5ebff",
      accent: "#9333ea",
    },
  },
  {
    id: "peach-blossom",
    label: "Peach Blossom",
    icon: "🌸",
    description: "Soft pink-peach spring blossoms.",
    category: "Romantic",
    tags: ["peach", "spring", "blossom", "soft"],
    preview: {
      bg: "#fff5f5",
      bg2: "#ffe5e5",
      card: "#fff0f0",
      accent: "#fb7185",
    },
  },
  {
    id: "rose-quartz",
    label: "Rose Quartz",
    icon: "💎",
    description: "Soft pink crystal elegance.",
    category: "Romantic",
    tags: ["crystal", "elegant", "pink", "premium"],
    preview: {
      bg: "#fff1f8",
      bg2: "#ffe5f2",
      card: "#fff9fc",
      accent: "#ec4899",
    },
  },

  // DARK THEMES
  {
    id: "midnight",
    label: "Midnight",
    icon: "🌌",
    description: "Deep navy with neon accents. Late-night reading vibes.",
    category: "Dark",
    tags: ["dark", "navy", "neon", "night"],
    preview: {
      bg: "#0a0f1c",
      bg2: "#101726",
      card: "#141c2f",
      accent: "#ff2d55",
    },
  },
  {
    id: "obsidian",
    label: "Obsidian",
    icon: "🖤",
    description: "Ultra-dark, clean, minimal, perfect focus.",
    category: "Dark",
    tags: ["ultra-dark", "minimal", "clean", "focus"],
    preview: {
      bg: "#050505",
      bg2: "#111111",
      card: "#1b1b1b",
      accent: "#ffffff",
    },
  },
  {
    id: "eclipse",
    label: "Eclipse",
    icon: "🌑",
    description: "Dark theme with soft cinematic highlights.",
    category: "Dark",
    tags: ["dark", "cinematic", "soft", "dramatic"],
    preview: {
      bg: "#0d0d11",
      bg2: "#16161d",
      card: "#1f1f28",
      accent: "#ff4d5a",
    },
  },
  {
    id: "charcoal",
    label: "Charcoal",
    icon: "⚫",
    description: "Deep dark gray minimalism.",
    category: "Dark",
    tags: ["gray", "minimal", "dark", "sleek"],
    preview: {
      bg: "#1a1a1a",
      bg2: "#2d2d2d",
      card: "#252525",
      accent: "#a3a3a3",
    },
  },
  {
    id: "neon",
    label: "Neon",
    icon: "🌟",
    description: "Neon pop on dark stage.",
    category: "Dark",
    tags: ["neon", "vibrant", "electric", "bold"],
    preview: {
      bg: "#09090f",
      bg2: "#111120",
      card: "#1a1a2f",
      accent: "#39ff14",
    },
  },
  {
    id: "twilight",
    label: "Twilight",
    icon: "🌆",
    description: "Deep blue-purple evening sky.",
    category: "Dark",
    tags: ["blue", "purple", "evening", "deep"],
    preview: {
      bg: "#1e1b4b",
      bg2: "#312e81",
      card: "#1e293b",
      accent: "#818cf8",
    },
  },
  {
    id: "lavender-night",
    label: "Lavender Night",
    icon: "🌙",
    description: "Dark purple elegance for evening.",
    category: "Dark",
    tags: ["purple", "dark", "elegant", "evening"],
    preview: {
      bg: "#2d1b4e",
      bg2: "#43385a",
      card: "#35204a",
      accent: "#c4b5fd",
    },
  },
  {
    id: "mocha",
    label: "Mocha",
    icon: "☕",
    description: "Rich coffee browns, cozy and warm.",
    category: "Dark",
    tags: ["brown", "cozy", "warm", "rich"],
    preview: {
      bg: "#3e2723",
      bg2: "#5d4037",
      card: "#4e342e",
      accent: "#8d6e63",
    },
  },
  {
    id: "slate",
    label: "Slate",
    icon: "🪨",
    description: "Cool gray elegance and sophistication.",
    category: "Dark",
    tags: ["gray", "cool", "elegant", "sophisticated"],
    preview: {
      bg: "#1e293b",
      bg2: "#334155",
      card: "#0f172a",
      accent: "#64748b",
    },
  },
  {
    id: "jade",
    label: "Jade",
    icon: "🪷",
    description: "Deep green sophistication and luxury.",
    category: "Dark",
    tags: ["green", "deep", "luxury", "sophisticated"],
    preview: {
      bg: "#0d3b2e",
      bg2: "#1a5d47",
      card: "#144238",
      accent: "#34d399",
    },
  },
  {
    id: "berry",
    label: "Berry",
    icon: "🫐",
    description: "Deep berry red richness.",
    category: "Dark",
    tags: ["berry", "red", "rich", "deep"],
    preview: {
      bg: "#3d0f1f",
      bg2: "#5a1a2f",
      card: "#4a1426",
      accent: "#ec4899",
    },
  },
  {
    id: "twilight-blue",
    label: "Twilight Blue",
    icon: "🌃",
    description: "Deep calming blue evening sky.",
    category: "Dark",
    tags: ["blue", "calming", "evening", "deep"],
    preview: {
      bg: "#1e3a8a",
      bg2: "#1e40af",
      card: "#1e293b",
      accent: "#60a5fa",
    },
  },
  {
    id: "royal-purple",
    label: "Royal Purple",
    icon: "👑",
    description: "Regal deep purple majesty.",
    category: "Dark",
    tags: ["purple", "regal", "majestic", "royal"],
    preview: {
      bg: "#2e1b4d",
      bg2: "#4c2a6d",
      card: "#3a2352",
      accent: "#a78bfa",
    },
  },

  // NATURE
  {
    id: "forest",
    label: "Forest",
    icon: "🌳",
    description: "Cool greens, earthy peace and balance.",
    category: "Nature",
    tags: ["green", "earthy", "peace", "natural"],
    preview: {
      bg: "#f3fff7",
      bg2: "#e2ffe9",
      card: "#ccffdb",
      accent: "#2f9e44",
    },
  },
  {
    id: "serenity",
    label: "Serenity",
    icon: "💎",
    description: "Cooling blues, perfect for calm browsing.",
    category: "Nature",
    tags: ["blue", "calm", "cool", "peaceful"],
    preview: {
      bg: "#f1faff",
      bg2: "#e0f5ff",
      card: "#ccecff",
      accent: "#0096ff",
    },
  },
  {
    id: "arctic",
    label: "Arctic",
    icon: "❄️",
    description: "Crisp whites and icy blue edges.",
    category: "Nature",
    tags: ["white", "icy", "crisp", "cool"],
    preview: {
      bg: "#f7fbff",
      bg2: "#eaf3ff",
      card: "#dbeaff",
      accent: "#339dff",
    },
  },
  {
    id: "mint",
    label: "Mint",
    icon: "🌿",
    description: "Fresh and cool, like morning dew.",
    category: "Nature",
    tags: ["fresh", "cool", "mint", "refreshing"],
    preview: {
      bg: "#f0fdf9",
      bg2: "#ccfbf1",
      card: "#e6fffa",
      accent: "#14b8a6",
    },
  },
  {
    id: "sage",
    label: "Sage",
    icon: "🍃",
    description: "Earthy green tranquility and peace.",
    category: "Nature",
    tags: ["sage", "green", "tranquil", "peaceful"],
    preview: {
      bg: "#f6f7f6",
      bg2: "#e8ebe8",
      card: "#f1f4f1",
      accent: "#84cc16",
    },
  },
  {
    id: "emerald",
    label: "Emerald",
    icon: "💚",
    description: "Vibrant green energy and life.",
    category: "Nature",
    tags: ["green", "vibrant", "energy", "lively"],
    preview: {
      bg: "#ecfdf5",
      bg2: "#d1fae5",
      card: "#f0fdf4",
      accent: "#10b981",
    },
  },
  {
    id: "ocean",
    label: "Ocean",
    icon: "🌊",
    description: "Blue–teal gradient for cool readers.",
    category: "Nature",
    tags: ["blue", "teal", "ocean", "cool"],
    preview: {
      bg: "#eefaff",
      bg2: "#d7f3ff",
      card: "#bce8ff",
      accent: "#009dc4",
    },
  },
  {
    id: "teal-dream",
    label: "Teal Dream",
    icon: "🌊",
    description: "Cool teal tranquility.",
    category: "Nature",
    tags: ["teal", "cool", "tranquil", "dreamy"],
    preview: {
      bg: "#f0fdfa",
      bg2: "#ccfbf1",
      card: "#e6fffa",
      accent: "#2dd4bf",
    },
  },
  {
    id: "sky-blue",
    label: "Sky Blue",
    icon: "☁️",
    description: "Light airy blue like summer sky.",
    category: "Nature",
    tags: ["blue", "airy", "light", "summer"],
    preview: {
      bg: "#eff6ff",
      bg2: "#dbeafe",
      card: "#f0f9ff",
      accent: "#3b82f6",
    },
  },

  // SUNSET & WARM
  {
    id: "sunset",
    label: "Sunset",
    icon: "🌅",
    description: "Warm orange–pink transitions.",
    category: "Warm",
    tags: ["orange", "pink", "warm", "sunset"],
    preview: {
      bg: "#fff3e3",
      bg2: "#ffe8d0",
      card: "#ffd6b3",
      accent: "#ff7043",
    },
  },
  {
    id: "honey",
    label: "Honey",
    icon: "🍯",
    description: "Golden warm theme with soft highlights.",
    category: "Warm",
    tags: ["golden", "warm", "honey", "soft"],
    preview: {
      bg: "#fff9e8",
      bg2: "#ffefc1",
      card: "#ffe7a6",
      accent: "#ffb300",
    },
  },
  {
    id: "amber",
    label: "Amber",
    icon: "🟠",
    description: "Deep orange glow and contrast.",
    category: "Warm",
    tags: ["orange", "deep", "glow", "warm"],
    preview: {
      bg: "#fff3e9",
      bg2: "#ffe0cc",
      card: "#ffca9b",
      accent: "#ff6f00",
    },
  },
  {
    id: "sunrise",
    label: "Sunrise",
    icon: "🌄",
    description: "Warm morning glow with soft oranges.",
    category: "Warm",
    tags: ["morning", "orange", "glow", "warm"],
    preview: {
      bg: "#fff9f0",
      bg2: "#ffe8d6",
      card: "#fff4e6",
      accent: "#ff8c42",
    },
  },
  {
    id: "sunset-gold",
    label: "Sunset Gold",
    icon: "🌇",
    description: "Warm golden hour perfection.",
    category: "Warm",
    tags: ["gold", "warm", "golden", "perfection"],
    preview: {
      bg: "#fffef5",
      bg2: "#fff9e6",
      card: "#fffce6",
      accent: "#fbbf24",
    },
  },
  {
    id: "coral",
    label: "Coral",
    icon: "🪸",
    description: "Warm pink-orange tropical vibes.",
    category: "Warm",
    tags: ["coral", "tropical", "warm", "vibrant"],
    preview: {
      bg: "#fff5f3",
      bg2: "#ffe0da",
      card: "#ffebe6",
      accent: "#ff6b6b",
    },
  },
  {
    id: "peachy",
    label: "Peachy",
    icon: "🍑",
    description: "Soft peach warmth and comfort.",
    category: "Warm",
    tags: ["peach", "soft", "warm", "comfort"],
    preview: {
      bg: "#fff8f3",
      bg2: "#ffe9d9",
      card: "#fff1e6",
      accent: "#ff8a65",
    },
  },

  // FANTASY
  {
    id: "cosmic",
    label: "Cosmic",
    icon: "🔮",
    description: "Purple and deep blue nebula energy.",
    category: "Fantasy",
    tags: ["purple", "cosmic", "nebula", "mystical"],
    preview: {
      bg: "#130e28",
      bg2: "#1b1538",
      card: "#271d52",
      accent: "#a855f7",
    },
  },
  {
    id: "amethyst",
    label: "Amethyst",
    icon: "💜",
    description: "Violet glow with mystical vibes.",
    category: "Fantasy",
    tags: ["violet", "mystical", "glow", "magical"],
    preview: {
      bg: "#f7f1ff",
      bg2: "#eadcff",
      card: "#d4baff",
      accent: "#8b5cf6",
    },
  },
  {
    id: "aurora",
    label: "Aurora",
    icon: "🌈",
    description: "Inspired by northern lights sky.",
    category: "Fantasy",
    tags: ["aurora", "northern", "lights", "colorful"],
    preview: {
      bg: "#e8faff",
      bg2: "#d0f1ff",
      card: "#b6e5ff",
      accent: "#00ccff",
    },
  },

  // LUXURY
  {
    id: "velvet",
    label: "Velvet",
    icon: "🍷",
    description: "Deep red luxury dramatic theme.",
    category: "Luxury",
    tags: ["red", "luxury", "dramatic", "rich"],
    preview: {
      bg: "#fff0f2",
      bg2: "#ffd9df",
      card: "#ffc5cf",
      accent: "#b61f3a",
    },
  },
  {
    id: "platinum",
    label: "Platinum",
    icon: "💎",
    description: "Silver-white with luxury highlights.",
    category: "Luxury",
    tags: ["silver", "luxury", "premium", "elegant"],
    preview: {
      bg: "#f7f7f7",
      bg2: "#e6e6e6",
      card: "#dcdcdc",
      accent: "#a1a1a1",
    },
  },
  {
    id: "frostbite",
    label: "Frostbite",
    icon: "🧊",
    description: "Icy theme with frosty glow.",
    category: "Luxury",
    tags: ["icy", "frosty", "cool", "crisp"],
    preview: {
      bg: "#effaff",
      bg2: "#d9f2ff",
      card: "#c0e8ff",
      accent: "#4fc3ff",
    },
  },
];

const CATEGORIES = [
  { id: "all", label: "All Themes", icon: "🌐", count: THEMES.length },
  { id: "Romantic", label: "Romantic", icon: "💖", count: THEMES.filter(t => t.category === "Romantic").length },
  { id: "Dark", label: "Dark", icon: "🌙", count: THEMES.filter(t => t.category === "Dark").length },
  { id: "Nature", label: "Nature", icon: "🌿", count: THEMES.filter(t => t.category === "Nature").length },
  { id: "Warm", label: "Warm", icon: "🌅", count: THEMES.filter(t => t.category === "Warm").length },
  { id: "Fantasy", label: "Fantasy", icon: "🔮", count: THEMES.filter(t => t.category === "Fantasy").length },
  { id: "Luxury", label: "Luxury", icon: "💎", count: THEMES.filter(t => t.category === "Luxury").length },
];

// ===========================
// SWATCH COMPONENT
// ===========================
function Swatch({ color }: { color: string }) {
  return (
    <div
      className="w-6 h-6 rounded-full border-2 border-white/20 shadow-sm"
      style={{ background: color }}
    />
  );
}

// ===========================
// MAIN PAGE
// ===========================
export default function ThemeDashboardPage() {
  const { theme, setTheme } = useTheme();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [favorites, setFavorites] = useState<string[]>(() => {
    if (typeof window !== "undefined") {
      const saved = localStorage.getItem("favoriteThemes");
      return saved ? JSON.parse(saved) : [];
    }
    return [];
  });
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");

  // Filter and search themes
  const filteredThemes = useMemo(() => {
    let filtered = [...THEMES];

    // Category filter
    if (selectedCategory !== "all") {
      filtered = filtered.filter(t => t.category === selectedCategory);
    }

    // Search filter
    if (searchQuery.trim()) {
      const query = searchQuery.toLowerCase();
      filtered = filtered.filter(t =>
        t.label.toLowerCase().includes(query) ||
        t.description.toLowerCase().includes(query) ||
        t.tags.some(tag => tag.toLowerCase().includes(query))
      );
    }

    return filtered;
  }, [searchQuery, selectedCategory]);

  // Toggle favorite
  const toggleFavorite = (themeId: string, e: React.MouseEvent) => {
    e.stopPropagation();
    const updated = favorites.includes(themeId)
      ? favorites.filter(id => id !== themeId)
      : [...favorites, themeId];
    setFavorites(updated);
    localStorage.setItem("favoriteThemes", JSON.stringify(updated));
  };

  // Get favorite themes
  const favoriteThemes = THEMES.filter(t => favorites.includes(t.id));

  // Random theme
  const applyRandomTheme = () => {
    const randomTheme = THEMES[Math.floor(Math.random() * THEMES.length)];
    setTheme(randomTheme.id as any);
  };

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
      {/* HERO SECTION */}
      <section className="relative h-[60vh] w-full flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <HeartParticles />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          className="absolute top-0 left-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
          style={{ background: "var(--gradient-hero)" }}
        />

        <div className="relative z-20 max-w-4xl">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-5xl md:text-7xl font-black mb-4"
          >
            <span className="bg-[var(--accent)] bg-clip-text text-transparent">
              Theme Studio
            </span>
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="text-xl text-[var(--text-light)] mb-8"
          >
            Personalize your Feelings experience with {THEMES.length} premium handcrafted themes
          </motion.p>

          {/* Current Theme Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[var(--accent)]/10 border border-[var(--accent)]/20"
          >
            <span className="text-sm font-semibold text-[var(--accent)]">
              Current: {THEMES.find(t => t.id === theme)?.icon} {THEMES.find(t => t.id === theme)?.label}
            </span>
          </motion.div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-6 pb-20">
        {/* SEARCH AND FILTERS */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-8 space-y-6"
        >
          {/* Search Bar */}
          <div className="relative">
            <div className="absolute left-4 top-1/2 -translate-y-1/2 text-[var(--text-light)]">
              <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search themes by name, description, or tags..."
              className="w-full pl-12 pr-4 py-4 rounded-2xl bg-[var(--card)] border-2 border-white/20 focus:border-[var(--accent)] focus:ring-2 focus:ring-[var(--accent)]/20 outline-none transition-all text-[var(--text)] placeholder:text-[var(--text-light)]"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Category Filters */}
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="flex flex-wrap gap-2">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                    selectedCategory === cat.id
                      ? "bg-[var(--accent)] text-white shadow-lg"
                      : "bg-[var(--card)] text-[var(--text-light)] hover:bg-[var(--card)]/80 border border-white/20"
                  }`}
                >
                  <span>{cat.icon}</span>
                  <span>{cat.label}</span>
                  <span className="text-xs opacity-70">({cat.count})</span>
                </button>
              ))}
            </div>

            {/* View Mode & Quick Actions */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setViewMode(viewMode === "grid" ? "list" : "grid")}
                className="px-4 py-2 rounded-full bg-[var(--card)] border border-white/20 text-[var(--text-light)] hover:bg-[var(--card)]/80 transition-all"
              >
                {viewMode === "grid" ? "☰ List" : "⊞ Grid"}
              </button>
              <button
                onClick={applyRandomTheme}
                className="px-4 py-2 rounded-full bg-gradient-to-r from-[var(--accent)]/20 to-pink-500/20 border border-[var(--accent)]/30 text-[var(--accent)] font-medium hover:from-[var(--accent)]/30 hover:to-pink-500/30 transition-all"
              >
                🎲 Random
              </button>
            </div>
          </div>
        </motion.div>

        {/* FAVORITES SECTION */}
        {favoriteThemes.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="mb-12"
          >
            <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
              <span>⭐</span>
              <span>Your Favorites</span>
            </h2>
            <div className={`grid gap-4 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
              {favoriteThemes.map((t) => (
                <ThemeCard
                  key={t.id}
                  theme={t}
                  isActive={theme === t.id}
                  isFavorite={favorites.includes(t.id)}
                  onSelect={() => setTheme(t.id as any)}
                  onToggleFavorite={toggleFavorite}
                  viewMode={viewMode}
                />
              ))}
            </div>
          </motion.div>
        )}

        {/* THEMES GRID */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
        >
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold">
              {selectedCategory === "all" ? "All Themes" : CATEGORIES.find(c => c.id === selectedCategory)?.label}
            </h2>
            <span className="text-sm text-[var(--text-light)]">
              {filteredThemes.length} theme{filteredThemes.length !== 1 ? "s" : ""}
            </span>
          </div>

          {filteredThemes.length === 0 ? (
            <div className="text-center py-20">
              <div className="text-6xl mb-4">🔍</div>
              <h3 className="text-xl font-semibold mb-2">No themes found</h3>
              <p className="text-[var(--text-light)]">Try adjusting your search or filters</p>
            </div>
          ) : (
            <div className={`grid gap-6 ${viewMode === "grid" ? "grid-cols-1 sm:grid-cols-2 lg:grid-cols-3" : "grid-cols-1"}`}>
              <AnimatePresence mode="popLayout">
                {filteredThemes.map((t, idx) => (
                  <ThemeCard
                    key={t.id}
                    theme={t}
                    isActive={theme === t.id}
                    isFavorite={favorites.includes(t.id)}
                    onSelect={() => setTheme(t.id as any)}
                    onToggleFavorite={toggleFavorite}
                    viewMode={viewMode}
                    index={idx}
                  />
                ))}
              </AnimatePresence>
            </div>
          )}
        </motion.div>
      </div>

      <Footer />
    </div>
  );
}

// ===========================
// THEME CARD COMPONENT
// ===========================
function ThemeCard({
  theme: t,
  isActive,
  isFavorite,
  onSelect,
  onToggleFavorite,
  viewMode,
  index = 0,
}: {
  theme: ThemeMeta;
  isActive: boolean;
  isFavorite: boolean;
  onSelect: () => void;
  onToggleFavorite: (id: string, e: React.MouseEvent) => void;
  viewMode: "grid" | "list";
  index?: number;
}) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.3, delay: index * 0.02 }}
      whileHover={{ y: -8, scale: 1.02 }}
      onHoverStart={() => setIsHovered(true)}
      onHoverEnd={() => setIsHovered(false)}
      onClick={onSelect}
      className={`relative rounded-3xl p-6 border-2 transition-all cursor-pointer overflow-hidden group ${
        isActive
          ? "border-[var(--accent)] shadow-2xl shadow-[var(--accent)]/20 scale-[1.02]"
          : "border-white/20 hover:border-[var(--accent)]/50 shadow-lg hover:shadow-xl"
      } ${viewMode === "list" ? "flex items-center gap-6" : ""}`}
      style={{
        background: isHovered || isActive
          ? `linear-gradient(135deg, ${t.preview.bg}, ${t.preview.bg2})`
          : "var(--card)",
      }}
    >
      {/* Background Preview */}
      <div
        className={`absolute inset-0 opacity-20 pointer-events-none transition-opacity ${
          isHovered || isActive ? "opacity-30" : ""
        }`}
        style={{
          background: `linear-gradient(135deg, ${t.preview.bg}, ${t.preview.bg2})`,
        }}
      />

      <div className="relative z-10 flex-1">
        {/* Header */}
        <div className={`flex items-center justify-between mb-4 ${viewMode === "list" ? "mb-0" : ""}`}>
          <div className={`flex items-center gap-3 ${viewMode === "list" ? "flex-1" : ""}`}>
            <span className="text-3xl">{t.icon}</span>
            <div>
              <div className="font-bold text-lg text-[var(--text)]">{t.label}</div>
              <div className="text-xs text-[var(--text-light)] opacity-70">{t.category}</div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Favorite Button */}
            <button
              onClick={(e) => onToggleFavorite(t.id, e)}
              className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                isFavorite
                  ? "bg-yellow-500/20 text-yellow-500"
                  : "bg-white/10 text-[var(--text-light)] hover:bg-yellow-500/20 hover:text-yellow-500"
              }`}
            >
              {isFavorite ? "⭐" : "☆"}
            </button>

            {/* Active Badge */}
            {isActive && (
              <motion.span
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--accent)] text-white"
              >
                Active
              </motion.span>
            )}
          </div>
        </div>

        {/* Content */}
        <div className={viewMode === "list" ? "flex items-center gap-6 flex-1" : ""}>
          {/* Swatches */}
          <div className={`flex gap-2 mb-3 ${viewMode === "list" ? "mb-0" : ""}`}>
            <Swatch color={t.preview.bg} />
            <Swatch color={t.preview.bg2} />
            <Swatch color={t.preview.card} />
            <Swatch color={t.preview.accent} />
          </div>

          {/* Description */}
          <p className={`text-sm text-[var(--text-light)] leading-relaxed ${viewMode === "list" ? "flex-1" : ""}`}>
            {t.description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-1.5 mt-3">
            {t.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="px-2 py-0.5 rounded-full text-xs bg-white/10 text-[var(--text-light)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Apply Button on Hover */}
      {isHovered && !isActive && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="absolute bottom-4 right-4"
        >
          <button
            onClick={(e) => {
              e.stopPropagation();
              onSelect();
            }}
            className="px-4 py-2 rounded-full bg-[var(--accent)] text-white font-semibold text-sm shadow-lg hover:shadow-xl transition-all"
          >
            Apply →
          </button>
        </motion.div>
      )}
    </motion.div>
  );
}
