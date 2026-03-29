// roles/EnseignantView.tsx
"use client";
import { Save, BookOpen, ClipboardList } from "lucide-react";

export const EnseignantView = () => (
  <div className="grid grid-cols-2 h-full divide-x divide-slate-200 bg-white overflow-hidden text-slate-900">
    {/* COLONNE GAUCHE : Cahier de Texte */}
    <div className="p-3 flex flex-col h-full bg-slate-50/30">
      <div className="flex items-center gap-2 mb-2 text-indigo-600">
        <BookOpen size={14} />
        <h4 className="text-[10px] font-black uppercase tracking-widest">
          Cahier de Texte Numérique
        </h4>
      </div>

      <div className="flex-1 flex flex-col bg-white border border-slate-200 rounded-[3px] shadow-sm overflow-hidden">
        <div className="px-2 py-1.5 border-b border-slate-100 bg-slate-50 flex justify-between items-center">
          <span className="text-[9px] font-bold text-slate-400 uppercase">
            Leçon du jour
          </span>
          <span className="text-[9px] font-medium text-slate-400">
            24 Oct 2023
          </span>
        </div>
        <textarea
          className="flex-1 p-2 text-[11px] outline-none resize-none leading-relaxed placeholder:text-slate-300"
          placeholder="Objectifs pédagogiques, résumé du cours, devoirs à la maison..."
        ></textarea>
      </div>

      <button className="mt-2 py-1.5 bg-slate-900 text-white rounded-[3px] text-[10px] font-bold hover:bg-black transition-all flex items-center justify-center gap-2">
        <Save size={12} /> Enregistrer la séance
      </button>
    </div>

    {/* COLONNE DROITE : Saisie des Notes */}
    <div className="p-3 flex flex-col h-full overflow-hidden">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2 text-emerald-600">
          <ClipboardList size={14} />
          <h4 className="text-[10px] font-black uppercase tracking-widest">
            Saisie des Notes (6ème B)
          </h4>
        </div>
        <span className="text-[9px] font-bold bg-emerald-50 text-emerald-600 px-1.5 py-0.5 rounded-[2px]">
          Mathématiques
        </span>
      </div>

      {/* Tableau Excel-like très compact */}
      <div className="flex-1 overflow-auto border border-slate-200 rounded-[3px]">
        <table className="w-full text-left border-collapse">
          <thead className="sticky top-0 bg-slate-50 z-10">
            <tr className="border-b border-slate-200 text-[9px] font-bold uppercase text-slate-500">
              <th className="px-2 py-1.5 border-r border-slate-200 w-8">N°</th>
              <th className="px-2 py-1.5 border-r border-slate-200">
                Nom de l'élève
              </th>
              <th className="px-2 py-1.5 w-20">Note /20</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {[
              "Abena Jean-Paul",
              "Belinga Marie",
              "Edoa François",
              "Fouda Thérèse",
              "Kamga William",
              "Mballa Cécile",
              "Ngo Bakot Anne",
              "Tchinda Marc",
              "Zogo Patrick",
            ].map((nom, i) => (
              <tr key={i} className="hover:bg-slate-50 transition-colors">
                <td className="px-2 py-1 border-r border-slate-100 text-[10px] text-slate-400 font-mono">
                  {i + 1 < 10 ? `0${i + 1}` : i + 1}
                </td>
                <td className="px-2 py-1 border-r border-slate-100 text-[11px] font-medium text-slate-700">
                  {nom}
                </td>
                <td className="px-1 py-1">
                  <input
                    type="number"
                    min="0"
                    max="20"
                    placeholder="--"
                    className="w-full px-1 py-0.5 text-[11px] font-bold text-center border border-transparent focus:border-indigo-300 focus:bg-white rounded-[2px] outline-none transition-all bg-transparent font-mono"
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-2 flex justify-between items-center text-[9px] text-slate-400">
        <p>
          Touche <kbd className="bg-slate-100 px-1 rounded border">Entrée</kbd>{" "}
          pour passer à la ligne suivante
        </p>
        <button className="text-indigo-600 font-bold hover:underline uppercase">
          Publier les notes
        </button>
      </div>
    </div>
  </div>
);
