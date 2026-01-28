"use client";
import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { useLeadModal } from "@/components/lead-modal-context";
import { Scale, Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
  { label: "Для кого", href: "#audience" },
  { label: "Программа", href: "#program" },
  { label: "Стоимость", href: "#pricing" },
  { label: "Отзывы", href: "#testimonials" },
  { label: "FAQ", href: "#faq" },
];

export function Header() {
  const { openModal } = useLeadModal();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "bg-background/80 backdrop-blur-md border-b border-border/50 py-3" : "bg-transparent py-5"}`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-xl gradient-primary flex items-center justify-center">
                <Scale className="w-6 h-6 text-primary-foreground" />
              </div>
              <span className="font-bold text-lg hidden sm:block">ИИ В РАБОТЕ ЮРДЕПАРТАМЕНТА</span>
            </a>
            <nav className="hidden lg:flex items-center gap-1">
              {navLinks.map((link, index) => (
                <a key={index} href={link.href} className="px-4 py-2 text-sm text-muted-foreground hover:text-foreground transition-colors rounded-lg hover:bg-muted/50">
                  {link.label}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <Button className="gradient-primary hover:opacity-90 hidden sm:flex" onClick={() => openModal()}>Записаться</Button>
              <button className="lg:hidden p-2 hover:bg-muted/50 rounded-lg transition-colors" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.2 }} className="fixed inset-0 z-40 lg:hidden">
            <div className="absolute inset-0 bg-background/80 backdrop-blur-md" onClick={() => setIsMobileMenuOpen(false)} />
            <div className="relative bg-card border-b border-border/50 mt-16 p-6">
              <nav className="flex flex-col gap-2">
                {navLinks.map((link, index) => (
                  <a key={index} href={link.href} onClick={() => setIsMobileMenuOpen(false)} className="px-4 py-3 text-lg hover:bg-muted/50 rounded-lg transition-colors">
                    {link.label}
                  </a>
                ))}
                <Button className="gradient-primary hover:opacity-90 mt-4" onClick={() => { openModal(); setIsMobileMenuOpen(false); }}>Записаться</Button>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
