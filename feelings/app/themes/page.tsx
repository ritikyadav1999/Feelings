"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/components/theme/ThemeProvider";

// ===========================
// 1) THEME META WITH PREVIEW COLORS
// ===========================
type ThemeMeta = {
  id: string;
  label: string;
  icon: string;
  description: string;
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
    preview: {
      bg: "#fff7fb",
      bg2: "#ffeaf5",
      card: "#ffd8ea",
      accent: "#ff3f7d",
    },
  },

  // CANDY FAMILY
  {
    id: "candy",
    label: "Candy",
    icon: "🍬",
    description: "Playful, sweet gradients with bright accents.",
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
    preview: {
      bg: "#fff8f6",
      bg2: "#ffeae5",
      card: "#ffd7ce",
      accent: "#e55c72",
    },
  },

  // DARK THEMES
  {
    id: "midnight",
    label: "Midnight",
    icon: "🌌",
    description: "Deep navy with neon accents. Late-night reading vibes.",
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
    preview: {
      bg: "#0d0d11",
      bg2: "#16161d",
      card: "#1f1f28",
      accent: "#ff4d5a",
    },
  },

  // FANTASY THEMES
  {
    id: "cosmic",
    label: "Cosmic",
    icon: "🔮",
    description: "Purple and deep blue nebula energy.",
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
    preview: {
      bg: "#e8faff",
      bg2: "#d0f1ff",
      card: "#b6e5ff",
      accent: "#00ccff",
    },
  },

  // NATURE
  {
    id: "forest",
    label: "Forest",
    icon: "🌳",
    description: "Cool greens, earthy peace and balance.",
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
    preview: {
      bg: "#f7fbff",
      bg2: "#eaf3ff",
      card: "#dbeaff",
      accent: "#339dff",
    },
  },

  // SUNSET FAMILY
  {
    id: "sunset",
    label: "Sunset",
    icon: "🌅",
    description: "Warm orange–pink transitions.",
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
    preview: {
      bg: "#fff3e9",
      bg2: "#ffe0cc",
      card: "#ffca9b",
      accent: "#ff6f00",
    },
  },

  // LUXURY THEMES
  {
    id: "velvet",
    label: "Velvet",
    icon: "🍷",
    description: "Deep red luxury dramatic theme.",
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
    preview: {
      bg: "#effaff",
      bg2: "#d9f2ff",
      card: "#c0e8ff",
      accent: "#4fc3ff",
    },
  },
  {
    id: "ocean",
    label: "Ocean",
    icon: "🌊",
    description: "Blue–teal gradient for cool readers.",
    preview: {
      bg: "#eefaff",
      bg2: "#d7f3ff",
      card: "#bce8ff",
      accent: "#009dc4",
    },
  },
  {
    id: "neon",
    label: "Neon",
    icon: "🌟",
    description: "Neon pop on dark stage.",
    preview: {
      bg: "#09090f",
      bg2: "#111120",
      card: "#1a1a2f",
      accent: "#39ff14",
    },
  },

  // NEW PREMIUM THEMES
  {
    id: "sunrise",
    label: "Sunrise",
    icon: "🌄",
    description: "Warm morning glow with soft oranges.",
    preview: {
      bg: "#fff9f0",
      bg2: "#ffe8d6",
      card: "#fff4e6",
      accent: "#ff8c42",
    },
  },
  {
    id: "lavender",
    label: "Lavender",
    icon: "💐",
    description: "Soft purple romance with elegant charm.",
    preview: {
      bg: "#faf5ff",
      bg2: "#f3e8ff",
      card: "#f5ebff",
      accent: "#9333ea",
    },
  },
  {
    id: "mint",
    label: "Mint",
    icon: "🌿",
    description: "Fresh and cool, like morning dew.",
    preview: {
      bg: "#f0fdf9",
      bg2: "#ccfbf1",
      card: "#e6fffa",
      accent: "#14b8a6",
    },
  },
  {
    id: "twilight",
    label: "Twilight",
    icon: "🌆",
    description: "Deep blue-purple evening sky.",
    preview: {
      bg: "#1e1b4b",
      bg2: "#312e81",
      card: "#1e293b",
      accent: "#818cf8",
    },
  },
  {
    id: "sage",
    label: "Sage",
    icon: "🍃",
    description: "Earthy green tranquility and peace.",
    preview: {
      bg: "#f6f7f6",
      bg2: "#e8ebe8",
      card: "#f1f4f1",
      accent: "#84cc16",
    },
  },
  {
    id: "coral",
    label: "Coral",
    icon: "🪸",
    description: "Warm pink-orange tropical vibes.",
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
    preview: {
      bg: "#fff8f3",
      bg2: "#ffe9d9",
      card: "#fff1e6",
      accent: "#ff8a65",
    },
  },
  {
    id: "mocha",
    label: "Mocha",
    icon: "☕",
    description: "Rich coffee browns, cozy and warm.",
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
    preview: {
      bg: "#1e293b",
      bg2: "#334155",
      card: "#0f172a",
      accent: "#64748b",
    },
  },
  {
    id: "emerald",
    label: "Emerald",
    icon: "💚",
    description: "Vibrant green energy and life.",
    preview: {
      bg: "#ecfdf5",
      bg2: "#d1fae5",
      card: "#f0fdf4",
      accent: "#10b981",
    },
  },
  {
    id: "jade",
    label: "Jade",
    icon: "🪷",
    description: "Deep green sophistication and luxury.",
    preview: {
      bg: "#0d3b2e",
      bg2: "#1a5d47",
      card: "#144238",
      accent: "#34d399",
    },
  },
  {
    id: "twilight-blue",
    label: "Twilight Blue",
    icon: "🌃",
    description: "Deep calming blue evening sky.",
    preview: {
      bg: "#1e3a8a",
      bg2: "#1e40af",
      card: "#1e293b",
      accent: "#60a5fa",
    },
  },
  {
    id: "peach-blossom",
    label: "Peach Blossom",
    icon: "🌸",
    description: "Soft pink-peach spring blossoms.",
    preview: {
      bg: "#fff5f5",
      bg2: "#ffe5e5",
      card: "#fff0f0",
      accent: "#fb7185",
    },
  },
  {
    id: "royal-purple",
    label: "Royal Purple",
    icon: "👑",
    description: "Regal deep purple majesty.",
    preview: {
      bg: "#2e1b4d",
      bg2: "#4c2a6d",
      card: "#3a2352",
      accent: "#a78bfa",
    },
  },
  {
    id: "sunset-gold",
    label: "Sunset Gold",
    icon: "🌇",
    description: "Warm golden hour perfection.",
    preview: {
      bg: "#fffef5",
      bg2: "#fff9e6",
      card: "#fffce6",
      accent: "#fbbf24",
    },
  },
  {
    id: "charcoal",
    label: "Charcoal",
    icon: "⚫",
    description: "Deep dark gray minimalism.",
    preview: {
      bg: "#1a1a1a",
      bg2: "#2d2d2d",
      card: "#252525",
      accent: "#a3a3a3",
    },
  },
  {
    id: "rose-quartz",
    label: "Rose Quartz",
    icon: "💎",
    description: "Soft pink crystal elegance.",
    preview: {
      bg: "#fff1f8",
      bg2: "#ffe5f2",
      card: "#fff9fc",
      accent: "#ec4899",
    },
  },
  {
    id: "teal-dream",
    label: "Teal Dream",
    icon: "🌊",
    description: "Cool teal tranquility.",
    preview: {
      bg: "#f0fdfa",
      bg2: "#ccfbf1",
      card: "#e6fffa",
      accent: "#2dd4bf",
    },
  },
  {
    id: "berry",
    label: "Berry",
    icon: "🫐",
    description: "Deep berry red richness.",
    preview: {
      bg: "#3d0f1f",
      bg2: "#5a1a2f",
      card: "#4a1426",
      accent: "#ec4899",
    },
  },
  {
    id: "sky-blue",
    label: "Sky Blue",
    icon: "☁️",
    description: "Light airy blue like summer sky.",
    preview: {
      bg: "#eff6ff",
      bg2: "#dbeafe",
      card: "#f0f9ff",
      accent: "#3b82f6",
    },
  },
  {
    id: "lavender-night",
    label: "Lavender Night",
    icon: "🌙",
    description: "Dark purple elegance for evening.",
    preview: {
      bg: "#2d1b4e",
      bg2: "#43385a",
      card: "#35204a",
      accent: "#c4b5fd",
    },
  },
];

