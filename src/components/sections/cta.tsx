"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { FadeInUp } from "@/components/animations";
import { useLeadModal } from "@/components/lead-modal-context";
import { ArrowRight, Calendar, Users, Sparkles } from "lucide-react";
import { motion } from "framer-motion";

export function CTA() {
  const { openModal } = useLeadModal();
  return (
    <section id="cta" className="section-padding relative overflow-hidden">
      <div className="absolute inset-0 gradient-bg" />
      <div className="absolute inset-0 grid-pattern opacity-30" />
      <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }} transition={{ duration: 5, repeat: Infinity }} className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
      <motion.div animate={{ scale: [1.2, 1, 1.2], opacity: [0.5, 0.3, 0.5] }} transition={{ duration: 5, repeat: Infinity }} className="absolute bottom-1/4 right-1/4 w-72 h-72 bg-accent/20 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp>
          <Card className="max-w-4xl mx-auto bg-card/80 backdrop-blur-md border-border/50 overflow-hidden">
            <CardContent className="p-8 md:p-12 text-center">
              <Badge variant="secondary" className="mb-6">
                <Sparkles className="w-3 h-3 mr-1" />
                Начните сейчас
              </Badge>
              <h2 className="text-3xl md:text-5xl font-bold mb-4">
                Готовы применять <span className="gradient-text">ИИ в практике</span>?
              </h2>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-8">
                Запишитесь на тренинг и получите практические навыки за 3 дня
              </p>
              <div className="flex flex-wrap justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50">
                  <Calendar className="w-5 h-5 text-primary" />
                  <span className="text-sm">Ближайший поток: <strong>скоро</strong></span>
                </div>
                <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-muted/50">
                  <Users className="w-5 h-5 text-accent" />
                  <span className="text-sm">Группы до <strong>25 человек</strong></span>
                </div>
              </div>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Button size="lg" className="gradient-primary text-lg px-8 py-6 rounded-xl hover:opacity-90 transition-opacity group" onClick={() => openModal()}>
                  Записаться на тренинг
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Button>
              </div>
              <p className="text-xs text-muted-foreground mt-6">
                Возврат при отказе за 14 дней до старта
              </p>
            </CardContent>
          </Card>
        </FadeInUp>
      </div>
    </section>
  );
}
