"use client";

import React from "react";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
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

// Taille d'icône standardisée pour la compacité
const ICON_SIZE = 14;

interface MenuItem {
  icon: React.ReactNode;
  label: string;
  active?: boolean;
}

const menuByRole: Record<string, MenuItem[]> = {
  Promoteur: [
    {
      icon: <LayoutDashboard size={ICON_SIZE} />,
      label: "Vue Groupe",
      active: true,
    },
    { icon: <BarChart3 size={ICON_SIZE} />, label: "Analyses Financières" },
    { icon: <Building2 size={ICON_SIZE} />, label: "Établissements" },
    { icon: <Settings size={ICON_SIZE} />, label: "Configuration SaaS" },
  ],
  Proviseur: [
    {
      icon: <LayoutDashboard size={ICON_SIZE} />,
      label: "Tableau de Bord",
      active: true,
    },
    { icon: <Users size={ICON_SIZE} />, label: "Gestion du Personnel" },
    { icon: <FileCheck size={ICON_SIZE} />, label: "Validations Finales" },
    { icon: <MessageSquare size={ICON_SIZE} />, label: "Communication" },
    { icon: <Settings size={ICON_SIZE} />, label: "Paramètres École" },
  ],
  Censeur: [
    {
      icon: <Calendar size={ICON_SIZE} />,
      label: "Emplois du Temps",
      active: true,
    },
    { icon: <FileSignature size={ICON_SIZE} />, label: "Validation des Notes" },
    { icon: <ClipboardList size={ICON_SIZE} />, label: "Suivi Pédagogique" },
    { icon: <Building2 size={ICON_SIZE} />, label: "Classes & Séries" },
  ],
  Surveillant: [
    {
      icon: <ShieldCheck size={ICON_SIZE} />,
      label: "Discipline",
      active: true,
    },
    { icon: <UserCheck size={ICON_SIZE} />, label: "Pointage Absences" },
    { icon: <FileText size={ICON_SIZE} />, label: "Billets de Sortie" },
    { icon: <ClipboardList size={ICON_SIZE} />, label: "Registre Conduite" },
  ],
  Comptable: [
    {
      icon: <Wallet size={ICON_SIZE} />,
      label: "Journal de Caisse",
      active: true,
    },
    { icon: <Receipt size={ICON_SIZE} />, label: "Paiements Scolarité" },
    { icon: <CreditCard size={ICON_SIZE} />, label: "Gestion des Salaires" },
    { icon: <BarChart3 size={ICON_SIZE} />, label: "États Financiers" },
  ],
  Secretaire: [
    {
      icon: <UserPlus size={ICON_SIZE} />,
      label: "Inscriptions",
      active: true,
    },
    { icon: <FolderArchive size={ICON_SIZE} />, label: "Archives Élèves" },
    { icon: <FileSignature size={ICON_SIZE} />, label: "Examens Officiels" },
    { icon: <FileText size={ICON_SIZE} />, label: "Certificats & Docs" },
  ],
  Intendant: [
    {
      icon: <Package size={ICON_SIZE} />,
      label: "Gestion des Stocks",
      active: true,
    },
    { icon: <Utensils size={ICON_SIZE} />, label: "Cantine Scolaire" },
    { icon: <Truck size={ICON_SIZE} />, label: "Transport & Bus" },
    { icon: <ClipboardList size={ICON_SIZE} />, label: "Inventaire Matériel" },
  ],
  Enseignant: [
    {
      icon: <BookOpen size={ICON_SIZE} />,
      label: "Cahier de Texte",
      active: true,
    },
    { icon: <ClipboardList size={ICON_SIZE} />, label: "Saisie des Notes" },
    { icon: <UserCheck size={ICON_SIZE} />, label: "Appel de Classe" },
    { icon: <FileText size={ICON_SIZE} />, label: "Ressources" },
  ],
  Parent: [
    { icon: <Baby size={ICON_SIZE} />, label: "Suivi Enfants", active: true },
    { icon: <Trophy size={ICON_SIZE} />, label: "Notes & Bulletins" },
    { icon: <Wallet size={ICON_SIZE} />, label: "Scolarité & Frais" },
    { icon: <MessageSquare size={ICON_SIZE} />, label: "Contact École" },
  ],
  Eleve: [
    {
      icon: <LayoutDashboard size={ICON_SIZE} />,
      label: "Mon Espace",
      active: true,
    },
    { icon: <Clock size={ICON_SIZE} />, label: "Emploi du Temps" },
    { icon: <BookOpen size={ICON_SIZE} />, label: "Cours & Devoirs" },
    { icon: <Trophy size={ICON_SIZE} />, label: "Mes Résultats" },
  ],
};

export const Sidebar = ({ role }: { role: string }) => {
  const menus = menuByRole[role] || [];

  return (
    <aside className="w-52 bg-[#f8fafc] border-r border-slate-200 flex flex-col h-full z-40 transition-all">
      {/* Section Logo - Plus petite */}
      <div className="p-4">
        <div className="flex items-center gap-2 mb-6">
          <div className="w-7 h-7 bg-indigo-600 rounded-[3px] flex items-center justify-center text-white font-black text-sm shadow-sm shadow-indigo-100">
            E
          </div>
          <span className="font-black text-slate-900 tracking-tighter text-lg uppercase">
            EduFlow
          </span>
        </div>

        {/* Navigation dynamique - Compacte */}
        <nav className="space-y-0.5">
          <p className="text-[9px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3 pl-2">
            Menu Principal
          </p>
          {menus.length > 0 ? (
            menus.map((item, i) => (
              <div
                key={i}
                className={`flex items-center gap-2.5 px-2 py-1.5 rounded-[3px] text-[11px] font-bold transition-all duration-150 cursor-pointer group ${
                  item.active
                    ? "bg-white text-indigo-600 shadow-sm border border-slate-200/60"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-200/40"
                }`}
              >
                <span
                  className={`${item.active ? "text-indigo-600" : "text-slate-400 group-hover:text-slate-600"}`}
                >
                  {item.icon}
                </span>
                <span className="truncate">{item.label}</span>
              </div>
            ))
          ) : (
            <p className="text-[10px] text-slate-400 pl-2 italic">
              Aucun menu.
            </p>
          )}
        </nav>
      </div>

      {/* Section Bas (Profil / Déconnexion) - Compacte */}
      <div className="mt-auto p-3 border-t border-slate-200 bg-white/50">
        <div className="flex flex-col gap-1.5">
          <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-[3px] text-slate-500 hover:text-indigo-600 hover:bg-indigo-50/50 transition cursor-pointer font-bold text-[11px] group">
            <Settings
              size={14}
              className="text-slate-400 group-hover:text-indigo-600"
            />
            <span>Paramètres</span>
          </div>
          <div className="flex items-center gap-2.5 px-2 py-1.5 rounded-[3px] text-slate-500 hover:text-rose-600 hover:bg-rose-50/50 transition cursor-pointer font-bold text-[11px] group">
            <LogOut
              size={14}
              className="text-slate-400 group-hover:text-rose-600"
            />
            <span>Déconnexion</span>
          </div>
        </div>
      </div>
    </aside>
  );
};

// Composant icône interne compact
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
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect width="20" height="14" x="2" y="5" rx="2" />
      <line x1="2" x2="22" y1="10" y2="10" />
    </svg>
  );
}

// Fonction Receipt pour compléter
function Receipt(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1-2-1Z" />
      <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
      <path d="M12 17.5V18.5" />
      <path d="M12 5.5v1" />
    </svg>
  );
}
