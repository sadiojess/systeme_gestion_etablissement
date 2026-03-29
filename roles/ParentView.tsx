// roles/ParentView.tsx
"use client";
import { GraduationCap, CreditCard, Clock, MessageSquare } from "lucide-react";

export const ParentView = () => (
  <div className="flex flex-col h-full bg-[#fcfcfd] p-8 overflow-hidden">
    <div className="max-w-6xl mx-auto w-full space-y-8">
      {/* Salutations & Quick Action */}
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Bonjour, M. Mvondo
          </h2>
          <p className="text-slate-500">
            Voici le suivi de votre enfant pour la Séquence 3.
          </p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-slate-200 px-4 py-2 rounded-xl text-sm font-bold shadow-sm hover:shadow-md transition-all">
          <MessageSquare size={16} className="text-indigo-600" /> Contacter
          l'École
        </button>
      </div>

      {/* Widgets Grid */}
      <div className="grid grid-cols-12 gap-6">
        {/* Widget : Moyenne Générale */}
        <div className="col-span-4 bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-indigo-50 rounded-lg text-indigo-600">
              <GraduationCap size={20} />
            </div>
            <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 px-2 py-1 rounded">
              En Progression
            </span>
          </div>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            Moyenne Actuelle
          </p>
          <div className="flex items-baseline gap-2">
            <h4 className="text-5xl font-black text-slate-900">14.52</h4>
            <span className="text-slate-400 font-bold">/20</span>
          </div>
        </div>

        {/* Widget : Solde Financier */}
        <div className="col-span-4 bg-white border border-slate-200/60 p-6 rounded-2xl shadow-sm relative overflow-hidden group">
          <div className="p-2 bg-amber-50 rounded-lg text-amber-600 w-fit mb-4">
            <CreditCard size={20} />
          </div>
          <p className="text-sm font-bold text-slate-400 uppercase tracking-widest">
            Solde Scolarité
          </p>
          <h4 className="text-3xl font-black text-slate-900 mb-2">125.000 F</h4>
          <div className="w-full bg-slate-100 h-1.5 rounded-full overflow-hidden">
            <div className="bg-amber-500 h-full w-[60%]"></div>
          </div>
          <p className="mt-2 text-[10px] text-slate-400 font-bold uppercase tracking-tighter">
            60% de la scolarité payée
          </p>
        </div>

        {/* Widget : Emploi du Temps du Jour */}
        <div className="col-span-4 bg-slate-900 text-white p-6 rounded-2xl shadow-xl relative overflow-hidden">
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-6 opacity-60">
              <Clock size={16} />
              <span className="text-[10px] font-bold uppercase tracking-widest">
                Prochain Cours
              </span>
            </div>
            <h4 className="text-xl font-bold mb-1">Mathématiques</h4>
            <p className="text-indigo-400 text-sm font-semibold mb-4">
              Salle 12 • 10:30 - 12:30
            </p>
            <div className="h-px w-full bg-white/10 mb-4" />
            <p className="text-[10px] font-bold text-white/40 uppercase">
              Enseignant: M. Atangana
            </p>
          </div>
          {/* Décoration subtile en fond */}
          <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-indigo-500/20 blur-3xl rounded-full"></div>
        </div>
      </div>

      {/* Liste des dernières notes */}
      <div className="bg-white border border-slate-200/60 rounded-2xl overflow-hidden shadow-sm">
        <div className="p-4 bg-slate-50/50 border-b border-slate-100 flex justify-between items-center">
          <h3 className="font-bold text-slate-800 text-sm uppercase tracking-widest">
            Dernières Évaluations
          </h3>
          <button className="text-xs font-bold text-indigo-600">
            Voir tout le carnet
          </button>
        </div>
        <div className="divide-y divide-slate-50">
          {[
            {
              matiere: "Anglais",
              note: 16,
              date: "12 Oct 2024",
              type: "Interrogation",
            },
            {
              matiere: "Physique",
              note: 11.5,
              date: "10 Oct 2024",
              type: "Contrôle",
            },
          ].map((evalItem, i) => (
            <div key={i} className="p-4 flex justify-between items-center">
              <div>
                <p className="font-bold text-slate-700 text-sm">
                  {evalItem.matiere}
                </p>
                <p className="text-[10px] text-slate-400 uppercase font-bold tracking-tighter">
                  {evalItem.type} • {evalItem.date}
                </p>
              </div>
              <div className="text-lg font-black text-slate-900 bg-slate-50 px-3 py-1 rounded-lg">
                {evalItem.note}
                <span className="text-[10px] text-slate-400">/20</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  </div>
);
