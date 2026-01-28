"use client";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeInUp } from "@/components/animations";
import { MessageSquare, Mail, Phone, Send } from "lucide-react";

const contacts = [
  { icon: Send, label: "Telegram", value: "@mariespivak", href: "https://t.me/mariespivak" },
  { icon: Mail, label: "Email", value: "spivak@genzerpartners.ru", href: "mailto:spivak@genzerpartners.ru" },
  { icon: Phone, label: "Телефон", value: "+7 996-368-6889", href: "tel:+79963686889" },
];

export function Contact() {
  return (
    <section id="contact" className="section-padding relative overflow-hidden bg-card/30">
      <div className="absolute top-0 left-1/4 w-72 h-72 bg-primary/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-4 relative z-10">
        <FadeInUp className="text-center mb-8">
          <Badge variant="outline" className="mb-4">
            <MessageSquare className="w-3 h-3 mr-1" />
            Контакты
          </Badge>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Контактные <span className="gradient-text">данные</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-xl mx-auto">
            Мария Спивак — управляющий менеджер. Свяжитесь любым удобным способом.
          </p>
        </FadeInUp>
        <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
          {contacts.map((contact, index) => (
            <FadeInUp key={index} delay={index * 0.1}>
              <a href={contact.href} target="_blank" rel="noopener noreferrer">
                <Card className="h-full bg-card/50 backdrop-blur-sm border-border/50 card-hover cursor-pointer">
                  <CardContent className="p-6 text-center">
                    <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mx-auto mb-4">
                      <contact.icon className="w-7 h-7 text-primary" />
                    </div>
                    <p className="font-semibold mb-1">{contact.label}</p>
                    <p className="text-sm text-muted-foreground">{contact.value}</p>
                  </CardContent>
                </Card>
              </a>
            </FadeInUp>
          ))}
        </div>
      </div>
    </section>
  );
}
