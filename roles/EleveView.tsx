// roles/EleveView.tsx
"use client";
import {
  BookOpen,
  Calendar,
  Star,
  FileText,
  CheckCircle2,
  Clock,
} from "lucide-react";

export const EleveView = () => (
  <div className="flex flex-col h-full bg-[#f8fafc] overflow-hidden">
    {/* Banner d'accueil dynamique */}
    <div className="p-8 bg-white border-b border-slate-200/60">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold text-slate-900 tracking-tight">
            Travail personnel
          </h2>
          <p className="text-slate-500">
            Tu as 3 devoirs à rendre cette semaine. Bonne chance !
          </p>
        </div>
        <div className="flex gap-3">
          <div className="text-right">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">
              Rang Séquence 2
            </p>
            <p className="text-xl font-bold text-indigo-600">4ème / 45</p>
          </div>
          <div className="w-12 h-12 bg-indigo-50 rounded-full flex items-center justify-center text-indigo-600 border border-indigo-100">
            <Star size={24} fill="currentColor" />
          </div>
        </div>
      </div>
    </div>

    {/* Zone de contenu à deux colonnes */}
    <div className="flex-1 overflow-hidden p-8">
      <div className="max-w-6xl mx-auto grid grid-cols-12 gap-8 h-full">
        {/* Colonne Gauche : Agenda & Cours (8 cols) */}
        <div className="col-span-8 flex flex-col gap-6 overflow-y-auto pr-4 scrollbar-thin">
          {/* Section : Prochain Cours (Focus instantané) */}
          <div className="p-6 bg-indigo-600 rounded-2xl text-white shadow-lg shadow-indigo-100 relative overflow-hidden">
            <div className="relative z-10 flex justify-between items-center">
              <div className="space-y-1">
                <span className="px-2 py-1 bg-white/20 rounded text-[10px] font-bold uppercase tracking-wider">
                  En cours
                </span>
                <h3 className="text-2xl font-bold">
                  Sciences de la Vie et de la Terre
                </h3>
                <p className="text-indigo-100 opacity-80">
                  Salle de Labo 02 • M. Kamga • 10:30 - 12:30
                </p>
              </div>
              <div className="text-right">
                <p className="text-3xl font-black">45min</p>
                <p className="text-[10px] font-bold uppercase opacity-60 text-indigo-100">
                  restantes
                </p>
              </div>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          </div>

          {/* Section : Mes Matières & Ressources */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest">
              Supports de cours récents
            </h4>
            <div className="grid grid-cols-2 gap-4">
              {[
                {
                  mat: "Mathématiques",
                  title: "Algèbre Linéaire.pdf",
                  icon: <FileText className="text-blue-500" />,
                },
                {
                  mat: "Histoire",
                  title: "Les Indépendances.mp4",
                  icon: <BookOpen className="text-emerald-500" />,
                },
              ].map((doc, i) => (
                <div
                  key={i}
                  className="p-4 bg-white border border-slate-200 rounded-xl hover:border-indigo-300 transition-colors cursor-pointer flex items-center gap-4 group"
                >
                  <div className="p-3 bg-slate-50 rounded-lg group-hover:bg-indigo-50 transition-colors">
                    {doc.icon}
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-tighter">
                      {doc.mat}
                    </p>
                    <p className="text-sm font-bold text-slate-700">
                      {doc.title}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Section : Emploi du temps de la semaine (Miniature) */}
          <div className="p-6 bg-white border border-slate-200 rounded-2xl">
            <h4 className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-4">
              Aperçu du Planning
            </h4>
            <div className="grid grid-cols-5 gap-2">
              {["Lun", "Mar", "Mer", "Jeu", "Ven"].map((day) => (
                <div
                  key={day}
                  className="h-20 bg-slate-50 rounded-lg border border-slate-100 p-2"
                >
                  <span className="text-[10px] font-bold text-slate-400">
                    {day}
                  </span>
                  <div className="mt-1 h-1 w-full bg-indigo-200 rounded-full" />
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Colonne Droite : Devoirs & Notifications (4 cols) */}
        <div className="col-span-4 flex flex-col gap-6">
          {/* Widget : Devoirs à rendre */}
          <div className="bg-white border border-slate-200 rounded-2xl flex flex-col overflow-hidden">
            <div className="p-4 bg-slate-50 border-b border-slate-100 flex justify-between">
              <span className="text-[10px] font-bold text-slate-500 uppercase">
                Devoirs à rendre
              </span>
              <CheckCircle2 size={14} className="text-slate-400" />
            </div>
            <div className="p-4 space-y-4">
              {[
                {
                  title: "Exercices Physique",
                  deadline: "Demain",
                  color: "text-rose-500",
                },
                {
                  title: "Dissertation Philo",
                  deadline: "Vendredi",
                  color: "text-amber-500",
                },
                {
                  title: "Projet Informatique",
                  deadline: "Dans 4 jours",
                  color: "text-slate-400",
                },
              ].map((task, i) => (
                <div
                  key={i}
                  className="flex justify-between items-center group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-slate-200 group-hover:bg-indigo-500" />
                    <p className="text-sm font-semibold text-slate-700">
                      {task.title}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-bold uppercase ${task.color}`}
                  >
                    {task.deadline}
                  </span>
                </div>
              ))}
            </div>
            <button className="p-3 text-xs font-bold text-indigo-600 border-t border-slate-50 hover:bg-indigo-50/30 transition-colors">
              Voir tout l'agenda
            </button>
          </div>

          {/* Widget : Dernier résultat */}
          <div className="bg-white border border-slate-200 rounded-2xl p-6">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-4">
              Dernière Note
            </p>
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-lg font-bold text-slate-900">Géographie</h4>
                <p className="text-xs text-slate-500">
                  Cartographie de l'Afrique
                </p>
              </div>
              <div className="text-2xl font-black text-emerald-600 bg-emerald-50 px-3 py-1 rounded-xl">
                17<span className="text-xs opacity-50">/20</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
);
