// Root layout — Server Component (no "use client").
// Only Navbar is a Client Component (needs useState + usePathname).

import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";

export const metadata: Metadata = {
  title: {
    default: "AI Capstone",
    template: "%s | AI Capstone",
  },
  description:
    "AI-assisted software development capstone — Settings Form and health monitoring.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background text-text flex flex-col">
        <Navbar />
        <main className="flex-1 max-w-5xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <footer className="border-t border-border py-4 text-center text-sm text-muted">
          AI Capstone &mdash; Foundations Phase
        </footer>
      </body>
    </html>
  );
}
