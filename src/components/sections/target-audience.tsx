"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/animations";
import { Scale, Briefcase, Building2, FileCheck, X } from "lucide-react";

const audiences = [
  {
    icon: Scale,
    title: "Юристы и адвокаты",
    description: "Хотите ускорить поиск судебной практики, подготовку документов и анализ договоров. Экономия времени — десятки часов в месяц.",
    color: "text-primary",
    bgColor: "bg-primary/10",
  },
  {
    icon: Briefcase,
    title: "Корпоративные юристы",
    description: "Нужна автоматизация рутины: due diligence, шаблоны, проверка контрактов. ИИ как второй помощник в команде.",
    color: "text-accent",
    bgColor: "bg-accent/10",
  },
  {
    icon: Building2,
    title: "Руководители юридических отделов",
    description: "Ищете способы повысить эффективность подразделения без роста штата. ИИ — инструмент масштабирования.",
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
  },
  {
    icon: FileCheck,
    title: "Нотариусы и юристы в госсекторе",
    description: "Хотите применять ИИ в документообороте и консультировании с учётом требований и ограничений.",
    color: "text-chart-4",
    bgColor: "bg-chart-4/10",
  },
];

const notFor = [
  "Ищете «волшебную кнопку» без усилий и проверки результата",
  "Не готовы выделить 3 полных дня на обучение",
  "Ожидаете замену юристу — ИИ помощник, не замена экспертизе",
];

export function TargetAudience() {
  return (
    <section id="audience" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-primary/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">Целевая аудитория</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Для кого этот <span className="gradient-text">тренинг</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Практический тренинг для юристов, которые хотят применять ИИ в повседневной работе
          </p>
        </FadeInUp>
        <StaggerContainer className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10" staggerDelay={0.1}>
          {audiences.map((audience, index) => (
            <StaggerItem key={index}>
              <Card className="h-full card-hover bg-card/50 backdrop-blur-sm border-border/50">
                <CardHeader>
                  <div className={`w-14 h-14 rounded-2xl ${audience.bgColor} flex items-center justify-center mb-4`}>
                    <audience.icon className={`w-7 h-7 ${audience.color}`} />
                  </div>
                  <CardTitle className="text-xl">{audience.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-base leading-relaxed">{audience.description}</CardDescription>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
        <FadeInUp>
          <Card className="max-w-3xl mx-auto bg-destructive/5 border-destructive/20">
            <CardHeader>
              <CardTitle className="text-xl flex items-center gap-2">
                <X className="w-5 h-5 text-destructive" />
                Тренинг НЕ подойдёт, если вы:
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-3">
                {notFor.map((item, index) => (
                  <li key={index} className="flex items-start gap-3 text-muted-foreground">
                    <span className="w-1.5 h-1.5 rounded-full bg-destructive/50 mt-2 shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        </FadeInUp>
      </div>
    </section>
  );
}
