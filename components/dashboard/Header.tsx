// components/dashboard/Header.tsx
import { Search, Bell, UserCircle } from "lucide-react";

export const Header = ({ role }: { role: string }) => (
  <header className="h-16 bg-white border-b border-slate-200/60 flex items-center justify-between px-8 z-30">
    <div className="flex items-center gap-4">
      <span className="text-xs font-bold px-2 py-1 bg-slate-100 rounded text-slate-500 uppercase tracking-tight">
        {role}
      </span>
      <div className="h-4 w-px bg-slate-200" />
      <h2 className="text-sm font-semibold text-slate-600">
        Tableau de Bord Principal
      </h2>
    </div>

    <div className="flex items-center gap-6">
      <div className="relative group">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
        <input
          placeholder="Rechercher un élève, une classe..."
          className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-sm text-sm w-64 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
        />
      </div>
      <Bell className="w-5 h-5 text-slate-400 cursor-pointer hover:text-slate-600" />
      <UserCircle className="w-8 h-8 text-slate-300 border border-slate-200 rounded-full cursor-pointer" />
    </div>
  </header>
);
