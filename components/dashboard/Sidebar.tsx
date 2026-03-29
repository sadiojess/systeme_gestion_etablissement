"use client";

import React from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  Receipt,
  BookOpen,
  ShieldCheck,
  Settings,
  LogOut,
  FileText,
  Calendar,
  Truck,
  Utensils,
  BarChart3,
  Building2,
  UserPlus,
  FolderArchive,
  FileSignature,
  Wallet,
  ClipboardList,
  UserCheck,
  MessageSquare,
  Baby,
  Clock,
  Trophy,
  Package,
  FileCheck,
} from "lucide-react";

// Typage pour les éléments de menu
interface MenuItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

// Cartographie complète des menus par rôle
const menuByRole: Record<string, MenuItem[]> = {
  Promoteur: [
    { icon: <LayoutDashboard size={18} />, label: "Vue Groupe", active: true },
    { icon: <BarChart3 size={18} />, label: "Analyses Financières" },
    { icon: <Building2 size={18} />, label: "Établissements" },
    { icon: <Settings size={18} />, label: "Configuration SaaS" },
  ],
  Proviseur: [
    {
      icon: <LayoutDashboard size={18} />,
      label: "Tableau de Bord",
      active: true,
    },
    { icon: <Users size={18} />, label: "Gestion du Personnel" },
    { icon: <FileCheck size={18} />, label: "Validations Finales" },
    { icon: <MessageSquare size={18} />, label: "Communication" },
    { icon: <Settings size={18} />, label: "Paramètres École" },
  ],
  Censeur: [
    { icon: <Calendar size={18} />, label: "Emplois du Temps", active: true },
    { icon: <FileSignature size={18} />, label: "Validation des Notes" },
    { icon: <ClipboardList size={18} />, label: "Suivi Pédagogique" },
    { icon: <Building2 size={18} />, label: "Classes & Séries" },
  ],
  Surveillant: [
    { icon: <ShieldCheck size={18} />, label: "Discipline", active: true },
    { icon: <UserCheck size={18} />, label: "Pointage Absences" },
    { icon: <FileText size={18} />, label: "Billets de Sortie" },
    { icon: <ClipboardList size={18} />, label: "Registre Conduite" },
  ],
  Comptable: [
    { icon: <Wallet size={18} />, label: "Journal de Caisse", active: true },
    { icon: <Receipt size={18} />, label: "Paiements Scolarité" },
    { icon: <CreditCard size={18} />, label: "Gestion des Salaires" },
    { icon: <BarChart3 size={18} />, label: "États Financiers" },
  ],
  Secretaire: [
    { icon: <UserPlus size={18} />, label: "Inscriptions", active: true },
    { icon: <FolderArchive size={18} />, label: "Archives Élèves" },
    { icon: <FileSignature size={18} />, label: "Examens Officiels" },
    { icon: <FileText size={18} />, label: "Certificats & Docs" },
  ],
  Intendant: [
    { icon: <Package size={18} />, label: "Gestion des Stocks", active: true },
    { icon: <Utensils size={18} />, label: "Cantine Scolaire" },
    { icon: <Truck size={18} />, label: "Transport & Bus" },
    { icon: <ClipboardList size={18} />, label: "Inventaire Matériel" },
  ],
  Enseignant: [
    { icon: <BookOpen size={18} />, label: "Cahier de Texte", active: true },
    { icon: <ClipboardList size={18} />, label: "Saisie des Notes" },
    { icon: <UserCheck size={18} />, label: "Appel de Classe" },
    { icon: <FileText size={18} />, label: "Ressources" },
  ],
  Parent: [
    { icon: <Baby size={18} />, label: "Suivi Enfants", active: true },
    { icon: <Trophy size={18} />, label: "Notes & Bulletins" },
    { icon: <Wallet size={18} />, label: "Scolarité & Frais" },
    { icon: <MessageSquare size={18} />, label: "Contact École" },
  ],
  Eleve: [
    { icon: <LayoutDashboard size={18} />, label: "Mon Espace", active: true },
    { icon: <Clock size={18} />, label: "Emploi du Temps" },
    { icon: <BookOpen size={18} />, label: "Cours & Devoirs" },
    { icon: <Trophy size={18} />, label: "Mes Résultats" },
  ],
};

export const Sidebar = ({ role }: { role: string }) => {
  // Récupération des menus. Si le rôle n'existe pas, on affiche un menu vide par défaut.
  const menus = menuByRole[role] || [];

  return (
    <aside className="w-64 bg-[#f6f9fc] border-r border-slate-200/60 flex flex-col h-full z-40">
      {/* Section Logo */}
      <div className="p-6">
        <div className="flex items-center gap-2 mb-8">
          <div className="w-8 h-8 bg-indigo-600 rounded-[2px] flex items-center justify-center text-white font-bold shadow-indigo-100">
            E
          </div>
          <span className="font-bold text-slate-900 tracking-tighter text-xl">
            EduFlow
          </span>
        </div>

        {/* Navigation dynamique par rôle */}
        <nav className="space-y-1">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-[0.2em] mb-4 pl-3">
            Menu Principal
          </p>
          {menus.length > 0 ? (
            menus.map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-[2px] text-sm font-semibold transition-all duration-200 cursor-pointer group ${
                  item.active
                    ? "bg-white text-indigo-600 shadow-sm border border-slate-200/50"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-100/50"
                }`}
              >
                <span
                  className={`${item.active ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"}`}
                >
                  {item.icon}
                </span>
                {item.label}
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-400 pl-3 italic">
              Aucun menu défini.
            </p>
          )}
        </nav>
      </div>

      {/* Section Bas (Profil / Déconnexion) */}
      <div className="mt-auto p-6 border-t border-slate-200/60 bg-white/30">
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3 text-slate-500 hover:text-indigo-600 transition cursor-pointer font-semibold text-sm group">
            <Settings
              size={18}
              className="text-slate-400 group-hover:text-indigo-600"
            />
            Paramètres
          </div>
          <div className="flex items-center gap-3 text-slate-500 hover:text-rose-600 transition cursor-pointer font-semibold text-sm group">
            <LogOut
              size={18}
              className="text-slate-400 group-hover:text-rose-600"
            />
            Déconnexion
          </div>
        </div>
      </div>
    </aside>
  );
};

// Composant optionnel pour les icônes manquantes dans l'import
function CreditCard(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}
