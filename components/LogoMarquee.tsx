"use client";

import React from "react";
import { Marquee } from "./ui/marquee";

const LogoMarquee = () => {
  const logos = [
    { name: "GOOGLE", color: "#4285F4" },
    { name: "SHOPIFY", color: "#95BF47" },
    { name: "MINDBODY", color: "#F75D5D" },
    { name: "METLIFE", color: "#0090DA" },
    { name: "RAMP", color: "#313131" },
    { name: "MARRIOTT", color: "#C01030" },
    { name: "FIGMA", color: "#F24E1E" },
  ];
  return (
    <Marquee className="w-full border-t border-b border-gray-100 py-4 bg-white overflow-hidden">
      <div className="flex px-5 space-x-8 items-center justify-center">
        {[...logos, ...logos].map((logo, i) => (
          <span
            key={i}
            className="text-[18px] font-bold tracking-[0.15em] opacity-80 hover:opacity-100 transition-opacity"
            style={{ color: logo.color }}
          >
            {logo.name}
          </span>
        ))}
      </div>
    </Marquee>
  );
};

export default LogoMarquee;
