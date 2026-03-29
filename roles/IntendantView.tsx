// roles/IntendantView.tsx
"use client";
import { Package, Truck, Utensils, AlertTriangle } from "lucide-react";

export const IntendantView = () => (
  <div className="flex flex-col h-full bg-white overflow-hidden">
    {/* Résumé des Stocks Critiques */}
    <div className="p-6 border-b border-slate-100 flex gap-4 overflow-x-auto">
      {[
        { label: "Rames de papier", qty: "12", status: "low" },
        { label: "Craies Blanches", qty: "02", status: "critical" },
        { label: "Tickets Cantine", qty: "450", status: "ok" },
      ].map((item, i) => (
        <div
          key={i}
          className="min-w-[200px] p-4 rounded-xl border border-slate-100 bg-slate-50/50 flex items-center gap-4"
        >
          <div
            className={`p-2 rounded-lg ${item.status === "critical" ? "bg-rose-100 text-rose-600" : "bg-amber-100 text-amber-600"}`}
          >
            <AlertTriangle size={18} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-tighter">
              {item.label}
            </p>
            <p className="text-lg font-bold text-slate-900">
              {item.qty} Unités
            </p>
          </div>
        </div>
      ))}
    </div>

    {/* Table d'inventaire principale */}
    <div className="flex-1 overflow-hidden flex flex-col p-6">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-bold text-slate-800">
          Inventaire Global du Magasin
        </h3>
        <div className="flex gap-2">
          <button className="px-4 py-2 bg-slate-100 rounded-lg text-xs font-bold">
            Importer CSV
          </button>
          <button className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-xs font-bold">
            Nouvel Article
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto border border-slate-100 rounded-xl">
        <table className="w-full text-left text-sm">
          <thead className="sticky top-0 bg-slate-50 border-b border-slate-100">
            <tr className="text-slate-400">
              <th className="p-4 font-bold uppercase text-[10px]">Article</th>
              <th className="p-4 font-bold uppercase text-[10px]">Catégorie</th>
              <th className="p-4 font-bold uppercase text-[10px]">
                Stock Actuel
              </th>
              <th className="p-4 font-bold uppercase text-[10px]">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {[1, 2, 3, 4, 5, 6, 7].map((i) => (
              <tr key={i} className="hover:bg-slate-50/50 transition-colors">
                <td className="p-4 font-semibold text-slate-700">
                  Encre imprimante HP 05A
                </td>
                <td className="p-4">Fournitures Bureau</td>
                <td className="p-4 font-mono font-bold">08</td>
                <td className="p-4">
                  <span className="px-2 py-1 bg-emerald-50 text-emerald-600 rounded text-[10px] font-bold uppercase">
                    En Stock
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  </div>
);
