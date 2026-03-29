"use client";

import { Users } from "lucide-react";
import React from "react";

const ExpandIcon = () => (
  <div className="absolute top-4 right-4 w-6 h-6 bg-[#f0f0ff] rounded-sm flex items-center justify-center z-10">
    <svg
      width="12"
      height="12"
      viewBox="0 0 24 24"
      fill="none"
      stroke="#7a7aff"
      strokeWidth="2.5"
    >
      <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
    </svg>
  </div>
);

const StripeAdvancedGrid = () => {
  return (
    <section className="max-w-[1100px] mx-auto py-8 px-8 space-y-8 font-sans antialiased">
      {/* RANGÉE SUPÉRIEURE (3 COLONNES) */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* CARTE 1: COMMUNICATION PARENTS */}
        <div className="relative bg-[#f7f9fc] rounded-sm overflow-hidden h-[500px] border border-gray-100 flex flex-col group">
          <ExpandIcon />
          <div className="p-8">
            <h3 className="text-[17px] font-bold text-[#1a1f36] leading-snug">
              Renforcez le lien avec votre communauté éducative
            </h3>
          </div>

          <div className="relative flex-1 flex flex-col items-center justify-center">
            {/* Particules roses en fond */}
            <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#e11d48_1px,transparent_1px)] [background-size:16px_16px]"></div>

            {/* Interface Chat */}
            <div className="relative w-[85%] bg-white rounded-sm shadow-lg border border-gray-50 p-4 space-y-4 scale-90">
              <div className="space-y-2">
                <div className="bg-gray-50 rounded-sm p-2 text-[9px] max-w-[80%] text-gray-500">
                  Bonjour, je n'ai pas reçu le bulletin de notes de mon fils...
                </div>
                <div className="bg-[#635bff]/5 rounded-sm p-2 text-[9px] max-w-[85%] ml-auto text-indigo-600 font-medium">
                  Bonjour ! Les bulletins sont disponibles dans votre espace
                  parent...
                </div>
              </div>
              <div className="flex gap-2">
                <div className="flex-1 bg-white border border-gray-100 rounded-sm p-2 text-center">
                  <div className="w-full h-16 bg-blue-500 rounded-sm mb-2 flex items-center justify-center text-white text-[10px]">
                    Doc
                  </div>
                  <p className="text-[7px] font-bold">Bulletin T2.pdf</p>
                  <p className="text-[7px] text-gray-400">2.4 MB</p>
                </div>
                <div className="flex-1 bg-white border border-gray-100 rounded-sm p-2 text-center">
                  <div className="w-full h-16 bg-slate-800 rounded-sm mb-2 flex items-center justify-center text-white text-[10px]">
                    Img
                  </div>
                  <p className="text-[7px] font-bold">Emploi_du_temps.png</p>
                  <p className="text-[7px] text-gray-400">1.1 MB</p>
                </div>
              </div>
              <div className="w-full py-2 bg-[#635bff]/10 rounded-sm text-[8px] font-bold text-[#635bff] text-center uppercase tracking-widest">
                Envoyer un message
              </div>
            </div>
          </div>
        </div>

        {/* CARTE 2: CARTES SCOLAIRES */}
        <div className="relative bg-[#f7f9fc] rounded-sm overflow-hidden h-[500px] border border-gray-100 flex flex-col group">
          <ExpandIcon />
          <div className="p-8">
            <h3 className="text-[17px] font-bold text-[#1a1f36] leading-snug">
              Émettez des cartes scolaires intelligentes
            </h3>
          </div>

          <div className="relative flex-1 overflow-hidden">
            {/* Fond dégradé vague */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#fbc2eb] via-[#a18cd1] to-[#fbc2eb] opacity-30"></div>

            {/* La Carte Physique */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[200px] h-[280px] bg-white rounded-sm shadow-2xl overflow-hidden p-6 flex flex-col justify-between">
              <div className="absolute inset-0 bg-gradient-to-br from-pink-400 via-purple-500 to-indigo-500 opacity-20"></div>
              <div className="relative z-10 w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center">
                <Users size={20} className="text-gray-400" />
              </div>
              <div className="relative z-10 space-y-1">
                <p className="text-[10px] font-bold text-indigo-900">
                  CARTE SCOLAIRE
                </p>
                <p className="text-[8px] text-indigo-800 opacity-70">
                  2024-2025
                </p>
              </div>
              <div className="relative z-10 self-end">
                <p className="text-[14px] font-bold text-indigo-900 italic">
                  EDUFLOW
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CARTE 3: DOSSIERS NUMÉRIQUES */}
        <div className="relative bg-[#f7f9fc] rounded-sm overflow-hidden h-[500px] border border-gray-100 flex flex-col group">
          <ExpandIcon />
          <div className="p-8">
            <h3 className="text-[17px] font-bold text-[#1a1f36] leading-snug">
              Centralisez tous les dossiers élèves de manière sécurisée
            </h3>
          </div>

          <div className="relative flex-1 flex items-center justify-center">
            {/* Globe particules (simplifié) */}
            <div className="relative w-48 h-48 rounded-full bg-gradient-to-br from-indigo-500/20 via-purple-500/20 to-pink-500/20 border border-white/30 flex items-center justify-center">
              <div className="absolute top-4 right-4 bg-white shadow-md p-1.5 rounded-md border border-gray-100 flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-blue-500"></div>
                <span className="text-[8px] font-bold text-blue-600">
                  +15 Dossiers
                </span>
              </div>
              <div className="absolute bottom-10 left-0 bg-white shadow-md p-1.5 rounded-md border border-gray-100 flex items-center gap-1">
                <div className="w-2 h-2 rounded-full bg-indigo-500"></div>
                <span className="text-[8px] font-bold text-indigo-600">
                  Audit OK
                </span>
              </div>
              {/* Dots effect */}
              <div className="absolute inset-0 bg-[radial-gradient(#635bff_1px,transparent_1px)] [background-size:12px_12px] opacity-10 rounded-full"></div>
            </div>
          </div>
        </div>
      </div>

      {/* RANGÉE INFÉRIEURE (LARGE) */}
      <div className="relative bg-[#f7f9fc] rounded-sm overflow-hidden h-[420px] border border-gray-100 flex group">
        <ExpandIcon />

        {/* Côté Gauche: Texte */}
        <div className="w-[30%] p-10 z-10">
          <h3 className="text-[19px] font-bold text-[#1a1f36] leading-tight">
            Pilotez votre réseau d'écoles à 360°
          </h3>
        </div>

        {/* Côté Droit: Interface Dashboard Complexe */}
        <div className="relative flex-1">
          {/* Lignes diagonales en fond */}
          <div className="absolute inset-0 opacity-10 [background:repeating-linear-gradient(45deg,#635bff,#635bff_1px,transparent_1px,transparent_10px)]"></div>

          {/* Reçu Yoga Flottant (Paiement Scolarité) */}
          <div className="absolute left-[-50px] top-1/2 -translate-y-1/2 w-[220px] bg-white rounded-sm shadow-[0_20px_50px_rgba(0,0,0,0.1)] p-5 z-20 border border-gray-100">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center text-[10px]">
                🎓
              </div>
              <p className="text-[10px] font-bold">Lycée Bilingue de Yaoundé</p>
            </div>
            <p className="text-[9px] text-gray-400 mb-4">
              Paiement scolarité réussi.
            </p>
            <div className="space-y-2 text-[8px] font-medium text-gray-500">
              <div className="flex justify-between">
                <span>Réf. Transaction</span>
                <span className="text-gray-900">#ED-2024-88</span>
              </div>
              <div className="flex justify-between">
                <span>Date</span>
                <span className="text-gray-900">24 Fév.</span>
              </div>
              <div className="flex justify-between pt-2 border-t border-gray-50 text-[10px] font-bold text-[#1a1f36]">
                <span>Montant</span>
                <span>250.000 FCFA</span>
              </div>
            </div>
          </div>

          {/* Fenêtre Tableau de Bord */}
          <div className="absolute right-0 top-6 bottom-0 w-[80%] bg-white rounded-tl-sm border-t border-l border-gray-100 shadow-2xl p-6 overflow-hidden">
            <div className="flex justify-between items-center mb-6">
              <p className="text-[12px] font-bold text-[#1a1f36]">
                Établissements Connectés
              </p>
              <div className="h-6 w-32 bg-gray-50 rounded-full border border-gray-100 flex items-center px-3 text-[7px] text-gray-300 italic">
                dashboard.eduflow.com
              </div>
            </div>
            <table className="w-full text-[9px]">
              <thead className="text-gray-400 border-b border-gray-50">
                <tr>
                  <th className="text-left py-2 font-medium">Nom de l'école</th>
                  <th className="text-left py-2 font-medium">Ville</th>
                  <th className="text-right py-2 font-medium">
                    Recettes (FCFA)
                  </th>
                </tr>
              </thead>
              <tbody className="text-[#1a1f36]">
                {[
                  {
                    name: "Complexe Scolaire Horizon",
                    city: "Douala",
                    balance: "12,500,000",
                  },
                  {
                    name: "Lycée de la Réussite",
                    city: "Yaoundé",
                    balance: "8,900,000",
                  },
                  {
                    name: "Collège Moderne",
                    city: "Bafoussam",
                    balance: "4,200,000",
                  },
                  {
                    name: "Institut Technique",
                    city: "Garoua",
                    balance: "15,450,000",
                  },
                ].map((row, i) => (
                  <tr key={i} className="border-b border-gray-50">
                    <td className="py-3 font-bold flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full bg-indigo-100"></div>
                      {row.name}
                    </td>
                    <td className="py-3 text-gray-500">{row.city}</td>
                    <td className="py-3 text-right font-mono">{row.balance}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StripeAdvancedGrid;
