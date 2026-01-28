"use client";
import { Separator } from "@/components/ui/separator";
import { Scale, Send, Linkedin } from "lucide-react";

const links = [
  { label: "Программа", href: "#program" },
  { label: "Стоимость", href: "#pricing" },
  { label: "Отзывы", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
  { label: "Контакты", href: "#contact" },
];

const socials = [
  { icon: Send, label: "Telegram", href: "https://t.me/mariespivak" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com" },
];

export function Footer() {
  return (
    <footer className="py-12 bg-card/50 border-t border-border/50">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          <div>
            <a href="#" className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Scale className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl">ИИ В РАБОТЕ ЮРДЕПАРТАМЕНТА</span>
            </a>
            <p className="text-sm text-muted-foreground">
              Искусственный интеллект в работе юридического департамента. 3-дневный тренинг. Genzer&partners.
            </p>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Навигация</h4>
            <ul className="space-y-2">
              {links.map((link, index) => (
                <li key={index}>
                  <a href={link.href} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold mb-4">Соцсети</h4>
            <div className="flex gap-3">
              {socials.map((social, index) => (
                <a key={index} href={social.href} className="w-10 h-10 rounded-xl bg-muted/50 flex items-center justify-center hover:bg-muted transition-colors" aria-label={social.label}>
                  <social.icon className="w-5 h-5 text-muted-foreground" />
                </a>
              ))}
            </div>
          </div>
        </div>
        <Separator className="mb-8" />
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-muted-foreground">
          <p>© 2026 Genzer&partners. Все права защищены.</p>
          <p>Коммерческое предложение СберЛигал</p>
        </div>
      </div>
    </footer>
  );
}
