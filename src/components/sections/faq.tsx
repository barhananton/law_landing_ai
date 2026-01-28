"use client";
import { Badge } from "@/components/ui/badge";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { FadeInUp } from "@/components/animations";
import { HelpCircle } from "lucide-react";

const faqCategories = [
  {
    title: "Про уровень подготовки",
    questions: [
      {
        question: "Нужны ли технические знания?",
        answer: "Нет. Тренинг рассчитан на юристов без опыта в ИИ. Мы начинаем с основ и показываем инструменты с нуля. Достаточно уметь пользоваться браузером и текстовыми редакторами.",
      },
      {
        question: "Подойдёт ли тем, кто уже пробовал ChatGPT?",
        answer: "Да. Мы идём дальше: промпт-инжиниринг под юридические задачи, анализ договоров, RAG, этика и внедрение в практику. Опыт с ChatGPT только поможет.",
      },
    ],
  },
  {
    title: "Про формат",
    questions: [
      {
        question: "Как проходит очный формат?",
        answer: "Три полных дня в учебном классе. Лекции, демонстрации и практикумы за компьютерами. Кофе-брейки и обед включены. Адрес и расписание высылаются после записи.",
      },
      {
        question: "Как проходит онлайн?",
        answer: "Три дня в формате живой трансляции. Участники подключаются по ссылке, выполняют практикумы у себя и задают вопросы в чате и по голосу. Записи доступны после каждого дня.",
      },
      {
        question: "Можно ли пропустить день?",
        answer: "Рекомендуем участвовать во всех трёх днях подряд — программа последовательная. При онлайн-формате можно пересмотреть запись пропущенного дня.",
      },
    ],
  },
  {
    title: "Про конфиденциальность и этику",
    questions: [
      {
        question: "Безопасно ли загружать документы в ИИ?",
        answer: "На тренинге разбираем, какие данные можно и нельзя загружать в публичные ИИ-сервисы, как работать с конфиденциальной информацией и какие инструменты подходят для внутренних баз.",
      },
      {
        question: "Кто несёт ответственность за результат ИИ?",
        answer: "Всегда юрист. ИИ — инструмент; проверка, доработка и ответственность за выводы остаются за специалистом. Этому подходу мы уделяем отдельное внимание.",
      },
    ],
  },
  {
    title: "Про оплату",
    questions: [
      {
        question: "Есть ли рассрочка?",
        answer: "Возможность рассрочки уточняйте при записи. Часто доступна оплата в два этапа до начала тренинга.",
      },
      {
        question: "Можно ли вернуть деньги?",
        answer: "Да. Если вы откажетесь от участия не менее чем за 14 дней до старта, мы вернём оплату за вычетом комиссии (если применимо). Детали — в договоре.",
      },
    ],
  },
];

export function FAQ() {
  return (
    <section id="faq" className="section-padding relative overflow-hidden bg-card/30">
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 bg-accent/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">
            <HelpCircle className="w-3 h-3 mr-1" />
            FAQ
          </Badge>
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Частые <span className="gradient-text">вопросы</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Ответы на популярные вопросы о тренинге
          </p>
        </FadeInUp>
        <div className="max-w-4xl mx-auto space-y-6">
          {faqCategories.map((category, categoryIndex) => (
            <FadeInUp key={categoryIndex} delay={categoryIndex * 0.1}>
              <div className="mb-6">
                <h3 className="text-xl font-semibold mb-4 text-primary">{category.title}</h3>
                <Accordion type="single" collapsible className="space-y-2">
                  {category.questions.map((item, questionIndex) => (
                    <AccordionItem
                      key={questionIndex}
                      value={`${categoryIndex}-${questionIndex}`}
                      className="bg-card/50 backdrop-blur-sm border border-border/50 rounded-xl px-6 data-[state=open]:border-primary/30"
                    >
                      <AccordionTrigger className="hover:no-underline text-left py-4">{item.question}</AccordionTrigger>
                      <AccordionContent className="text-muted-foreground pb-4 whitespace-pre-line">{item.answer}</AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </div>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
