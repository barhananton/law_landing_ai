"use client";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeInUp, FloatingElement, StaggerContainer, StaggerItem } from "@/components/animations";
import { useLeadModal } from "@/components/lead-modal-context";
import { Sparkles, ArrowRight, Play, Scale, Bot, FileText } from "lucide-react";
import { motion } from "framer-motion";

export function Hero() {
  const { openModal } = useLeadModal();
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden gradient-bg">
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <FloatingElement className="absolute top-20 left-10 md:left-20" delay={0}>
        <div className="w-16 h-16 md:w-24 md:h-24 rounded-2xl gradient-primary opacity-20 blur-xl" />
      </FloatingElement>
      <FloatingElement className="absolute bottom-32 right-10 md:right-32" delay={1}>
        <div className="w-20 h-20 md:w-32 md:h-32 rounded-full bg-accent/20 blur-xl" />
      </FloatingElement>
      <FloatingElement className="absolute top-32 right-1/4 hidden lg:block" delay={0.2}>
        <div className="p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-lg">
          <Scale className="w-8 h-8 text-primary" />
        </div>
      </FloatingElement>
      <FloatingElement className="absolute bottom-1/3 left-1/4 hidden lg:block" delay={0.8}>
        <div className="p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-lg">
          <Bot className="w-8 h-8 text-accent" />
        </div>
      </FloatingElement>
      <FloatingElement className="absolute top-1/2 left-16 hidden lg:block" delay={1.2}>
        <div className="p-4 rounded-2xl bg-card/50 backdrop-blur-sm border border-border/50 shadow-lg">
          <FileText className="w-8 h-8 text-chart-3" />
        </div>
      </FloatingElement>

      <div className="container mx-auto px-4 py-12 md:py-20 relative z-10">
        <div className="max-w-5xl mx-auto text-center">
          <StaggerContainer staggerDelay={0.15}>
            <StaggerItem>
              <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm font-medium border border-primary/20">
                <Sparkles className="w-4 h-4 mr-2 text-primary" />
                Старт ближайшего потока — скоро
              </Badge>
            </StaggerItem>
            <StaggerItem>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight mb-4 text-balance">
                <span className="gradient-text">ИСКУССТВЕННЫЙ ИНТЕЛЛЕКТ</span>
                <br />
                <span className="text-foreground">в работе юридического</span>
                <br />
                <span className="text-muted-foreground">департамента</span>
              </h1>
            </StaggerItem>
            <StaggerItem>
              <p className="text-lg md:text-xl text-muted-foreground max-w-3xl mx-auto mb-6 text-balance">
                Тренинг за 3 дня: научитесь пользоваться ИИ без привязки к конкретному решению. Качественно писать промпты для создания, сравнения и проверки документов. Ускорять работу с документами, пакетами документов, расчётами и нестандартными задачами.
              </p>
            </StaggerItem>
            <StaggerItem>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border/50">
                  <span className="text-2xl font-bold text-primary">3</span>
                  <span className="text-sm text-muted-foreground">дня</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border/50">
                  <span className="text-2xl font-bold text-accent">Очно</span>
                  <span className="text-sm text-muted-foreground">250 000 ₽</span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-card/50 backdrop-blur-sm border border-border/50">
                  <span className="text-2xl font-bold text-chart-3">Онлайн</span>
                  <span className="text-sm text-muted-foreground">200 000 ₽</span>
                </div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="gradient-primary text-lg px-8 py-6 rounded-xl hover:opacity-90 transition-opacity group" onClick={() => openModal()}>
                  Записаться на тренинг
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
                <Button size="lg" variant="outline" className="text-lg px-8 py-6 rounded-xl group border-white/30 text-foreground hover:bg-white/15 hover:text-foreground hover:border-white/50" onClick={() => openModal()}>
                  <Play className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                  Узнать программу
                </Button>
              </div>
            </StaggerItem>
          </StaggerContainer>
          <FadeInUp delay={1.5} className="absolute bottom-8 left-1/2 -translate-x-1/2">
            <motion.div animate={{ y: [0, 8, 0] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-6 h-10 rounded-full border-2 border-muted-foreground/30 flex items-start justify-center p-2">
              <motion.div animate={{ opacity: [0.3, 1, 0.3] }} transition={{ duration: 1.5, repeat: Infinity }} className="w-1.5 h-1.5 rounded-full bg-muted-foreground" />
            </motion.div>
          </FadeInUp>
        </div>
      </div>
    </section>
  );
}