// ===========================
// SWATCH COMPONENT
// ===========================
function Swatch({ color }: { color: string }) {
  return (
    <div
      className="w-6 h-6 rounded-full border shadow-sm"
      style={{ background: color }}
    />
  );
}

// ===========================
// MAIN PAGE
// ===========================
export default function ThemeDashboardPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-[80vh] py-12">
      <div className="max-w-6xl mx-auto px-4 space-y-10">

        {/* HEADER */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold bg-[var(--accent)] bg-clip-text text-transparent">
            Theme Studio
          </h1>

          <p className="text-[var(--text-light)] max-w-2xl mx-auto">
            Personalize your Feelings experience with premium handcrafted themes.
          </p>

          <p className="text-sm opacity-70">
            Current theme:{" "}
            <span className="font-semibold">{theme}</span>
          </p>
        </div>

        {/* THEMES GRID */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {THEMES.map((t) => {
            const isActive = theme === t.id;

            return (
              <motion.button
                key={t.id}
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => setTheme(t.id as any)}
                className={`rounded-2xl p-5 text-left border transition-all relative overflow-hidden
                  ${isActive
                    ? "border-[var(--accent)] shadow-lg scale-[1.01]"
                    : "border-transparent shadow-sm hover:border-[var(--accent)]/50"}
                `}
              >
                {/* Soft background preview */}
                <div
                  className="absolute inset-0 opacity-60 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${t.preview.bg}, ${t.preview.bg2})`,
                  }}
                />

                <div className="relative space-y-3">
                  {/* TITLE */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{t.icon}</span>
                      <div>
                        <div className="font-semibold text-[var(--text)]">
                          {t.label}
                        </div>
                        <div className="text-xs opacity-70 text-[var(--text-light)]">
                          {t.id}
                        </div>
                      </div>
                    </div>

                    {isActive && (
                      <motion.span
                        initial={{ scale: 0.8, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="px-2 py-1 rounded-full text-[10px] bg-[var(--accent)] text-white"
                      >
                        Active
                      </motion.span>
                    )}
                  </div>

                  {/* SWATCH ROW */}
                  <div className="flex gap-2">
                    <Swatch color={t.preview.bg} />
                    <Swatch color={t.preview.bg2} />
                    <Swatch color={t.preview.card} />
                    <Swatch color={t.preview.accent} />
                  </div>

                  <p className="text-xs text-[var(--text-light)] leading-snug">
                    {t.description}
                  </p>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
