"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useAuth } from "@/components/auth/AuthProvider";

const quickActions = [
  { label: "Write a new story", href: "/stories", accent: "from-pink-500/20 to-rose-500/10", icon: "📝" },
  { label: "Share a confession", href: "/confessions", accent: "from-purple-500/20 to-indigo-500/10", icon: "💬" },
  { label: "Ask for advice", href: "/advice", accent: "from-blue-500/20 to-cyan-500/10", icon: "🧠" },
];

const moodBadges = [
  { label: "Soft romance", icon: "🌸" },
  { label: "Night walks", icon: "🌙" },
  { label: "Letters", icon: "💌" },
  { label: "Slow dancing", icon: "🕯️" },
];

const journeyMoments = [
  {
    title: "First confession posted",
    date: "2 weeks ago",
    description: "Shared a heartfelt note that reached 1.2k readers.",
  },
  {
    title: "Advice given",
    date: "5 days ago",
    description: "Helped someone navigate their long-distance story.",
  },
  {
    title: "Saved a theme",
    date: "Yesterday",
    description: "Pinned the Sakura mood for future letters.",
  },
];

export default function ProfilePage() {
  const { user, isBootstrapping } = useAuth();

  if (isBootstrapping) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center text-[var(--text-light)]">
        Preparing your space...
      </div>
    );
  }

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto text-center space-y-6 py-16">
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
          <p className="text-6xl">🤍</p>
          <h1 className="text-4xl font-bold">This corner is for registered hearts</h1>
          <p className="text-[var(--text-light)]">
            Sign in to see your private stories, saved themes, and gentle reminders crafted just for you.
          </p>
        </motion.div>
        <div className="flex flex-wrap gap-4 justify-center">
          <Link
            href="/login"
            className="px-6 py-3 rounded-full bg-[var(--accent)] text-white font-semibold shadow-[0_12px_30px_rgba(249,115,22,0.25)] hover:shadow-[0_14px_34px_rgba(249,115,22,0.4)] transition-shadow"
          >
            Log in
          </Link>
          <Link
            href="/signup"
            className="px-6 py-3 rounded-full border border-[var(--accent)]/40 text-[var(--text)] font-semibold hover:border-[var(--accent)]"
          >
            Create account
          </Link>
        </div>
      </div>
    );
  }

  const stats = [
    { label: "Stories shared", value: user.stats?.storiesShared ?? 0, icon: "📖" },
    { label: "Confessions", value: user.stats?.confessions ?? 0, icon: "💗" },
    { label: "Advice given", value: user.stats?.adviceGiven ?? 0, icon: "🪄" },
    { label: "Saved moments", value: user.stats?.savedMoments ?? 0, icon: "📎" },
  ];

  return (
    <div className="space-y-10">
      <motion.section
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative overflow-hidden rounded-3xl px-8 py-10 bg-gradient-to-br from-[var(--card)] via-[var(--bg2)] to-[var(--card)] border border-white/10 shadow-2xl"
      >
        <div className="absolute inset-0 opacity-20 blur-3xl pointer-events-none" style={{ background: "var(--gradient-hero)" }} />
        <div className="relative flex flex-col lg:flex-row items-start gap-8">
          <div className="flex items-center gap-5">
            <div
              className="w-20 h-20 rounded-3xl flex items-center justify-center text-3xl font-black text-white shadow-xl"
              style={{ backgroundColor: user.avatarColor }}
            >
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <p className="text-sm uppercase tracking-wide text-[var(--text-light)]">Profile</p>
              <h1 className="text-4xl font-black">{user.name}</h1>
              <p className="text-[var(--text-light)]">{user.email}</p>
            </div>
          </div>
          <div className="flex-1 grid grid-cols-2 sm:grid-cols-4 gap-4 w-full">
            {stats.map((stat) => (
              <div key={stat.label} className="rounded-2xl bg-white/5 border border-white/10 px-4 py-5 backdrop-blur">
                <p className="text-2xl font-bold flex items-center gap-2">
                  <span>{stat.icon}</span>
                  {stat.value}
                </p>
                <p className="text-xs uppercase tracking-wide text-[var(--text-light)] mt-2">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </motion.section>

      <motion.section initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="rounded-3xl border border-[var(--accent)]/15 bg-[var(--card)]/60 backdrop-blur p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Current moodboard</h2>
              <Link href="/themes" className="text-sm text-[var(--accent)] font-medium hover:underline">
                Browse themes
              </Link>
            </div>
            <p className="text-[var(--text-light)]">{user.bio}</p>
            <div className="flex flex-wrap gap-3">
              {moodBadges.map((mood) => (
                <span
                  key={mood.label}
                  className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-sm font-medium"
                >
                  <span>{mood.icon}</span>
                  {mood.label}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-white/10 bg-[var(--bg2)]/80 backdrop-blur p-6 space-y-5">
            <div className="flex items-center justify-between">
              <h2 className="text-2xl font-semibold">Journey timeline</h2>
              <Link href="/stories" className="text-sm text-[var(--accent)] font-medium hover:underline">
                View all activity
              </Link>
            </div>
            <div className="space-y-6">
              {journeyMoments.map((moment, idx) => (
                <div key={moment.title} className="flex items-start gap-4">
                  <div className="relative">
                    <span className="w-8 h-8 rounded-full bg-[var(--accent)]/20 text-[var(--accent)] flex items-center justify-center font-semibold">
                      {idx + 1}
                    </span>
                    {idx !== journeyMoments.length - 1 && <span className="absolute left-1/2 top-8 bottom-0 w-px bg-white/10" />}
                  </div>
                  <div>
                    <p className="text-sm text-[var(--text-light)]">{moment.date}</p>
                    <h3 className="text-lg font-semibold">{moment.title}</h3>
                    <p className="text-sm text-[var(--text-light)]">{moment.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="rounded-3xl border border-white/10 bg-[var(--card)]/70 backdrop-blur p-6 space-y-4">
            <h2 className="text-xl font-semibold">Quick actions</h2>
            <div className="space-y-3">
              {quickActions.map((action) => (
                <Link
                  key={action.label}
                  href={action.href}
                  className={`flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r ${action.accent} border border-white/10 hover:border-[var(--accent)]/40 transition-all`}
                >
                  <span className="text-2xl">{action.icon}</span>
                  <div className="text-sm font-semibold">{action.label}</div>
                </Link>
              ))}
            </div>
          </div>

          <div className="rounded-3xl border border-[var(--accent)]/15 bg-[var(--accent)]/5 backdrop-blur p-6 space-y-3">
            <p className="text-sm uppercase tracking-wider text-[var(--accent)]/80">Since</p>
            <h2 className="text-3xl font-bold">Member since</h2>
            <p className="text-lg font-semibold">{new Date(user.joinedAt).toLocaleDateString(undefined, { month: "long", year: "numeric" })}</p>
            <p className="text-sm text-[var(--text-light)]">Thank you for being part of this softer corner of the internet.</p>
          </div>
        </div>
      </motion.section>
    </div>
  );
}

