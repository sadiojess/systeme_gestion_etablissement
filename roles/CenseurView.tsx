// roles/CenseurView.tsx
"use client";
import {
  Calendar,
  CheckCircle,
  Clock,
  Filter,
  ChevronRight,
  Share2,
} from "lucide-react";

export const CenseurView = () => (
  <div className="flex h-full bg-white text-slate-900 overflow-hidden">
    {/* ZONE PRINCIPALE : Emploi du Temps (style Stripe/SaaS compact) */}
    <div className="flex-1 p-3 overflow-hidden flex flex-col bg-white">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2 text-indigo-600">
          <Calendar size={14} />
          <h3 className="font-black text-[10px] uppercase tracking-[0.2em]">
            Grille Horaire Hebdomadaire
          </h3>
        </div>
        <div className="flex gap-1.5">
          <button className="px-2 py-1 border border-slate-200 rounded-[3px] text-[9px] font-bold flex items-center gap-1 hover:bg-slate-50">
            <Filter size={10} /> Filtrer par Salle
          </button>
          <button className="px-2 py-1 bg-slate-900 text-white rounded-[3px] text-[9px] font-bold flex items-center gap-1 shadow-sm">
            <Share2 size={10} /> Partager
          </button>
        </div>
      </div>

      {/* Grille style Calendrier Pro */}
      <div className="flex-1 overflow-auto border border-slate-200 rounded-[3px] shadow-sm relative">
        <div className="grid grid-cols-6 min-w-[600px] h-full divide-x divide-slate-100">
          {/* Colonne Heures */}
          <div className="bg-slate-50/50 flex flex-col divide-y divide-slate-100">
            <div className="h-8 flex items-center justify-center border-b border-slate-200 bg-slate-100">
              <Clock size={10} className="text-slate-400" />
            </div>
            {["08h", "09h", "10h", "11h", "12h", "13h", "14h", "15h"].map(
              (h) => (
                <div
                  key={h}
                  className="flex-1 flex items-center justify-center text-[9px] font-mono text-slate-400"
                >
                  {h}00
                </div>
              ),
            )}
          </div>

          {/* Colonnes Jours (Lun-Ven) */}
          {["Lun", "Mar", "Mer", "Jeu", "Ven"].map((day) => (
            <div key={day} className="flex flex-col relative group">
              <div className="h-8 flex items-center justify-center border-b border-slate-200 bg-slate-50 text-[10px] font-black uppercase tracking-tighter">
                {day}
              </div>
              {/* Slots de cours simulés (Positionnement absolu pour le look Stripe) */}
              <div className="flex-1 relative p-1">
                {day === "Lun" && (
                  <div className="absolute top-2 left-1 right-1 h-20 bg-indigo-50 border-l-2 border-indigo-500 p-1.5 rounded-[2px] shadow-sm z-10 cursor-pointer hover:brightness-95">
                    <p className="text-[9px] font-black text-indigo-700 leading-none">
                      MAT-3A
                    </p>
                    <p className="text-[8px] text-indigo-600 mt-0.5 opacity-70 truncate">
                      M. Atangana • S12
                    </p>
                  </div>
                )}
                {day === "Mer" && (
                  <div className="absolute top-24 left-1 right-1 h-32 bg-emerald-50 border-l-2 border-emerald-500 p-1.5 rounded-[2px] shadow-sm z-10">
                    <p className="text-[9px] font-black text-emerald-700 leading-none">
                      EPS-TERM C
                    </p>
                    <p className="text-[8px] text-emerald-600 mt-0.5 opacity-70">
                      Terrain Sport
                    </p>
                  </div>
                )}
                {/* Lignes de fond du calendrier */}
                <div className="h-full w-full grid grid-rows-8 divide-y divide-slate-50 opacity-40">
                  {[...Array(8)].map((_, i) => (
                    <div key={i} />
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* PANNEAU DROIT : Validations & Alertes */}
    <div className="w-64 border-l border-slate-200 p-3 bg-slate-50/30 flex flex-col gap-4 overflow-hidden">
      <div className="flex items-center justify-between">
        <h4 className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">
          Validations en attente
        </h4>
        <span className="bg-amber-100 text-amber-700 text-[8px] font-black px-1 rounded-[2px]">
          08
        </span>
      </div>

      <div className="flex-1 overflow-y-auto space-y-2 pr-1 scrollbar-thin">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className="p-2 bg-white border border-slate-200 rounded-[3px] shadow-sm hover:border-indigo-300 transition-colors group cursor-default"
          >
            <div className="flex justify-between items-start mb-1.5">
              <p className="text-[10px] font-black text-slate-800 leading-tight">
                Mathématiques - 3ème A
              </p>
              <CheckCircle
                size={10}
                className="text-slate-200 group-hover:text-emerald-500 transition-colors"
              />
            </div>
            <p className="text-[9px] text-slate-400 mb-2 leading-tight">
              Saisie des notes terminée par M. Atangana le 24/10.
            </p>
            <div className="flex gap-1">
              <button className="flex-1 py-1 bg-indigo-600 text-white rounded-[2px] text-[9px] font-bold uppercase tracking-wider hover:bg-indigo-700 active:scale-95 transition-all">
                Publier
              </button>
              <button className="px-2 py-1 bg-white border border-slate-200 text-slate-400 rounded-[2px] text-[9px] font-bold hover:text-rose-500">
                Rejet
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Résumé statique compact */}
      <div className="border-t border-slate-200 pt-3">
        <div className="bg-slate-900 text-white p-2.5 rounded-[3px] shadow-lg">
          <p className="text-[8px] font-bold uppercase tracking-widest text-slate-400 mb-1">
            Status Séquence 3
          </p>
          <div className="flex justify-between items-end">
            <div>
              <p className="text-xs font-black">64% Validé</p>
              <p className="text-[8px] text-slate-500 italic">
                28 classes restantes
              </p>
            </div>
            <div className="h-8 w-8 rounded-full border-2 border-indigo-500/30 border-t-indigo-500 flex items-center justify-center text-[8px] font-bold">
              64%
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
