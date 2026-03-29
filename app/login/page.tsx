// app/(auth)/login/page.tsx
"use client";
import { motion } from "framer-motion";
import { ChevronRight, Globe, Lock, Mail } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#fcfdfe] flex flex-col justify-center py-6 px-4 relative overflow-hidden text-slate-900">
      {/* Ligne de décoration supérieure fine */}
      <div className="absolute top-0 left-0 w-full h-[2px] bg-indigo-600" />

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="sm:mx-auto sm:w-full sm:max-w-[340px]"
      >
        <div className="flex flex-col items-center mb-6">
          <div className="w-9 h-9 bg-indigo-600 rounded-[3px] flex items-center justify-center text-white font-black text-lg shadow-sm mb-3">
            E
          </div>
          <h2 className="text-lg font-black tracking-tight text-slate-900 uppercase">
            Connexion EduFlow
          </h2>
          <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-1">
            Portail Administratif
          </p>
        </div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="sm:mx-auto sm:w-full sm:max-w-[340px]"
      >
        <div className="bg-white p-6 border border-slate-200 rounded-[3px] shadow-sm">
          <form className="space-y-4">
            {/* Champ Email */}
            <div className="space-y-1">
              <label className="flex items-center gap-1.5 text-[9px] font-bold uppercase text-slate-400 tracking-wider">
                <Mail size={10} /> Adresse email
              </label>
              <input
                type="email"
                required
                placeholder="nom@ecole.com"
                className="block w-full border border-slate-200 rounded-[3px] px-2 py-1.5 text-xs text-slate-900 bg-slate-50/30 focus:bg-white focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
              />
            </div>

            {/* Champ Mot de passe */}
            <div className="space-y-1">
              <div className="flex justify-between items-center">
                <label className="flex items-center gap-1.5 text-[9px] font-bold uppercase text-slate-400 tracking-wider">
                  <Lock size={10} /> Mot de passe
                </label>
                <a
                  href="#"
                  className="text-[9px] font-bold text-indigo-600 hover:underline uppercase"
                >
                  Oublié ?
                </a>
              </div>
              <input
                type="password"
                required
                placeholder="••••••••"
                className="block w-full border border-slate-200 rounded-[3px] px-2 py-1.5 text-xs text-slate-900 bg-slate-50/30 focus:bg-white focus:border-indigo-500 outline-none transition-all placeholder:text-slate-300"
              />
            </div>

            {/* Bouton Connexion */}
            <button className="w-full flex justify-center items-center gap-2 py-2 px-4 bg-slate-900 text-white rounded-[3px] text-[11px] font-black uppercase tracking-[0.15em] hover:bg-indigo-600 focus:outline-none transition-all shadow-sm active:scale-[0.98]">
              Continuer <ChevronRight size={12} />
            </button>
          </form>

          {/* Séparateur et Création de compte */}
          <div className="mt-5 pt-5 border-t border-slate-100">
            <p className="text-center text-[10px] text-slate-400 font-medium mb-3">
              Nouveau sur la plateforme ?
            </p>
            <Link
              href="/onboarding"
              className="w-full flex justify-center py-2 px-4 border border-slate-200 rounded-[3px] text-[10px] font-bold uppercase tracking-wider text-slate-700 bg-white hover:bg-slate-50 transition-all"
            >
              Enregistrer un établissement
            </Link>
          </div>
        </div>

        {/* Footer info technique */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <div className="flex items-center gap-2 text-[9px] text-slate-300 font-bold uppercase tracking-[0.2em]">
            <Globe size={10} /> Infrastructure Cloud v2.4
          </div>
          <p className="text-[8px] text-slate-300 font-medium italic">
            &copy; 2024 EduFlow Management Systems. Tous droits réservés.
          </p>
        </div>
      </motion.div>
    </div>
  );
}
