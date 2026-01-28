"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/animations";
import { Quote, Send, Linkedin } from "lucide-react";

const speakers = [
  {
    name: "Антон Бархан",
    role: "Senior AI-Architect NLMK",
    desc: "Эксперт по корпоративному внедрению LLM-решений",
    avatar: "А",
    color: "bg-primary",
  },
  {
    name: "Азиза Гензер",
    role: "Управляющий партнёр Genzer&partners",
    desc: "Эксперт в области AI для юридической работы",
    avatar: "А",
    color: "bg-accent",
  },
];

export function Author() {
  return (
    <section id="author" className="section-padding relative overflow-hidden bg-card/30">
      <div className="absolute top-1/2 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">Ведущие</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Ведущие <span className="gradient-text">тренинга</span>
          </h2>
        </FadeInUp>
        <StaggerContainer className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto mb-8" staggerDelay={0.1}>
          {speakers.map((s, i) => (
            <StaggerItem key={i}>
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 overflow-hidden">
                <CardContent className="p-6 md:p-8">
                  <div className="flex items-start gap-4 mb-4">
                    <div className={`w-16 h-16 rounded-full ${s.color} flex items-center justify-center shrink-0`}>
                      <span className="text-2xl font-bold text-white">{s.avatar}</span>
                    </div>
                    <div>
                      <h3 className="text-xl font-bold">{s.name}</h3>
                      <p className="text-sm text-primary font-medium">{s.role}</p>
                      <p className="text-sm text-muted-foreground mt-1">{s.desc}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <FadeInUp>
          <Card className="max-w-3xl mx-auto bg-card/50 backdrop-blur-sm border-border/50">
            <CardContent className="p-6 md:p-8">
              <Quote className="w-8 h-8 text-primary/30 mb-3" />
              <blockquote className="text-lg leading-relaxed text-muted-foreground italic">
                «Тренинг поможет юристам за 3 дня научиться пользоваться искусственным интеллектом без привязки к конкретному решению: качественно писать промпты для создания, сравнения и проверки документов и ускорять работу с документами, пакетами документов, расчётами и нестандартными задачами.»
              </blockquote>
            </CardContent>
          </Card>
        </FadeInUp>
      </div>
    </section>
  );
}
