// components/onboarding/OnboardingWizard.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, School, Globe, Settings2 } from "lucide-react";

export const OnboardingWizard = () => {
  const [step, setStep] = useState(1);

  const steps = [
    { id: 1, label: "Établissement", icon: <School size={18} /> },
    { id: 2, label: "Système", icon: <Globe size={18} /> },
    { id: 3, label: "Configuration", icon: <Settings2 size={18} /> },
  ];

  return (
    <div className="max-w-2xl mx-auto py-12 px-6">
      {/* Step Indicator */}
      <div className="flex justify-between mb-12 relative">
        <div className="absolute top-1/2 left-0 w-full h-px bg-slate-100 -translate-y-1/2 z-0" />
        {steps.map((s) => (
          <div
            key={s.id}
            className="relative z-10 flex flex-col items-center gap-2"
          >
            <div
              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all ${
                step >= s.id
                  ? "bg-indigo-600 border-indigo-600 text-white"
                  : "bg-white border-slate-200 text-slate-400"
              }`}
            >
              {step > s.id ? <Check size={18} /> : s.icon}
            </div>
            <span
              className={`text-[10px] font-bold uppercase tracking-widest ${step >= s.id ? "text-slate-900" : "text-slate-400"}`}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Form Content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          className="bg-white p-10 rounded-2xl border border-slate-200 shadow-xl shadow-slate-100"
        >
          {step === 1 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900">
                Parlez-nous de votre école
              </h3>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-slate-700">
                    Nom de l'établissement
                  </label>
                  <input
                    placeholder="Ex: Collège International Vogt"
                    className="mt-1 w-full p-3 border border-slate-200 rounded-lg outline-none focus:ring-2 ring-indigo-500/10"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700">
                      Pays
                    </label>
                    <select className="mt-1 w-full p-3 border border-slate-200 rounded-lg bg-white outline-none">
                      <option>Cameroun</option>
                      <option>Côte d'Ivoire</option>
                      <option>Sénégal</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-slate-700">
                      Ville
                    </label>
                    <input
                      placeholder="Ex: Yaoundé"
                      className="mt-1 w-full p-3 border border-slate-200 rounded-lg outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900">
                Choisissez votre système
              </h3>
              <p className="text-slate-500 text-sm">
                Ceci configurera automatiquement vos types de bulletins et de
                notations.
              </p>
              <div className="grid gap-4">
                {["Francophone", "Anglophone", "Bilingue (Mixte)"].map(
                  (sys) => (
                    <label
                      key={sys}
                      className="flex items-center justify-between p-4 border border-slate-200 rounded-xl cursor-pointer hover:border-indigo-600 transition-all group"
                    >
                      <span className="font-bold text-slate-700 group-hover:text-indigo-600">
                        {sys}
                      </span>
                      <input
                        type="radio"
                        name="system"
                        className="w-4 h-4 text-indigo-600"
                      />
                    </label>
                  ),
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-6 text-center">
              <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <Check size={32} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900">
                Tout est prêt !
              </h3>
              <p className="text-slate-500">
                Votre infrastructure EduFlow est en cours de déploiement. Vous
                allez être redirigé vers votre tableau de bord promoteur.
              </p>
            </div>
          )}

          <div className="mt-10 flex justify-between">
            {step > 1 && (
              <button
                onClick={() => setStep(step - 1)}
                className="px-6 py-2 text-slate-500 font-bold"
              >
                Retour
              </button>
            )}
            <button
              onClick={() =>
                step < 3
                  ? setStep(step + 1)
                  : (window.location.href = "/dashboard")
              }
              className="ml-auto px-8 py-3 bg-slate-900 text-white rounded-lg font-bold hover:bg-black transition-all"
            >
              {step === 3 ? "Accéder au Dashboard" : "Continuer"}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
