// roles/ComptableDashboard.tsx
"use client";
import {
  Search,
  Printer,
  CreditCard,
  User,
  Hash,
  Banknote,
} from "lucide-react";

export const ComptableView = () => (
  <div className="flex h-full bg-white text-slate-900 overflow-hidden">
    {/* Liste des transactions (Gauche - 2/3) */}
    <div className="w-2/3 border-r border-slate-200 flex flex-col bg-white">
      {/* Barre de recherche compacte */}
      <div className="p-2 border-b border-slate-100 bg-slate-50/50 flex items-center gap-2">
        <div className="relative flex-1">
          <Search
            size={12}
            className="absolute left-2 top-1/2 -translate-y-1/2 text-slate-400"
          />
          <input
            placeholder="Rechercher par matricule ou nom..."
            className="w-full pl-7 pr-2 py-1.5 text-[11px] border border-slate-200 rounded-[3px] focus:outline-none focus:ring-1 focus:ring-indigo-500 bg-white"
          />
        </div>
        <div className="flex gap-1">
          <button className="px-2 py-1.5 border border-slate-200 rounded-[3px] text-[10px] font-bold bg-white hover:bg-slate-50">
            Séquence 1
          </button>
          <button className="px-2 py-1.5 border border-slate-200 rounded-[3px] text-[10px] font-bold bg-white hover:bg-slate-50">
            Séquence 2
          </button>
        </div>
      </div>

      {/* Table des paiements ultra-compacte */}
      <div className="flex-1 overflow-y-auto px-2 py-1">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="text-slate-400 border-b border-slate-100">
              <th className="px-2 py-2 font-bold uppercase text-[9px] tracking-widest">
                Élève
              </th>
              <th className="px-2 py-2 font-bold uppercase text-[9px] tracking-widest">
                Motif
              </th>
              <th className="px-2 py-2 font-bold uppercase text-[9px] tracking-widest">
                Montant
              </th>
              <th className="px-2 py-2 font-bold uppercase text-[9px] tracking-widest text-right">
                Heure
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15].map((i) => (
              <tr
                key={i}
                className="hover:bg-indigo-50/30 cursor-pointer transition-colors group"
              >
                <td className="px-2 py-1.5">
                  <div className="flex flex-col">
                    <span className="font-bold text-slate-700 text-[11px]">
                      Abena Marc
                    </span>
                    <span className="text-[9px] text-slate-400 font-mono tracking-tighter leading-none">
                      MAT-2024-0012
                    </span>
                  </div>
                </td>
                <td className="px-2 py-1.5 text-[11px] text-slate-600 italic">
                  Scolarité T1
                </td>
                <td className="px-2 py-1.5">
                  <span className="font-mono font-black text-emerald-600 text-[11px]">
                    45,000 F
                  </span>
                </td>
                <td className="px-2 py-1.5 text-right text-[10px] text-slate-400 font-medium">
                  10:45
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>

    {/* Panneau de saisie rapide (Droite - 1/3) */}
    <div className="w-1/3 p-4 bg-slate-50/30 flex flex-col gap-4">
      <div className="flex items-center gap-2 border-b border-slate-200 pb-2">
        <CreditCard size={14} className="text-indigo-600" />
        <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-500">
          Nouvel Enregistrement
        </h3>
      </div>

      <div className="space-y-3">
        {/* Matricule */}
        <div className="space-y-1">
          <label className="flex items-center gap-1.5 text-[9px] font-bold uppercase text-slate-400 tracking-wider">
            <Hash size={10} /> Matricule Élève
          </label>
          <input
            placeholder="Ex: 24C102"
            className="w-full px-2 py-2 text-xs border border-slate-200 rounded-[3px] bg-white focus:border-indigo-500 outline-none transition-all font-mono"
          />
        </div>

        {/* Motif */}
        <div className="space-y-1">
          <label className="flex items-center gap-1.5 text-[9px] font-bold uppercase text-slate-400 tracking-wider">
            <User size={10} /> Motif de paiement
          </label>
          <select className="w-full px-2 py-2 text-xs border border-slate-200 rounded-[3px] bg-white outline-none">
            <option>Frais de Scolarité</option>
            <option>Cantine</option>
            <option>Bus Scolaire</option>
            <option>Examen</option>
          </select>
        </div>

        {/* Montant */}
        <div className="space-y-1">
          <label className="flex items-center gap-1.5 text-[9px] font-bold uppercase text-slate-400 tracking-wider">
            <Banknote size={10} /> Montant Versé (FCFA)
          </label>
          <div className="relative">
            <input
              className="w-full p-2 pr-8 border border-slate-200 rounded-[3px] text-lg font-black font-mono text-indigo-700 bg-white placeholder:text-slate-200"
              placeholder="0"
            />
            <span className="absolute right-2 top-1/2 -translate-y-1/2 text-[10px] font-bold text-slate-300">
              F
            </span>
          </div>
        </div>

        {/* Bouton de validation */}
        <button className="w-full py-3 mt-2 bg-slate-900 text-white rounded-[3px] text-[11px] font-extrabold uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-indigo-600 transition-all shadow-sm active:scale-[0.98]">
          <Printer size={14} /> Valider & Imprimer
        </button>
      </div>

      {/* Résumé Rapide du jour (Mini Widget) */}
      <div className="mt-auto border-t border-slate-200 pt-4">
        <div className="bg-white border border-slate-200 p-2 rounded-[3px]">
          <p className="text-[9px] font-bold text-slate-400 uppercase mb-1">
            Total Journalier
          </p>
          <p className="text-sm font-black text-slate-900 leading-none">
            845,000 FCFA
          </p>
          <div className="h-1 bg-emerald-500 w-2/3 mt-2 rounded-full" />
        </div>
      </div>
    </div>
  </div>
);
