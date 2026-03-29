// roles/PromoterView.tsx
"use client";
import {
  Building2,
  TrendingUp,
  Users,
  Wallet,
  BarChart3,
  ArrowUpRight,
} from "lucide-react";

export const PromoterView = () => (
  <div className="flex flex-col h-full bg-[#f8fafc] p-3 gap-3 overflow-hidden text-slate-900">
    {/* GRILLE DES ÉTABLISSEMENTS (Multi-School Overview) */}
    <div className="grid grid-cols-3 gap-3">
      {[
        {
          name: "Lycée de l'Est",
          revenue: "12.5M",
          pass: "92%",
          color: "bg-indigo-600",
        },
        {
          name: "Collège du Centre",
          revenue: "8.2M",
          pass: "88%",
          color: "bg-emerald-600",
        },
        {
          name: "Primaire Ouest",
          revenue: "4.1M",
          pass: "95%",
          color: "bg-amber-600",
        },
      ].map((school, i) => (
        <div
          key={i}
          className="p-3 border border-slate-200 rounded-[3px] bg-white shadow-sm hover:shadow-md transition-shadow group cursor-pointer"
        >
          <div className="flex justify-between items-start mb-3">
            <div className="flex items-center gap-2">
              <div className={`w-1 h-3 rounded-full ${school.color}`} />
              <h4 className="font-black text-[10px] text-slate-800 uppercase tracking-tight truncate">
                {school.name}
              </h4>
            </div>
            <ArrowUpRight
              size={12}
              className="text-slate-300 group-hover:text-indigo-500 transition-colors"
            />
          </div>

          <div className="grid grid-cols-2 gap-2 mb-3">
            <div className="flex flex-col">
              <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                Recettes
              </span>
              <span className="text-xs font-black text-slate-900">
                {school.revenue}{" "}
                <span className="text-[8px] font-normal opacity-50">FCFA</span>
              </span>
            </div>
            <div className="flex flex-col border-l border-slate-100 pl-2">
              <span className="text-[8px] font-bold text-slate-400 uppercase tracking-widest leading-none mb-1">
                Réussite
              </span>
              <span className="text-xs font-black text-emerald-600">
                {school.pass}
              </span>
            </div>
          </div>

          {/* Progress bar de recouvrement scolarité */}
          <div className="space-y-1">
            <div className="flex justify-between text-[8px] font-bold uppercase text-slate-400">
              <span>Recouvrement</span>
              <span>75%</span>
            </div>
            <div className="h-1 bg-slate-100 rounded-full overflow-hidden">
              <div className={`h-full ${school.color} w-[75%] opacity-80`} />
            </div>
          </div>
        </div>
      ))}
    </div>

    {/* ZONE CONSOLIDATION FINANCIÈRE (Dashboard Central) */}
    <div className="flex-1 bg-white border border-slate-200 rounded-[3px] p-3 flex flex-col shadow-sm overflow-hidden">
      <div className="flex items-center justify-between mb-4 pb-2 border-b border-slate-50">
        <div className="flex items-center gap-2">
          <div className="p-1.5 bg-indigo-50 rounded-[2px] text-indigo-600">
            <BarChart3 size={14} />
          </div>
          <h3 className="font-black text-[10px] uppercase tracking-[0.2em] text-slate-500">
            Consolidation Financière du Groupe
          </h3>
        </div>

        <div className="flex gap-4">
          <div className="flex flex-col items-end">
            <span className="text-[8px] font-bold text-slate-400 uppercase">
              Trésorerie Totale
            </span>
            <span className="text-sm font-black text-slate-900 leading-none">
              24,800,000{" "}
              <span className="text-[9px] font-normal opacity-50">F</span>
            </span>
          </div>
          <div className="flex flex-col items-end border-l border-slate-100 pl-4">
            <span className="text-[8px] font-bold text-slate-400 uppercase">
              Croissance Annuelle
            </span>
            <span className="text-sm font-black text-emerald-600 leading-none">
              +12.4%
            </span>
          </div>
        </div>
      </div>

      {/* Zone de graphique simulée */}
      <div className="flex-1 bg-slate-50/50 rounded-[2px] border border-dashed border-slate-200 flex flex-col items-center justify-center relative overflow-hidden group">
        <div
          className="absolute inset-0 opacity-[0.02] pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="z-10 flex flex-col items-center gap-2">
          <TrendingUp
            size={24}
            className="text-slate-200 group-hover:text-indigo-200 transition-colors"
          />
          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest italic text-center">
            Calcul des flux de revenus agrégés en temps réel...
          </p>
        </div>

        {/* Légende miniature style Bloomberg */}
        <div className="absolute bottom-2 left-2 flex gap-3">
          {["Paiements", "Dépenses", "Prévu"].map((tag, idx) => (
            <div key={idx} className="flex items-center gap-1">
              <div
                className={`w-1.5 h-1.5 rounded-full ${idx === 0 ? "bg-indigo-500" : idx === 1 ? "bg-rose-500" : "bg-slate-300"}`}
              />
              <span className="text-[8px] font-bold text-slate-400 uppercase">
                {tag}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>

    {/* FOOTER STATS RAPIDES */}
    <div className="flex justify-between items-center px-1">
      <div className="flex gap-4 items-center">
        <div className="flex items-center gap-1.5">
          <Users size={12} className="text-slate-300" />
          <span className="text-[10px] font-bold text-slate-500">
            2,840 Élèves inscrits au total
          </span>
        </div>
        <div className="flex items-center gap-1.5 border-l border-slate-200 pl-4">
          <Wallet size={12} className="text-slate-300" />
          <span className="text-[10px] font-bold text-slate-500">
            Recouvrement Global : 81%
          </span>
        </div>
      </div>
      <button className="text-[9px] font-black uppercase text-indigo-600 hover:text-indigo-800 transition-colors tracking-widest border-b border-indigo-200">
        Détails des Rapports
      </button>
    </div>
  </div>
);
