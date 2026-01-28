"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/animations";
import { Quote, Star, MapPin, Briefcase } from "lucide-react";

const testimonials = [
  {
    name: "Мария",
    age: "38 лет",
    location: "Москва",
    role: "Партнёр юридической фирмы",
    avatar: "М",
    quote: "После тренинга внедрила ИИ для первичного поиска судебной практики и черновиков заключений. Время на рутину сократилось примерно на 30%. Главное — научилась чётко формулировать промпты и всегда проверять результат.",
    result: "Экономия времени на рутине, чёткий workflow с ИИ",
    color: "bg-primary",
  },
  {
    name: "Алексей",
    age: "34 года",
    location: "Санкт-Петербург",
    role: "Корпоративный юрист",
    avatar: "А",
    quote: "Due diligence по объёмным сделкам стал быстрее: ИИ помогает делать выжимки и выделять риски. Тренинг дал и инструменты, и понимание границ — что можно доверять ИИ, а что обязательно проверять самому.",
    result: "Ускорение due diligence, понятные границы применения ИИ",
    color: "bg-accent",
  },
  {
    name: "Елена",
    age: "42 года",
    location: "Казань",
    role: "Адвокат",
    avatar: "Е",
    quote: "Раньше боялась, что ИИ «подменит» юриста. После тренинга вижу его как помощника: черновики, поиск практики, структурирование — делаю сама быстрее и с контролем качества.",
    result: "Уверенное использование ИИ в повседневной практике",
    color: "bg-chart-3",
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="section-padding relative overflow-hidden">
      <div className="absolute top-1/4 left-0 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">
            <Star className="w-3 h-3 mr-1" />
            Отзывы
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Результаты <span className="gradient-text">участников</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Опыт юристов, которые прошли тренинг и внедрили ИИ в практику
          </p>
        </FadeInUp>
        <StaggerContainer className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto" staggerDelay={0.15}>
          {testimonials.map((testimonial, index) => (
            <StaggerItem key={index}>
              <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 card-hover">
                <CardContent className="p-6 flex flex-col h-full">
                  <div className="flex items-start gap-4 mb-6">
                    <div className={`w-14 h-14 rounded-full ${testimonial.color} flex items-center justify-center shrink-0`}>
                      <span className="text-xl font-bold text-white">{testimonial.avatar}</span>
                    </div>
                    <div>
                      <h4 className="font-semibold">{testimonial.name}, {testimonial.age}</h4>
                      <p className="text-sm text-muted-foreground flex items-center gap-1">
                        <MapPin className="w-3 h-3" />
                        {testimonial.location}
                      </p>
                      <Badge variant="outline" className="mt-2 text-xs">{testimonial.role}</Badge>
                    </div>
                  </div>
                  <div className="flex-1 mb-6">
                    <Quote className="w-8 h-8 text-primary/20 mb-3" />
                    <blockquote className="text-muted-foreground leading-relaxed">«{testimonial.quote}»</blockquote>
                  </div>
                  <div className="pt-4 border-t border-border/50">
                    <p className="text-sm text-muted-foreground mb-1">Результат:</p>
                    <p className="font-medium flex items-center gap-2">
                      <Briefcase className="w-4 h-4 text-primary" />
                      {testimonial.result}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
