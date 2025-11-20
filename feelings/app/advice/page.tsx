"use client";

import { motion } from "framer-motion";
import { useState, useMemo } from "react";
import Link from "next/link";
import HeartParticles from "@/components/HeartParticles";
import Footer from "@/components/Footer";
import { ADVICE, Advice } from "@/data/advice";

const categories = [
  { name: "All", value: null, emoji: "📚", description: "All advice" },
  { name: "Heartbreak", value: "Heartbreak", emoji: "💔", description: "Healing and moving on" },
  { name: "Relationships", value: "Relationships", emoji: "💕", description: "Love and connection" },
  { name: "Mental Health", value: "Mental Health", emoji: "🧠", description: "Wellness and support" },
  { name: "Self-Improvement", value: "Self-Improvement", emoji: "✨", description: "Personal growth" },
  { name: "Dating", value: "Dating", emoji: "💑", description: "Modern dating advice" },
  { name: "Communication", value: "Communication", emoji: "💬", description: "Better conversations" },
];

export default function AdvicePage() {
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortBy, setSortBy] = useState<"trending" | "newest" | "most-upvoted" | "most-helpful">("trending");

  // Filter and sort advice
  const filteredAdvice = useMemo(() => {
    let filtered = [...ADVICE];

    if (selectedCategory) {
      filtered = filtered.filter(a => a.category === selectedCategory);
    }

    switch (sortBy) {
      case "trending":
        filtered.sort((a, b) => {
          const scoreA = a.upvotes * 2 + a.views + a.comments;
          const scoreB = b.upvotes * 2 + b.views + b.comments;
          return scoreB - scoreA;
        });
        break;
      case "most-upvoted":
        filtered.sort((a, b) => b.upvotes - a.upvotes);
        break;
      case "most-helpful":
        filtered.sort((a, b) => {
          const helpfulA = a.upvotes - a.downvotes;
          const helpfulB = b.upvotes - b.downvotes;
          return helpfulB - helpfulA;
        });
        break;
      case "newest":
      default:
        filtered.sort((a, b) => {
          const dateA = a.publishedDate ? new Date(a.publishedDate).getTime() : 0;
          const dateB = b.publishedDate ? new Date(b.publishedDate).getTime() : 0;
          return dateB - dateA;
        });
        break;
    }

    return filtered;
  }, [selectedCategory, sortBy]);

  const featuredAdvice = ADVICE.filter(a => a.featured).slice(0, 3);
  const trendingAdvice = [...ADVICE]
    .sort((a, b) => {
      const scoreA = a.upvotes * 2 + a.views + a.comments;
      const scoreB = b.upvotes * 2 + b.views + b.comments;
      return scoreB - scoreA;
    })
    .slice(0, 3);

  const AdviceCard = ({ advice, featured = false }: { advice: Advice; featured?: boolean }) => {
    const helpfulScore = advice.upvotes - advice.downvotes;
    
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ margin: "-50px" }}
        transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
        whileHover={{ y: -4, scale: 1.01 }}
        className={`relative rounded-2xl p-6 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-lg hover:shadow-xl transition-all will-change-transform h-full flex flex-col ${
          featured ? "ring-2 ring-[var(--accent)]/30" : ""
        }`}
        style={{ transform: "translateZ(0)" }}
      >
        {advice.featured && (
          <div className="absolute top-4 right-4 px-2 py-1 bg-[var(--accent)]/20 text-[var(--accent)] text-xs font-bold rounded-full">
            ⭐ Featured
          </div>
        )}

        <div className="flex items-start gap-3 mb-4 flex-shrink-0">
          <div className="text-2xl">{categories.find(c => c.value === advice.category)?.emoji || "💡"}</div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span className="text-xs font-semibold text-[var(--accent)] uppercase tracking-wide">
                {advice.category}
              </span>
              {advice.priority === "high" && (
                <span className="px-2 py-0.5 bg-red-500/20 text-red-500 text-xs rounded-full">Hot</span>
              )}
            </div>
            <Link href={`/advice/${advice.id}`}>
              <h3 className="text-xl font-bold mb-2 line-clamp-2 hover:text-[var(--accent)] transition-colors">
                {advice.title}
              </h3>
            </Link>
          </div>
        </div>

        <p className="text-[var(--text-light)] mb-4 line-clamp-3 flex-1">
          {advice.excerpt}
        </p>

        <div className="flex items-center justify-between pt-4 border-t border-white/10 flex-shrink-0">
          <div className="flex items-center gap-4 text-sm">
            <div className="flex items-center gap-1">
              <span className="text-green-500">▲</span>
              <span className="font-semibold">{helpfulScore}</span>
            </div>
            <div className="flex items-center gap-1 text-[var(--text-light)]">
              <span>❤️</span>
              <span>{advice.likes}</span>
            </div>
            <div className="flex items-center gap-1 text-[var(--text-light)]">
              <span>💬</span>
              <span>{advice.comments}</span>
            </div>
          </div>
          <Link
            href={`/advice/${advice.id}`}
            className="text-sm text-[var(--accent)] font-medium hover:underline"
          >
            Read →
          </Link>
        </div>
      </motion.div>
    );
  };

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

        <div className="relative z-20 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-semibold border border-[var(--accent)]/20">
              💡 Expert Advice
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold leading-tight mb-6 will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            <span className="bg-[var(--accent)] bg-clip-text text-transparent">
              Advice
            </span>
            <br />
            <span className="text-[var(--text)]">
              That Actually Helps
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="text-lg md:text-xl text-[var(--text-light)] max-w-2xl mx-auto mb-10 leading-relaxed will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            Expert guidance on relationships, mental health, personal growth, and everything in between. 
            Real advice from real experts, designed to help you navigate life's challenges.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            <Link
              href="#advice-section"
              className="group px-8 py-4 rounded-full bg-[var(--accent)] text-white shadow-xl hover:shadow-2xl text-lg font-semibold transition-all hover:scale-105 relative overflow-hidden"
            >
              <span className="relative z-10">Browse Advice →</span>
              <motion.div
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                initial={{ x: "-100%" }}
                whileHover={{ x: "100%" }}
                transition={{ duration: 0.6 }}
              />
            </Link>
            <Link
              href="/confessions"
              className="px-8 py-4 rounded-full border-2 border-[var(--accent)] text-[var(--accent)] hover:bg-[var(--accent)]/10 text-lg font-semibold transition-all hover:scale-105"
            >
              Share Your Story
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex flex-wrap justify-center items-center gap-6 text-sm text-[var(--text-light)]"
          >
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Expert Verified</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Evidence-Based</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Community Tested</span>
            </div>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
      </section>

      {/* QUICK STATS */}
      <section className="px-6 max-w-7xl mx-auto -mt-20 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          style={{ transform: "translateZ(0)" }}
        >
          {[
            { label: "Expert Articles", value: ADVICE.length, icon: "💡", color: "from-blue-500/20 to-purple-500/20" },
            { label: "Helped Users", value: "12.4k", icon: "🤗", color: "from-purple-500/20 to-pink-500/20" },
            { label: "Upvotes", value: "8.2k", icon: "▲", color: "from-pink-500/20 to-rose-500/20" },
            { label: "Active Experts", value: "24", icon: "👥", color: "from-rose-500/20 to-red-500/20" },
          ].map((stat, idx) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
              whileHover={{ scale: 1.05, y: -4 }}
              className={`p-6 rounded-2xl bg-gradient-to-br ${stat.color} border border-white/20 shadow-xl backdrop-blur-sm will-change-transform`}
              style={{ transform: "translateZ(0)" }}
            >
              <div className="text-3xl mb-3">{stat.icon}</div>
              <div className="text-3xl font-bold mb-1">{stat.value}</div>
              <div className="text-sm text-[var(--text-light)] font-medium">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* FEATURED ADVICE */}
      {featuredAdvice.length > 0 && (
        <section className="px-6 max-w-7xl mx-auto mt-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="mb-8"
            style={{ transform: "translateZ(0)" }}
          >
            <h2 className="text-4xl md:text-5xl font-bold mb-2">
              ⭐ <span className="bg-[var(--accent)] bg-clip-text text-transparent">Featured</span> Advice
            </h2>
            <p className="text-[var(--text-light)]">Hand-picked expert guidance</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {featuredAdvice.map((advice, idx) => (
              <AdviceCard key={advice.id} advice={advice} featured={true} />
            ))}
          </div>
        </section>
      )}

      {/* CATEGORIES */}
      <section className="px-6 max-w-7xl mx-auto mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-12"
          style={{ transform: "translateZ(0)" }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Explore by <span className="bg-[var(--accent)] bg-clip-text text-transparent">Category</span>
          </h2>
          <p className="text-lg text-[var(--text-light)] max-w-2xl mx-auto">
            Find expert advice on the topics that matter to you
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.slice(1).map((category, idx) => (
            <motion.div
              key={category.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              onClick={() => setSelectedCategory(category.value)}
              className="group relative rounded-3xl p-6 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden will-change-transform"
              style={{ transform: "translateZ(0)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/0 to-[var(--accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative z-10">
                <div className="text-5xl mb-4">{category.emoji}</div>
                <h3 className="text-xl font-bold mb-2">{category.name}</h3>
                <p className="text-sm text-[var(--text-light)]">{category.description}</p>
                <div className="mt-4 text-[var(--accent)] font-medium group-hover:translate-x-2 transition-transform">
                  Explore →
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* FILTERS AND SORT */}
      <section id="advice-section" className="px-6 max-w-7xl mx-auto mt-24">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-8">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-4xl md:text-5xl font-bold"
            style={{ transform: "translateZ(0)" }}
          >
            All <span className="bg-[var(--accent)] bg-clip-text text-transparent">Advice</span>
          </motion.h2>

          {/* Sort Options */}
          <div className="flex items-center gap-3 flex-wrap">
            <span className="text-sm text-[var(--text-light)]">Sort:</span>
            <div className="flex gap-2 flex-wrap">
              {[
                { id: "trending", label: "Trending" },
                { id: "most-upvoted", label: "Most Upvoted" },
                { id: "most-helpful", label: "Most Helpful" },
                { id: "newest", label: "Newest" },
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

        {/* Category Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="mb-8"
          style={{ transform: "translateZ(0)" }}
        >
          <div className="flex flex-wrap gap-3">
            {categories.map((category) => (
              <button
                key={category.name}
                onClick={() => setSelectedCategory(category.value)}
                className={`px-6 py-3 rounded-full text-sm font-medium transition-all flex items-center gap-2 ${
                  selectedCategory === category.value
                    ? "bg-[var(--accent)] text-white shadow-lg scale-105"
                    : "bg-[var(--card)] text-[var(--text)] hover:bg-[var(--card)]/80 border border-white/20"
                }`}
              >
                <span>{category.emoji}</span>
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Advice Grid */}
        {filteredAdvice.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <div className="text-6xl mb-4">🔍</div>
            <h4 className="text-xl font-semibold mb-2">No advice found</h4>
            <p className="text-[var(--text-light)]">Try selecting a different category</p>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredAdvice.map((advice) => (
              <AdviceCard key={advice.id} advice={advice} />
            ))}
          </div>
        )}
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}

