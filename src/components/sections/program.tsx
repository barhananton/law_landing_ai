"use client";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/animations";
import { BookOpen, CheckCircle2, Clock, FileSearch, Cpu } from "lucide-react";

const days = [
  {
    id: "day-1",
    number: 1,
    title: "Теоретический контекст и идеальный промпт",
    duration: "День 1",
    icon: BookOpen,
    color: "text-primary",
    bgColor: "bg-primary/10",
    description: "Вводим юристов в теоретический контекст ИИ. Показываем составление идеального промпта: описание контекста, назначение роли для ИИ, работа ИИ с законодательством РФ.",
    topics: [
      "Введение в теоретический контекст применения ИИ юристами",
      "Составление идеального промпта: структура и примеры",
      "Описание контекста и назначение роли для ИИ",
      "Работа ИИ с законодательством РФ: возможности и ограничения",
      "Практикум: первые промпты для создания и проверки документов",
    ],
    results: [
      "Понимание, как формулировать задачи для ИИ в юридических задачах",
      "Навык описывать контекст и назначать роль ИИ",
      "Умение учитывать особенности работы ИИ с законодательством РФ",
    ],
  },
  {
    id: "day-2",
    number: 2,
    title: "Составляем промпты вместе: документы и шаблоны",
    duration: "День 2",
    icon: FileSearch,
    color: "text-accent",
    bgColor: "bg-accent/10",
    description: "Составляем промпты вместе для создания, сравнения и проверки документов. Подготовка шаблонных промптов для ежедневного использования.",
    topics: [
      "Промпты для создания документов: договоры, письма, заключения",
      "Промпты для сравнения и проверки документов",
      "Подготовка шаблонных промптов для ежедневного использования",
      "Работа с пакетами документов и расчётами",
      "Практикум: составляем промпты вместе под ваши кейсы",
    ],
    results: [
      "Юристы владеют промптами и умеют создавать, проверять и сравнивать документы",
      "Готовые шаблонные промпты под типовые задачи",
      "Навык работы с документами, пакетами и нестандартными задачами",
    ],
  },
  {
    id: "day-3",
    number: 3,
    title: "Тестирование на платформе и пост-сопровождение",
    duration: "День 3",
    icon: Cpu,
    color: "text-chart-3",
    bgColor: "bg-chart-3/10",
    description: "Даём возможность потестировать ИИ на платформе. Итоговая практика. Пост-сопровождение: 1 месяц доступа к ИИ для обучения промптам.",
    topics: [
      "Тестирование ИИ на платформе: практика без привязки к корпоративному решению",
      "Нестандартные задачи и сложные кейсы",
      "Готовые решения, инструкции и шпаргалки останутся у вас",
      "Пост-сопровождение: 1 месяц доступа к ИИ для обучения промптам",
      "Итоговый практикум и ответы на вопросы",
    ],
    results: [
      "Юристы тестируют ИИ на платформе и закрепляют навыки",
      "1 месяц доступа к ИИ для обучения промптам после тренинга",
      "Готовые решения, инструкции и шпаргалки для повседневной работы",
    ],
  },
];

export function Program() {
  return (
    <section id="program" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">
            <BookOpen className="w-3 h-3 mr-1" />
            Программа тренинга
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Программа <span className="gradient-text">3 дней</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Вводим в теоретический контекст → показываем идеальный промпт → составляем промпты вместе → даём возможность потестировать самостоятельно
          </p>
        </FadeInUp>

        <Tabs defaultValue="day-1" className="max-w-5xl mx-auto">
          <FadeInUp>
            <TabsList className="flex flex-wrap justify-center gap-2 mb-8 bg-transparent h-auto p-0">
              {days.map((day) => (
                <TabsTrigger
                  key={day.id}
                  value={day.id}
                  className="px-4 py-2 rounded-lg data-[state=inactive]:text-muted-foreground data-[state=active]:bg-gradient-to-r data-[state=active]:from-primary data-[state=active]:to-accent data-[state=active]:!text-white data-[state=active]:border-0 data-[state=active]:shadow-md hover:data-[state=inactive]:bg-white/10 hover:data-[state=inactive]:text-foreground"
                >
                  День {day.number}
                </TabsTrigger>
              ))}
            </TabsList>
          </FadeInUp>

          {days.map((day) => (
            <TabsContent key={day.id} value={day.id}>
              <FadeInUp>
                <Card className="bg-card/50 backdrop-blur-sm border-border/50">
                  <CardHeader>
                    <div className="flex flex-col md:flex-row md:items-center gap-4 mb-4">
                      <div className={`w-16 h-16 rounded-2xl ${day.bgColor} flex items-center justify-center`}>
                        <day.icon className={`w-8 h-8 ${day.color}`} />
                      </div>
                      <div className="flex-1">
                        <CardTitle className="text-2xl md:text-3xl mb-2">
                          День {day.number}: {day.title}
                        </CardTitle>
                        <div className="flex flex-wrap gap-3">
                          <Badge variant="secondary" className="gap-1">
                            <Clock className="w-3 h-3" />
                            {day.duration}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <CardDescription className="text-base">{day.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div>
                        <h4 className="font-semibold mb-4 text-lg">Темы дня:</h4>
                        <Accordion type="single" collapsible defaultValue="topics" className="w-full">
                          <AccordionItem value="topics" className="border-none">
                            <AccordionTrigger className="hover:no-underline py-2 text-foreground hover:text-foreground">
                              Показать все темы ({day.topics.length})
                            </AccordionTrigger>
                            <AccordionContent>
                              <ul className="space-y-2">
                                {day.topics.map((topic, index) => (
                                  <li key={index} className="flex items-start gap-2 text-muted-foreground">
                                    <span className="text-primary font-mono text-sm mt-0.5">{day.number}.{index + 1}</span>
                                    {topic}
                                  </li>
                                ))}
                              </ul>
                            </AccordionContent>
                          </AccordionItem>
                        </Accordion>
                      </div>
                      <div>
                        <h4 className="font-semibold mb-4 text-lg">Результат дня:</h4>
                        <ul className="space-y-3">
                          {day.results.map((result, index) => (
                            <li key={index} className="flex items-start gap-3">
                              <CheckCircle2 className={`w-5 h-5 ${day.color} shrink-0 mt-0.5`} />
                              <span>{result}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </FadeInUp>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
