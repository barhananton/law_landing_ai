"use client";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeInUp, StaggerContainer, StaggerItem } from "@/components/animations";
import { useLeadModal } from "@/components/lead-modal-context";
import { Check, MapPin, Monitor } from "lucide-react";

const plans = [
  {
    id: "offline",
    name: "Офлайн",
    icon: MapPin,
    price: "250 000",
    popular: true,
    description: "Живое общение и проведение тренинга в вашем офисе",
    features: [
      { text: "3 дня тренинга в вашем офисе", included: true },
      { text: "Запись и доступ на платформе Getcourse", included: true },
      { text: "Составляем промпты вместе, практика на платформе", included: true },
      { text: "1 месяц доступа к ИИ для обучения промптам", included: true },
      { text: "Готовые решения, инструкции и шпаргалки", included: true },
    ],
  },
  {
    id: "online",
    name: "Онлайн",
    icon: Monitor,
    price: "200 000",
    popular: false,
    description: "Тренинг в Zoom, запись и доступ на платформе Getcourse",
    features: [
      { text: "3 дня тренинга в Zoom", included: true },
      { text: "Запись мероприятия и доступ на платформе Getcourse", included: true },
      { text: "Составляем промпты вместе, тестирование на платформе", included: true },
      { text: "1 месяц доступа к ИИ для обучения промптам", included: true },
      { text: "Готовые решения, инструкции и шпаргалки", included: true },
    ],
  },
];

export function Pricing() {
  const { openModal } = useLeadModal();
  return (
    <section id="pricing" className="section-padding relative overflow-hidden">
      <div className="absolute top-0 left-1/2 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-x-1/2" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-accent/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">Стоимость</Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Выберите <span className="gradient-text">формат</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Офлайн — в вашем офисе, 250 000 ₽. Онлайн — в Zoom с записью на Getcourse, 200 000 ₽.
          </p>
        </FadeInUp>

        <StaggerContainer className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto mb-10" staggerDelay={0.1}>
          {plans.map((plan) => (
            <StaggerItem key={plan.id}>
              <Card className={`h-full flex flex-col bg-card/50 backdrop-blur-sm border-border/50 card-hover relative ${plan.popular ? "border-primary shadow-lg shadow-primary/10" : ""}`}>
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge className="gradient-primary text-primary-foreground">Популярный</Badge>
                  </div>
                )}
                <CardHeader className="text-center pb-4">
                  <div className={`w-14 h-14 rounded-2xl mx-auto mb-4 flex items-center justify-center ${plan.popular ? "gradient-primary" : "bg-primary/10"}`}>
                    <plan.icon className={`w-7 h-7 ${plan.popular ? "text-primary-foreground" : "text-primary"}`} />
                  </div>
                  <CardTitle className="text-2xl">{plan.name}</CardTitle>
                  <CardDescription className="text-sm">{plan.description}</CardDescription>
                </CardHeader>
                <CardContent className="flex-1">
                  <div className="text-center mb-6">
                    <p className="text-4xl font-bold">
                      {plan.price} <span className="text-xl">₽</span>
                    </p>
                  </div>
                  <ul className="space-y-3">
                    {plan.features.map((feature, index) => (
                      <li key={index} className="flex items-start gap-3 text-sm">
                        <Check className="w-5 h-5 text-chart-5 shrink-0 mt-0.5" />
                        <span>{feature.text}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
                <CardFooter className="flex flex-col gap-3">
                  <Button
                    className={`w-full ${plan.popular ? "gradient-primary hover:opacity-90 text-white" : "hover:bg-primary/25 hover:text-white hover:border-primary/50"}`}
                    variant={plan.popular ? "default" : "outline"}
                    size="lg"
                    onClick={() => openModal(plan.name)}
                  >
                    Записаться
                  </Button>
                  <p className="text-xs text-center text-muted-foreground">{plan.description}</p>
                </CardFooter>
              </Card>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
