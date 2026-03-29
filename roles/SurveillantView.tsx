// roles/SurveillantView.tsx
"use client";
import { UserCheck, AlertTriangle, Clock, Search } from "lucide-react";

export const SurveillantView = () => (
  <div className="flex flex-col h-full bg-[#f8fafc] text-slate-900 overflow-hidden">
    {/* Barre d'outils ultra-compacte */}
    <div className="p-2 border-b border-slate-200 bg-white flex justify-between items-center gap-2">
      <div className="flex gap-1.5">
        <button className="px-2 py-1 bg-rose-600 text-white rounded-[3px] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 shadow-sm hover:bg-rose-700 transition-colors">
          <UserCheck size={12} /> Pointage Absences
        </button>
        <button className="px-2 py-1 bg-white border border-slate-200 text-slate-600 rounded-[3px] text-[10px] font-bold uppercase tracking-wider flex items-center gap-1.5 hover:bg-slate-50 transition-colors">
          <AlertTriangle size={12} /> Conseil Discipline
        </button>
      </div>

      {/* Recherche rapide */}
      <div className="relative">
        <Search
          size={12}
          className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400"
        />
        <input
          placeholder="Chercher un élève..."
          className="pl-7 pr-2 py-1 bg-slate-50 border border-slate-200 rounded-[3px] text-[10px] outline-none focus:bg-white focus:ring-1 focus:ring-indigo-500 w-40"
        />
      </div>
    </div>

    {/* Grille des élèves compacte */}
    <div className="flex-1 p-3 grid grid-cols-4 gap-2 overflow-y-auto">
      {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((i) => (
        <div
          key={i}
          className="p-2 border border-slate-200 rounded-[3px] bg-white flex items-center justify-between shadow-sm hover:border-indigo-300 transition-all group"
        >
          <div className="flex flex-col overflow-hidden">
            <span className="text-[11px] font-bold text-slate-700 truncate leading-tight">
              Élève Nom {i}
            </span>
            <span className="text-[9px] text-slate-400 font-medium uppercase tracking-tighter">
              6ème B • Salle 04
            </span>
          </div>

          <div className="flex gap-1 ml-2">
            {/* Bouton Absence (A) */}
            <button
              title="Marquer Absent"
              className="w-5 h-5 bg-rose-50 border border-rose-100 rounded-[2px] flex items-center justify-center text-rose-600 font-black text-[9px] hover:bg-rose-600 hover:text-white transition-colors"
            >
              A
            </button>
            {/* Bouton Retard (R) */}
            <button
              title="Marquer en Retard"
              className="w-5 h-5 bg-amber-50 border border-amber-100 rounded-[2px] flex items-center justify-center text-amber-600 font-black text-[9px] hover:bg-amber-600 hover:text-white transition-colors"
            >
              R
            </button>
          </div>
        </div>
      ))}
    </div>

    {/* Pied de page / Résumé rapide */}
    <div className="px-3 py-1.5 border-t border-slate-200 bg-white flex justify-between items-center text-[9px] font-bold text-slate-400 uppercase tracking-widest">
      <div className="flex gap-4">
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-rose-500" /> 12 Absents
        </span>
        <span className="flex items-center gap-1">
          <span className="w-1.5 h-1.5 rounded-full bg-amber-500" /> 04 Retards
        </span>
      </div>
      <p>Séquence 3 • {new Date().toLocaleDateString()}</p>
    </div>
  </div>
);
