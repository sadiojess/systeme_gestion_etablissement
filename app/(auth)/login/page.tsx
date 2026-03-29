// app/(auth)/login/page.tsx
"use client";
import { motion } from "framer-motion";
import { ChevronRight, Globe } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  return (
    <div className="min-h-screen bg-[#f6f9fc] flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Decor (Subtile) */}
      <div className="absolute top-0 left-0 w-full h-1 bg-indigo-600" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="flex justify-center mb-6">
          <div className="w-12 h-12 bg-indigo-600 rounded-xl flex items-center justify-center text-white font-bold text-2xl shadow-lg shadow-indigo-100">
            E
          </div>
        </div>
        <h2 className="text-center text-3xl font-bold tracking-tight text-slate-900">
          Connectez-vous à EduFlow
        </h2>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="mt-8 sm:mx-auto sm:w-full sm:max-w-md"
      >
        <div className="bg-white py-8 px-4 shadow-[0_50px_100px_rgba(50,50,93,0.05),0_15px_35px_rgba(0,0,0,0.05)] border border-slate-200 sm:rounded-2xl sm:px-10">
          <form className="space-y-6">
            <div>
              <label className="block text-sm font-semibold text-slate-700">
                Adresse email
              </label>
              <input
                type="email"
                required
                className="mt-1 block w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <div>
              <div className="flex justify-between">
                <label className="block text-sm font-semibold text-slate-700">
                  Mot de passe
                </label>
                <a
                  href="#"
                  className="text-sm font-medium text-indigo-600 hover:text-indigo-500"
                >
                  Oublié ?
                </a>
              </div>
              <input
                type="password"
                required
                className="mt-1 block w-full border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
              />
            </div>

            <button className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none transition-all">
              Continuer
            </button>
          </form>

          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-slate-100" />
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="bg-white px-2 text-slate-500">
                  Nouveau sur la plateforme ?
                </span>
              </div>
            </div>
            <div className="mt-6">
              <Link
                href="/onboarding"
                className="w-full flex justify-center py-3 px-4 border border-slate-200 rounded-lg text-sm font-bold text-slate-700 bg-white hover:bg-slate-50 transition-all"
              >
                Créer un compte établissement
              </Link>
            </div>
          </div>
        </div>

        <p className="mt-8 text-center text-xs text-slate-500 uppercase font-bold tracking-widest">
          Infrastructure de gestion scolaire &middot; 2024
        </p>
      </motion.div>
    </div>
  );
}
