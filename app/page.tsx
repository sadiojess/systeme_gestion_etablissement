//app/page.tsx

"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import LogoMarquee from "@/components/LogoMarquee";
import EduflowModules from "@/components/EduflowModules";
import EduflowFeatures from "@/components/EduflowFeatures";
import EduflowStats from "@/components/EduflowStats";
import EduflowAdminSystem from "@/components/EduflowAdminSystem";
import Footer from "@/components/Footer";

export default function StripeLayout() {
  return (
    <div className="min-h-screen bg-white relative">
      {/* TRAITS VERTICAUX FIXES (Encadrent le contenu de 1100px) */}
      <div className="fixed left-1/2 -translate-x-[550px] top-0 bottom-0 w-[1px] bg-gray-100 z-40 hidden xl:block"></div>
      <div className="fixed left-1/2 translate-x-[550px] top-0 bottom-0 w-[1px] bg-gray-100 z-40 hidden xl:block"></div>

      <Navbar />

      {/* CONTENU CENTRAL COMPACT */}
      <div className="max-w-[1100px] mx-auto relative">
        <Hero />

        {/* LOGOMARQUEES */}
        <div className="z-20 bg-white">
          <LogoMarquee />
        </div>
      </div>

      {/* Stripes (Full Width Background) */}
      <div className="bg-cyan-100/20">
        <EduflowModules />
        <EduflowFeatures />
      </div>

      {/**EduflowStats */}
      <EduflowStats />

      {/**EduflowAdminSystem*/}
      <EduflowAdminSystem />

      {/**Footer */}
      <Footer />
    </div>
  );
}
