"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import Link from "next/link";
import HeartParticles from "@/components/HeartParticles";
import { STORIES } from "@/data/stories";
import StoryCard from "@/components/StoryCard";
import Footer from "@/components/Footer";
import DailyPrompt from "@/components/DailyPrompt";
import { GUIDES } from "@/data/guides";
import { useState } from "react";

const featuredStory = STORIES[0];
const trendingStories = STORIES.slice(1, 4).sort((a, b) => b.likes - a.likes);
const mostLoved = [...STORIES].sort((a, b) => b.likes - a.likes).slice(0, 3);
const featuredGuides = GUIDES.slice(0, 3);

const stats = [
  { label: "Stories", value: STORIES.length, icon: "📖", color: "from-pink-500/20 to-rose-500/20" },
  { label: "Weekly Reads", value: "12.4k", icon: "👁️", color: "from-purple-500/20 to-pink-500/20" },
  { label: "Active Readers", value: "874", icon: "💝", color: "from-rose-500/20 to-red-500/20" },
  { label: "Most Liked", value: "4.8k", icon: "❤️", color: "from-red-500/20 to-pink-500/20" },
];

const moods = [
  { name: "Romantic", emoji: "💖", href: "/stories?mood=romantic", description: "Love stories that warm your heart" },
  { name: "Heartbreak", emoji: "💔", href: "/stories?mood=heartbreak", description: "Stories of loss and healing" },
  { name: "Wholesome", emoji: "🌿", href: "/stories?mood=wholesome", description: "Pure, heartwarming moments" },
  { name: "Bittersweet", emoji: "🌫️", href: "/stories?mood=bittersweet", description: "Complex emotions explored" },
  { name: "Passion", emoji: "🔥", href: "/stories?mood=passion", description: "Intense, fiery connections" },
  { name: "Calm", emoji: "🌙", href: "/stories?mood=calm", description: "Peaceful, serene stories" },
];

const testimonials = [
  {
    name: "Sarah M.",
    text: "This place feels like home. Every story resonates with my heart.",
    emoji: "💕",
    role: "Regular Reader",
  },
  {
    name: "Alex K.",
    text: "Finally, a safe space to share my feelings without judgment.",
    emoji: "✨",
    role: "Story Writer",
  },
  {
    name: "Emma L.",
    text: "Reading these stories helped me heal from my breakup. Thank you.",
    emoji: "🦋",
    role: "Community Member",
  },
];

const recentActivity = [
  { user: "Anonymous", action: "shared a story", time: "2 min ago", emoji: "📖" },
  { user: "Someone", action: "found comfort", time: "5 min ago", emoji: "💝" },
  { user: "Anonymous", action: "liked a confession", time: "8 min ago", emoji: "❤️" },
  { user: "A reader", action: "commented on a story", time: "12 min ago", emoji: "💬" },
];

