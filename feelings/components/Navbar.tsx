"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence, useScroll, useTransform } from "framer-motion";
import { useState, useEffect, useRef } from "react";
import SearchModal from "@/components/SearchModal";
import { useTheme } from "@/components/theme/ThemeProvider";
import { useAuth } from "@/components/auth/AuthProvider";

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const { theme, setTheme } = useTheme();
  const [scrolled, setScrolled] = useState(false);
  const themeMenuRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const { user, logout } = useAuth();

  // Smooth scroll-based size transformations
  const navbarPadding = useTransform(scrollY, [0, 100], [20, 8]); // py-5 (20px) to py-2 (8px)
  const logoSize = useTransform(scrollY, [0, 100], [1, 0.85]); // Scale from 1 to 0.85
  const navPadding = useTransform(scrollY, [0, 100], [10, 6]); // py-2.5 (10px) to py-1.5 (6px)
  const buttonPadding = useTransform(scrollY, [0, 100], [10, 8]); // p-2.5 (10px) to p-2 (8px)

  useEffect(() => {
    let ticking = false;
    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          setScrolled(window.scrollY > 25);
          ticking = false;
        });
        ticking = true;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close theme menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (themeMenuRef.current && !themeMenuRef.current.contains(event.target as Node)) {
        setThemeMenuOpen(false);
      }
    };
    if (themeMenuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [themeMenuOpen]);

  // Keyboard shortcut: Cmd/Ctrl + K to open search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const links = [
    { href: "/", label: "Home" },
    { href: "/trending", label: "Trending", icon: "🔥", special: true },
    { href: "/guides", label: "Guides" },
    { href: "/stories", label: "Stories" },
    { href: "/confessions", label: "Confessions" },
    { href: "/advice", label: "Advice" },
  ];

  const authLinks = [
    { href: "/login", label: "Log in", variant: "ghost" as const },
    { href: "/signup", label: "Sign up", variant: "solid" as const },
  ];

  const userInitial = user?.name?.charAt(0).toUpperCase() ?? user?.email?.charAt(0).toUpperCase() ?? "F";

  const themes = [
    // Soft Romantic Themes
    { id: "romantic", label: "💖 Romantic" },
    { id: "blush", label: "🌸 Blush" },
    { id: "sakura", label: "🌺 Sakura" },
    { id: "candy", label: "🍬 Candy" },
    { id: "rosegold", label: "🌹 Rose Gold" },

    // Premium Dark Themes
    { id: "midnight", label: "🌌 Midnight" },
    { id: "obsidian", label: "🖤 Obsidian" },
    { id: "eclipse", label: "🌑 Eclipse" },
    { id: "ember", label: "🔥 Ember" },

    // Elegant Fantasy Themes
    { id: "cosmic", label: "🔮 Cosmic" },
    { id: "amethyst", label: "💜 Amethyst" },
    { id: "aurora", label: "🌈 Aurora" },

    // Nature Themes
    { id: "forest", label: "🌳 Forest" },
    { id: "serenity", label: "💎 Serenity" },
    { id: "arctic", label: "❄️ Arctic" },

    // Warm Themes
    { id: "sunrise", label: "🌄 Sunrise" },
    { id: "sunset", label: "🌅 Sunset" },
    { id: "honey", label: "🍯 Honey" },
    { id: "amber", label: "🟠 Amber" },

    // High-End Luxury
    { id: "velvet", label: "🍷 Velvet" },
    { id: "platinum", label: "💎 Platinum" },
    { id: "frostbite", label: "🧊 Frostbite" },
    { id: "ocean", label: "🌊 Ocean" },
    { id: "neon", label: "🌟 Neon" },

    // New Premium Themes
    { id: "lavender", label: "💐 Lavender" },
    { id: "mint", label: "🌿 Mint" },
    { id: "twilight", label: "🌆 Twilight" },
    { id: "sage", label: "🍃 Sage" },
    { id: "coral", label: "🪸 Coral" },
    { id: "peachy", label: "🍑 Peachy" },
    { id: "mocha", label: "☕ Mocha" },
    { id: "slate", label: "🪨 Slate" },
    { id: "emerald", label: "💚 Emerald" },
    { id: "jade", label: "🪷 Jade" },
    { id: "twilight-blue", label: "🌃 Twilight Blue" },
    { id: "peach-blossom", label: "🌸 Peach Blossom" },
    { id: "royal-purple", label: "👑 Royal Purple" },
    { id: "sunset-gold", label: "🌇 Sunset Gold" },
    { id: "charcoal", label: "⚫ Charcoal" },
    { id: "rose-quartz", label: "💎 Rose Quartz" },
    { id: "teal-dream", label: "🌊 Teal Dream" },
    { id: "berry", label: "🫐 Berry" },
    { id: "sky-blue", label: "☁️ Sky Blue" },
    { id: "lavender-night", label: "🌙 Lavender Night" },
  ];

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
        style={{
          paddingTop: navbarPadding,
          paddingBottom: navbarPadding,
        }}
        className={`sticky top-0 z-50 backdrop-blur-2xl border-b transition-all duration-300 ${
          scrolled
            ? "bg-[var(--bg2)]/90 shadow-[0_8px_32px_rgba(0,0,0,0.12)] border-[var(--accent)]/20"
            : "bg-[var(--bg2)]/60 shadow-[0_4px_16px_rgba(0,0,0,0.04)] border-[var(--accent)]/5"
        }`}
      >
        {/* Elegant gradient line at bottom */}
        <div className="absolute inset-x-0 bottom-0 h-[1px] bg-gradient-to-r from-transparent via-[var(--accent)]/40 to-transparent" />
        
        {/* Subtle top glow */}
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[var(--accent)]/20 to-transparent" />

        <div className="container mx-auto max-w-7xl flex items-center justify-between px-6 lg:px-8">
          {/* Logo - Enhanced with sophistication, shrinks on scroll */}
          <Link
            href="/"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group relative flex items-center gap-2"
          >
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{ scale: logoSize }}
              className="relative"
            >
              <motion.span
                style={{
                  fontSize: useTransform(scrollY, [0, 100], ["2rem", "1.5rem"]),
                }}
                className="font-bold bg-gradient-to-r from-[var(--accent)] via-[var(--accent)]/90 to-[var(--accent)]/70 bg-clip-text text-transparent tracking-tight lg:text-4xl"
              >
                Feelings
              </motion.span>
              <div className="absolute -inset-1 bg-[var(--accent)]/10 rounded-lg blur-xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 -z-10" />
            </motion.div>
            <motion.div
              style={{
                width: useTransform(scrollY, [0, 100], [4, 3]),
                height: useTransform(scrollY, [0, 100], [4, 3]),
              }}
              className="hidden lg:block rounded-full bg-[var(--accent)]/60 group-hover:bg-[var(--accent)] transition-colors"
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden lg:flex items-center gap-1">

            {/* Nav Links - Premium Design, shrinks on scroll */}
            <motion.nav
              style={{
                paddingTop: useTransform(scrollY, [0, 100], [8, 4]),
                paddingBottom: useTransform(scrollY, [0, 100], [8, 4]),
              }}
              className="flex items-center gap-1 px-2 rounded-full bg-[var(--card)]/50 backdrop-blur-sm border border-[var(--accent)]/10"
            >
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="relative px-4 rounded-lg transition-all duration-300 group"
                  >
                    <motion.span
                      style={{
                        paddingTop: navPadding,
                        paddingBottom: navPadding,
                        fontSize: useTransform(scrollY, [0, 100], ["0.875rem", "0.8125rem"]),
                      }}
                      className={`relative z-10 font-medium transition-colors duration-300 flex items-center gap-1.5 ${
                        active
                          ? "text-[var(--accent)]"
                          : "text-[var(--text-light)] group-hover:text-[var(--text)]"
                      } ${link.special ? "font-bold" : ""}`}
                      whileHover={{ scale: 1.05 }}
                    >
                      {link.icon && <span className="text-base">{link.icon}</span>}
                      {link.label}
                    </motion.span>
                    
                    {active && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="absolute inset-0 bg-[var(--accent)]/15 rounded-lg"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    
                    <motion.div
                      className="absolute inset-0 bg-[var(--accent)]/10 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity"
                      whileHover={{ scale: 1.02 }}
                    />
                  </Link>
                );
              })}
            </motion.nav>

            {/* Search Button - Elegant, shrinks on scroll */}
            <motion.button
              onClick={() => setSearchOpen(true)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              style={{
                padding: buttonPadding,
              }}
              className="relative ml-3 rounded-xl bg-[var(--card)]/60 backdrop-blur-sm border border-[var(--accent)]/10 text-[var(--text-light)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 transition-all duration-300 group"
            >
              <motion.svg
                style={{
                  width: useTransform(scrollY, [0, 100], [20, 18]),
                  height: useTransform(scrollY, [0, 100], [20, 18]),
                }}
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </motion.svg>
              <div className="absolute inset-0 bg-[var(--accent)]/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </motion.button>

            {/* Theme Picker - Premium, shrinks on scroll */}
            <div className="relative ml-3" ref={themeMenuRef}>
              <motion.button
                onClick={() => setThemeMenuOpen(!themeMenuOpen)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                style={{
                  padding: buttonPadding,
                }}
                className="relative rounded-xl bg-[var(--card)]/60 backdrop-blur-sm border border-[var(--accent)]/10 text-[var(--text-light)] hover:text-[var(--accent)] hover:border-[var(--accent)]/30 transition-all duration-300 group"
              >
                <motion.svg
                  style={{
                    width: useTransform(scrollY, [0, 100], [20, 18]),
                    height: useTransform(scrollY, [0, 100], [20, 18]),
                  }}
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.098 19.902a3.75 3.75 0 005.304 0l6.401-6.402M6.75 21A3.75 3.75 0 013 17.25V4.125C3 3.504 3.504 3 4.125 3h5.25c.621 0 1.125.504 1.125 1.125v4.072M6.75 21a3.75 3.75 0 003.75-3.75V8.197l0-2.12c0-.624.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125v12.872a3.75 3.75 0 01-3.75 3.75h-6.75zM16.5 12.75V9a3.75 3.75 0 00-3.75-3.75H12M16.5 12.75l-1.5 1.5M16.5 12.75l-1.5-1.5M12 5.25h.008v.008H12V5.25z"
                  />
                </motion.svg>
                <div className="absolute inset-0 bg-[var(--accent)]/10 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
              </motion.button>

              <AnimatePresence>
                {themeMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 mt-3 w-80 max-h-[70vh] overflow-hidden bg-[var(--card)]/95 backdrop-blur-2xl shadow-2xl rounded-2xl border border-[var(--accent)]/20 z-50"
                  >
                    {/* Theme Menu Header */}
                    <div className="sticky top-0 bg-[var(--card)]/95 backdrop-blur-xl border-b border-[var(--accent)]/10 px-4 py-3">
                      <h3 className="text-sm font-semibold text-[var(--text)]">Themes</h3>
                      <p className="text-xs text-[var(--text-light)] mt-0.5">Choose your style</p>
                    </div>
                    
                    {/* Scrollable Theme List */}
                    <div className="p-2 max-h-[60vh] overflow-y-auto custom-scrollbar">
                      <div className="grid grid-cols-1 gap-1">
                        {themes.map((t) => (
                          <motion.button
                            key={t.id}
                            onClick={() => {
                              setTheme(t.id);
                              setThemeMenuOpen(false);
                            }}
                            whileHover={{ scale: 1.02, x: 2 }}
                            whileTap={{ scale: 0.98 }}
                            className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-200 text-left group ${
                              theme === t.id
                                ? "bg-[var(--accent)]/20 text-[var(--accent)] shadow-sm"
                                : "text-[var(--text-light)] hover:bg-[var(--accent)]/10 hover:text-[var(--text)]"
                            }`}
                          >
                            <span className="text-lg">{t.label.split(" ")[0]}</span>
                            <span className={`text-sm font-medium flex-1 ${theme === t.id ? "text-[var(--accent)]" : ""}`}>
                              {t.label.split(" ").slice(1).join(" ")}
                            </span>
                            {theme === t.id && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                className="w-2 h-2 rounded-full bg-[var(--accent)]"
                              />
                            )}
                          </motion.button>
                        ))}
                      </div>
                    </div>

                    {/* View All Themes Link at Bottom */}
                    <div className="sticky bottom-0 bg-[var(--card)]/95 backdrop-blur-xl border-t border-[var(--accent)]/10 px-4 py-3">
                      <Link
                        href="/themes"
                        onClick={() => setThemeMenuOpen(false)}
                        className="w-full flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-[var(--accent)]/10 to-pink-500/10 border border-[var(--accent)]/20 text-[var(--accent)] text-sm font-semibold hover:bg-[var(--accent)]/20 transition-all group"
                      >
                        <span>🎨</span>
                        <span>View All Themes</span>
                        <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </Link>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Auth Links */}
            <div className="hidden xl:flex items-center gap-2 ml-4">
              {user ? (
                <>
                  <Link
                    href="/profile"
                    className="flex items-center gap-3 rounded-full border border-[var(--accent)]/20 px-4 py-2 bg-[var(--card)]/60 text-[var(--text)] hover:border-[var(--accent)]/50 transition-all"
                  >
                    <span
                      className="w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold text-white"
                      style={{ backgroundColor: user.avatarColor }}
                    >
                      {userInitial}
                    </span>
                    <div className="text-left">
                      <p className="text-sm font-semibold leading-tight">{user.name}</p>
                      <p className="text-xs text-[var(--text-light)]">View profile</p>
                    </div>
                  </Link>
                  <button
                    onClick={logout}
                    className="rounded-full px-4 py-2 border border-[var(--accent)]/40 text-[var(--text)] text-sm font-semibold hover:text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                  >
                    Logout
                  </button>
                </>
              ) : (
                authLinks.map((auth) => (
                  <Link
                    key={auth.href}
                    href={auth.href}
                    className={`rounded-full px-5 py-2 text-sm font-semibold transition-all duration-200 border flex items-center gap-2 ${
                      auth.variant === "solid"
                        ? "bg-[var(--accent)] text-white border-[var(--accent)] shadow-[0_6px_20px_rgba(249,115,22,0.25)] hover:shadow-[0_12px_28px_rgba(249,115,22,0.35)]"
                        : "bg-transparent text-[var(--text)] border-[var(--accent)]/30 hover:border-[var(--accent)]/60 hover:text-[var(--accent)]"
                    }`}
                  >
                    <span>{auth.label}</span>
                    <span className="text-xs opacity-70">→</span>
                  </Link>
                ))
              )}
            </div>
          </div>

          {/* Mobile Hamburger - Elegant, shrinks on scroll */}
          <motion.button
            style={{
              padding: useTransform(scrollY, [0, 100], [8, 6]),
            }}
            className="lg:hidden relative rounded-xl bg-[var(--card)]/60 backdrop-blur-sm border border-[var(--accent)]/10 text-[var(--accent)] hover:border-[var(--accent)]/30 transition-all"
            onClick={() => setMenuOpen(!menuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            <motion.svg
              initial={false}
              animate={menuOpen ? { rotate: 90 } : { rotate: 0 }}
              transition={{ duration: 0.3 }}
              style={{
                width: useTransform(scrollY, [0, 100], [24, 20]),
                height: useTransform(scrollY, [0, 100], [24, 20]),
              }}
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2}
              stroke="currentColor"
            >
              {menuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                />
              )}
            </motion.svg>
          </motion.button>
        </div>

        {/* MOBILE NAV - Premium */}
        <AnimatePresence>
          {menuOpen && (
            <>
              {/* Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40 lg:hidden"
                onClick={() => setMenuOpen(false)}
              />
              
              {/* Mobile Menu */}
              <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -20, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden absolute left-0 right-0 top-full mt-2 mx-4 bg-[var(--card)]/95 backdrop-blur-2xl shadow-2xl rounded-2xl border border-[var(--accent)]/20 overflow-hidden z-50"
              >
                <div className="p-4 space-y-1">
                  {/* Mobile Links */}
                  {links.map((link, idx) => {
                    const active = pathname === link.href;
                    return (
                      <motion.div
                        key={link.href}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Link
                          href={link.href}
                          onClick={() => setMenuOpen(false)}
                          className={`flex items-center gap-2 px-4 py-3 rounded-xl transition-all duration-200 ${
                            active
                              ? "bg-[var(--accent)]/20 text-[var(--accent)] font-semibold"
                              : "text-[var(--text-light)] hover:bg-[var(--accent)]/10 hover:text-[var(--text)]"
                          } ${link.special ? "font-bold" : ""}`}
                        >
                          {link.icon && <span className="text-lg">{link.icon}</span>}
                          {link.label}
                        </Link>
                      </motion.div>
                    );
                  })}

                  {/* Mobile Search */}
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: links.length * 0.05 }}
                    onClick={() => {
                      setMenuOpen(false);
                      setSearchOpen(true);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-[var(--text-light)] hover:bg-[var(--accent)]/10 hover:text-[var(--text)] transition-all"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      strokeWidth={2}
                      stroke="currentColor"
                      className="w-5 h-5"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                      />
                    </svg>
                    <span className="font-medium">Search</span>
                  </motion.button>

                  {/* Mobile Theme Header */}
                  <div className="pt-4 mt-4 border-t border-[var(--accent)]/10">
                    <div className="px-4 py-2 mb-2">
                      <h3 className="text-sm font-semibold text-[var(--text)]">Themes</h3>
                    </div>
                    
                    {/* Mobile Theme Grid */}
                    <div className="grid grid-cols-2 gap-2 max-h-[40vh] overflow-y-auto px-2 pb-2">
                      {themes.slice(0, 8).map((t) => (
                        <motion.button
                          key={t.id}
                          onClick={() => setTheme(t.id)}
                          whileTap={{ scale: 0.95 }}
                          className={`flex flex-col items-center gap-2 px-3 py-2.5 rounded-xl transition-all text-center ${
                            theme === t.id
                              ? "bg-[var(--accent)]/20 text-[var(--accent)]"
                              : "text-[var(--text-light)] hover:bg-[var(--accent)]/10"
                          }`}
                        >
                          <span className="text-2xl">{t.label.split(" ")[0]}</span>
                          <span className="text-xs font-medium">{t.label.split(" ").slice(1).join(" ")}</span>
                        </motion.button>
                      ))}
                    </div>
                  </div>

                  {/* Mobile Auth Links */}
                  <div className="pt-4 mt-2 border-t border-[var(--accent)]/10 space-y-2">
                    {user ? (
                      <>
                        <div className="flex items-center gap-3 px-4 py-3 rounded-2xl bg-[var(--card)]/70 border border-[var(--accent)]/20">
                          <span
                            className="w-12 h-12 rounded-full flex items-center justify-center text-base font-bold text-white"
                            style={{ backgroundColor: user.avatarColor }}
                          >
                            {userInitial}
                          </span>
                          <div>
                            <p className="text-sm font-semibold">{user.name}</p>
                            <p className="text-xs text-[var(--text-light)]">{user.email}</p>
                          </div>
                        </div>
                        <Link
                          href="/profile"
                          onClick={() => setMenuOpen(false)}
                          className="flex items-center justify-between px-4 py-3 rounded-xl border border-[var(--accent)]/30 text-sm font-semibold text-[var(--text)]"
                        >
                          <span>Profile</span>
                          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-4 h-4">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                          </svg>
                        </Link>
                        <button
                          onClick={() => {
                            logout();
                            setMenuOpen(false);
                          }}
                          className="w-full px-4 py-3 rounded-xl border border-[var(--accent)]/30 text-sm font-semibold text-[var(--accent)] bg-[var(--accent)]/10 hover:bg-[var(--accent)]/20 transition-colors"
                        >
                          Logout
                        </button>
                      </>
                    ) : (
                      authLinks.map((auth, idx) => (
                        <motion.div
                          key={auth.href}
                          initial={{ opacity: 0, x: -20 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: (links.length + idx) * 0.05 }}
                        >
                          <Link
                            href={auth.href}
                            onClick={() => setMenuOpen(false)}
                            className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-sm font-semibold transition-all ${
                              auth.variant === "solid"
                                ? "bg-[var(--accent)] text-white border-[var(--accent)] shadow-[0_10px_24px_rgba(249,115,22,0.3)]"
                                : "text-[var(--text)] border-[var(--accent)]/30 hover:border-[var(--accent)]/60"
                            }`}
                          >
                            <span>{auth.label}</span>
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth={2}
                              className="w-4 h-4"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                            </svg>
                          </Link>
                        </motion.div>
                      ))
                    )}
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </motion.header>

      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />
    </>
  );
}
