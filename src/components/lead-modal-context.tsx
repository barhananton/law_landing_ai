"use client";
import { createContext, useContext, useState, useCallback, ReactNode } from "react";
type LeadModalContextType = {
  isOpen: boolean;
  openModal: (tariff?: string) => void;
  closeModal: () => void;
  selectedTariff: string | null;
};
const LeadModalContext = createContext<LeadModalContextType | null>(null);
export function LeadModalProvider({ children }: { children: ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [selectedTariff, setSelectedTariff] = useState<string | null>(null);
  const openModal = useCallback((tariff?: string) => {
    setSelectedTariff(tariff ?? null);
    setIsOpen(true);
  }, []);
  const closeModal = useCallback(() => {
    setIsOpen(false);
    setSelectedTariff(null);
  }, []);
  return (
    <LeadModalContext.Provider value={{ isOpen, openModal, closeModal, selectedTariff }}>
      {children}
    </LeadModalContext.Provider>
  );
}
export function useLeadModal() {
  const ctx = useContext(LeadModalContext);
  if (!ctx) throw new Error("useLeadModal must be used within LeadModalProvider");
  return ctx;
}
