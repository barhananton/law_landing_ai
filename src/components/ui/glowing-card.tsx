"use client";
import { cn } from "@/lib/utils";
import { ReactNode } from "react";
interface GlowingCardProps { children: ReactNode; className?: string; glowColor?: "primary" | "accent" | "teal" | "green" | "white"; }
const glowColors = {
  primary: "shadow-[0_0_30px_-5px_rgba(139,92,246,0.4)] border-violet-500/30",
  accent: "shadow-[0_0_30px_-5px_rgba(236,72,153,0.4)] border-pink-500/30",
  teal: "shadow-[0_0_30px_-5px_rgba(20,184,166,0.4)] border-teal-500/30",
  green: "shadow-[0_0_30px_-5px_rgba(34,197,94,0.4)] border-emerald-500/30",
  white: "shadow-[0_0_30px_-5px_rgba(255,255,255,0.15)] border-white/20",
};
export function GlowingCard({ children, className, glowColor = "primary" }: GlowingCardProps) {
  return (
    <div className={cn("relative rounded-2xl border bg-card/80 backdrop-blur-xl p-6 transition-all duration-300 hover:-translate-y-0.5", glowColors[glowColor], className)}>
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-white/5 to-transparent pointer-events-none" />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
