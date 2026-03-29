// components/onboarding/OnboardingWizard.tsx
"use client";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Check,
  School,
  Globe,
  Settings2,
  ArrowRight,
  ArrowLeft,
} from "lucide-react";

export const OnboardingWizard = () => {
  const [step, setStep] = useState(1);

  const steps = [
    { id: 1, label: "Établissement", icon: <School size={14} /> },
    { id: 2, label: "Système", icon: <Globe size={14} /> },
    { id: 3, label: "Configuration", icon: <Settings2 size={14} /> },
  ];

  return (
    <div className="max-w-md mx-auto py-8 px-4 h-full flex flex-col justify-center">
      {/* Step Indicator - Plus fin et compact */}
      <div className="flex justify-between mb-8 relative">
        <div className="absolute top-[14px] left-0 w-full h-[1px] bg-slate-100 z-0" />
        {steps.map((s) => (
          <div
            key={s.id}
            className="relative z-10 flex flex-col items-center gap-1.5"
          >
            <div
              className={`w-7 h-7 rounded-full flex items-center justify-center border transition-all ${
                step >= s.id
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-sm"
                  : "bg-white border-slate-200 text-slate-400"
              }`}
            >
              {step > s.id ? <Check size={14} /> : s.icon}
            </div>
            <span
              className={`text-[9px] font-black uppercase tracking-[0.15em] ${
                step >= s.id ? "text-slate-900" : "text-slate-400"
              }`}
            >
              {s.label}
            </span>
          </div>
        ))}
      </div>

      {/* Form Content - Card avec arrondi 3px */}
      <AnimatePresence mode="wait">
        <motion.div
          key={step}
          initial={{ opacity: 0, y: 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -5 }}
          transition={{ duration: 0.2 }}
          className="bg-white p-5 rounded-[3px] border border-slate-200 shadow-sm"
        >
          {step === 1 && (
            <div className="space-y-4">
              <div className="border-b border-slate-50 pb-2">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
                  Identité de l'école
                </h3>
                <p className="text-[10px] text-slate-400 font-medium">
                  Informations administratives de base.
                </p>
              </div>

              <div className="space-y-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">
                    Nom de l'établissement
                  </label>
                  <input
                    placeholder="Ex: Collège Vogt"
                    className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded-[3px] outline-none focus:border-indigo-500 transition-colors"
                  />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">
                      Pays
                    </label>
                    <select className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded-[3px] bg-white outline-none">
                      <option>Cameroun</option>
                      <option>Sénégal</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-bold uppercase text-slate-400 tracking-wider">
                      Ville
                    </label>
                    <input
                      placeholder="Ex: Yaoundé"
                      className="w-full px-2 py-1.5 text-xs border border-slate-200 rounded-[3px] outline-none"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="border-b border-slate-50 pb-2">
                <h3 className="text-sm font-black text-slate-900 uppercase tracking-tight">
                  Système Éducatif
                </h3>
                <p className="text-[10px] text-slate-400 font-medium italic">
                  Configuration automatique des modèles de bulletins.
                </p>
              </div>

              <div className="grid gap-2">
                {["Francophone", "Anglophone", "Bilingue"].map((sys) => (
                  <label
                    key={sys}
                    className="flex items-center justify-between px-3 py-2 border border-slate-200 rounded-[3px] cursor-pointer hover:bg-indigo-50/30 transition-all group"
                  >
                    <span className="text-[11px] font-bold text-slate-700">
                      {sys}
                    </span>
                    <input
                      type="radio"
                      name="system"
                      className="w-3 h-3 text-indigo-600 accent-indigo-600"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="py-4 text-center">
              <div className="w-10 h-10 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-3 border border-emerald-100">
                <Check size={20} />
              </div>
              <h3 className="text-sm font-black text-slate-900 uppercase">
                Configuration terminée
              </h3>
              <p className="text-[10px] text-slate-500 mt-2 max-w-[200px] mx-auto leading-relaxed font-medium">
                Votre infrastructure est prête. Redirection vers le tableau de
                bord...
              </p>
            </div>
          )}

          {/* Navigation compacte */}
          <div className="mt-6 flex justify-between items-center border-t border-slate-50 pt-3">
            {step > 1 ? (
              <button
                onClick={() => setStep(step - 1)}
                className="flex items-center gap-1 text-[10px] font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest transition-colors"
              >
                <ArrowLeft size={10} /> Retour
              </button>
            ) : (
              <div />
            )}

            <button
              onClick={() =>
                step < 3
                  ? setStep(step + 1)
                  : (window.location.href = "/dashboard")
              }
              className="flex items-center gap-1.5 px-3 py-1.5 bg-slate-900 text-white rounded-[3px] text-[10px] font-black uppercase tracking-widest hover:bg-indigo-600 transition-all shadow-sm active:scale-95"
            >
              {step === 3 ? "Lancer EduFlow" : "Suivant"}
              {step < 3 && <ArrowRight size={10} />}
            </button>
          </div>
        </motion.div>
      </AnimatePresence>

      <p className="text-center mt-4 text-[9px] text-slate-300 font-bold uppercase tracking-widest">
        EduFlow Setup Wizard v1.0
      </p>
    </div>
  );
};
