"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  const links = {
    explore: [
      { href: "/", label: "Home" },
      { href: "/stories", label: "Stories" },
      { href: "/confessions", label: "Confessions" },
      { href: "/advice", label: "Advice" },
    ],
    community: [
      { href: "/stories", label: "Browse Stories" },
      { href: "/confessions", label: "Share Confession" },
      { href: "/themes", label: "Themes" },
    ],
    support: [
      { href: "#", label: "Help Center" },
      { href: "#", label: "Privacy Policy" },
      { href: "#", label: "Terms of Service" },
      { href: "#", label: "Contact Us" },
    ],
  };

  const socialLinks = [
    { name: "Twitter", icon: "𝕏", href: "#" },
    { name: "Instagram", icon: "📷", href: "#" },
    { name: "Facebook", icon: "👥", href: "#" },
  ];

  return (
    <footer className="relative mt-32 border-t border-white/10 bg-gradient-to-b from-[var(--bg)] to-[var(--bg2)]">
      <div className="absolute inset-0 bg-gradient-to-t from-[var(--accent)]/5 to-transparent pointer-events-none" />
      
      <div className="relative px-6 max-w-7xl mx-auto py-16">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className="space-y-4"
            style={{ transform: "translateZ(0)" }}
          >
            <Link href="/" className="inline-block">
              <h3 className="text-2xl font-bold bg-[var(--accent)] bg-clip-text text-transparent">
                Feelings
              </h3>
            </Link>
            <p className="text-sm text-[var(--text-light)] leading-relaxed">
              A sanctuary for the heart. Share your truth, read authentic stories, and find comfort in words that understand your soul.
            </p>
            <div className="flex gap-4 pt-2">
              {socialLinks.map((social, idx) => (
                <motion.a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ margin: "-50px" }}
                  transition={{ duration: 0.3, delay: idx * 0.1 }}
                  whileHover={{ scale: 1.1, y: -2 }}
                  className="w-10 h-10 rounded-full bg-[var(--card)] border border-white/20 flex items-center justify-center text-lg hover:bg-[var(--accent)]/10 hover:border-[var(--accent)]/30 transition-all cursor-pointer"
                  aria-label={social.name}
                >
                  {social.icon}
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Explore Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.1 }}
            style={{ transform: "translateZ(0)" }}
          >
            <h4 className="text-lg font-semibold mb-4">Explore</h4>
            <ul className="space-y-3">
              {links.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-light)] hover:text-[var(--accent)] transition-colors inline-block hover:translate-x-1 transition-transform"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Community Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.2 }}
            style={{ transform: "translateZ(0)" }}
          >
            <h4 className="text-lg font-semibold mb-4">Community</h4>
            <ul className="space-y-3">
              {links.community.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-light)] hover:text-[var(--accent)] transition-colors inline-block hover:translate-x-1 transition-transform"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ margin: "-50px" }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1], delay: 0.3 }}
            style={{ transform: "translateZ(0)" }}
          >
            <h4 className="text-lg font-semibold mb-4">Support</h4>
            <ul className="space-y-3">
              {links.support.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-[var(--text-light)] hover:text-[var(--accent)] transition-colors inline-block hover:translate-x-1 transition-transform"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ margin: "-50px" }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4"
          style={{ transform: "translateZ(0)" }}
        >
          <p className="text-sm text-[var(--text-light)]">
            © {currentYear} Feelings. All rights reserved.
          </p>
          <div className="flex items-center gap-2 text-sm text-[var(--text-light)]">
            <span>Made with</span>
            <span className="text-red-500 animate-pulse">❤️</span>
            <span>for hearts that speak</span>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}

