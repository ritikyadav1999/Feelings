"use client";

import { motion } from "framer-motion";
import { useTheme } from "@/components/theme/ThemeProvider";

type ThemeMeta = {
  id: string;
  label: string;
  icon: string;
  description: string;
};

const THEMES: ThemeMeta[] = [
  // Soft Romantic Themes
  { id: "romantic", label: "Romantic", icon: "💖", description: "Soft pinks, gentle glow, perfect for love stories." },
  { id: "blush", label: "Blush", icon: "🌸", description: "Pastel blush tones with a dreamy feel." },
  { id: "sakura", label: "Sakura", icon: "🌺", description: "Cherry blossom vibes, soft and airy." },
  { id: "candy", label: "Candy", icon: "🍬", description: "Playful, sweet gradients with bright accents." },
  { id: "rosegold", label: "Rose Gold", icon: "🌹", description: "Premium metallic pink & warm gold glow." },

  // Premium Dark Themes
  { id: "midnight", label: "Midnight", icon: "🌌", description: "Deep navy, neon accents, late-night reading." },
  { id: "obsidian", label: "Obsidian", icon: "🖤", description: "Ultra-dark, high contrast, minimal." },
  { id: "eclipse", label: "Eclipse", icon: "🌑", description: "Dark with soft highlights, cinematic." },
  { id: "ember", label: "Ember", icon: "🔥", description: "Warm reds & oranges, cozy and intense." },

  // Fantasy / Magical
  { id: "cosmic", label: "Cosmic", icon: "🔮", description: "Purple & blue nebula vibes." },
  { id: "amethyst", label: "Amethyst", icon: "💜", description: "Royal violet with soft glow." },
  { id: "aurora", label: "Aurora", icon: "🌈", description: "Northern lights inspired gradients." },

  // Nature / Calm
  { id: "forest", label: "Forest", icon: "🌳", description: "Greens & browns, grounded and calm." },
  { id: "serenity", label: "Serenity", icon: "💎", description: "Cool blues, spa-like calmness." },
  { id: "arctic", label: "Arctic", icon: "❄️", description: "Icy light theme with crisp edges." },

  // Warm / Sunset
  { id: "sunset", label: "Sunset", icon: "🌅", description: "Orange–pink skies and warm gradients." },
  { id: "honey", label: "Honey", icon: "🍯", description: "Golden amber, smooth and cozy." },
  { id: "amber", label: "Amber", icon: "🟠", description: "Deep orange highlights and warmth." },

  // Luxury / High-end
  { id: "velvet", label: "Velvet", icon: "🍷", description: "Deep reds, luxurious and dramatic." },
  { id: "platinum", label: "Platinum", icon: "💎", description: "Silver-white with subtle gradients." },
  { id: "frostbite", label: "Frostbite", icon: "🧊", description: "Bright icy blues, sharp and clean." },
  { id: "ocean", label: "Ocean", icon: "🌊", description: "Teals & blues, fresh and fluid." },
  { id: "neon", label: "Neon", icon: "🌟", description: "Dark base with bright neon edges." },
];

export default function ThemeDashboardPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-[80vh] py-12">
      <div className="max-w-5xl mx-auto px-4 space-y-8">
        {/* Header */}
        <div className="text-center space-y-3">
          <h1 className="text-4xl font-bold bg-[var(--accent)] bg-clip-text text-transparent">
            Theme Studio
          </h1>
          <p className="text-[var(--text-light)] max-w-2xl mx-auto">
            Choose how <span className="font-semibold">Feelings</span> looks and feels.
            Try romantic, dark, fantasy, and luxury themes — your choice is saved.
          </p>
          <p className="text-sm opacity-70">
            Current theme: <span className="font-semibold">{theme}</span>
          </p>
        </div>

        {/* Themes grid */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {THEMES.map((t) => {
            const isActive = theme === t.id;
            return (
              <motion.button
                key={t.id}
                onClick={() => setTheme(t.id as any)}
                whileHover={{ scale: 1.03, y: -3 }}
                whileTap={{ scale: 0.97 }}
                className={`rounded-2xl p-4 text-left border transition-all relative overflow-hidden
                  ${isActive ? "border-[var(--accent)] shadow-lg" : "border-transparent shadow-sm hover:border-[var(--accent)]/50"}`}
              >
                {/* Background preview strip */}
                <div
                  className="absolute inset-0 opacity-60"
                  style={{
                    background: "var(--gradient-card)",
                  }}
                />
                <div className="relative space-y-3">
                  {/* Icon + label */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-2xl">{t.icon}</span>
                      <div>
                        <div className="font-semibold text-[var(--text)]">
                          {t.label}
                        </div>
                        <div className="text-xs text-[var(--text-light)] opacity-80">
                          {t.id}
                        </div>
                      </div>
                    </div>

                    {/* Active chip */}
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

                  {/* Swatch row */}
                  <div className="flex gap-2">
                    <ThemeSwatch kind="bg" />
                    <ThemeSwatch kind="bg2" />
                    <ThemeSwatch kind="card" />
                    <ThemeSwatch kind="accent" />
                  </div>

                  {/* Description */}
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

function ThemeSwatch({ kind }: { kind: "bg" | "bg2" | "card" | "accent" }) {
  const varName =
    kind === "accent" ? "--accent" :
    kind === "card" ? "--card" :
    kind === "bg2" ? "--bg2" : "--bg";

  return (
    <div
      className="w-6 h-6 rounded-full border border-white/40 shadow-sm"
      style={{ background: `var(${varName})` }}
    />
  );
}
