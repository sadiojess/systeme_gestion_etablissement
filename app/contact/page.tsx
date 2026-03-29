"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  ChevronDown,
  ArrowLeft,
  ArrowRight,
  Facebook,
  Twitter,
  Linkedin,
  Instagram,
} from "lucide-react";

export default function RealTransparencyPage() {
  const spaceImage = "2.gif";

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#F5F5F5] font-sans flex items-center justify-center">
      {/* 1. FOND GLOBAL (CONSERVÉ ET OPTIMISÉ) */}
      <div className="absolute inset-0 z-0 flex h-full w-full">
        <div
          className="relative w-full h-full bg-cover bg-center object-center bg-no-repeat"
          style={{
            backgroundImage: `url(${spaceImage})`,
            // Le clip-path crée la coupure diagonale en fond de page
            clipPath: "polygon(0 0, 72% 0, 65% 100%, 0% 100%)",
            // Assure que le GIF couvre bien toute la zone sans se déformer
            backgroundSize: "contain",
            backgroundRepeat: "no-repeat",
          }}
        >
          {/* Overlay léger sur le fond global */}
          <div className="absolute inset-0 bg-black/10" />
        </div>
      </div>

      {/* 2. L'INTERFACE (CARD) AVEC VRAIE TRANSPARENCE */}
      <main className="relative z-10 w-full max-w-5xl px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="relative flex h-[580px] w-full overflow-hidden rounded-sm shadow-[0_20px_50px_-12px_rgba(0,0,0,0.3)]"
          style={{
            border: "8px solid white",
            // Le gradient ici crée la zone transparente à gauche (transparent)
            // et le panneau blanc à droite (white)
            background: "linear-gradient(108deg, transparent 53%, white 53.1%)",
          }}
        >
          {/* SECTION GAUCHE : Zone de vide (Transparente - laisse voir le Fond Global) */}
          <div className="relative hidden w-[50%] lg:flex flex-col justify-between p-6 text-white">
            {/* Contenu de navigation haute */}
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold tracking-[0.2em] uppercase opacity-80">
                Selected Works
              </span>
              <div className="flex items-center gap-4">
                <button className="text-[11px] font-bold hover:text-orange-400 transition-colors">
                  Sign Up
                </button>
                <button className="rounded-full border border-white/40 px-4 py-1.5 text-[10px] font-bold backdrop-blur-sm hover:bg-white hover:text-black transition-all uppercase tracking-wider">
                  Join Us
                </button>
              </div>
            </div>

            {/* Contenu bas (Profil & Flèches) */}
            <div className="flex items-end justify-between">
              <div className="flex items-center gap-3 bg-black/20 backdrop-blur-md p-2 rounded-xl border border-white/10">
                <div className="h-9 w-9 overflow-hidden rounded-full border border-blue-400">
                  <img
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Andrew"
                    alt="Avatar"
                  />
                </div>
                <div>
                  <p className="font-bold text-[12px] leading-none">
                    Andrew.ui
                  </p>
                  <p className="text-[9px] uppercase tracking-tighter opacity-70 font-medium mt-1">
                    UI & Illustration
                  </p>
                </div>
              </div>

              <div className="flex gap-2">
                <button className="group flex h-8 w-8 items-center justify-center rounded-full border border-white/30 backdrop-blur-sm transition-all hover:bg-white hover:text-black">
                  <ArrowLeft size={14} />
                </button>
                <button className="group flex h-8 w-8 items-center justify-center rounded-full border border-white/30 backdrop-blur-sm transition-all hover:bg-white hover:text-black">
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>
          </div>

          {/* SECTION DROITE : Le Formulaire */}
          <div className="flex w-full flex-col p-6 lg:w-[53%] bg-white lg:bg-transparent">
            <div className="flex items-center justify-between">
              <span className="text-xl font-black tracking-tighter text-gray-900 lg:text-white">
                EducFlow
              </span>
              <button className="flex items-center gap-1.5 rounded-lg border border-gray-100 bg-gray-50/50 px-2.5 py-1 text-[8px] font-bold text-gray-500 shadow-sm hover:bg-gray-100 transition-all">
                <span className="flex h-3.5 w-4 items-center justify-center rounded-[2px] bg-red-600 text-[7px] text-white font-black">
                  EN
                </span>
                ENGLISH <ChevronDown size={12} />
              </button>
            </div>

            <div className="mx-auto flex w-full max-w-[320px] flex-1 flex-col justify-center">
              <div className="mb-6 text-center lg:text-left">
                <h1 className="text-3xl font-black tracking-tight text-gray-900">
                  Hi
                </h1>
                <p className="mt-1 text-xs font-medium text-gray-400">
                  Welcome back to EducFlow
                </p>
              </div>

              <form className="space-y-3.5">
                <div className="group relative rounded-sm border border-gray-200 bg-gray-50/50 px-4 py-2 transition-all focus-within:border-gray-900 focus-within:bg-white shadow-sm">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 transition-colors group-focus-within:text-gray-900">
                    Email Address
                  </label>
                  <input
                    type="email"
                    className="block w-full border-none bg-transparent p-0 text-xs font-bold text-gray-900 focus:ring-0"
                    placeholder="hello@uisocial.com"
                  />
                </div>

                <div className="group relative rounded-sm border border-gray-200 bg-gray-50/50 px-4 py-2 transition-all focus-within:border-gray-900 focus-within:bg-white shadow-sm">
                  <label className="text-[9px] font-black uppercase tracking-widest text-gray-400 transition-colors group-focus-within:text-gray-900">
                    Password
                  </label>
                  <input
                    type="password"
                    className="block w-full border-none bg-transparent p-0 text-xs font-bold text-gray-900 focus:ring-0"
                    placeholder="••••••••"
                  />
                </div>

                <div className="flex justify-end pr-1">
                  <button
                    type="button"
                    className="text-[10px] font-bold text-[#EB4C36] hover:opacity-80 transition-all"
                  >
                    Forgot password?
                  </button>
                </div>

                <div className="relative flex items-center py-2">
                  <div className="flex-grow border-t border-gray-100"></div>
                  <span className="mx-3 text-[9px] font-bold uppercase text-gray-300">
                    or
                  </span>
                  <div className="flex-grow border-t border-gray-100"></div>
                </div>

                <button
                  type="button"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-gray-200 py-2.5 text-[11px] font-bold text-gray-700 transition-all hover:bg-gray-50 active:scale-95 shadow-sm"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24">
                    <path
                      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                      fill="#4285F4"
                    />
                    <path
                      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                      fill="#34A853"
                    />
                  </svg>
                  Login with Google
                </button>

                <button
                  type="submit"
                  className="w-full rounded-xl bg-[#EB4C36] py-3 text-xs font-bold uppercase tracking-widest text-white shadow-lg shadow-orange-100 transition-all hover:brightness-110 active:scale-[0.98]"
                >
                  Login Account
                </button>
              </form>

              <p className="mt-5 text-center text-[10px] font-bold text-gray-400">
                Don't have an account?{" "}
                <button className="text-[#EB4C36] hover:underline underline-offset-4 ml-1">
                  Sign up
                </button>
              </p>

              <div className="mt-8 flex justify-center gap-6 text-gray-300">
                <Facebook
                  size={16}
                  className="cursor-pointer hover:text-blue-600 transition-colors"
                />
                <Twitter
                  size={16}
                  className="cursor-pointer hover:text-blue-400 transition-colors"
                />
                <Linkedin
                  size={16}
                  className="cursor-pointer hover:text-blue-700 transition-colors"
                />
                <Instagram
                  size={16}
                  className="cursor-pointer hover:text-pink-600 transition-colors"
                />
              </div>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
}
