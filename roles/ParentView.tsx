// roles/ParentView.tsx
"use client";
import { GraduationCap, CreditCard, Clock, MessageSquare } from "lucide-react";

export const ParentView = () => (
  <div className="flex flex-col h-full bg-[#fcfcfd] p-4 overflow-hidden text-slate-900">
    <div className="max-w-5xl mx-auto w-full space-y-4">
      {/* Salutations & Quick Action - Plus compact */}
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-xl font-bold text-slate-900 tracking-tight leading-tight">
            Bonjour, M. Mvondo
          </h2>
          <p className="text-[11px] text-slate-500">
            Suivi de votre enfant • Séquence 3
          </p>
        </div>
        <button className="flex items-center gap-1.5 bg-white border border-slate-200 px-3 py-1.5 rounded-[3px] text-[11px] font-bold shadow-sm hover:bg-slate-50 transition-all">
          <MessageSquare size={14} className="text-indigo-600" />
          Contacter l'École
        </button>
      </div>

      {/* Widgets Grid - Gaps réduits et arrondis 3px */}
      <div className="grid grid-cols-12 gap-3">
        {/* Widget : Moyenne Générale */}
        <div className="col-span-4 bg-white border border-slate-200/60 p-3 rounded-[3px] shadow-sm">
          <div className="flex justify-between items-start mb-2">
            <div className="p-1.5 bg-indigo-50 rounded-[2px] text-indigo-600">
              <GraduationCap size={16} />
            </div>
            <span className="text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded-[2px]">
              +0.5 pts
            </span>
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
            Moyenne Actuelle
          </p>
          <div className="flex items-baseline gap-1">
            <h4 className="text-2xl font-black text-slate-900">14.52</h4>
            <span className="text-[10px] text-slate-400 font-bold">/20</span>
          </div>
        </div>

        {/* Widget : Solde Financier */}
        <div className="col-span-4 bg-white border border-slate-200/60 p-3 rounded-[3px] shadow-sm relative overflow-hidden">
          <div className="p-1.5 bg-amber-50 rounded-[2px] text-amber-600 w-fit mb-2">
            <CreditCard size={16} />
          </div>
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
            Solde Scolarité
          </p>
          <h4 className="text-xl font-black text-slate-900 mb-2">125.000 F</h4>
          <div className="w-full bg-slate-100 h-1 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full w-[60%]"></div>
          </div>
          <p className="mt-1.5 text-[9px] text-slate-400 font-bold uppercase">
            60% payé
          </p>
        </div>

        {/* Widget : Prochain Cours - Version noire compacte */}
        <div className="col-span-4 bg-slate-900 text-white p-3 rounded-[3px] shadow-lg relative overflow-hidden">
          <div className="relative z-10 flex flex-col h-full justify-between">
            <div className="flex items-center gap-1.5 mb-2 opacity-60">
              <Clock size={12} />
              <span className="text-[9px] font-bold uppercase tracking-widest">
                Prochain Cours
              </span>
            </div>
            <div>
              <h4 className="text-sm font-bold mb-0.5 leading-tight">
                Mathématiques
              </h4>
              <p className="text-indigo-400 text-[10px] font-semibold mb-2">
                Salle 12 • 10:30 - 12:30
              </p>
            </div>
            <div className="h-[1px] w-full bg-white/10 mb-2" />
            <p className="text-[9px] font-bold text-white/40 uppercase">
              M. Atangana
            </p>
          </div>
        </div>
      </div>

      {/* Liste des dernières notes - Très compacte */}
      <div className="bg-white border border-slate-200/60 rounded-[3px] overflow-hidden shadow-sm">
        <div className="px-3 py-2 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800 text-[10px] uppercase tracking-widest">
            Dernières Évaluations
          </h3>
          <button className="text-[10px] font-bold text-indigo-600 hover:underline">
            Voir tout
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {[
            {
              matiere: "Anglais",
              note: 16,
              date: "12 Oct 2024",
              type: "Interro",
            },
            {
              matiere: "Physique",
              note: 11.5,
              date: "10 Oct 2024",
              type: "Contrôle",
            },
            {
              matiere: "Français",
              note: 14.0,
              date: "08 Oct 2024",
              type: "Devoir",
            },
          ].map((evalItem, i) => (
            <div
              key={i}
              className="px-3 py-2 flex justify-between items-center hover:bg-slate-50/50 transition-colors"
            >
              <div className="flex flex-col">
                <p className="font-bold text-slate-700 text-xs leading-tight">
                  {evalItem.matiere}
                </p>
                <p className="text-[9px] text-slate-400 uppercase font-bold tracking-tight">
                  {evalItem.type} • {evalItem.date}
                </p>
              </div>
              <div className="text-sm font-black text-slate-900 bg-slate-50 px-2 py-0.5 rounded-[2px] border border-slate-100">
                {evalItem.note}
                <span className="text-[10px] text-slate-400 font-bold">
                  /20
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
