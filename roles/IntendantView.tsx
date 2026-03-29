// roles/IntendantView.tsx
"use client";
import {
  Package,
  Truck,
  Utensils,
  AlertTriangle,
  Download,
  Plus,
} from "lucide-react";

export const IntendantView = () => (
  <div className="flex flex-col h-full bg-white overflow-hidden text-slate-900">
    {/* Résumé des Stocks Critiques - Plus bas et serré */}
    <div className="p-3 border-b border-slate-100 flex gap-2 overflow-x-auto bg-slate-50/30">
      {[
        { label: "Rames de papier", qty: "12", status: "low" },
        { label: "Craies Blanches", qty: "02", status: "critical" },
        { label: "Tickets Cantine", qty: "450", status: "ok" },
        { label: "Encre Noire", qty: "05", status: "low" },
      ].map((item, i) => (
        <div
          key={i}
          className="min-w-[160px] p-2 rounded-[3px] border border-slate-200 bg-white flex items-center gap-3 shadow-sm"
        >
          <div
            className={`p-1.5 rounded-[2px] ${
              item.status === "critical"
                ? "bg-rose-100 text-rose-600"
                : "bg-amber-100 text-amber-600"
            }`}
          >
            <AlertTriangle size={14} />
          </div>
          <div className="overflow-hidden">
            <p className="text-[9px] font-bold text-slate-400 uppercase tracking-tight truncate">
              {item.label}
            </p>
            <p className="text-sm font-black text-slate-900 leading-none">
              {item.qty}{" "}
              <span className="text-[10px] font-normal text-slate-500">
                Unités
              </span>
            </p>
          </div>
        </div>
      ))}
    </div>

    {/* Section Inventaire */}
    <div className="flex-1 overflow-hidden flex flex-col p-3 gap-3">
      {/* Header Table - Compact */}
      <div className="flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Package size={16} className="text-slate-400" />
          <h3 className="font-bold text-slate-800 text-xs uppercase tracking-wider">
            Inventaire Global
          </h3>
        </div>
        <div className="flex gap-1.5">
          <button className="flex items-center gap-1 px-2 py-1 bg-white border border-slate-200 rounded-[3px] text-[10px] font-bold hover:bg-slate-50 transition-colors">
            <Download size={12} /> Importer
          </button>
          <button className="flex items-center gap-1 px-2 py-1 bg-indigo-600 text-white rounded-[3px] text-[10px] font-bold hover:bg-indigo-700 transition-colors shadow-sm">
            <Plus size={12} /> Nouvel Article
          </button>
        </div>
      </div>

      {/* Table d'inventaire ultra-compacte */}
      <div className="flex-1 overflow-y-auto border border-slate-200 rounded-[3px]">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-slate-50 border-b border-slate-200 z-10">
            <tr className="text-slate-500">
              <th className="px-3 py-2 font-bold uppercase text-[9px] tracking-widest border-r border-slate-200/50">
                Article
              </th>
              <th className="px-3 py-2 font-bold uppercase text-[9px] tracking-widest border-r border-slate-200/50">
                Catégorie
              </th>
              <th className="px-3 py-2 font-bold uppercase text-[9px] tracking-widest border-r border-slate-200/50">
                Stock
              </th>
              <th className="px-3 py-2 font-bold uppercase text-[9px] tracking-widest">
                Statut
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12].map((i) => (
              <tr
                key={i}
                className="hover:bg-slate-50/80 transition-colors group"
              >
                <td className="px-3 py-1.5 text-xs font-bold text-slate-700">
                  Encre imprimante HP 05A
                </td>
                <td className="px-3 py-1.5 text-[11px] text-slate-500">
                  Fournitures Bureau
                </td>
                <td className="px-3 py-1.5 font-mono text-xs font-bold text-slate-900">
                  08
                </td>
                <td className="px-3 py-1.5 text-right md:text-left">
                  <span className="inline-flex px-1.5 py-0.5 bg-emerald-50 text-emerald-600 border border-emerald-100 rounded-[2px] text-[9px] font-black uppercase tracking-tighter">
                    En Stock
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Footer / Stats rapides (Optionnel) */}
      <div className="flex justify-between items-center px-1 text-[10px] text-slate-400 font-medium">
        <p>Affichage de 12 articles sur 148</p>
        <div className="flex gap-2">
          <button
            className="hover:text-indigo-600 disabled:opacity-30"
            disabled
          >
            Précédent
          </button>
          <button className="hover:text-indigo-600">Suivant</button>
        </div>
      </div>
    </div>
  </div>
);
