"use client";

import React, { useState } from "react";
import { DashboardShell } from "@/components/dashboard/DashboardShell";

// Importation de tes composants de rôles
import { EnseignantView } from "@/roles/EnseignantView";
import { SecretaireView } from "@/roles/SecretaireView";
import { ComptableView } from "@/roles/ComptableView";
import { ParentView } from "@/roles/ParentView";
import { EleveView } from "@/roles/EleveView";
import { IntendantView } from "@/roles/IntendantView";
import { ProviseurView } from "@/roles/ProviseurView";
import { CenseurView } from "@/roles/CenseurView";
import { SurveillantView } from "@/roles/SurveillantView";
import { PromoterView } from "@/roles/PromoterView";

export default function DemoFrontend() {
  // État pour piloter la démo
  const [currentRole, setCurrentRole] = useState("Enseignant");

  // Logique de rendu des vues que nous avons conçues
  const renderView = () => {
    switch (currentRole) {
      case "Enseignant":
        return <EnseignantView />;
      case "Secretaire":
        return <SecretaireView />;
      case "Comptable":
        return <ComptableView />;
      case "Parent":
        return <ParentView />;
      case "Eleve":
        return <EleveView />;
      case "Intendant":
        return <IntendantView />;
      case "Censeur":
        return <CenseurView />;
      case "Surveillant":
        return <SurveillantView />;
      case "Proviseur":
        return <ProviseurView />;
      case "Promoteur":
        return <PromoterView />;
      default:
        return <EnseignantView />;
    }
  };

  return (
    <div className="relative w-full h-screen">
      {/* 
        UTILISATION DE TON DASHBOARD SHELL 
        Il contient la Sidebar et le Header que nous avons codés.
      */}
      <DashboardShell role={currentRole}>{renderView()}</DashboardShell>

      {/* 
        SÉLECTEUR DE DÉMO (Uniquement pour tester le frontend) 
        Ce petit panneau flottant te permet de voir comment chaque interface 
        se comporte sans changer de page.
      */}
      <div className="fixed bottom-4 right-4 bg-slate-900 text-white p-4 rounded-sm shadow-sm z-[100] border border-white/10 backdrop-blur-md opacity-50 hover:opacity-100 transition-opacity">
        <p className="text-[10px] font-bold uppercase tracking-widest mb-3 text-slate-400">
          Mode Démo : Changer de Rôle
        </p>
        <div className="grid grid-cols-2 gap-2">
          {[
            "Enseignant",
            "Secretaire",
            "Comptable",
            "Parent",
            "Eleve",
            "Intendant",
            "Proviseur",
            "Surveillant",
            "Censeur",
            "Promoteur",
          ].map((role) => (
            <button
              key={role}
              onClick={() => setCurrentRole(role)}
              className={`px-3 py-1.5 rounded-sm text-xs font-bold transition-all ${
                currentRole === role
                  ? "bg-indigo-600 text-white"
                  : "bg-white/10 text-slate-300 hover:bg-white/20"
              }`}
            >
              {role}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
