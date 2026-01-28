"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GlowingCard } from "@/components/ui/glowing-card";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/animations";
import { ArrowRight, Sparkles, Quote, MessageCircle, Cpu, SearchCheck, FileText } from "lucide-react";
import { motion } from "framer-motion";

const comparison = [
  { before: "Поиск практики вручную по базам", after: "ИИ находит релевантные решения по запросу" },
  { before: "Шаблоны и черновики с нуля", after: "ИИ генерирует черновики для создания, сравнения и проверки документов" },
  { before: "Часы на пакеты документов и расчёты", after: "ИИ ускоряет работу с документами, пакетами и нестандартными задачами" },
  { before: "Нет «полигона» для практики до покупки решения", after: "Тренинг даёт возможность потестировать ИИ до внедрения в компании" },
];

const difficulties = [
  "Составление промптов и описание контекста",
  "Назначение роли для ИИ",
  "Работа ИИ с законодательством РФ",
  "Подготовка шаблонных промптов для ежедневного использования",
];

const howWeConduct = [
  "Вводим юристов в теоретический контекст ИИ",
  "Показываем составление идеального промпта",
  "Составляем промпты вместе",
  "Даём возможность потестировать самостоятельно",
];

const processSteps = [
  { icon: MessageCircle, title: "Вы формулируете задачу", sub: "на обычном языке", glow: "primary" as const, bg: "from-violet-500/20 to-violet-600/5" },
  { icon: Cpu, title: "ИИ обрабатывает", sub: "поиск, генерация, анализ", glow: "accent" as const, bg: "from-pink-500/20 to-pink-600/5" },
  { icon: SearchCheck, title: "Вы проверяете", sub: "и дорабатываете", glow: "teal" as const, bg: "from-teal-500/20 to-teal-600/5" },
  { icon: FileText, title: "Готовый результат", sub: "", glow: "green" as const, bg: "from-emerald-500/20 to-emerald-600/5" },
];

export function WhatIsAI() {
  return (
    <section id="what-is" className="section-padding relative overflow-hidden bg-card/30">
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl translate-x-1/4 translate-y-1/4" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">
            <Sparkles className="w-3 h-3 mr-1" />
            Новый подход
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Что такое <span className="gradient-text">ИИ в работе юридического департамента</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            Тренинг научит пользоваться искусственным интеллектом без привязки к конкретному решению: качественно писать промпты для создания, сравнения и проверки документов и ускорять работу с документами, пакетами документов, расчётами и нестандартными задачами.
          </p>
        </FadeInUp>

        <FadeInUp className="mb-10">
          <h3 className="text-xl font-semibold mb-4 text-center">Основные сложности применения ИИ-технологий юристами</h3>
          <div className="grid sm:grid-cols-2 gap-3 max-w-3xl mx-auto mb-6">
            {difficulties.map((item, i) => (
              <div key={i} className="flex items-start gap-2 p-4 rounded-xl bg-card/50 border border-border/50">
                <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                <span className="text-muted-foreground text-sm">{item}</span>
              </div>
            ))}
          </div>
          <p className="text-center text-sm text-muted-foreground max-w-2xl mx-auto">
            На тренинге мы закрываем эти пробелы и даём «полигон» для практики до покупки решения для компании.
          </p>
        </FadeInUp>

        <FadeInUp className="mb-10">
          <h3 className="text-xl font-semibold mb-4 text-center">Как мы проводим тренинг</h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {howWeConduct.map((item, i) => (
              <div key={i} className="flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-sm">
                <span className="text-primary font-mono">{i + 1}</span>
                {item}
              </div>
            ))}
          </div>
        </FadeInUp>

        <FadeInUp className="mb-10">
          <div className="relative max-w-6xl mx-auto">
            <div className="relative rounded-3xl border border-white/10 bg-gradient-to-br from-card/90 to-card/50 backdrop-blur-xl p-6 md:p-10 overflow-hidden">
              <p className="text-center text-sm uppercase tracking-widest text-muted-foreground mb-8">Как это работает</p>
              <div className="flex flex-col lg:flex-row items-stretch lg:items-center gap-3 lg:gap-1">
                {processSteps.flatMap((step, i) => {
                  const el = (
                    <motion.div
                      key={`step-${i}`}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1, duration: 0.5 }}
                      className="flex-1 min-w-0"
                    >
                      <GlowingCard glowColor={step.glow} className={`bg-gradient-to-br ${step.bg} min-h-[120px] md:min-h-[140px] flex flex-col justify-center`}>
                        <div className="flex flex-col items-center text-center gap-2 md:gap-3 px-3">
                          <div className="w-11 h-11 md:w-14 md:h-14 rounded-xl bg-white/10 flex items-center justify-center shrink-0">
                            <step.icon className="w-5 h-5 md:w-7 md:h-7 text-white" />
                          </div>
                          <div>
                            <p className="font-semibold text-sm md:text-base leading-tight">{step.title}</p>
                            {step.sub ? <p className="text-xs md:text-sm text-muted-foreground mt-0.5">{step.sub}</p> : null}
                          </div>
                        </div>
                      </GlowingCard>
                    </motion.div>
                  );
                  const arrow = i < processSteps.length - 1 ? (
                    <div key={`arr-${i}`} className="flex justify-center shrink-0 py-1 lg:py-0 text-white/40">
                      <ArrowRight className="w-5 h-5 rotate-90 lg:rotate-0" />
                    </div>
                  ) : null;
                  return arrow ? [el, arrow] : [el];
                })}
              </div>
            </div>
          </div>
        </FadeInUp>

        <div className="mb-10">
          <FadeInUp className="text-center mb-6">
            <h3 className="text-2xl md:text-3xl font-bold">
              Почему это работает <span className="gradient-text">сейчас</span>
            </h3>
          </FadeInUp>
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div className="text-center p-4 rounded-xl bg-muted/50">
                <p className="font-semibold text-muted-foreground">Раньше</p>
              </div>
              <div className="text-center p-4 rounded-xl gradient-primary">
                <p className="font-semibold text-primary-foreground">С ИИ</p>
              </div>
            </div>
            <StaggerContainer className="space-y-3" staggerDelay={0.1}>
              {comparison.map((item, index) => (
                <StaggerItem key={index}>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-card border border-border/50">
                      <p className="text-muted-foreground text-sm md:text-base">{item.before}</p>
                    </div>
                    <div className="p-4 rounded-xl bg-card border border-primary/30">
                      <p className="text-foreground text-sm md:text-base">{item.after}</p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerContainer>
          </div>
        </div>

        <FadeInUp className="text-center">
          <h3 className="text-2xl md:text-3xl font-bold mb-6">Что говорят эксперты</h3>
          <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
            <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 card-hover">
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-primary/30 mb-4" />
                <blockquote className="text-lg md:text-xl mb-6 leading-relaxed">
                  «ИИ не заменит юристов, но юристы, использующие ИИ, заменят тех, кто не использует.»
                </blockquote>
                <p className="text-sm text-muted-foreground">— Общепринятый тезис в legal tech</p>
              </CardContent>
            </Card>
            <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 card-hover">
              <CardContent className="p-8">
                <Quote className="w-10 h-10 text-primary/30 mb-4" />
                <blockquote className="text-lg md:text-xl mb-6 leading-relaxed">
                  «Ключ — не слепо доверять ИИ, а встраивать его в процесс с проверкой и ответственностью юриста.»
                </blockquote>
                <p className="text-sm text-muted-foreground">— Подход тренинга</p>
              </CardContent>
            </Card>
          </div>
        </FadeInUp>
      </div>
    </section>
  );
}
