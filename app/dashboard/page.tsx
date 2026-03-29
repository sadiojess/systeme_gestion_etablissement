"use client";

import React, { useState } from "react";
// Importation du Shell Global (Sidebar + Header + Footer)
import { DashboardShell } from "@/components/dashboard/DashboardShell";

// Importation de toutes les vues par rôle depuis le répertoire /roles
import { PromoterView } from "@/roles/PromoterView";
import { ProviseurView } from "@/roles/ProviseurView";
import { CenseurView } from "@/roles/CenseurView";
import { SurveillantView } from "@/roles/SurveillantView";
import { ComptableView } from "@/roles/ComptableView";
import { SecretaireView } from "@/roles/SecretaireView";
import { IntendantView } from "@/roles/IntendantView";
import { EnseignantView } from "@/roles/EnseignantView";
import { ParentView } from "@/roles/ParentView";
import { EleveView } from "@/roles/EleveView";

// Liste des rôles autorisés pour TypeScript
type UserRole =
  | "Promoteur"
  | "Proviseur"
  | "Censeur"
  | "Surveillant"
  | "Comptable"
  | "Secretaire"
  | "Intendant"
  | "Enseignant"
  | "Parent"
  | "Eleve";

export default function DashboardPage() {
  /**
   * État simulé du rôle utilisateur.
   * Dans une version de production, ce rôle proviendrait de votre
   * système d'authentification (ex: NextAuth.js ou Clerk).
   */
  const [userRole] = useState<UserRole>("Enseignant");

  /**
   * Fonction de rendu conditionnel :
   * Elle injecte la bonne interface dans le DashboardShell sans omission.
   */
  const renderView = () => {
    switch (userRole) {
      case "Promoteur":
        return <PromoterView />;
      case "Proviseur":
        return <ProviseurView />;
      case "Censeur":
        return <CenseurView />;
      case "Surveillant":
        return <SurveillantView />;
      case "Comptable":
        return <ComptableView />;
      case "Secretaire":
        return <SecretaireView />;
      case "Intendant":
        return <IntendantView />;
      case "Enseignant":
        return <EnseignantView />;
      case "Parent":
        return <ParentView />;
      case "Eleve":
        return <EleveView />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-full text-slate-500">
            <h2 className="text-xl font-bold">Accès non autorisé</h2>
            <p className="text-sm">
              Veuillez contacter l'administrateur de votre établissement.
            </p>
          </div>
        );
    }
  };

  return (
    /**
     * DashboardShell contient la Sidebar (avec le menu adapté au rôle),
     * le Header (avec le profil et la recherche) et le Footer.
     * Le contenu principal (children) est encapsulé dans la div premium à bordures arrondies.
     */
    <DashboardShell role={userRole}>{renderView()}</DashboardShell>
  );
}
