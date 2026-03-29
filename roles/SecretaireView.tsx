// roles/SecretaireView.tsx
"use client";
import { useState } from "react";
import { User, FileText, Activity, Save, Camera } from "lucide-react";

export const SecretaireView = () => {
  const [activeTab, setActiveTab] = useState("civil");

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Header Interne / Onglets */}
      <div className="flex items-center justify-between px-8 border-b border-slate-100 bg-slate-50/30">
        <div className="flex gap-8">
          {[
            { id: "civil", label: "État Civil", icon: <User size={16} /> },
            {
              id: "docs",
              label: "Documents Scannés",
              icon: <FileText size={16} />,
            },
            {
              id: "medical",
              label: "Dossier Médical",
              icon: <Activity size={16} />,
            },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 py-4 text-sm font-bold transition-all border-b-2 ${
                activeTab === tab.id
                  ? "border-indigo-600 text-indigo-600"
                  : "border-transparent text-slate-400 hover:text-slate-600"
              }`}
            >
              {tab.icon} {tab.label}
            </button>
          ))}
        </div>
        <button className="flex items-center gap-2 bg-slate-900 text-white px-4 py-2 rounded-lg text-xs font-bold hover:bg-black transition-all">
          <Save size={14} /> Enregistrer l'Élève
        </button>
      </div>

      {/* Formulaire - Contenu Dynamique */}
      <div className="flex-1 overflow-y-auto p-8">
        <div className="max-w-4xl mx-auto grid grid-cols-12 gap-8">
          {/* Section Gauche : Photo & Info Principale */}
          <div className="col-span-4 space-y-6">
            <div className="aspect-square bg-slate-50 border-2 border-dashed border-slate-200 rounded-2xl flex flex-col items-center justify-center text-slate-400 group hover:border-indigo-300 transition-colors cursor-pointer">
              <Camera size={32} className="mb-2 group-hover:text-indigo-500" />
              <span className="text-[10px] font-bold uppercase">
                Uploader Photo
              </span>
            </div>
            <div className="p-4 bg-indigo-50/50 rounded-xl border border-indigo-100">
              <p className="text-[10px] font-bold text-indigo-600 uppercase mb-2">
                Aide à l'inscription
              </p>
              <p className="text-xs text-indigo-900/70 leading-relaxed">
                Assurez-vous que le nom correspond exactement à l'acte de
                naissance.
              </p>
            </div>
          </div>

          {/* Section Droite : Champs de saisie */}
          <div className="col-span-8 space-y-6">
            {activeTab === "civil" && (
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">
                    Nom Complet
                  </label>
                  <input
                    className="w-full p-2.5 border border-slate-200 rounded-lg text-sm focus:ring-2 ring-indigo-500/10 outline-none"
                    placeholder="Ex: Mvondo Jean"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">
                    Date de Naissance
                  </label>
                  <input
                    type="date"
                    className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none"
                  />
                </div>
                <div className="col-span-2 space-y-1">
                  <label className="text-[10px] font-bold text-slate-400 uppercase">
                    Nom du Parent / Tuteur
                  </label>
                  <input className="w-full p-2.5 border border-slate-200 rounded-lg text-sm outline-none" />
                </div>
              </div>
            )}
            {/* Les autres onglets suivraient ici */}
          </div>
        </div>
      </div>
    </div>
  );
};
