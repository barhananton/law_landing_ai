"use client";
import { GlowingCard } from "@/components/ui/glowing-card";
import { Badge } from "@/components/ui/badge";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/animations";
import { TrendingUp, Clock, Rocket, Zap, BarChart3, Users } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  {
    value: "Рост legal tech",
    label: "компании и юристы всё чаще используют ИИ в практике",
    icon: BarChart3,
    glow: "primary" as const,
  },
  {
    value: "В 2–5 раз",
    label: "ускоряется рутина при грамотном применении ИИ",
    icon: TrendingUp,
    glow: "accent" as const,
  },
  {
    value: "Конкуренция",
    label: "кто раньше освоит ИИ — получает преимущество на рынке",
    icon: Users,
    glow: "teal" as const,
  },
];

const reasons = [
  {
    icon: Clock,
    title: "Окно возможностей",
    description: "Сейчас ИИ в юридической практике — ещё дифференциатор. Через 2–3 года умение работать с ИИ станет базовым ожиданием. Те, кто освоит раньше, займут лучшие позиции.",
    glow: "accent" as const,
  },
  {
    icon: Rocket,
    title: "Инструменты стали зрелыми",
    description: "В 2025 году ChatGPT, Claude, российские решения и RAG-системы достаточно развиты для реальной работы в юридических задачах. Раньше было «сыро», сейчас — применимо под контролем юриста.",
    glow: "teal" as const,
  },
];

export function WhyNow() {
  return (
    <section id="why-now" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">
            <Zap className="w-3 h-3 mr-1" />
            Актуальность
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Почему именно <span className="gradient-text">сейчас</span>
          </h2>
        </FadeInUp>
        <div className="max-w-6xl mx-auto space-y-6">
          <FadeInUp>
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-card/80 to-card/40 backdrop-blur-xl overflow-hidden">
              <div className="relative z-10 p-6 md:p-8">
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-primary/20 flex items-center justify-center">
                    <TrendingUp className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="text-2xl md:text-3xl font-bold">ИИ в юридической практике набирает обороты</h3>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  {stats.map((s, i) => (
                    <motion.div key={i} initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
                      <GlowingCard glowColor={s.glow} className="h-full min-h-[140px] flex flex-col justify-center">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                          <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                            <s.icon className="w-6 h-6 text-white" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-2xl md:text-3xl font-bold gradient-text mb-1 break-words">{s.value}</p>
                            <p className="text-sm text-muted-foreground leading-snug">{s.label}</p>
                          </div>
                        </div>
                      </GlowingCard>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
          </FadeInUp>
          <StaggerContainer className="grid md:grid-cols-2 gap-6" staggerDelay={0.15}>
            {reasons.map((r, i) => (
              <StaggerItem key={i}>
                <GlowingCard glowColor={r.glow} className="h-full">
                  <div className="flex items-start gap-4">
                    <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
                      <r.icon className="w-7 h-7 text-white" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="text-xl font-bold mb-2">{r.title}</h3>
                      <p className="text-muted-foreground leading-relaxed">{r.description}</p>
                    </div>
                  </div>
                </GlowingCard>
              </StaggerItem>
            ))}
          </StaggerContainer>
        </div>
      </div>
    </section>
  );
}
