// components/dashboard/DashboardShell.tsx
"use client";
import { ReactNode } from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";

// calcul de l'annee en cours
const currentYear = new Date().getFullYear();

export const DashboardShell = ({
  children,
  role,
}: {
  children: ReactNode;
  role: string;
}) => {
  return (
    <div className="flex h-screen w-full bg-[#f6f9fc] overflow-hidden font-sans selection:bg-indigo-100">
      {/* 1. Sidebar - Fixe à gauche avec trait fin */}
      <Sidebar role={role} />

      {/* 2. Zone de contenu principale */}
      <div className="flex flex-col flex-1 min-w-0">
        {/* Header - Fixe en haut avec trait fin */}
        <Header role={role} />

        {/* Espace de travail avec padding interne */}
        <main className="flex-1 p-6 overflow-hidden">
          {/* Conteneur de contenu "Premium Card" */}
          <div className="h-full w-full bg-white border border-slate-200 rounded-sm flex flex-col overflow-hidden">
            {children}
          </div>
        </main>

        {/* Footer minimaliste intégré sous le contenu ou dans la div */}
        <footer className="px-8 py-3 bg-white border-t border-slate-100 flex justify-between items-center text-[11px] font-medium text-slate-400 uppercase tracking-widest">
          <span>&copy; {currentYear} EduFlow Inc.</span>
          <div className="flex gap-4">
            <span>Statut Système: Opérationnel</span>
            <span className="text-indigo-500">v1.0.4</span>
          </div>
        </footer>
      </div>
    </div>
  );
};