export default function Home() {
  const { scrollY } = useScroll();
  const heroOpacity = useTransform(scrollY, [0, 400], [1, 0.95]);

  return (
    <div className="pb-20 bg-[var(--bg)] text-[var(--text)] overflow-hidden">
      {/* HERO SECTION - Immersive & Compelling */}
      <section className="relative h-screen w-full flex flex-col justify-center items-center text-center px-6 overflow-hidden">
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
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="inline-block mb-6"
          >
            <span className="px-4 py-2 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-sm font-semibold border border-[var(--accent)]/20">
              ✨ Where Hearts Speak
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
              Feelings
            </span>
            <br />
            <span className="text-[var(--text)]">
              A Sanctuary for Your Heart
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            className="text-lg md:text-xl text-[var(--text-light)] max-w-2xl mx-auto mb-10 leading-relaxed will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            Discover authentic stories of love, heartbreak, and unforgettable moments. 
            Share your truth anonymously, or find comfort in words that understand your soul.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
            className="flex flex-wrap justify-center gap-4 will-change-transform"
            style={{ transform: "translateZ(0)", backfaceVisibility: "hidden" }}
          >
            <Link
              href="#discover"
              className="group px-8 py-4 rounded-full bg-[var(--accent)] text-white shadow-xl hover:shadow-2xl text-lg font-semibold transition-all hover:scale-105 relative overflow-hidden"
            >
              <span className="relative z-10">Start Reading →</span>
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

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="mt-12 flex flex-wrap justify-center items-center gap-6 text-sm text-[var(--text-light)]"
          >
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>100% Anonymous</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Safe Space</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-green-500">✓</span>
              <span>Real Stories</span>
            </div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="w-6 h-10 border-2 border-[var(--accent)]/50 rounded-full flex justify-center"
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="w-1 h-3 bg-[var(--accent)] rounded-full mt-2"
            />
          </motion.div>
        </motion.div>

        <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[var(--bg)] to-transparent" />
        </section>

      {/* QUICK STATS - Premium Cards */}
      <section className="px-6 max-w-7xl mx-auto mt-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="grid grid-cols-2 md:grid-cols-4 gap-4"
          style={{ transform: "translateZ(0)" }}
        >
          {stats.map((stat, idx) => (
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

      {/* FEATURED STORY - Premium Spotlight */}
      <section className="px-6 max-w-7xl mx-auto mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-2xl will-change-transform"
          style={{ transform: "translateZ(0)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/5 via-transparent to-[var(--accent)]/5" />
          
          <div className="relative p-8 md:p-12 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
            <div className="space-y-6">
              <div className="flex items-center gap-3">
                <span className="px-4 py-1.5 text-xs font-bold uppercase tracking-wider bg-[var(--accent)]/20 text-[var(--accent)] rounded-full">
                  ⭐ Editor's Pick
                </span>
                <span className="text-sm text-[var(--text-light)]">{featuredStory.readTime}</span>
              </div>
              
              <h2 className="text-4xl md:text-5xl font-bold leading-tight">{featuredStory.title}</h2>
              
              <p className="text-lg text-[var(--text-light)] leading-relaxed line-clamp-3">
                {featuredStory.excerpt}
              </p>

              <div className="flex items-center gap-4">
                <Link
                  href={`/stories/${featuredStory.id}`}
                  className="group px-8 py-3 rounded-full bg-[var(--accent)] text-white font-semibold shadow-lg hover:shadow-xl transition-all hover:scale-105 relative overflow-hidden"
                >
                  <span className="relative z-10">Read Story →</span>
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                    initial={{ x: "-100%" }}
                    whileHover={{ x: "100%" }}
                    transition={{ duration: 0.6 }}
                  />
                </Link>
                <div className="flex items-center gap-2 text-[var(--text-light)]">
                  <span className="text-xl">❤️</span>
                  <span className="font-semibold">{featuredStory.likes}</span>
                  <span className="text-sm">loves</span>
                </div>
              </div>
            </div>

            <div className="hidden md:block relative h-64 md:h-80 rounded-2xl overflow-hidden bg-gradient-to-br from-[var(--accent)]/20 to-[var(--accent)]/5">
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="text-9xl opacity-20">💖</span>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* DAILY PROMPT + GUIDES */}
      <section className="px-6 max-w-7xl mx-auto mt-24 grid lg:grid-cols-2 gap-8">
        <DailyPrompt />
        <div className="rounded-4xl border border-white/10 bg-[var(--card)]/70 backdrop-blur-xl p-6 md:p-8 shadow-[0_30px_120px_rgba(15,23,42,0.35)] flex flex-col gap-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-[var(--text-light)]">Guide studio</p>
              <h2 className="text-2xl font-bold">Evergreen Playbooks</h2>
              <p className="text-sm text-[var(--text-light)] mt-1">SEO-rich long reads that link to stories, prompts, and confessions.</p>
            </div>
            <span className="text-4xl">🧭</span>
          </div>

          {featuredGuides.length > 0 && (
            <Link
              href={`/guides/${featuredGuides[0].slug}`}
              className="relative overflow-hidden rounded-3xl border border-[var(--accent)]/20 bg-gradient-to-br from-[var(--accent)]/10 via-rose-500/5 to-transparent p-5 shadow-inner hover:border-[var(--accent)]/40 transition-all"
            >
              <div className="flex items-center gap-3 text-xs uppercase tracking-[0.3em] text-[var(--text-light)]">
                <span>{featuredGuides[0].heroEmoji}</span>
                <span>{featuredGuides[0].readTime}</span>
                <span>Updated {new Date(featuredGuides[0].lastUpdated).toLocaleDateString()}</span>
              </div>
              <h3 className="text-xl font-semibold mt-3">{featuredGuides[0].title}</h3>
              <p className="text-sm text-[var(--text-light)] mt-2 line-clamp-3">{featuredGuides[0].excerpt}</p>
              <div className="mt-4 text-xs text-[var(--accent)] font-semibold">Open playbook →</div>
            </Link>
          )}

          <div className="grid gap-3">
            {featuredGuides.slice(1).map((guide) => (
              <Link
                key={guide.slug}
                href={`/guides/${guide.slug}`}
                className="flex items-start gap-3 rounded-2xl border border-white/10 p-4 hover:border-[var(--accent)]/40 transition-all"
              >
                <span className="text-2xl">{guide.heroEmoji}</span>
                <div>
                  <p className="text-xs text-[var(--text-light)] uppercase tracking-[0.3em]">{guide.readTime}</p>
                  <h4 className="text-base font-semibold mt-1">{guide.title}</h4>
                  <p className="text-xs text-[var(--text-light)] mt-1 line-clamp-2">{guide.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>

          <Link
            href="/guides"
            className="mt-auto px-5 py-3 rounded-full border border-[var(--accent)]/40 text-[var(--accent)] font-semibold text-center hover:bg-[var(--accent)]/10 transition-all"
          >
            View all guides
          </Link>
        </div>
      </section>

      {/* MOOD EXPLORER - Interactive Discovery */}
      <section id="discover" className="px-6 max-w-7xl mx-auto mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="text-center mb-12"
          style={{ transform: "translateZ(0)" }}
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Discover Stories by <span className="bg-[var(--accent)] bg-clip-text text-transparent">Mood</span>
          </h2>
          <p className="text-lg text-[var(--text-light)] max-w-2xl mx-auto">
            Find exactly what your heart needs right now
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {moods.map((mood, idx) => (
            <motion.div
              key={mood.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="group relative rounded-3xl p-8 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-lg hover:shadow-2xl transition-all cursor-pointer overflow-hidden will-change-transform"
              style={{ transform: "translateZ(0)" }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-[var(--accent)]/0 to-[var(--accent)]/5 opacity-0 group-hover:opacity-100 transition-opacity" />
              <Link href={mood.href} className="relative z-10 block">
                <div className="text-5xl mb-4">{mood.emoji}</div>
                <h3 className="text-2xl font-bold mb-2">{mood.name}</h3>
                <p className="text-sm text-[var(--text-light)]">{mood.description}</p>
                <div className="mt-4 text-[var(--accent)] font-medium group-hover:translate-x-2 transition-transform">
                  Explore →
                </div>
              </Link>
            </motion.div>
          ))}
          </div>
        </section>

      {/* TRENDING STORIES - Horizontal Scroll */}
      <section className="px-6 max-w-7xl mx-auto mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex items-center justify-between mb-8"
          style={{ transform: "translateZ(0)" }}
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">
              🔥 <span className="bg-[var(--accent)] bg-clip-text text-transparent">Trending</span> Now
            </h2>
            <p className="text-[var(--text-light)]">Stories everyone's talking about</p>
          </div>
              <Link
                href="/stories"
            className="px-6 py-3 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-semibold hover:bg-[var(--accent)]/20 transition-all"
          >
            View All →
          </Link>
        </motion.div>

        <div className="flex overflow-x-auto gap-6 pb-4 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-[var(--accent)]/40 custom-scrollbar">
          {trendingStories.map((story, idx) => (
            <motion.div
              key={story.id}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
              whileHover={{ y: -4, scale: 1.02 }}
              className="min-w-[320px] snap-start will-change-transform"
              style={{ transform: "translateZ(0)" }}
            >
              <StoryCard story={story} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* LIVE ACTIVITY - Social Proof */}
      <section className="px-6 max-w-7xl mx-auto mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="rounded-3xl p-8 bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-xl"
          style={{ transform: "translateZ(0)" }}
        >
          <div className="flex items-center gap-3 mb-6">
            <span className="text-2xl">💫</span>
            <h3 className="text-2xl font-bold">Live Activity</h3>
            <span className="ml-auto px-3 py-1 bg-green-500/20 text-green-500 text-xs font-semibold rounded-full flex items-center gap-1">
              <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              Live
            </span>
          </div>

          <div className="space-y-4">
            {recentActivity.map((activity, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-50px" }}
                transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
                className="flex items-center gap-4 p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors"
                style={{ transform: "translateZ(0)" }}
              >
                <span className="text-2xl">{activity.emoji}</span>
                <div className="flex-1">
                  <span className="font-semibold text-[var(--text)]">{activity.user}</span>
                  <span className="text-[var(--text-light)]"> {activity.action}</span>
                </div>
                <span className="text-xs text-[var(--text-light)] opacity-70">{activity.time}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* TESTIMONIALS - Social Proof */}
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
            What Our <span className="bg-[var(--accent)] bg-clip-text text-transparent">Community</span> Says
          </h2>
          <p className="text-lg text-[var(--text-light)]">Real stories from real people</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-50px" }}
              transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.05 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="p-8 rounded-3xl bg-gradient-to-br from-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-xl will-change-transform"
              style={{ transform: "translateZ(0)" }}
            >
              <div className="text-5xl mb-4">{testimonial.emoji}</div>
              <p className="text-[var(--text-light)] mb-6 leading-relaxed italic">
                "{testimonial.text}"
              </p>
              <div>
                <div className="font-bold text-[var(--text)]">{testimonial.name}</div>
                <div className="text-sm text-[var(--text-light)]">{testimonial.role}</div>
              </div>
            </motion.div>
          ))}
            </div>
      </section>

      {/* VALUE PROPOSITION - Brand Identity */}
      <section className="px-6 max-w-7xl mx-auto mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="rounded-3xl p-12 md:p-16 bg-gradient-to-br from-[var(--accent)]/10 via-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-2xl text-center relative overflow-hidden will-change-transform"
          style={{ transform: "translateZ(0)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/5 to-transparent" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Why <span className="bg-[var(--accent)] bg-clip-text text-transparent">Feelings</span>?
            </h2>
            <p className="text-xl text-[var(--text-light)] mb-12 max-w-3xl mx-auto leading-relaxed">
              A sanctuary where your emotions are valid, your stories matter, and your heart finds peace.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
              {[
                {
                  icon: "🔒",
                  title: "100% Anonymous",
                  description: "Share without fear, read without judgment. Your privacy is our priority.",
                },
                {
                  icon: "💚",
                  title: "Safe Space",
                  description: "A supportive community that understands and validates your feelings.",
                },
                {
                  icon: "✨",
                  title: "Real Stories",
                  description: "Authentic confessions and genuine emotions from real people like you.",
                },
              ].map((feature, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ margin: "-50px" }}
                  transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1], delay: idx * 0.1 }}
                  className="p-6"
                  style={{ transform: "translateZ(0)" }}
                >
                  <div className="text-5xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold mb-3">{feature.title}</h3>
                  <p className="text-[var(--text-light)] leading-relaxed">{feature.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
        </section>

      {/* MOST LOVED STORIES */}
      <section className="px-6 max-w-7xl mx-auto mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          className="flex items-center justify-between mb-8"
          style={{ transform: "translateZ(0)" }}
        >
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-2">
              💝 Most <span className="bg-[var(--accent)] bg-clip-text text-transparent">Loved</span>
          </h2>
            <p className="text-[var(--text-light)]">Reader favorites that touched thousands of hearts</p>
          </div>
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

      {/* FINAL CTA - Compelling Call to Action */}
      <section className="px-6 max-w-7xl mx-auto mt-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
          className="rounded-3xl p-12 md:p-16 bg-gradient-to-br from-[var(--accent)]/20 via-[var(--card)] to-[var(--bg2)] border border-white/20 shadow-2xl text-center relative overflow-hidden will-change-transform"
          style={{ transform: "translateZ(0)" }}
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[var(--accent)]/10 to-transparent" />
          
          <div className="relative z-10">
            <h2 className="text-4xl md:text-6xl font-bold mb-6">
              Ready to Begin Your Journey?
            </h2>
            <p className="text-xl text-[var(--text-light)] mb-10 max-w-2xl mx-auto">
              Join thousands finding comfort, connection, and stories that speak to their hearts.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/stories"
                className="group px-10 py-4 rounded-full bg-[var(--accent)] text-white font-bold text-lg shadow-xl hover:shadow-2xl transition-all hover:scale-105 relative overflow-hidden"
              >
                <span className="relative z-10">Explore Stories →</span>
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
                  initial={{ x: "-100%" }}
                  whileHover={{ x: "100%" }}
                  transition={{ duration: 0.6 }}
                />
              </Link>
              <Link
                href="/confessions"
                className="px-10 py-4 rounded-full border-2 border-[var(--accent)] text-[var(--accent)] font-bold text-lg hover:bg-[var(--accent)]/10 transition-all hover:scale-105"
              >
                Share Your Story
              </Link>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
