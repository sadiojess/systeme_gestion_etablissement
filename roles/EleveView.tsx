// roles/EleveView.tsx
"use client";
import { BookOpen, Star, FileText, CheckCircle2 } from "lucide-react";

export const EleveView = () => (
  <div className="flex flex-col h-screen bg-[#f8fafc] overflow-hidden text-slate-900">
    <div className="flex-1 overflow-hidden p-4">
      <div className="max-w-6xl mx-auto grid grid-cols-12 gap-4 h-full">
        {/* COLONNE GAUCHE (8 cols) */}
        <div className="col-span-8 flex flex-col gap-4 overflow-y-auto pr-2 scrollbar-thin">
          {/* Header Gauche : Titre réduit */}
          <div className="flex flex-col">
            <h2 className="text-xl font-bold tracking-tight">
              Travail personnel
            </h2>
            <p className="text-xs text-slate-500">
              3 devoirs à rendre cette semaine.
            </p>
          </div>

          {/* Section : Prochain Cours - Compacte et visible */}
          <div className="relative bg-indigo-600 rounded-[3px] p-4 text-white shadow-sm flex items-center min-h-[100px]">
            <div className="relative z-10 w-full flex justify-between items-center">
              <div className="space-y-2">
                <span className="px-1.5 py-0.5 bg-white/20 rounded-[2px] text-[9px] font-bold uppercase tracking-wider">
                  En cours
                </span>
                <div>
                  <h3 className="text-lg font-bold leading-tight">
                    Sciences de la Vie et de la Terre
                  </h3>
                  <p className="text-indigo-100/80 text-[11px] font-medium">
                    Salle Labo 02 • M. Kamga • 10:30 - 12:30
                  </p>
                </div>
              </div>

              <div className="text-right border-l border-white/20 pl-4">
                <p className="text-2xl font-black leading-none">45</p>
                <p className="text-[9px] font-bold uppercase opacity-70">
                  min restantes
                </p>
              </div>
            </div>
          </div>

          {/* Section : Supports de cours récents */}
          <div className="space-y-2">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Supports récents
            </h4>
            <div className="grid grid-cols-2 gap-2">
              {[
                {
                  mat: "Mathématiques",
                  title: "Algèbre Linéaire.pdf",
                  icon: <FileText size={14} className="text-blue-500" />,
                },
                {
                  mat: "Histoire",
                  title: "Les Indépendances.mp4",
                  icon: <BookOpen size={14} className="text-emerald-500" />,
                },
              ].map((doc, i) => (
                <div
                  key={i}
                  className="p-2 bg-white border border-slate-200 rounded-[3px] hover:border-indigo-300 transition-colors cursor-pointer flex items-center gap-3 group"
                >
                  <div className="p-2 bg-slate-50 rounded-[2px] group-hover:bg-indigo-50">
                    {doc.icon}
                  </div>
                  <div className="overflow-hidden">
                    <p className="text-[9px] font-bold text-slate-400 uppercase leading-none mb-1">
                      {doc.mat}
                    </p>
                    <p className="text-xs font-semibold text-slate-700 truncate">
                      {doc.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section : Aperçu Planning Miniature */}
          <div className="p-3 bg-white border border-slate-200 rounded-[3px]">
            <h4 className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3">
              Planning Semaine
            </h4>
            <div className="grid grid-cols-5 gap-1.5">
              {["Lun", "Mar", "Mer", "Jeu", "Ven"].map((day) => (
                <div
                  key={day}
                  className="h-12 bg-slate-50 rounded-[2px] border border-slate-100 p-1.5 flex flex-col justify-between"
                >
                  <span className="text-[9px] font-bold text-slate-400">
                    {day}
                  </span>
                  <div className="h-1 w-full bg-indigo-200 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COLONNE DROITE (4 cols) */}
        <div className="col-span-4 flex flex-col gap-4">
          {/* Header Droit : Rang très compact */}
          <div className="flex items-center justify-end gap-2">
            <div className="text-right">
              <p className="text-[9px] font-bold text-slate-400 uppercase">
                Rang Séquence 2
              </p>
              <p className="text-lg font-black text-indigo-600 leading-none">
                4ème / 45
              </p>
            </div>
            <div className="w-9 h-9 bg-indigo-50 rounded-[3px] flex items-center justify-center text-indigo-600 border border-indigo-100">
              <Star size={18} fill="currentColor" />
            </div>
          </div>

          {/* Widget : Devoirs à rendre */}
          <div className="bg-white border border-slate-200 rounded-[3px] flex flex-col overflow-hidden">
            <div className="px-3 py-2 bg-slate-50 border-b border-slate-100 flex justify-between items-center">
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                Devoirs
              </span>
              <CheckCircle2 size={12} className="text-slate-400" />
            </div>
            <div className="p-3 space-y-3">
              {[
                {
                  title: "Exercices Physique",
                  deadline: "Demain",
                  color: "text-rose-500",
                },
                {
                  title: "Dissertation Philo",
                  deadline: "Ven.",
                  color: "text-amber-500",
                },
                {
                  title: "Projet Info",
                  deadline: "J+4",
                  color: "text-slate-400",
                },
              ].map((task, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center text-xs"
                >
                  <div className="flex items-center gap-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-slate-200" />
                    <p className="font-medium text-slate-700">{task.title}</p>
                  </div>
                  <span
                    className={`text-[9px] font-bold uppercase ${task.color}`}
                  >
                    {task.deadline}
                  </span>
                </div>
              ))}
            </div>
            <button className="py-2 text-[10px] font-bold text-indigo-600 border-t border-slate-50 hover:bg-indigo-50 transition-colors">
              Voir l'agenda complet
            </button>
          </div>

          {/* Widget : Note - Compact */}
          <div className="bg-white border border-slate-200 rounded-[3px] p-3">
            <p className="text-[9px] font-bold text-slate-400 uppercase mb-2">
              Dernière Note
            </p>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-bold text-slate-800 leading-none">
                  Géographie
                </h4>
                <p className="text-[10px] text-slate-500 mt-1">Cartographie</p>
              </div>
              <div className="text-lg font-black text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-[2px]">
                17<span className="text-[10px] opacity-50">/20</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
