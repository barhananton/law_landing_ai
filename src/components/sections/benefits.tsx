"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/animations";
import { Video, FileCode, MessageSquare, HelpCircle, CheckCircle, Clock, Gift, BookOpen, FileText } from "lucide-react";

const materials = [
  { icon: Video, label: "Записи занятий", value: "Доступ ко всем трём дням на платформе Getcourse" },
  { icon: FileCode, label: "Практика на платформе", value: "Тестирование ИИ без привязки к корпоративному решению" },
  { icon: FileText, label: "Готовые решения и шпаргалки", value: "Инструкции и шаблонные промпты останутся у вас" },
];

const support = [
  { icon: MessageSquare, label: "Чат участников", description: "Обмен опытом и ответы на вопросы" },
  { icon: HelpCircle, label: "Q&A в ходе тренинга", description: "Составляем промпты вместе под ваши кейсы" },
  { icon: Clock, label: "Пост-сопровождение", description: "1 месяц доступа к ИИ для обучения промптам после тренинга" },
];

const bonuses = [
  { icon: BookOpen, title: "Готовые решения и инструкции", description: "Останутся у вас после тренинга для повседневной работы" },
  { icon: FileText, title: "1 месяц доступа к ИИ", description: "Для закрепления промптов и практики на платформе" },
];

export function Benefits() {
  return (
    <section id="benefits" className="section-padding relative overflow-hidden bg-card/30">
      <div className="absolute top-1/4 right-0 w-72 h-72 bg-chart-3/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">
            <Gift className="w-3 h-3 mr-1" />
            Что входит в тренинг
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Что вы <span className="gradient-text">получите</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Материалы, поддержка и бонусы для закрепления навыков
          </p>
        </FadeInUp>

        <FadeInUp className="mb-8">
          <Card className="max-w-4xl mx-auto bg-primary/5 border-primary/20">
            <CardHeader>
              <CardTitle className="text-xl">Результаты тренинга</CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="grid sm:grid-cols-2 gap-4">
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Юристы владеют промптами и умеют создавать, проверять и сравнивать документы</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Юристы тестируют ИИ на платформе</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>1 месяц доступа к ИИ для обучения промптам после тренинга</span>
                </li>
                <li className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>Готовые решения, инструкции и шпаргалки останутся у вас</span>
                </li>
              </ul>
            </CardContent>
          </Card>
        </FadeInUp>

        <FadeInUp className="mb-8">
          <Card className="max-w-4xl mx-auto bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="text-xl">Материалы тренинга</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {materials.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <div>
                      <p className="font-semibold">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.value}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeInUp>

        <FadeInUp className="mb-8">
          <Card className="max-w-4xl mx-auto bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="text-xl">Поддержка</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid sm:grid-cols-2 gap-6">
                {support.map((item, index) => (
                  <div key={index} className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-accent/10 flex items-center justify-center shrink-0">
                      <item.icon className="w-6 h-6 text-accent" />
                    </div>
                    <div>
                      <p className="font-semibold">{item.label}</p>
                      <p className="text-sm text-muted-foreground">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeInUp>

        <FadeInUp className="text-center mb-8">
          <h3 className="text-2xl md:text-3xl font-bold">
            <span className="gradient-text">Бонусы</span> к тренингу
          </h3>
        </FadeInUp>
        <StaggerContainer className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto" staggerDelay={0.1}>
          {bonuses.map((bonus, index) => (
            <StaggerItem key={index}>
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 card-hover">
                <CardContent className="p-6">
                  <div className="w-12 h-12 rounded-xl bg-chart-3/10 flex items-center justify-center mb-4">
                    <bonus.icon className="w-6 h-6 text-chart-3" />
                  </div>
                  <h4 className="font-semibold mb-2">{bonus.title}</h4>
                  <p className="text-sm text-muted-foreground">{bonus.description}</p>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
