// roles/SecretaireView.tsx
"use client";
import { useState } from "react";
import {
  User,
  FileText,
  Activity,
  Save,
  Camera,
  HelpCircle,
} from "lucide-react";

export const SecretaireView = () => {
  const [activeTab, setActiveTab] = useState("civil");

  return (
    <div className="flex flex-col h-full bg-white text-slate-900 overflow-hidden">
      {/* Header Interne / Onglets - Hauteur réduite */}
      <div className="flex items-center justify-between px-4 border-b border-slate-200 bg-slate-50/50">
        <div className="flex gap-4">
          {[
            { id: "civil", label: "État Civil", icon: <User size={12} /> },
            {
              id: "docs",
              label: "Documents",
              icon: <FileText size={12} />,
            },
            {
              id: "medical",
              label: "Santé",
              icon: <Activity size={12} />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-1.5 py-2 text-[10px] font-black uppercase tracking-wider transition-all border-b-2 ${
                activeTab === tab.id
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-1.5 bg-indigo-600 text-white px-2.5 py-1 rounded-[3px] text-[10px] font-bold hover:bg-indigo-700 transition-all shadow-sm active:scale-95">
          <Save size={12} /> Enregistrer
        </button>
      </div>

      {/* Formulaire - Espacements p-4 et gap-4 */}
      <div className="flex-1 overflow-y-auto p-4 bg-white">
        <div className="max-w-3xl mx-auto grid grid-cols-12 gap-4">
          {/* Section Gauche : Photo & Info Principale */}
          <div className="col-span-4 space-y-3">
            <div className="aspect-square bg-slate-50 border border-dashed border-slate-300 rounded-[3px] flex flex-col items-center justify-center text-slate-400 group hover:border-indigo-400 transition-colors cursor-pointer relative overflow-hidden">
              <Camera
                size={20}
                className="mb-1 group-hover:text-indigo-500 transition-colors"
              />
              <span className="text-[9px] font-bold uppercase tracking-tighter">
                Photo de l'élève
              </span>
              {/* Overlay subtile */}
              <div className="absolute inset-0 bg-indigo-600/0 group-hover:bg-indigo-600/5 transition-all" />
            </div>

            <div className="p-2 bg-indigo-50/50 rounded-[3px] border border-indigo-100 flex gap-2">
              <HelpCircle
                size={14}
                className="text-indigo-500 shrink-0 mt-0.5"
              />
              <div className="space-y-1">
                <p className="text-[9px] font-bold text-indigo-700 uppercase leading-none">
                  Vérification
                </p>
                <p className="text-[10px] text-indigo-900/60 leading-tight italic">
                  Conformité stricte avec l'acte de naissance requise.
                </p>
              </div>
            </div>
          </div>

          {/* Section Droite : Champs de saisie (Compact) */}
          <div className="col-span-8 space-y-4">
            {activeTab === "civil" && (
              <div className="grid grid-cols-2 gap-x-3 gap-y-2.5">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    Nom Complet
                  </label>
                  <input
                    className="w-full px-2 py-1.5 border border-slate-200 rounded-[3px] text-[11px] focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500/10 outline-none bg-white transition-all"
                    placeholder="Mvondo Jean"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    Date de Naissance
                  </label>
                  <input
                    type="date"
                    className="w-full px-2 py-1.5 border border-slate-200 rounded-[3px] text-[11px] outline-none bg-white font-mono"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    Lieu de Naissance
                  </label>
                  <input
                    className="w-full px-2 py-1.5 border border-slate-200 rounded-[3px] text-[11px] outline-none"
                    placeholder="Ex: Yaoundé"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    Sexe
                  </label>
                  <select className="w-full px-2 py-1.5 border border-slate-200 rounded-[3px] text-[11px] outline-none bg-white">
                    <option>Masculin</option>
                    <option>Féminin</option>
                  </select>
                </div>
                <div className="col-span-2 space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    Nom du Tuteur / Parent
                  </label>
                  <input
                    className="w-full px-2 py-1.5 border border-slate-200 rounded-[3px] text-[11px] outline-none"
                    placeholder="Nom du responsable légal"
                  />
                </div>
                <div className="col-span-2 space-y-1">
                  <label className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">
                    Adresse de Résidence
                  </label>
                  <input
                    className="w-full px-2 py-1.5 border border-slate-200 rounded-[3px] text-[11px] outline-none"
                    placeholder="Quartier, Rue, Porte..."
                  />
                </div>
              </div>
            )}

            {/* Pied de formulaire - Infos de saisie */}
            <div className="pt-2 border-t border-slate-100 flex justify-between items-center text-[9px] text-slate-400 font-medium">
              <p>Date d'entrée : {new Date().toLocaleDateString()}</p>
              <p className="uppercase tracking-tighter">
                Statut : En cours de saisie
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
