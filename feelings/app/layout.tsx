import "./globals.css";
import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Navbar from "@/components/Navbar";
import HeartParticles from "@/components/HeartParticles";
import { ThemeProvider } from "@/components/theme/ThemeProvider"; // ✅ FIXED IMPORT
import { AuthProvider } from "@/components/auth/AuthProvider";

export const metadata = {
  title: "Feelings",
  description: "Romance stories, confessions, advice and more.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[var(--bg)] text-[var(--text)]">
        <ThemeProvider>   {/* ✅ OUR ThemeProvider */}
          <AuthProvider>
            <HeartParticles />
            <Navbar />
            <main className="container mx-auto px-4 py-8">{children}</main>
          </AuthProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
