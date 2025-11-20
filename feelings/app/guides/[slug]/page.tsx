"use client";

import { use } from "react";

import { notFound } from "next/navigation";
import Link from "next/link";
import { motion } from "framer-motion";
import { GUIDES } from "@/data/guides";
import { STORIES } from "@/data/stories";
import { ADVICE } from "@/data/advice";
import { CONFESSIONS } from "@/data/confessions";
import StoryCard from "@/components/StoryCard";

type GuideParams = {
  params: Promise<{
    slug: string;
  }>;
};

export default function GuideDetailPage({ params }: GuideParams) {
  const { slug } = use(params);
  const guide = GUIDES.find((g) => g.slug === slug);
  if (!guide) {
    notFound();
  }

  const relatedStories = guide.related?.stories
    ? STORIES.filter((story) => guide.related?.stories?.includes(story.category)).slice(0, 3)
    : [];
  const relatedAdvice = guide.related?.advice
    ? ADVICE.filter((tip) => guide.related?.advice?.includes(tip.category)).slice(0, 3)
    : [];
  const relatedConfessions = guide.related?.confessions
    ? CONFESSIONS.filter((confession) => guide.related?.confessions?.includes(confession.mood)).slice(0, 4)
    : [];
  const otherGuides = GUIDES.filter((g) => g.slug !== guide.slug).slice(0, 3);

  const canShare = typeof navigator !== "undefined" && Boolean(navigator.share);
  const handleShare = () => {
    if (typeof navigator !== "undefined" && navigator.share) {
      navigator.share({
        title: guide.title,
        text: guide.excerpt,
        url: typeof window !== "undefined" ? window.location.href : undefined,
      });
    }
  };

  return (
    <div className="pb-24 space-y-16 text-[var(--text)]">
      <header className="relative overflow-hidden rounded-4xl border border-white/10 bg-gradient-to-br from-[var(--accent)]/15 via-[var(--card)] to-[var(--bg2)] px-6 md:px-12 py-14 shadow-[0_40px_120px_-30px_rgba(244,114,182,0.45)]">
        <div className="absolute inset-0 pointer-events-none">
          <motion.div
            animate={{ opacity: [0.2, 0.5, 0.2], scale: [0.9, 1.05, 0.9] }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute -top-32 -left-16 w-[380px] h-[380px] rounded-full blur-[180px]"
            style={{ background: "var(--gradient-hero)" }}
          />
          <motion.div
            animate={{ opacity: [0.1, 0.35, 0.1], scale: [1.05, 0.9, 1.05] }}
            transition={{ duration: 10, repeat: Infinity, delay: 2 }}
            className="absolute bottom-0 right-0 w-[420px] h-[420px] rounded-full blur-[200px]"
            style={{ background: "var(--gradient-hero)" }}
          />
        </div>

        <div className="relative flex flex-col gap-10">
          <div className="flex flex-wrap items-center gap-4 text-xs uppercase tracking-[0.35em] text-[var(--text-light)]">
            <span className="px-3 py-1 rounded-full border border-white/20 bg-white/10 backdrop-blur">{guide.heroEmoji} Premium Playbook</span>
            <span>{guide.readTime}</span>
            <span>Updated {new Date(guide.lastUpdated).toLocaleDateString()}</span>
          </div>

          <div className="max-w-4xl space-y-4">
            <h1 className="text-4xl md:text-6xl font-black leading-tight">{guide.title}</h1>
            <p className="text-lg text-[var(--text-light)]">{guide.excerpt}</p>
          </div>

          <div className="flex flex-wrap gap-3 text-xs font-semibold">
            {guide.keywords.map((keyword) => (
              <span key={keyword} className="px-4 py-1.5 rounded-full border border-white/25 bg-white/10 text-[var(--text)]">
                #{keyword}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap gap-4">
            <Link
              href="/guides"
              className="px-6 py-3 rounded-full border border-[var(--accent)]/40 text-[var(--text)] font-semibold hover:bg-[var(--accent)]/10 transition-all"
            >
              ← More playbooks
            </Link>
            <button
              onClick={handleShare}
              className="px-6 py-3 rounded-full bg-[var(--accent)] text-white font-semibold shadow-xl shadow-[var(--accent)]/40 disabled:opacity-50"
              disabled={!canShare}
            >
              Share this playbook
            </button>
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            {[
              { label: "Designed for", value: guide.audience.join(", ") },
              { label: "Focus pillars", value: guide.keywords.slice(0, 3).join(" • ") },
              { label: "Companion loops", value: "Stories · Advice · Daily Prompt" },
            ].map((item) => (
              <div key={item.label} className="rounded-2xl border border-white/15 bg-white/5 p-4 backdrop-blur">
                <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-light)]">{item.label}</p>
                <p className="mt-2 text-sm font-semibold">{item.value}</p>
              </div>
            ))}
          </div>
        </div>
      </header>

      <section className="grid lg:grid-cols-4 gap-10">
        <aside className="lg:col-span-1 space-y-6">
          <div className="rounded-2xl border border-white/10 p-4 bg-[var(--card)]/80">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-light)] mb-3">Audience</p>
            <div className="flex flex-wrap gap-2">
              {guide.audience.map((aud) => (
                <span key={aud} className="px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] text-xs font-semibold">
                  {aud}
                </span>
              ))}
            </div>
          </div>
          <div className="rounded-2xl border border-white/10 p-4 bg-[var(--card)]/80">
            <p className="text-xs uppercase tracking-[0.3em] text-[var(--text-light)] mb-3">Sections</p>
            <ol className="space-y-2 text-sm">
              {guide.sections.map((section, index) => (
                <li key={section.heading} className="flex gap-3">
                  <span className="text-[var(--accent)] font-bold">{index + 1}.</span>
                  <span>{section.heading}</span>
                </li>
              ))}
            </ol>
          </div>
        </aside>

        <article className="lg:col-span-3 space-y-10">
          {guide.sections.map((section, idx) => (
            <motion.div
              key={section.heading}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ margin: "-80px" }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className="rounded-3xl border border-white/10 bg-[var(--card)]/70 p-6 md:p-8 shadow-md"
            >
              <div className="flex items-center gap-3 text-sm text-[var(--text-light)] mb-4">
                <span className="px-3 py-1 rounded-full bg-[var(--accent)]/10 text-[var(--accent)] font-semibold">Section {idx + 1}</span>
              </div>
              <h2 className="text-3xl font-bold mb-4">{section.heading}</h2>
              <p className="text-lg text-[var(--text-light)] leading-relaxed">{section.body}</p>
              {section.highlight && (
                <div className="mt-4 p-4 rounded-2xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-sm text-[var(--accent)]">
                  {section.highlight}
                </div>
              )}
              {section.tips && (
                <ul className="mt-4 space-y-2 list-disc list-inside text-sm text-[var(--text-light)]">
                  {section.tips.map((tip) => (
                    <li key={tip}>{tip}</li>
                  ))}
                </ul>
              )}
            </motion.div>
          ))}
        </article>
      </section>

      <section className="space-y-12 rounded-4xl border border-white/10 bg-[var(--card)]/60 p-8 lg:p-12 shadow-2xl">
        <div className="text-center space-y-3">
          <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-light)]">Companion content</p>
          <h2 className="text-3xl md:text-4xl font-bold">Stay in the playbook loop</h2>
          <p className="text-[var(--text-light)]">Daily reading path curated for this guide. Stories to feel, advice to apply, confessions to reflect on.</p>
        </div>

        {relatedStories.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ margin: "-80px" }} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold">Narratives to feel</h3>
              <Link href="/stories" className="text-sm text-[var(--accent)] font-semibold hover:underline">
                View all stories →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {relatedStories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          </motion.div>
        )}

        {relatedAdvice.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ margin: "-80px" }} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold">Advice to apply</h3>
              <Link href="/advice" className="text-sm text-[var(--accent)] font-semibold hover:underline">
                View all advice →
              </Link>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              {relatedAdvice.map((tip) => (
                <Link
                  key={tip.id}
                  href={`/advice/${tip.id}`}
                  className="rounded-2xl border border-white/10 bg-[var(--bg)]/70 p-4 hover:border-[var(--accent)]/40 transition-all"
                >
                  <p className="text-xs text-[var(--text-light)] uppercase tracking-[0.2em]">{tip.category}</p>
                  <h4 className="text-lg font-semibold mt-2 line-clamp-2">{tip.title}</h4>
                  <p className="text-sm text-[var(--text-light)] mt-2 line-clamp-3">{tip.excerpt}</p>
                  <div className="text-xs text-[var(--accent)] font-semibold mt-3">Read advice →</div>
                </Link>
              ))}
            </div>
          </motion.div>
        )}

        {relatedConfessions.length > 0 && (
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ margin: "-80px" }} className="space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-2xl font-semibold">Confessions to reflect with</h3>
              <Link href="/confessions" className="text-sm text-[var(--accent)] font-semibold hover:underline">
                View all confessions →
              </Link>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              {relatedConfessions.map((confession) => (
                <div key={confession.id} className="rounded-2xl border border-white/10 bg-gradient-to-br from-[var(--accent)]/5 to-transparent p-5 shadow-inner">
                  <p className="text-xs uppercase tracking-[0.3em] text-[var(--accent)]">{confession.mood}</p>
                  <p className="text-[var(--text)] mt-3 leading-relaxed">“{confession.text}”</p>
                  <div className="flex items-center gap-3 text-xs text-[var(--text-light)] mt-4">
                    <span>❤️ {confession.reactions.heart}</span>
                    <span>🤗 {confession.reactions.support}</span>
                    <span>⏱ {confession.timestamp}</span>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </section>

      {otherGuides.length > 0 && (
        <section className="space-y-6">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-[var(--text-light)]">Next playbooks</p>
              <h2 className="text-3xl font-bold">Keep your streak going</h2>
            </div>
            <Link href="/guides" className="text-sm text-[var(--accent)] font-semibold hover:underline">
              View all guides →
            </Link>
          </div>
          <div className="grid md:grid-cols-3 gap-5">
            {otherGuides.map((g) => (
              <Link
                key={g.slug}
                href={`/guides/${g.slug}`}
                className="group rounded-3xl border border-white/10 bg-[var(--card)]/70 p-5 hover:border-[var(--accent)]/50 transition-all"
              >
                <div className="flex items-center gap-3 text-xs uppercase tracking-[0.2em] text-[var(--text-light)] mb-2">
                  <span>{g.heroEmoji}</span>
                  <span>{g.readTime}</span>
                </div>
                <h3 className="text-xl font-semibold group-hover:text-[var(--accent)] transition-colors">{g.title}</h3>
                <p className="text-sm text-[var(--text-light)] mt-3 line-clamp-3">{g.excerpt}</p>
                <div className="mt-4 text-xs text-[var(--accent)] font-semibold">Open playbook →</div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

