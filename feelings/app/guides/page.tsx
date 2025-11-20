"use client";

import { useMemo, useState } from "react";

import { motion } from "framer-motion";
import Link from "next/link";
import HeartParticles from "@/components/HeartParticles";
import { GUIDES } from "@/data/guides";

const guideCategories = [
  { label: "Long-Distance", emoji: "🛫", query: "long-distance" },
  { label: "Confessions", emoji: "💬", query: "confession" },
  { label: "Healing", emoji: "💔", query: "healing" },
  { label: "Creators", emoji: "📣", query: "viral" },
  { label: "Soft-Life", emoji: "🧸", query: "soft" },
];

export default function GuidesPage() {
  const featuredGuide = GUIDES[0];
  const heroStats = [
    { label: "Playbooks", value: GUIDES.length },
    { label: "Audience tags", value: GUIDES.flatMap((g) => g.audience).length },
    { label: "Updated", value: new Date().toLocaleDateString() },
  ];

  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const filteredGuides = useMemo(() => {
    if (!activeCategory) return GUIDES;
    return GUIDES.filter((guide) => guide.keywords.some((keyword) => keyword.toLowerCase().includes(activeCategory)));
  }, [activeCategory]);

  return (
    <div className="pb-20 text-[var(--text)] space-y-12">
      <section className="relative h-[85vh] w-full flex flex-col justify-center items-center text-center px-6 overflow-hidden">
        <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
          <HeartParticles />
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="absolute top-0 left-0 w-[40rem] h-[40rem] rounded-full blur-[140px] pointer-events-none will-change-opacity"
          style={{
            background: "var(--gradient-hero)",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden",
          }}
        />

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.25 }}
          transition={{ duration: 1.4, ease: "easeOut" }}
          className="absolute bottom-0 right-0 w-[35rem] h-[35rem] rounded-full blur-[140px] pointer-events-none will-change-opacity"
          style={{
            background: "var(--gradient-hero)",
            transform: "translateZ(0)",
            backfaceVisibility: "hidden",
          }}
        />

        <div className="relative z-20 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-semibold border border-[var(--accent)]/20">
              📚 Evergreen Playbooks
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            Guides for Life, Character, Intimacy
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="text-lg md:text-xl text-[var(--text-light)] max-w-3xl mx-auto mb-10 leading-relaxed will-change-transform"
            style={{ transform: "translateZ(0)" }}
          >
            Long-form playbooks rooted in Feelings stories, confessions, and advice. Built for SEO, newsletters, and daily rituals.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4"
          >
            <Link
              href={`/guides/${featuredGuide.slug}`}
              className="group px-8 py-4 rounded-full bg-[var(--accent)] text-white shadow-xl hover:shadow-2xl text-lg font-semibold transition-all hover:scale-105"
            >
              Read the latest guide →
            </Link>
            <Link
              href="/stories"
              className="px-8 py-4 rounded-full border-2 border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)]/10 text-lg font-semibold transition-all hover:scale-105"
            >
              Browse stories
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="mt-12 grid sm:grid-cols-3 gap-4"
          >
            {heroStats.map((stat) => (
              <div key={stat.label} className="rounded-3xl border border-white/20 bg-white/5 p-4 text-center">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-light)]">{stat.label}</p>
                <p className="text-2xl font-bold mt-2">{stat.value}</p>
              </div>
            ))}
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </section>

      <section className="px-6 max-w-6xl mx-auto space-y-6">
        <div className="flex flex-wrap gap-3 justify-center mb-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`px-4 py-2 rounded-full border text-sm font-semibold transition ${
              activeCategory === null
                ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                : "border-white/20 text-[var(--text-light)] hover:border-[var(--accent)]/40"
            }`}
          >
            All
          </button>
          {guideCategories.map((category) => (
            <button
              key={category.label}
              onClick={() => setActiveCategory(category.query)}
              className={`px-4 py-2 rounded-full border text-sm font-semibold transition ${
                activeCategory === category.query
                  ? "bg-[var(--accent)] text-white border-[var(--accent)]"
                  : "border-white/20 text-[var(--text-light)] hover:border-[var(--accent)]/40"
              }`}
            >
              {category.emoji} {category.label}
            </button>
          ))}
        </div>
        {filteredGuides.map((guide, idx) => (
          <motion.article
            key={guide.slug}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-80px" }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="rounded-3xl border border-white/10 bg-[var(--card)]/70 backdrop-blur p-6 md:p-8 shadow-lg hover:shadow-2xl transition-all"
          >
            <div className="flex flex-wrap gap-3 text-xs uppercase tracking-[0.3em] text-[var(--text-light)] mb-4">
              <span>{guide.heroEmoji}</span>
              <span>{guide.readTime}</span>
              <span>Updated {new Date(guide.lastUpdated).toLocaleDateString()}</span>
            </div>
            <div className="flex flex-col lg:flex-row gap-8">
              <div className="flex-1 space-y-4">
                <Link href={`/guides/${guide.slug}`}>
                  <h2 className="text-3xl md:text-4xl font-bold hover:text-[var(--accent)] transition-colors">{guide.title}</h2>
                </Link>
                <p className="text-[var(--text-light)] text-lg leading-relaxed">{guide.excerpt}</p>
                <div className="flex flex-wrap gap-2">
                  {guide.keywords.slice(0, 4).map((keyword) => (
                    <span key={keyword} className="px-3 py-1 rounded-full border border-white/15 text-xs text-[var(--text-light)]">
                      #{keyword}
                    </span>
                  ))}
                </div>
              </div>
              <div className="w-full lg:w-64 space-y-4">
                <div className="rounded-2xl border border-white/10 p-4 bg-white/5">
                  <p className="text-xs text-[var(--text-light)] mb-2">Who it's for</p>
                  <div className="flex flex-wrap gap-2">
                    {guide.audience.map((aud) => (
                      <span key={aud} className="px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-semibold">
                        {aud}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  href={`/guides/${guide.slug}`}
                  className="block text-center px-4 py-3 rounded-full border border-[var(--accent)]/30 text-[var(--accent)] font-semibold hover:bg-[var(--accent)]/10 transition-all"
                >
                  Open guide →
                </Link>
              </div>
            </div>
          </motion.article>
        ))}
      </section>
    </div>
  );
}

