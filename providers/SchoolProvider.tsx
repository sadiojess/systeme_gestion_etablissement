// providers/SchoolProvider.tsx
"use client";
import { createContext, useContext, ReactNode } from "react";
import { useAppStore } from "@/store/useAppStore";
import { redirect } from "next/navigation";

const SchoolContext = createContext<{ schoolId: string } | null>(null);

export const SchoolProvider = ({ children }: { children: ReactNode }) => {
  const user = useAppStore((state: { user: any }) => state.user);

  // Sécurité : Si pas de session ou pas de schoolId, on déconnecte
  if (!user || !user.schoolId) {
    redirect("/login");
    return null;
  }

  return (
    <SchoolContext.Provider value={{ schoolId: user.schoolId }}>
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context)
    throw new Error("useSchool doit être utilisé dans un SchoolProvider");
  return context;
};
