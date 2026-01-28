"use client";
import { useState } from "react";
import { useLeadModal } from "@/components/lead-modal-context";
import { Button } from "@/components/ui/button";
import { X } from "lucide-react";
import { cn } from "@/lib/utils";

export function LeadModal() {
  const { isOpen, closeModal, selectedTariff } = useLeadModal();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: phone.trim(),
          email: email.trim(),
          message: message.trim() || undefined,
          tariff: selectedTariff || undefined,
        }),
      });
      if (!res.ok) throw new Error("Ошибка отправки");
      setStatus("success");
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
      setTimeout(() => { closeModal(); setStatus("idle"); }, 2000);
    } catch {
      setStatus("error");
    }
  };

  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm" onClick={(e) => e.target === e.currentTarget && closeModal()}>
      <div className={cn("relative w-full max-w-md rounded-2xl border border-border bg-card p-6 shadow-xl")} onClick={(e) => e.stopPropagation()}>
        <button type="button" onClick={closeModal} className="absolute right-4 top-4 rounded-lg p-1 text-muted-foreground hover:text-foreground" aria-label="Закрыть">
          <X className="h-5 w-5" />
        </button>
        <h2 className="text-xl font-bold mb-1">Оставить заявку</h2>
        <p className="text-sm text-muted-foreground mb-6">Оставьте контакты — перезвоним и ответим на вопросы.</p>
        {selectedTariff && <p className="text-sm text-primary font-medium mb-4">Формат: {selectedTariff}</p>}
        {status === "success" ? (
          <p className="py-8 text-center text-green-600 dark:text-green-400 font-medium">Заявка отправлена. Мы свяжемся с вами в ближайшее время.</p>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="lead-name" className="block text-sm font-medium mb-1.5">Имя</label>
              <input id="lead-name" type="text" required value={name} onChange={(e) => setName(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Как к вам обращаться" />
            </div>
            <div>
              <label htmlFor="lead-phone" className="block text-sm font-medium mb-1.5">Телефон</label>
              <input id="lead-phone" type="tel" required value={phone} onChange={(e) => setPhone(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="+7 (999) 123-45-67" />
            </div>
            <div>
              <label htmlFor="lead-email" className="block text-sm font-medium mb-1.5">Email</label>
              <input id="lead-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring" placeholder="mail@example.com" />
            </div>
            <div>
              <label htmlFor="lead-message" className="block text-sm font-medium mb-1.5">Комментарий (необязательно)</label>
              <textarea id="lead-message" value={message} onChange={(e) => setMessage(e.target.value)} rows={2} className="w-full rounded-lg border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring resize-none" placeholder="Вопрос или пожелание" />
            </div>
            {status === "error" && <p className="text-sm text-destructive">Не удалось отправить. Попробуйте ещё раз.</p>}
            <div className="flex gap-3 pt-2">
              <Button type="submit" className="flex-1 gradient-primary hover:opacity-90" disabled={status === "loading"}>{status === "loading" ? "Отправка…" : "Отправить заявку"}</Button>
              <Button type="button" variant="outline" onClick={closeModal}>Отмена</Button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
