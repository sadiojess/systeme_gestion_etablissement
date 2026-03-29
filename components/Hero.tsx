"use client";

import React from "react";
import { GradientWave } from "./gradient-wave";
import { ChevronRight } from "lucide-react";

const Hero = () => {
  return (
    <main className="relative flex items-center px-12 overflow-hidden bg-white pt-24 pb-12">
      <div
        className="absolute top-[-50%] right-[-23%] w-[85%] h-[140%] z-[1]"
        style={{
          transform: "skewY(-12deg)",
          transformOrigin: "top right",
          background:
            "linear-gradient(to right, rgba(255,255,255,0), rgba(255,255,255,0))",
        }}
      >
        <div className="w-full h-full">
          <GradientWave
            colors={[
              "#5333ed",
              "#b53fce",
              "#e259b1",
              "#fbab7e",
              "#635bff",
              "#0a2540",
            ]}
            isPlaying={true}
            deform={{ incline: 0.5, noiseAmp: 300, noiseFlow: 4 }}
          />
        </div>
      </div>

      {/* CONTENU TEXTE */}
      <div className="max-w-[550px] z-[20] relative">
        <p className="text-[13px] font-bold text-[#424770] mb-8">
          Système de Gestion Scolaire Global :{" "}
          <span className="text-gray-400 font-medium">
            99.9% de disponibilité
          </span>
        </p>

        <h1 className="text-[34px] leading-none font-extrabold tracking-tight text-[#1a1f36] mb-8">
          L'infrastructure numérique pour{" "}
          <span className="text-[#635bff]">
            piloter votre{" "}
            <span className="rounded-none bg-blue-100">établissement.</span>
          </span>
        </h1>

        <p className="text-[14px] text-[#424770] mb-10 leading-relaxed font-medium pr-10">
          Gérez les inscriptions, la pédagogie, les finances et la
          communication—de votre première classe à votre réseau multi-écoles
          complet.
        </p>

        <div className="flex gap-4">
          <button className="bg-[#635bff] text-white px-6 py-2.5 rounded-full font-bold flex items-center gap-1 shadow-md hover:bg-[#0a2540] transition-colors">
            Essayer gratuitement <ChevronRight size={16} />
          </button>
          <button className="bg-white border border-gray-200 px-6 py-2.5 rounded-full font-bold flex items-center gap-2 text-[14px] hover:border-black transition-colors">
            <img
              src="https://www.google.com/favicon.ico"
              className="w-4 h-4"
              alt="G"
            />
            S'inscrire avec Google
          </button>
        </div>
      </div>
    </main>
  );
};

export default Hero;
