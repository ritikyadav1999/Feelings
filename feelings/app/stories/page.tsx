"use client";

import { motion } from "framer-motion";
import { STORIES } from "@/data/stories";
import StoryCard from "@/components/StoryCard";
import Link from "next/link";
import HeartParticles from "@/components/HeartParticles";
import Footer from "@/components/Footer";
import { useState, useMemo } from "react";

export default function StoriesPage() {
  const [selectedMood, setSelectedMood] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"newest" | "trending" | "most-liked">("newest");

  // Get unique categories from stories
  const allCategories = Array.from(new Set(STORIES.map(s => s.category)));
  
  const moods = [
    { name: "All Stories", emoji: "📚", category: null },
    { name: "Romantic", emoji: "💖", category: "Romantic" },
    { name: "Heartbreak", emoji: "💔", category: "Heartbreak" },
    { name: "Wholesome", emoji: "🌿", category: "Wholesome" },
    { name: "Bittersweet", emoji: "🌫️", category: "Bittersweet" },
    { name: "Passion", emoji: "🔥", category: "Passion" },
  ];

  // Add actual categories from stories
  const storyCategories = allCategories
    .filter(cat => !moods.some(m => m.category === cat))
    .map(cat => ({
      name: cat,
      emoji: "📖",
      category: cat,
    }));

  // Filter and sort stories
  const filteredStories = useMemo(() => {
    let filtered = [...STORIES];
    
    if (selectedMood !== null) {
      filtered = filtered.filter(s => s.category === selectedMood);
    }

    switch (sortBy) {
      case "trending":
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case "most-liked":
        filtered.sort((a, b) => b.likes - a.likes);
        break;
      case "newest":
      default:
        // Keep original order (newest first)
        break;
    }

    return filtered;
  }, [selectedMood, sortBy]);

  const featured = STORIES[0];
  const trending = STORIES.slice(1, 4).sort((a, b) => b.likes - a.likes);
  const mostLoved = [...STORIES].sort((a, b) => b.likes - a.likes).slice(0, 3);

  return (
    <div className="pb-20 bg-[var(--bg)] text-[var(--text)]">
      {/* HERO SECTION */}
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
            backfaceVisibility: "hidden"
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
            backfaceVisibility: "hidden"
          }}
        />

        <div className="relative z-20 max-w-5xl">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="inline-block mb-6 will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            <span className="px-4 py-2 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-semibold border border-[var(--accent)]/20">
              📖 Curated Story Library
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            <span className="text-[var(--text)]">Stories Crafted for</span>
            <br />
            <span className="bg-[var(--accent)] bg-clip-text text-transparent">
              Every Feeling
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className="mt-6 text-xl md:text-2xl text-[var(--text-light)] max-w-3xl mx-auto leading-relaxed will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            Sink into cinematic love letters, raw heartbreak diaries, and quiet moments of healing—updated daily so there’s always a story that mirrors exactly how you feel.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="mt-10 flex flex-wrap justify-center gap-4 will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            <Link
              href="#stories"
              className="px-8 py-4 rounded-full bg-[var(--accent)] text-white text-lg font-semibold shadow-xl hover:shadow-2xl transition-all hover:scale-105"
            >
              Browse Collections →
            </Link>
            <Link
              href={`/stories/${featured.id}`}
              className="px-8 py-4 rounded-full border-2 border-white/20 text-[var(--text)] text-lg font-semibold hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all hover:scale-105"
            >
              Jump to Featured
            </Link>
          </motion.div>
          
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </section>

      {/* QUICK STATS - Premium Design */}
      <section className="px-6 max-w-7xl mx-auto mt-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          style={{ transform: "translateZ(0)" }}
        >
          {[
            { label: "Stories", value: STORIES.length, icon: "📖" },
            { label: "Weekly Reads", value: "12.4k", icon: "👁️" },
            { label: "Active Readers", value: "874", icon: "💝" },
            { label: "Most Liked", value: "4.8k", icon: "❤️" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              whileHover={{ scale: 1.02, y: -2 }}
              className="p-6 rounded-2xl bg-[var(--card)] border border-white/20 shadow-lg backdrop-blur-sm will-change-transform"
              style={{ transform: "translateZ(0)" }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
            >
              <div className="text-2xl mb-2">{stat.icon}</div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-[var(--text-light)]">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FEATURED STORY - Premium Spotlight */}
      <section className="px-6 max-w-7xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-2xl will-change-transform"
          style={{ transform: "translateZ(0)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/5 to-transparent" />
          
          <div className="relative p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="px-3 py-1 text-xs font-semibold uppercase tracking-wider bg-[var(--accent)]/20 text-[var(--accent)] rounded-full">
                  Editor's Pick
                </span>
                <span className="text-sm text-[var(--text-light)]">{featured.readTime}</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">{featured.title}</h2>
              
              <p className="text-lg text-[var(--text-light)] leading-relaxed line-clamp-3">
                {featured.excerpt}
              </p>

              <div className="flex items-center gap-4">
                <Link
                  href={`/stories/${featured.id}`}
                  className="px-8 py-3 rounded-full bg-[var(--accent)] text-white font-medium shadow-lg hover:shadow-xl transition-all hover:scale-105"
                >
                  Read Story →
                </Link>
                <div className="flex items-center gap-2 text-[var(--text-light)]">
                  <span className="text-xl">❤️</span>
                  <span className="font-medium">{featured.likes}</span>
                </div>
              </div>
            </div>

            <div className="hidden md:block relative h-64 md:h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent)]/5">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-8xl opacity-30">💖</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* QUICK FILTERS - Mood Selection */}
      <section className="px-6 max-w-7xl mx-auto mt-16">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-6">
          <motion.h3
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-2xl md:text-3xl font-bold"
            style={{ transform: "translateZ(0)" }}
          >
            Explore by Mood
          </motion.h3>

          {/* Sort Options */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-[var(--text-light)]">Sort:</span>
            <div className="flex gap-2">
              {[
                { id: "newest", label: "Newest" },
                { id: "trending", label: "Trending" },
                { id: "most-liked", label: "Most Liked" },
              ].map((option) => (
                <button
                  key={option.id}
                  onClick={() => setSortBy(option.id as any)}
                  className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
                    sortBy === option.id
                      ? "bg-[var(--accent)] text-white shadow-lg"
                      : "bg-[var(--card)] text-[var(--text-light)] hover:bg-[var(--card)]/80"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex flex-wrap gap-3"
          style={{ transform: "translateZ(0)" }}
        >
          {[...moods, ...storyCategories].map((mood) => (
            <button
              key={mood.name}
              onClick={() => setSelectedMood(mood.category)}
              className={`px-6 py-3 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                selectedMood === mood.category
                  ? "bg-[var(--accent)] text-white shadow-lg scale-105"
                  : "bg-[var(--card)] text-[var(--text)] hover:bg-[var(--card)]/80 border border-white/20"
              }`}
            >
              <span>{mood.emoji}</span>
              <span>{mood.name}</span>
            </button>
          ))}
        </motion.div>
      </section>

      {/* TRENDING STORIES - Horizontal Scroll */}
      {selectedMood === null && (
        <section className="px-6 max-w-7xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex items-center justify-between mb-6"
            style={{ transform: "translateZ(0)" }}
          >
            <h3 className="text-2xl md:text-3xl font-bold">🔥 Trending Now</h3>
            <span className="text-sm text-[var(--text-light)]">Most loved this week</span>
          </motion.div>

          <div className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-[var(--accent)]/40 custom-scrollbar">
            {trending.map((story, idx) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-50px" }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
                whileHover={{ y: -4, scale: 1.02 }}
                className="min-w-[300px] snap-start will-change-transform"
                style={{ transform: "translateZ(0)" }}
              >
                <StoryCard story={story} />
              </motion.div>
            ))}
          </div>
        </section>
      )}

      {/* MOST LOVED - Premium Grid */}
      {selectedMood === null && (
        <section className="px-6 max-w-7xl mx-auto mt-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex items-center justify-between mb-6"
            style={{ transform: "translateZ(0)" }}
          >
            <h3 className="text-2xl md:text-3xl font-bold">💝 Most Loved</h3>
            <span className="text-sm text-[var(--text-light)]">Reader favorites</span>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {mostLoved.map((story, idx) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-50px" }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="will-change-transform"
                style={{ transform: "translateZ(0)" }}
              >
                <StoryCard story={story} />
              </motion.div>
        ))}
      </div>
    </section>
      )}

      {/* ALL STORIES GRID - Main Content */}
      <section className="px-6 max-w-7xl mx-auto mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex items-center justify-between mb-6"
          style={{ transform: "translateZ(0)" }}
        >
          <h3 className="text-2xl md:text-3xl font-bold">
            {selectedMood ? `${selectedMood} Stories` : "All Stories"}
          </h3>
          <span className="text-sm text-[var(--text-light)]">
            {filteredStories.length} {filteredStories.length === 1 ? "story" : "stories"}
          </span>
        </motion.div>

        {filteredStories.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h4 className="text-xl font-semibold mb-2">No stories found</h4>
            <p className="text-[var(--text-light)]">Try selecting a different mood or filter</p>
          </motion.div>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {filteredStories.map((story, idx) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ margin: "-50px" }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.03 }}
                whileHover={{ y: -5, scale: 1.02 }}
                className="will-change-transform"
                style={{ transform: "translateZ(0)" }}
              >
                <StoryCard story={story} />
              </motion.div>
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
