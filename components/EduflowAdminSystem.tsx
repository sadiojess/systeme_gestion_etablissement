"use client";

import React from "react";
import { ChevronRight, Rocket, BarChart3, ShieldCheck } from "lucide-react";

const StripeSaaSSection = () => {
  return (
    <section className="max-w-[1100px] mx-auto py-16 px-8 bg-white font-sans antialiased">
      {/* 1. HEADER SECTION */}
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-12">
        <div className="md:w-1/2">
          <h2 className="text-[26px] font-bold text-[#1a1f36] leading-[1.2] mb-6 max-w-[450px]">
            Faites de votre réseau d'écoles un système d'exploitation
            pédagogique complet
          </h2>
          <button className="bg-[#635bff] text-white px-4 py-1.5 rounded-md font-bold text-[13px] flex items-center gap-1 hover:bg-[#0a2540] transition-colors shadow-sm">
            Eduflow pour réseaux scolaires <ChevronRight size={14} />
          </button>
        </div>
        <div className="md:w-1/2">
          <p className="text-[14px] leading-relaxed text-[#424770] font-medium max-w-[420px]">
            Des plus grands lycées publics aux réseaux d'écoles privées
            d'excellence, les plateformes scolaires utilisent Eduflow pour
            unifier leur gestion administrative, pédagogique et financière.
          </p>
        </div>
      </div>

      {/* 2. MAIN VISUAL (GRADIENT + DASHBOARD + CODE TIPS) */}
      <div className="relative w-full h-[440px] rounded-sm overflow-hidden mb-16 shadow-sm border border-gray-100 bg-gradient-to-r from-[#e3a7ff] via-[#ff8ab3] to-[#ffc95e]">
        {/* Simulated Browser Frame */}
        <div className="absolute top-16 left-1/2 -translate-x-1/2 w-[85%] h-full bg-white rounded-t-sm shadow-2xl border-t border-x border-gray-100 p-4">
          <div className="flex items-center gap-1.5 mb-6 opacity-40">
            <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
            <div className="w-1.5 h-1.5 rounded-full bg-gray-400"></div>
            <div className="ml-4 h-3 w-40 bg-gray-100 rounded-full"></div>
          </div>
          {/* Dashboard Content Mockup */}
          <div className="flex gap-4">
            <div className="w-1/4 h-64 bg-[#f6f9fc] rounded-sm"></div>
            <div className="flex-1 space-y-4">
              <div className="h-20 w-full bg-[#fff5f8] rounded-sm border border-pink-100"></div>
              <div className="h-40 w-full bg-white border border-gray-50 rounded-sm shadow-sm"></div>
            </div>
          </div>
        </div>

        {/* Floating Code Tooltips - Compact & Small */}
        {/* Tip: Inscriptions */}
        <div className="absolute left-[8%] top-[45%] w-[210px] bg-white rounded-sm shadow-xl p-3 border border-gray-50 z-20 scale-[0.85]">
          <p className="text-[9px] font-bold text-[#1a1f36] mb-1">
            Inscriptions
          </p>
          <p className="text-[8px] text-gray-400 mb-2 leading-tight">
            Gérez les dossiers d'inscription et validez les documents officiels.
          </p>
          <code className="text-[8px] font-mono text-blue-600 bg-blue-50/50 p-1 block rounded-sm">
            eduflowInstance.
            <span className="text-purple-600">validate</span>(
            <span className="text-green-600">'enrollment-file'</span>);
          </code>
        </div>

        {/* Tip: Alertes Parents */}
        <div className="absolute right-[12%] top-[15%] w-[210px] bg-white rounded-sm shadow-xl p-3 border border-gray-100 z-20 scale-[0.85]">
          <p className="text-[9px] font-bold text-[#1a1f36] mb-1">
            Notifications Parents
          </p>
          <p className="text-[8px] text-gray-400 mb-2 leading-tight">
            Envoyez des SMS ou messages in-app automatisés pour les absences.
          </p>
          <code className="text-[8px] font-mono text-blue-600 bg-blue-50/50 p-1 block rounded-sm">
            eduflowInstance.
            <span className="text-purple-600">send</span>(
            <span className="text-green-600">'parent-alert'</span>);
          </code>
        </div>

        {/* Tip: Notes & Bulletins */}
        <div className="absolute left-[10%] bottom-[12%] w-[220px] bg-white rounded-sm shadow-xl p-3 border border-gray-50 z-20 scale-[0.85]">
          <p className="text-[9px] font-bold text-[#1a1f36] mb-1">Bulletins</p>
          <p className="text-[8px] text-gray-400 mb-2 leading-tight">
            Générez des rapports de performance et des bulletins sécurisés.
          </p>
          <code className="text-[8px] font-mono text-blue-600 bg-blue-50/50 p-1 block rounded-sm">
            eduflowInstance.
            <span className="text-purple-600">generate</span>(
            <span className="text-green-600">'report-card'</span>);
          </code>
        </div>

        {/* Tip: Finance & Paye */}
        <div className="absolute right-[5%] bottom-[25%] w-[220px] bg-white rounded-sm shadow-xl p-3 border border-gray-50 z-20 scale-[0.85]">
          <p className="text-[9px] font-bold text-[#1a1f36] mb-1">
            Scolarité & Finance
          </p>
          <p className="text-[8px] text-gray-400 mb-2 leading-tight">
            Suivre les flux financiers et automatiser la paye des vacataires.
          </p>
          <code className="text-[8px] font-mono text-blue-600 bg-blue-50/50 p-1 block rounded-sm">
            eduflowInstance.
            <span className="text-purple-600">sync</span>(
            <span className="text-green-600">'financial-records'</span>
            );
          </code>
        </div>
      </div>

      {/* 3. BOTTOM GRID (3 COLUMNS) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {/* Column 1 */}
        <div className="space-y-4">
          <div className="w-8 h-8 bg-[#f0f0ff] rounded-sm flex items-center justify-center text-[#635bff]">
            <Rocket size={18} />
          </div>
          <h4 className="text-[14px] font-bold text-[#1a1f36]">
            Modernisez votre établissement
          </h4>
          <p className="text-[12px] leading-relaxed text-[#424770] font-medium">
            Lancez et déployez des outils pédagogiques avec une charge
            administrative réduite grâce aux composants embarqués et sans code.
          </p>
          <a
            href="#"
            className="text-[12px] font-bold text-[#635bff] flex items-center gap-1 hover:underline"
          >
            Lire le guide <ChevronRight size={14} />
          </a>
        </div>

        {/* Column 2 */}
        <div className="space-y-4">
          <div className="w-8 h-8 bg-[#f0f0ff] rounded-sm flex items-center justify-center text-[#635bff]">
            <BarChart3 size={18} />
          </div>
          <h4 className="text-[14px] font-bold text-[#1a1f36]">
            Optimisez vos revenus
          </h4>
          <p className="text-[12px] leading-relaxed text-[#424770] font-medium">
            Centralisez les transactions de scolarité, les services annexes et
            gérez les relances automatiques pour les impayés.
          </p>
          <a
            href="#"
            className="text-[12px] font-bold text-[#635bff] flex items-center gap-1 hover:underline"
          >
            Lire le guide <ChevronRight size={14} />
          </a>
        </div>

        {/* Column 3 */}
        <div className="space-y-4">
          <div className="w-8 h-8 bg-[#f0f0ff] rounded-sm flex items-center justify-center text-[#635bff]">
            <ShieldCheck size={18} />
          </div>
          <h4 className="text-[14px] font-bold text-[#1a1f36]">
            Gérez les risques académiques
          </h4>
          <p className="text-[12px] leading-relaxed text-[#424770] font-medium">
            Restez en conformité avec les régulations ministérielles grâce aux
            outils de suivi de dossier et de sécurité des données.
          </p>
          <a
            href="#"
            className="text-[12px] font-bold text-[#635bff] flex items-center gap-1 hover:underline"
          >
            Lire le guide <ChevronRight size={14} />
          </a>
        </div>
      </div>
    </section>
  );
};

export default StripeSaaSSection;
