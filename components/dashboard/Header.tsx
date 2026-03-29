// components/dashboard/Header.tsx
import { Search, Bell, UserCircle } from "lucide-react";

export const Header = ({ role }: { role: string }) => (
  <header className="h-11 bg-white border-b border-slate-200 flex items-center justify-between px-4 z-30 shadow-sm">
    {/* Section Gauche : Role & Fil d'ariane */}
    <div className="flex items-center gap-3">
      <div className="flex items-center gap-2">
        <span className="text-[9px] font-black px-1.5 py-0.5 bg-indigo-50 border border-indigo-100 rounded-[3px] text-indigo-600 uppercase tracking-widest">
          {role}
        </span>
        <div className="h-3 w-px bg-slate-200" />
        <h2 className="text-[11px] font-bold text-slate-500 uppercase tracking-tight">
          Tableau de Bord <span className="text-slate-300 mx-1">/</span>{" "}
          Principal
        </h2>
      </div>
    </div>

    {/* Section Droite : Recherche & Profil */}
    <div className="flex items-center gap-4">
      {/* Barre de recherche compacte */}
      <div className="relative group">
        <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-400" />
        <input
          placeholder="Rechercher..."
          className="pl-8 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-[3px] text-[11px] w-48 focus:w-64 focus:bg-white focus:border-indigo-500 outline-none transition-all placeholder:text-slate-400 font-medium"
        />
      </div>

      {/* Actions & Profil */}
      <div className="flex items-center gap-3 border-l border-slate-100 pl-4">
        <div className="relative cursor-pointer group">
          <Bell className="w-4 h-4 text-slate-400 group-hover:text-indigo-600 transition-colors" />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-rose-500 border-2 border-white rounded-full" />
        </div>

        <div className="flex items-center gap-2 cursor-pointer hover:bg-slate-50 p-1 rounded-[3px] transition-colors">
          <div className="w-7 h-7 bg-slate-100 border border-slate-200 rounded-[3px] flex items-center justify-center overflow-hidden">
            <UserCircle className="w-6 h-6 text-slate-400" />
          </div>
          <div className="hidden md:flex flex-col items-start leading-none">
            <span className="text-[10px] font-black text-slate-700 uppercase tracking-tighter">
              M. Atangana
            </span>
            <span className="text-[8px] text-slate-400 font-bold uppercase">
              En ligne
            </span>
          </div>
        </div>
      </div>
    </div>
  </header>
);
