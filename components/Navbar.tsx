"use client";

import React, { useState, useRef } from "react";
import {
  ChevronRight,
  Layout,
  Shield,
  Zap,
  Globe,
  Users,
  BookOpen,
  MessageSquare,
  BarChart,
  CreditCard,
  Terminal,
  HelpCircle,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface MenuItem {
  label: string;
  icon?: React.ReactNode;
  href?: string;
}

interface MenuSection {
  title: string;
  items: MenuItem[];
}

const MENU_ITEMS = {
  Modules: {
    sections: [
      {
        title: "Gestion Scolaire",
        items: [
          { label: "Administration", icon: <Layout size={18} /> },
          { label: "Pédagogie & Notes", icon: <BookOpen size={18} /> },
          { label: "Vie Scolaire", icon: <Users size={18} /> },
        ],
      },
      {
        title: "Finance & Logistique",
        items: [
          { label: "Scolarité & Frais", icon: <CreditCard size={18} /> },
          { label: "Cantine & Transport", icon: <Zap size={18} /> },
          { label: "Inventaire", icon: <Shield size={18} /> },
        ],
      },
    ],
  },
  Solutions: {
    sections: [
      {
        title: "Par type d'établissement",
        items: [
          { label: "Écoles Primaires", href: "#" },
          { label: "Lycées & Collèges", href: "#" },
          { label: "Universités", href: "#" },
          { label: "Groupes Scolaires", href: "#" },
        ],
      },
      {
        title: "Cas d'usage",
        items: [
          { label: "Gestion Multi-écoles", href: "#" },
          { label: "Examens Officiels", href: "#" },
          { label: "Cours en ligne", href: "#" },
          { label: "Bourses & Aides", href: "#" },
          { label: "Suivi des Alumni", href: "#" },
        ],
      },
    ],
  },
  Intégrations: {
    sections: [
      {
        title: "Services Externes",
        items: [
          { label: "SMS & Notifications", icon: <MessageSquare size={18} /> },
          {
            label: "Paiements Mobiles (Camtel, MTN, Orange)",
            icon: <Terminal size={18} />,
          },
          { label: "Portails Ministériels", icon: <Globe size={18} /> },
        ],
      },
    ],
  },
  Ressources: {
    sections: [
      {
        title: "Support & Aide",
        items: [
          { label: "Centre d'Aide", icon: <HelpCircle size={18} /> },
          { label: "Guides d'utilisation", icon: <BookOpen size={18} /> },
          { label: "Webinaires", icon: <MessageSquare size={18} /> },
        ],
      },
      {
        title: "Actualités",
        items: [
          { label: "Blog Eduflow", icon: <Globe size={18} /> },
          { label: "Success Stories", icon: <Users size={18} /> },
        ],
      },
    ],
  },
};

const Navbar = () => {
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);

  const handleMouseEnter = (menuLabel: string) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveMenu(menuLabel);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => {
      setActiveMenu(null);
    }, 150);
  };

  return (
    <div
      className="w-full border-t border-b border-gray-100 relative z-50 bg-white/80 backdrop-blur-sm"
      onMouseLeave={handleMouseLeave}
    >
      <div className="max-w-[1100px] mx-auto relative px-8">
        <header className="flex items-center justify-between py-5">
          <div className="flex items-center gap-8">
            <span className="text-2xl font-bold tracking-tighter text-[#1a1f36] cursor-pointer">
              eduflow
            </span>
            <nav className="hidden md:flex gap-5 text-[14px] font-bold text-[#424770]">
              {Object.keys(MENU_ITEMS).map((label) => (
                <div
                  key={label}
                  className="relative flex items-center gap-1 cursor-pointer group py-2"
                  onMouseEnter={() => handleMouseEnter(label)}
                  onClick={() =>
                    setActiveMenu(activeMenu === label ? null : label)
                  }
                >
                  <span
                    className={`transition-colors ${activeMenu === label ? "text-black" : "group-hover:text-black/70"}`}
                  >
                    {label}
                  </span>
                  <motion.div
                    animate={{ rotate: activeMenu === label ? 90 : 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  >
                    <ChevronRight size={14} className="text-[#a3acb9]" />
                  </motion.div>
                </div>
              ))}
              <a
                href="/contact"
                className="flex items-center gap-1 cursor-pointer hover:text-black transition-colors py-2"
              >
                Tarifs
              </a>
            </nav>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-[14px] font-bold text-[#424770] cursor-pointer hover:text-black transition-colors">
              Se connecter
            </span>
            <button className="bg-[#635bff] hover:bg-[#5249e0] transition-colors text-white px-3 py-1 rounded-full text-[14px] font-bold flex items-center gap-1">
              Contacter les ventes <ChevronRight size={14} />
            </button>
          </div>
        </header>

        <AnimatePresence>
          {activeMenu && (
            <motion.div
              initial={{ opacity: 0, scale: 0.98, y: -10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -10 }}
              transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
              className="absolute left-10 right-10 top-full bg-white border border-gray-100 shadow-sm overflow-hidden z-[60]"
              onMouseEnter={() => {
                if (timeoutRef.current) clearTimeout(timeoutRef.current);
              }}
            >
              <div className="p-10 grid grid-cols-4 gap-8">
                {
                  // @ts-expect-error - indexing object with string
                  MENU_ITEMS[activeMenu].sections.map(
                    (section: MenuSection, idx: number) => (
                      <div
                        key={idx}
                        className="flex flex-col gap-4 border-l border-gray-100 pl-6 first:border-0 first:pl-0"
                      >
                        <h3 className="text-[13px] font-bold uppercase tracking-wider text-[#6b7c93]">
                          {section.title}
                        </h3>
                        <ul className="flex flex-col gap-3">
                          {section.items.map(
                            (item: MenuItem, itemIdx: number) => (
                              <li
                                key={itemIdx}
                                className="group cursor-pointer"
                              >
                                <a
                                  href={item.href || "#"}
                                  className="flex items-center gap-3"
                                >
                                  {item.icon && (
                                    <span className="text-[#635bff] group-hover:text-[#1a1f36] transition-colors">
                                      {item.icon}
                                    </span>
                                  )}
                                  <span className="text-[15px] font-semibold text-[#424770] group-hover:text-[#635bff] transition-colors">
                                    {item.label}
                                  </span>
                                </a>
                              </li>
                            ),
                          )}
                        </ul>
                      </div>
                    ),
                  )
                }
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Navbar;
