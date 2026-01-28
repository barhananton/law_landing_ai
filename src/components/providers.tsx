"use client";
import { LeadModalProvider } from "@/components/lead-modal-context";
import { LeadModal } from "@/components/lead-modal";
import { ReactNode } from "react";
export function Providers({ children }: { children: ReactNode }) {
  return (
    <LeadModalProvider>
      {children}
      <LeadModal />
    </LeadModalProvider>
  );
}
