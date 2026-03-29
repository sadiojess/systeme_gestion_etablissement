// roles/ProviseurDashboard.tsx
"use client";
import {
  BarChart3,
  AlertCircle,
  FileText,
  Users,
  TrendingUp,
  Wallet,
} from "lucide-react";

export const ProviseurView = () => (
  <div className="flex flex-col h-full bg-[#f8fafc] text-slate-900 overflow-hidden">
    {/* Barre d'outils interne - Hauteur réduite */}
    <div className="px-3 py-2 border-b border-slate-200 flex justify-between items-center bg-white shadow-sm z-10">
      <div className="flex items-center gap-2">
        <div className="w-1.5 h-4 bg-indigo-600 rounded-full" />
        <h3 className="font-bold text-slate-800 text-[11px] uppercase tracking-wider">
          Tableau de Bord Direction
        </h3>
      </div>
      <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-2 py-1 rounded-[3px] text-[10px] font-bold transition-colors flex items-center gap-1.5 shadow-sm">
        <FileText size={12} /> Exporter Rapport
      </button>
    </div>

    {/* Contenu - Espacement p-3 et gap-3 */}
    <div className="flex-1 p-3 grid grid-cols-12 gap-3 overflow-hidden">
      {/* 1. Stats rapides - Cartes très fines */}
      <div className="col-span-12 grid grid-cols-4 gap-3">
        {[
          {
            label: "Effectif Total",
            val: "1,240",
            icon: <Users size={14} />,
            color: "text-blue-600",
          },
          {
            label: "Taux Réussite",
            val: "84%",
            icon: <TrendingUp size={14} />,
            color: "text-emerald-600",
          },
          {
            label: "Recouvrement",
            val: "72%",
            icon: <Wallet size={14} />,
            color: "text-amber-600",
          },
          {
            label: "Profs Présents",
            val: "42/45",
            icon: <Users size={14} />,
            color: "text-indigo-600",
          },
        ].map((s, i) => (
          <div
            key={i}
            className="p-2 border border-slate-200 rounded-[3px] bg-white flex items-center justify-between shadow-sm"
          >
            <div className="overflow-hidden">
              <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight truncate">
                {s.label}
              </p>
              <p className="text-lg font-black text-slate-900 leading-none mt-0.5">
                {s.val}
              </p>
            </div>
            <div className={`p-1.5 rounded-[2px] bg-slate-50 ${s.color}`}>
              {s.icon}
            </div>
          </div>
        ))}
      </div>

      {/* 2. Graphique Central - Plus d'espace visuel pour les données */}
      <div className="col-span-8 border border-slate-200 rounded-[3px] bg-white p-3 flex flex-col shadow-sm">
        <div className="flex justify-between items-center mb-3">
          <p className="text-[10px] font-bold uppercase text-slate-500 tracking-widest flex items-center gap-2">
            <BarChart3 size={12} /> Performance par Séquence
          </p>
          <div className="flex gap-2">
            <span className="flex items-center gap-1 text-[9px] font-bold text-slate-400">
              <span className="w-2 h-2 bg-indigo-500 rounded-full" /> Général
            </span>
            <span className="flex items-center gap-1 text-[9px] font-bold text-slate-400">
              <span className="w-2 h-2 bg-slate-300 rounded-full" /> Année Préc.
            </span>
          </div>
        </div>
        <div className="flex-1 bg-slate-50/50 rounded-[2px] border border-dashed border-slate-200 flex items-center justify-center relative overflow-hidden">
          <span className="text-[10px] text-slate-400 font-medium italic italic">
            Visualisation des données analytiques...
          </span>
          {/* Décoration Grid simulée */}
          <div
            className="absolute inset-0 opacity-[0.03] pointer-events-none"
            style={{
              backgroundImage: "radial-gradient(#000 1px, transparent 1px)",
              backgroundSize: "10px 10px",
            }}
          />
        </div>
      </div>

      {/* 3. Alertes Récentes - Liste serrée */}
      <div className="col-span-4 border border-slate-200 rounded-[3px] bg-white p-3 flex flex-col overflow-hidden shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <p className="text-[10px] font-bold uppercase text-rose-500 tracking-tighter flex items-center gap-1.5">
            <AlertCircle size={12} /> Alertes Critiques
          </p>
          <span className="text-[9px] font-bold bg-rose-100 text-rose-600 px-1 rounded-[2px]">
            05
          </span>
        </div>
        <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="p-2 bg-rose-50/50 border-l-2 border-rose-400 rounded-[2px] hover:bg-rose-50 transition-colors cursor-pointer"
            >
              <div className="flex justify-between items-start mb-0.5">
                <p className="text-[10px] font-bold text-rose-700">
                  Discipline
                </p>
                <span className="text-[8px] text-rose-400 font-bold uppercase font-mono">
                  10:45
                </span>
              </div>
              <p className="text-[10px] leading-tight text-slate-600">
                Retard massif constaté en Terminale C - Séquence 3
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
