"use client";

import React from "react";
import { ChevronRight } from "lucide-react";

const StripeSessionsAndStats = () => {
  return (
    <section className="max-w-[1080px] mx-auto py-12 px-8 bg-white font-sans antialiased">
      {/* 1. BANNIÈRE SESSIONS : Hauteur réduite (Compacte) */}
      <div className="relative w-full h-[320px] rounded-sm overflow-hidden shadow-sm mb-16 border border-gray-100">
        {/* Image de fond assombrie (Crowd) */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('/mss.gif')`,
          }}
        >
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        {/* Contenu interne réduit */}
        <div className="relative h-full flex flex-col justify-between p-8 text-white">
          <div className="max-w-[320px]">
            <h2 className="text-[26px] font-bold leading-tight mb-5 tracking-tight">
              Le sommet de l'éducation numérique
            </h2>
            <button className="bg-white text-[#635bff] px-4 py-1.5 rounded-full font-bold text-[12px] flex items-center gap-1 hover:bg-gray-100 transition-shadow shadow-md">
              Rejoignez Eduflow Summit <ChevronRight size={14} />
            </button>
          </div>

          {/* Footer de la bannière compact */}
          <div className="flex justify-between items-end border-t border-white/10 pt-4">
            <div className="flex items-center gap-1.5">
              <span className="text-[17px] font-bold tracking-tighter">
                eduflow
              </span>
              <span className="text-[17px] font-light opacity-70">summit</span>
            </div>

            <div className="flex gap-10 text-[11px] font-medium opacity-80 uppercase tracking-wider">
              <div className="text-right">
                <p>15–16 Octobre,</p>
                <p>2026</p>
              </div>
              <div className="text-right">
                <p>Palais des Congrès,</p>
                <p>Yaoundé</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 2. TITRE "BACKBONE" : Plus petit et élégant */}
      <div className="text-center mb-12">
        <h3 className="text-[26px] font-bold text-[#1a1f36] tracking-tight">
          Le moteur de la transformation scolaire
        </h3>
      </div>

      {/* 3. GRILLE DE STATS COMPACTE */}
      <div className="relative w-full py-4 overflow-hidden pt-6 border-t border-b border-gray-100">
        {/* Halo violet sur la bordure (comme dans l'image) */}
        <div className="absolute top-[-1px] left-0 w-24 h-[2.5px] bg-gradient-to-r from-[#e188ff] to-transparent"></div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
          {/* Stat 1 */}
          <div className="space-y-1">
            <p className="text-[28px] font-bold text-[#1a1f36] tracking-tight">
              500+
            </p>
            <p className="text-[10px] leading-relaxed text-[#697386] font-medium max-w-[140px]">
              établissements scolaires partenaires
            </p>
          </div>

          {/* Stat 2 */}
          <div className="space-y-1">
            <p className="text-[28px] font-bold text-[#1a1f36] tracking-tight">
              250k+
            </p>
            <p className="text-[10px] leading-relaxed text-[#697386] font-medium max-w-[140px]">
              élèves gérés au quotidien sur la plateforme
            </p>
          </div>

          {/* Stat 3 */}
          <div className="space-y-1">
            <p className="text-[28px] font-bold text-[#1a1f36] tracking-tight">
              99.9%
            </p>
            <p className="text-[10px] leading-relaxed text-[#697386] font-medium max-w-[140px]">
              de disponibilité historique des services Eduflow
            </p>
          </div>

          {/* Stat 4 */}
          <div className="space-y-1">
            <p className="text-[28px] font-bold text-[#1a1f36] tracking-tight">
              50M+
            </p>
            <p className="text-[10px] leading-relaxed text-[#697386] font-medium max-w-[140px]">
              de notes et évaluations traitées chaque année
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StripeSessionsAndStats;
