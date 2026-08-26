import type { Metadata } from "next";
import "./globals.css";
import Link from "next/link";
import { Dumbbell, PlusCircle, Activity, Trophy } from "lucide-react";

export const metadata: Metadata = {
  title: "Apex Lift | High-Craft Gym & Workout Tracker",
  description: "Tactile, high-performance strength and workout logging application.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-background text-gray-100 selection:bg-primary selection:text-black">
        {/* Top Minimal Navigation Bar */}
        <header className="sticky top-0 z-40 border-b border-border-subtle bg-surface-300/80 backdrop-blur-md">
          <div className="mx-auto flex max-w-4xl items-center justify-between px-4 py-3 sm:px-6">
            <Link
              href="/"
              className="flex items-center gap-2.5 font-bold tracking-tight text-white transition hover:opacity-90"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-black font-black shadow-glow-sm">
                <Dumbbell className="h-5 w-5" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-base font-extrabold tracking-wider text-white">APEX<span className="text-primary font-black">LIFT</span></span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-gray-400">Workout Engine</span>
              </div>
            </Link>

            <nav className="flex items-center gap-2">
              <Link
                href="/workout/new"
                className="flex items-center gap-1.5 rounded-lg bg-primary px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-primary-hover active:scale-95 shadow-glow-sm"
              >
                <PlusCircle className="h-4 w-4" />
                <span className="hidden sm:inline">Start Workout</span>
                <span className="sm:hidden">Log</span>
              </Link>
            </nav>
          </div>
        </header>

        {/* Main Content Area */}
        <div className="mx-auto max-w-4xl pb-24">
          {children}
        </div>
      </body>
    </html>
  );
}
